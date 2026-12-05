/* ============================================================
 * CampusEase — enrollment guidance
 * Grouped document checklist, visa guide, deadline reminders
 * with summaries, priority flags and deletion.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;
var ElMessageBox = ElementPlus.ElMessageBox;

window.VueComponents.EnrollmentView = {
  name: 'EnrollmentView',
  setup() {
    const store = useAppStore();
    const addVisible = Vue.ref(false);
    const dlForm = Vue.reactive({ title_en: '', title_zh: '', due: '', priority: true });

    const doneCount = Vue.computed(() =>
      Object.values(store.checklistDone).filter(Boolean).length);
    const progress = Vue.computed(() =>
      Math.round((doneCount.value / SEED.checklist.length) * 100));

    const GROUP_DEFS = [
      { key: 'identity', labelKey: 'groupIdentity', icon: 'user', cls: 'ic-blue' },
      { key: 'health', labelKey: 'groupHealth', icon: 'shield', cls: 'ic-green' },
      { key: 'fee', labelKey: 'groupFee', icon: 'doc', cls: 'ic-bronze' },
      { key: 'life', labelKey: 'groupLife', icon: 'home', cls: 'ic-gold' },
    ];
    const groups = Vue.computed(() => GROUP_DEFS.map(g => {
      const items = SEED.checklist.filter(item => item.group === g.key);
      const done = items.filter(item => store.checklistDone[item.id]).length;
      return {
        ...g,
        label: store.t(g.labelKey),
        items,
        done,
        pct: items.length ? Math.round((done / items.length) * 100) : 0,
      };
    }));

    const deadlines = Vue.computed(() =>
      (store.deadlines || []).map(d => ({
        ...d,
        days: daysUntilDate(d.due),
      })).sort((a, b) => (a.done - b.done) || (a.days - b.days)));

    const summary = Vue.computed(() => {
      const list = deadlines.value;
      return {
        overdue: list.filter(d => !d.done && d.days < 0).length,
        week: list.filter(d => !d.done && d.days >= 0 && d.days <= 7).length,
        active: list.filter(d => !d.done).length,
        done: list.filter(d => d.done).length,
      };
    });

    function dayTag(d) {
      if (d.done) return { type: 'info', text: '✓' };
      if (d.days < 0) return { type: 'danger', text: store.t('overdue') };
      if (d.days === 0) return { type: 'danger', text: store.t('today') };
      return { type: d.days <= 14 ? 'warning' : 'success', text: d.days + ' ' + store.t('daysLeft') };
    }

    async function saveDeadline() {
      if (!dlForm.title_en.trim() || !dlForm.due) {
        ElMessage.warning(store.lang === 'zh' ? '请填写名称和日期' : 'Title + date required');
        return;
      }
      await store.addDeadline({ ...dlForm });
      addVisible.value = false;
      dlForm.title_en = ''; dlForm.title_zh = ''; dlForm.due = '';
      ElMessage.success('OK');
    }

    async function removeDeadline(d) {
      try {
        await ElMessageBox.confirm(store.t('confirmDeleteDeadline'), store.t('adminDelete'), { type: 'warning' });
        await store.removeDeadline(d.id);
        ElMessage.success('OK');
      } catch { /* cancelled */ }
    }

    async function resetChecklist() {
      try {
        await ElMessageBox.confirm(store.t('confirmResetChecklist'), store.t('resetChecklist'), { type: 'warning' });
        for (const item of SEED.checklist) {
          if (store.checklistDone[item.id]) await store.toggleChecklist(item.id);
        }
        ElMessage.success('OK');
      } catch { /* cancelled */ }
    }

    return {
      store, SEED, icon, addVisible, dlForm, doneCount, progress, groups,
      deadlines, summary, dayTag, saveDeadline, removeDeadline, resetChecklist,
    };
  },
  template: `
    <div class="container">
      <section v-reveal>
        <h2 class="section-title">
          <span class="title-icon" v-html="icon('clipboard')"></span>{{ store.t('docChecklist') }}
          <span class="sub">· {{ doneCount }}/{{ SEED.checklist.length }}</span>
        </h2>

        <div class="card checklist-hero">
          <div class="checklist-progress">
            <div class="checklist-progress-top">
              <div>
                <span class="panel-kicker">{{ store.t('checklist') }}</span>
                <h3>{{ doneCount === SEED.checklist.length ? store.t('allDocsReady') : store.t('docProgress') }}</h3>
              </div>
              <strong class="checklist-pct">{{ progress }}%</strong>
            </div>
            <el-progress :percentage="progress" :stroke-width="14" :text-inside="false" :show-text="false" />
            <div class="checklist-progress-foot">
              <span class="muted">{{ doneCount }}/{{ SEED.checklist.length }} {{ store.t('complete') }}</span>
              <el-button size="small" text type="primary" :disabled="!doneCount" @click="resetChecklist">
                <span class="btn-ic" v-html="icon('refresh')"></span>{{ store.t('resetChecklist') }}
              </el-button>
            </div>
          </div>
          <div class="mini-stats">
            <div class="mini-stat"><strong>{{ summary.active }}</strong><small>{{ store.t('myDeadlines') }}</small></div>
            <div class="mini-stat warn"><strong>{{ summary.overdue }}</strong><small>{{ store.t('summaryOverdue') }}</small></div>
            <div class="mini-stat"><strong>{{ summary.week }}</strong><small>{{ store.t('summaryThisWeek') }}</small></div>
            <div class="mini-stat ok"><strong>{{ summary.done }}</strong><small>{{ store.t('summaryDone') }}</small></div>
          </div>
        </div>

        <div class="doc-groups">
          <div v-for="g in groups" :key="g.key" class="card doc-group">
            <div class="doc-group-head">
              <span class="dash-ic" :class="g.cls" v-html="icon(g.icon)"></span>
              <div class="doc-group-title">
                <h3>{{ g.label }}</h3>
                <small>{{ g.done }}/{{ g.items.length }}</small>
              </div>
              <strong class="doc-group-pct">{{ g.pct }}%</strong>
            </div>
            <el-progress :percentage="g.pct" :show-text="false" :stroke-width="6" />
            <div class="doc-items">
              <el-checkbox v-for="item in g.items" :key="item.id"
                           :model-value="!!store.checklistDone[item.id]"
                           @change="store.toggleChecklist(item.id)">
                <span :class="{ 'doc-done': store.checklistDone[item.id] }">{{ store.L(item, 'label') }}</span>
              </el-checkbox>
            </div>
          </div>
        </div>
      </section>

      <div class="grid-2" style="margin-top:22px">
        <section v-reveal>
          <h2 class="section-title"><span class="title-icon" v-html="icon('shield')"></span>{{ store.t('visaGuide') }}</h2>
          <div class="card">
            <el-steps direction="vertical" :active="99" finish-status="process">
              <el-step v-for="(s, i) in SEED.visaGuide" :key="i"
                       :title="store.L(s, 'title')"
                       :description="store.L(s, 'detail')" />
            </el-steps>
          </div>
        </section>

        <section v-reveal>
          <h2 class="section-title">
            <span class="title-icon" v-html="icon('clock')"></span>{{ store.t('myDeadlines') }}
            <el-button size="small" type="primary" style="margin-left:auto" @click="addVisible = true">+ {{ store.t('addDeadline') }}</el-button>
          </h2>
          <div class="card">
            <div v-for="d in deadlines" :key="d.id" class="deadline-row">
              <div class="deadline-main">
                <el-tag :type="dayTag(d).type" size="small" effect="dark">{{ dayTag(d).text }}</el-tag>
                <div>
                  <strong>{{ store.L(d, 'title') }}</strong>
                  <small class="muted">{{ d.due }}</small>
                </div>
              </div>
              <div class="deadline-actions">
                <el-button size="small" text type="primary" @click="store.toggleDeadline(d.id)">
                  {{ d.done ? store.t('markUndone') : store.t('markDone') }}
                </el-button>
                <el-button size="small" text type="danger" :aria-label="store.t('adminDelete')" @click="removeDeadline(d)">
                  <span class="btn-ic" v-html="icon('trash')"></span>
                </el-button>
              </div>
            </div>
            <el-empty v-if="!deadlines.length" :description="store.t('noDeadlines')" :image-size="50" />
          </div>
        </section>
      </div>

      <el-dialog v-model="addVisible" :title="store.t('addDeadline')" width="440px">
        <el-form label-position="top">
          <el-form-item :label="store.t('deadlineTitleEn')">
            <el-input v-model="dlForm.title_en" placeholder="Visa extension" />
          </el-form-item>
          <el-form-item :label="store.t('deadlineTitleZh')">
            <el-input v-model="dlForm.title_zh" placeholder="签证延期" />
          </el-form-item>
          <el-form-item :label="store.t('deadlineDate')">
            <el-date-picker v-model="dlForm.due" type="date" value-format="YYYY-MM-DD" style="width:100%" />
          </el-form-item>
          <el-form-item :label="store.t('priorityHigh')">
            <el-switch v-model="dlForm.priority" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="addVisible = false">{{ store.t('adminCancel') }}</el-button>
          <el-button type="primary" @click="saveDeadline">{{ store.t('adminSave') }}</el-button>
        </template>
      </el-dialog>
    </div>`,
};
