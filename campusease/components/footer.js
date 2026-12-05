/* ============================================================
 * CampusEase — site footer
 * Rich navigation, contact details, live connection status,
 * PWA install prompt, theme and language controls.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

window.VueComponents.AppFooter = {
  name: 'AppFooter',
  setup() {
    const store = useAppStore();
    const online = Vue.ref(typeof navigator.onLine === 'boolean' ? navigator.onLine : true);
    const canInstall = Vue.ref(false);
    const installed = Vue.ref(
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true);
    let deferredPrompt = null;

    function onPrompt(e) {
      e.preventDefault();
      deferredPrompt = e;
      canInstall.value = true;
    }
    function onInstalled() {
      installed.value = true;
      canInstall.value = false;
      deferredPrompt = null;
    }
    function onOnline() { online.value = true; }
    function onOffline() { online.value = false; }

    async function install() {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch { /* dismissed */ }
      deferredPrompt = null;
      canInstall.value = false;
    }

    Vue.onMounted(() => {
      window.addEventListener('beforeinstallprompt', onPrompt);
      window.addEventListener('appinstalled', onInstalled);
      window.addEventListener('online', onOnline);
      window.addEventListener('offline', onOffline);
    });
    Vue.onUnmounted(() => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    });

    return { store, icon, online, canInstall, installed, install };
  },
  template: `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <span class="brand-badge">CE</span>
              <div class="brand-text">
                <strong>{{ store.t('appName') }}</strong>
                <small>{{ store.t('appSlogan') }}</small>
              </div>
            </div>
            <p class="footer-about">{{ store.t('footerAbout') }}</p>
            <div class="footer-chips">
              <span class="status-pill" :class="online ? 'on' : 'off'">
                <i></i>{{ online ? store.t('onlineStatus') : store.t('offlineStatus') }}
              </span>
              <span class="footer-chip">
                <span class="footer-chip-ic" v-html="icon('check')"></span>{{ store.t('offlineReady') }}
              </span>
            </div>
          </div>

          <div class="footer-col">
            <h4>{{ store.t('footerExplore') }}</h4>
            <a @click="go('home')">{{ store.t('navHome') }}</a>
            <a @click="go('campus')">{{ store.t('navCampus') }}</a>
            <a @click="go('events')">{{ store.t('navEvents') }}</a>
            <a @click="go('academic')">{{ store.t('navAcademic') }}</a>
          </div>

          <div class="footer-col">
            <h4>{{ store.t('footerSupport') }}</h4>
            <a @click="go('faq')">{{ store.t('navFaq') }}</a>
            <a @click="go('enrollment')">{{ store.t('navEnrollment') }}</a>
            <a @click="go('profile')">{{ store.t('navProfile') }}</a>
            <a @click="go('admin')" v-if="store.isAdmin">{{ store.t('navAdmin') }}</a>
          </div>

          <div class="footer-col footer-contact">
            <h4>{{ store.t('footerContactTitle') }}</h4>
            <p class="footer-contact-title">{{ store.lang === 'zh' ? '国际学生办公室' : 'International Student Office' }}</p>
            <p>{{ store.lang === 'zh' ? '1号楼 208室' : 'Building 1, Room 208' }}</p>
            <a href="mailto:iso@tzc.edu.cn">iso@tzc.edu.cn</a>
            <p>{{ store.lang === 'zh' ? '周一至周五 8:30–16:30' : 'Mon–Fri 8:30–16:30' }}</p>
          </div>
        </div>

        <div class="footer-bottom">
          <span class="footer-copy">{{ store.t('footerRights') }}</span>
          <div class="footer-actions">
            <button v-if="canInstall && !installed" class="install-btn" @click="install">
              <span class="footer-chip-ic" v-html="icon('download')"></span>{{ store.t('installApp') }}
            </button>
            <el-tooltip :content="store.t('toggleTheme')" placement="top" :show-after="300">
              <button class="footer-icon-btn" @click="store.toggleTheme()"
                      :aria-label="store.t('toggleTheme')">
                <span v-html="icon(store.isDark ? 'sun' : 'moon')"></span>
              </button>
            </el-tooltip>
            <button class="footer-lang" @click="store.toggleLang()">
              {{ store.lang === 'zh' ? 'English' : '中文' }}
            </button>
          </div>
        </div>
      </div>
    </footer>`,
};
