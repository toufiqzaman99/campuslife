/* ============================================================
 * CampusEase — profile & settings
 * Account card, appearance, language, notification preferences,
 * interests and a personal snapshot with academic progress.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;

window.VueComponents.ProfileView = {
  name: 'ProfileView',
  setup() {
    const store = useAppStore();
    const saving = Vue.ref(false);
    const picked = Vue.ref([...store.interests]);
    const prefs = Vue.reactive({ ...store.notifPrefs });

    const user = Vue.computed(() => store.user || {});
    const initial = Vue.computed(() =>
      (user.value.name || user.value.email || '?').slice(0, 1).toUpperCase());

    const checklistTotal = SEED.checklist.length;
    const doneCount = Vue.computed(() =>
      Object.values(store.checklistDone).filter(Boolean).length);
    const checklistPct = Vue.computed(() =>
      Math.round((doneCount.value / checklistTotal) * 100));

    const activeDeadlines = Vue.computed(() =>
      store.deadlines.filter(d => !d.done).length);
    const savedCount = Vue.computed(() => store.savedEvents.length);
    const gpa = Vue.computed(() => computeGpa(store.grades, SEED.courses));

    function togglePick(key) {
      picked.value = picked.value.includes(key)
        ? picked.value.filter(k => k !== key)
        : [...picked.value, key];
    }

    async function savePrefs() {
      saving.value = true;
      try {
        await store.saveNotifPrefs({ ...prefs });
        await store.saveInterests(picked.value);
        window.dispatchEvent(new CustomEvent('ce-refresh-notif'));
        ElMessage.success(store.t('savedOk'));
      } finally {
        saving.value = false;
      }
    }

    return {
      store, SEED, icon, saving, picked, prefs, user, initial,
      checklistTotal, doneCount, checklistPct, activeDeadlines, savedCount, gpa,
      togglePick, savePrefs,
    };
  },
  template: `
    <div class="container">
      <section v-reveal>
        <h2 class="section-title">
          <span class="title-icon" v-html="icon('user')"></span>{{ store.t('profileTitle') }}
          <span class="sub">· {{ store.t('profileSubtitle') }}</span>
        </h2>

        <div class="card profile-hero">
          <div class="profile-hero-glow"></div>
          <div class="profile-id">
            <el-avatar :size="78" class="profile-avatar">{{ initial }}</el-avatar>
            <div class="profile-id-text">
              <span class="panel-kicker">{{ store.t('account') }}</span>
              <h2>{{ user.name || user.email }}</h2>
              <p>{{ user.email }}</p>
            </div>
            <el-tag class="profile-role" :type="store.isAdmin ? 'warning' : 'primary'" effect="dark" round>
              {{ store.t(store.isAdmin ? 'administrator' : 'student') }}
            </el-tag>
          </div>
          <div class="profile-hero-actions">
            <el-button plain @click="go('academic')">
              <span class="btn-ic" v-html="icon('cap')"></span>{{ store.t('navAcademic') }}
            </el-button>
            <el-button plain type="danger" @click="store.signOut()">{{ store.t('logout') }}</el-button>
          </div>
        </div>

        <div class="profile-stats">
          <div class="card stat-tile" @click="go('enrollment')">
            <span class="stat-tile-ic" v-html="icon('clipboard')"></span>
            <strong>{{ checklistPct }}%</strong>
            <small>{{ store.t('checklist') }}</small>
          </div>
          <div class="card stat-tile" @click="go('enrollment')">
            <span class="stat-tile-ic" v-html="icon('clock')"></span>
            <strong>{{ activeDeadlines }}</strong>
            <small>{{ store.t('myDeadlines') }}</small>
          </div>
          <div class="card stat-tile" @click="go('events')">
            <span class="stat-tile-ic" v-html="icon('star')"></span>
            <strong>{{ savedCount }}</strong>
            <small>{{ store.t('savedEvents') }}</small>
          </div>
          <div class="card stat-tile" @click="go('academic')">
            <span class="stat-tile-ic" v-html="icon('cap')"></span>
            <strong>{{ gpa == null ? '—' : gpa.toFixed(2) }}</strong>
            <small>{{ store.t('myGpa') }}</small>
          </div>
        </div>
      </section>

      <div class="grid-2 profile-grid" style="margin-top:18px">
        <section v-reveal>
          <h2 class="section-title"><span class="title-icon" v-html="icon('sparkle')"></span>{{ store.t('preferences') }}</h2>
          <div class="card pref-card">
            <div class="pref-block">
              <div class="pref-label-row">
                <strong>{{ store.t('appearance') }}</strong>
                <small class="muted">{{ store.t('themeLight') }} / {{ store.t('themeDark') }}</small>
              </div>
              <div class="theme-options">
                <button class="theme-option" :class="{ active: !store.isDark }" @click="store.setTheme('light')">
                  <span class="theme-swatch swatch-light">
                    <i class="sw-line"></i><i class="sw-card"></i><i class="sw-card s2"></i>
                  </span>
                  <span class="theme-name">
                    <span class="footer-chip-ic" v-html="icon('sun')"></span>{{ store.t('themeLight') }}
                  </span>
                </button>
                <button class="theme-option" :class="{ active: store.isDark }" @click="store.setTheme('dark')">
                  <span class="theme-swatch swatch-dark">
                    <i class="sw-line"></i><i class="sw-card"></i><i class="sw-card s2"></i>
                  </span>
                  <span class="theme-name">
                    <span class="footer-chip-ic" v-html="icon('moon')"></span>{{ store.t('themeDark') }}
                  </span>
                </button>
              </div>
            </div>

            <div class="pref-block">
              <div class="pref-label-row">
                <strong>{{ store.t('language') }}</strong>
                <small class="muted">EN / 中文</small>
              </div>
              <div class="seg-control">
                <button :class="{ active: store.lang === 'en' }" @click="store.setLang('en')">English</button>
                <button :class="{ active: store.lang === 'zh' }" @click="store.setLang('zh')">中文</button>
              </div>
            </div>

            <div class="pref-block">
              <div class="pref-label-row">
                <strong>{{ store.t('notificationPrefs') }}</strong>
              </div>
              <div class="pref-row">
                <div>
                  <strong>{{ store.t('notifDeadlines') }}</strong>
                  <small>{{ store.t('notifDeadlinesHint') }}</small>
                </div>
                <el-switch v-model="prefs.deadline" />
              </div>
              <div class="pref-row">
                <div>
                  <strong>{{ store.t('notifEvents') }}</strong>
                  <small>{{ store.t('notifEventsHint') }}</small>
                </div>
                <el-switch v-model="prefs.event" />
              </div>
              <div class="pref-row">
                <div>
                  <strong>{{ store.t('notifAnnouncements') }}</strong>
                  <small>{{ store.t('notifAnnouncementsHint') }}</small>
                </div>
                <el-switch v-model="prefs.announcement" />
              </div>
            </div>

            <div class="pref-block">
              <div class="pref-label-row">
                <strong>{{ store.t('interests') }}</strong>
                <small class="muted">{{ store.t('recommendationHint') }}</small>
              </div>
              <div class="interest-chips">
                <button v-for="o in SEED.interestOptions" :key="o.key"
                        class="interest-chip" :class="{ active: picked.includes(o.key) }"
                        @click="togglePick(o.key)">
                  <span class="chip-check" v-html="icon('check')"></span>{{ store.L(o, 'label') }}
                </button>
              </div>
            </div>

            <el-button type="primary" class="full" :loading="saving" @click="savePrefs">
              {{ store.t('saveChanges') }}
            </el-button>
          </div>
        </section>

        <div>
          <section v-reveal>
            <h2 class="section-title"><span class="title-icon" v-html="icon('clipboard')"></span>{{ store.t('snapshot') }}</h2>
            <div class="card snapshot-card">
              <div class="snapshot-row">
                <div class="snapshot-label">
                  <span class="footer-chip-ic" v-html="icon('check')"></span>
                  <div>
                    <strong>{{ store.t('docChecklist') }}</strong>
                    <small>{{ doneCount }}/{{ checklistTotal }} {{ store.t('complete') }}</small>
                  </div>
                </div>
                <el-progress :percentage="checklistPct" :stroke-width="9" :show-text="false" style="width:38%" />
                <strong class="snapshot-num">{{ checklistPct }}%</strong>
              </div>
              <div class="snapshot-row">
                <div class="snapshot-label">
                  <span class="footer-chip-ic" v-html="icon('clock')"></span>
                  <div>
                    <strong>{{ store.t('upcomingDeadlines') }}</strong>
                    <small>{{ activeDeadlines }} {{ store.lang === 'zh' ? '项待办' : 'open items' }}</small>
                  </div>
                </div>
                <el-button text size="small" type="primary" @click="go('enrollment')">{{ store.t('viewAll') }}</el-button>
              </div>
              <div class="snapshot-row">
                <div class="snapshot-label">
                  <span class="footer-chip-ic" v-html="icon('star')"></span>
                  <div>
                    <strong>{{ store.t('savedEvents') }}</strong>
                    <small>{{ savedCount }} {{ store.lang === 'zh' ? '个活动' : (savedCount === 1 ? 'event' : 'events') }}</small>
                  </div>
                </div>
                <el-button text size="small" type="primary" @click="go('events')">{{ store.t('viewAll') }}</el-button>
              </div>
              <div class="snapshot-row">
                <div class="snapshot-label">
                  <span class="footer-chip-ic" v-html="icon('cap')"></span>
                  <div>
                    <strong>{{ store.t('myGpa') }}</strong>
                    <small>{{ SEED.courses.length }} {{ store.lang === 'zh' ? '门课程' : 'courses' }}</small>
                  </div>
                </div>
                <strong class="snapshot-num">{{ gpa == null ? store.t('notSet') : gpa.toFixed(2) }}</strong>
              </div>
            </div>
          </section>

          <section v-reveal style="margin-top:18px">
            <h2 class="section-title"><span class="title-icon" v-html="icon('user')"></span>{{ store.t('account') }}</h2>
            <div class="card account-card">
              <div class="account-row">
                <span>{{ store.t('authName') }}</span>
                <strong>{{ user.name || '—' }}</strong>
              </div>
              <div class="account-row">
                <span>{{ store.t('authEmail') }}</span>
                <strong>{{ user.email }}</strong>
              </div>
              <div class="account-row">
                <span>{{ store.t('memberRole') }}</span>
                <el-tag size="small" :type="store.isAdmin ? 'warning' : 'primary'">
                  {{ store.t(store.isAdmin ? 'administrator' : 'student') }}
                </el-tag>
              </div>
              <el-button plain type="danger" class="full" style="margin-top:12px" @click="store.signOut()">
                {{ store.t('logout') }}
              </el-button>
            </div>
          </section>
        </div>
      </div>
    </div>`,
};
