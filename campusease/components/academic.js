/* ============================================================
 * CampusEase — academic information
 * Weekly timetable grid, courses with saved grades, GPA
 * calculator, next academic milestone, calendar and downloads.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;

window.VueComponents.AcademicView = {
  name: 'AcademicView',
  setup() {
    const store = useAppStore();
    const gpaVisible = Vue.ref(false);
    const grades = Vue.reactive({ ...store.grades });

    const days = Vue.computed(() => [
      { n: 1, label: store.t('dayMon') },
      { n: 2, label: store.t('dayTue') },
      { n: 3, label: store.t('dayWed') },
      { n: 4, label: store.t('dayThu') },
      { n: 5, label: store.t('dayFri') },
    ]);

    const periods = [
      { p: 1, label: '08:00–09:40' },
      { p: 2, label: '10:00–11:40' },
      { p: 3, label: '14:00–15:40' },
      { p: 4, label: '16:00–17:40' },
    ];

    const grid = Vue.computed(() => periods.map(pr => ({
      ...pr,
      cells: days.value.map(d => {
        const course = SEED.courses.find(c => (c.slots || []).some(s => s.d === d.n && s.p === pr.p));
        const slot = course ? course.slots.find(s => s.d === d.n && s.p === pr.p) : null;
        return { ...d, course, slot };
      }),
    })));

    function courseTint(code) {
      const i = SEED.courses.findIndex(c => c.code === code);
      return i < 0 ? 0 : i % 6;
    }

    function room(slot) {
      if (!slot) return '';
      return store.lang === 'zh' ? slot.room_zh : slot.room_en;
    }

    const gpaValue = Vue.computed(() => computeGpa(store.grades, SEED.courses));
    const previewGpa = Vue.computed(() => computeGpa(grades, SEED.courses));

    function openGpa() {
      Object.keys(grades).forEach(k => { delete grades[k]; });
      Object.assign(grades, store.grades);
      gpaVisible.value = true;
    }

    async function saveGrades() {
      await store.saveGrades({ ...grades });
      gpaVisible.value = false;
      ElMessage.success(store.t('gradesSaved'));
    }

    function resetGrades() {
      Object.keys(grades).forEach(k => { delete grades[k]; });
    }

    const nextMilestone = Vue.computed(() => {
      const list = SEED.calendar
        .map(c => ({ ...c, days: daysUntilDate(c.date) }))
        .filter(c => c.days >= 0)
        .sort((a, b) => a.days - b.days);
      return list[0] || null;
    });

    return {
      store, SEED, icon, gpaVisible, grades, days, grid, courseTint, room,
      gpaValue, previewGpa, openGpa, saveGrades, resetGrades, nextMilestone,
      GPA_GRADES, GPA_POINTS,
    };
  },
  template: `
    <div class="container">
      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('calendar')"></span>{{ store.t('weeklyTimetable') }}</h2>
        <div class="card timetable-card">
          <div class="timetable-scroll">
            <div class="tt-grid">
              <div class="tt-corner"></div>
              <div class="tt-day" v-for="d in days" :key="d.n">{{ d.label }}</div>
              <template v-for="row in grid" :key="row.p">
                <div class="tt-time">{{ row.label }}</div>
                <div class="tt-cell" v-for="cell in row.cells" :key="row.p + '-' + cell.n">
                  <div v-if="cell.course" class="tt-course" :class="'tint-' + courseTint(cell.course.code)">
                    <span class="tt-code">{{ cell.course.code }}</span>
                    <strong>{{ store.L(cell.course, 'name') }}</strong>
                    <small>{{ room(cell.slot) }}</small>
                  </div>
                </div>
              </template>
            </div>
          </div>
          <div class="tt-legend">
            <span v-for="c in SEED.courses" :key="c.code" class="tt-legend-item">
              <i :class="'tint-' + courseTint(c.code)"></i>{{ c.code }} · {{ store.L(c, 'name') }}
            </span>
          </div>
        </div>
      </section>

      <div class="grid-2" style="margin-top:22px">
        <section v-reveal>
          <h2 class="section-title"><span class="title-icon" v-html="icon('cap')"></span>{{ store.t('courses') }}</h2>
          <div class="card table-card">
            <el-table :data="SEED.courses" stripe style="width:100%">
              <el-table-column prop="code" label="Code" width="86" />
              <el-table-column label="Course" min-width="170">
                <template #default="s"><strong>{{ store.L(s.row, 'name') }}</strong></template>
              </el-table-column>
              <el-table-column label="Teacher" min-width="100">
                <template #default="s">{{ store.L(s.row, 'teacher') }}</template>
              </el-table-column>
              <el-table-column label="Time" min-width="170">
                <template #default="s">{{ store.L(s.row, 'time') }}</template>
              </el-table-column>
              <el-table-column prop="credits" label="Credits" width="76" />
              <el-table-column :label="store.t('grade')" width="82">
                <template #default="s">
                  <el-tag v-if="store.grades[s.row.code]" size="small" type="success" effect="plain">
                    {{ store.grades[s.row.code] }}
                  </el-tag>
                  <span v-else class="muted">—</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </section>

        <div>
          <section v-reveal>
            <h2 class="section-title"><span class="title-icon" v-html="icon('sparkle')"></span>{{ store.t('myGpa') }}</h2>
            <div class="card gpa-card">
              <div class="gpa-top">
                <div>
                  <span class="panel-kicker">{{ store.t('semesterGpa') }}</span>
                  <div class="gpa-score">
                    {{ gpaValue == null ? '—' : gpaValue.toFixed(2) }}<small>/ 4.00</small>
                  </div>
                </div>
                <span class="dash-ic ic-bronze" v-html="icon('cap')"></span>
              </div>
              <p class="muted">{{ gpaValue == null ? store.t('noGrades') : (store.t('myGrades') + ' · ' + Object.keys(store.grades).length + '/' + SEED.courses.length) }}</p>
              <el-button type="primary" plain class="full" @click="openGpa">
                <span class="btn-ic" v-html="icon('cap')"></span>{{ store.t('gpaCalculator') }}
              </el-button>
            </div>
          </section>

          <section v-reveal style="margin-top:18px" v-if="nextMilestone">
            <h2 class="section-title"><span class="title-icon" v-html="icon('clock')"></span>{{ store.t('nextMilestone') }}</h2>
            <div class="card milestone-card">
              <div class="milestone-days">
                <strong>{{ nextMilestone.days }}</strong>
                <small>{{ store.t('daysAway') }}</small>
              </div>
              <div>
                <h3>{{ store.L(nextMilestone, 'title') }}</h3>
                <p class="muted">{{ nextMilestone.date }}</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div class="grid-2" style="margin-top:22px">
        <section v-reveal>
          <h2 class="section-title"><span class="title-icon" v-html="icon('calendar')"></span>{{ store.t('academicCalendar') }}</h2>
          <div class="card">
            <el-timeline>
              <el-timeline-item v-for="(c, i) in SEED.calendar" :key="i"
                                :timestamp="c.date" :type="i === 0 ? 'primary' : ''">
                {{ store.L(c, 'title') }}
              </el-timeline-item>
            </el-timeline>
          </div>
        </section>

        <section v-reveal>
          <h2 class="section-title"><span class="title-icon" v-html="icon('doc')"></span>{{ store.t('courseDownloads') }}</h2>
          <div class="card">
            <div v-for="(d, i) in SEED.downloads" :key="i" class="deadline-row">
              <div class="download-row">
                <span class="download-ic" v-html="icon('doc')"></span>
                <div>
                  <strong>{{ store.L(d, 'name') }}</strong>
                  <small class="muted">{{ store.t('courseDownloads') }}</small>
                </div>
              </div>
              <el-tag size="small" type="primary" effect="plain">{{ d.type }}</el-tag>
            </div>
          </div>
        </section>
      </div>

      <el-dialog v-model="gpaVisible" :title="store.t('gpaCalculator')" width="540px" class="gpa-dialog">
        <div class="gpa-preview">
          <span>{{ store.t('semesterGpa') }}</span>
          <strong>{{ previewGpa == null ? '—' : previewGpa.toFixed(2) }}</strong>
          <small>/ 4.00</small>
        </div>
        <div class="gpa-rows">
          <div class="gpa-row" v-for="c in SEED.courses" :key="c.code">
            <div class="gpa-row-info">
              <strong>{{ store.L(c, 'name') }}</strong>
              <small>{{ c.code }} · {{ c.credits }} {{ store.t('credits') }}</small>
            </div>
            <el-select v-model="grades[c.code]" clearable placeholder="—" style="width:112px">
              <el-option v-for="g in GPA_GRADES" :key="g" :label="g + ' · ' + GPA_POINTS[g].toFixed(1)" :value="g" />
            </el-select>
          </div>
        </div>
        <template #footer>
          <el-button @click="resetGrades">{{ store.t('reset') }}</el-button>
          <el-button @click="gpaVisible = false">{{ store.t('adminCancel') }}</el-button>
          <el-button type="primary" @click="saveGrades">{{ store.t('adminSave') }}</el-button>
        </template>
      </el-dialog>
    </div>`,
};
