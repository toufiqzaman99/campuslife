/* ============================================================
 * CampusEase — application entry
 * ------------------------------------------------------------
 * Creates the Vue app, installs Pinia + Element Plus, registers
 * views, adds scroll-reveal (v-reveal directive), GSAP page
 * transitions, and registers the service worker (PWA).
 * ============================================================ */
const { createApp, computed, watch, ref, nextTick, onMounted, onUnmounted } = Vue;

const VIEWS = {
  home: 'HomeView',
  enrollment: 'EnrollmentView',
  campus: 'CampusLifeView',
  events: 'EventsView',
  faq: 'FaqView',
  academic: 'AcademicView',
  profile: 'ProfileView',
  auth: 'AuthView',
  admin: 'AdminView',
};

const TITLES = {
  home: 'navHome', enrollment: 'navEnrollment', campus: 'navCampus',
  events: 'navEvents', faq: 'navFaq', academic: 'navAcademic',
  profile: 'navProfile', admin: 'navAdmin', auth: 'login',
};

const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const AppRoot = {
  name: 'AppRoot',
  setup() {
    const store = useAppStore();
    const progress = ref(0);
    const showTop = ref(false);
    const currentView = computed(() => {
      if (!store.isLoggedIn) return 'AuthView';
      if (store.route === 'auth') return 'HomeView';
      if (store.route === 'admin' && !store.isAdmin) return 'HomeView';
      return VIEWS[store.route] || 'HomeView';
    });

    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      progress.value = max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0;
      showTop.value = doc.scrollTop > 620;
    }

    function toTop() {
      window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
    }

    onMounted(() => {
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      document.title = store.t(TITLES[store.route] || 'navHome') + ' · CampusEase';
    });
    onUnmounted(() => window.removeEventListener('scroll', onScroll));

    watch(() => store.lang, () => {
      document.title = store.t(TITLES[store.route] || 'navHome') + ' · CampusEase';
    });

    /* Page transition + scroll reset + document title on route change */
    watch(() => store.route, () => {
      window.scrollTo(0, 0);
      document.title = store.t(TITLES[store.route] || 'navHome') + ' · CampusEase';
      nextTick(() => {
        if (REDUCED || !window.gsap) return;
        const page = document.querySelector('.page > *');
        if (page) {
          gsap.fromTo(page, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' });
        }
      });
    });

    return { currentView, store, progress, showTop, toTop, icon };
  },
  template: `
    <el-config-provider :locale="store.localeObj">
      <a class="skip-link" href="#main-content">{{ store.t('skipToContent') }}</a>
      <div class="scroll-progress" :style="{ transform: 'scaleX(' + (progress / 100) + ')' }" aria-hidden="true"></div>
      <app-navbar></app-navbar>
      <main class="page" id="main-content">
        <component :is="currentView" :key="store.route"></component>
      </main>
      <div class="back-top-wrap">
        <button v-show="showTop" class="back-top" @click="toTop" :aria-label="store.t('backToTop')">
          <span v-html="icon('up')"></span>
        </button>
      </div>
      <app-footer></app-footer>
      <command-palette></command-palette>
    </el-config-provider>`,
};

const app = createApp({ components: { AppRoot }, template: '<app-root></app-root>' });

const pinia = Pinia.createPinia();
app.use(pinia);
app.use(ElementPlus);

/* Expose the hash-router helper to every template, so links written as
   @click="go('route')" work in Vue 3's render context. */
app.config.globalProperties.go = go;

/* v-reveal: fade-up on scroll (stagger via binding value = ms delay) */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.1 });

app.directive('reveal', {
  mounted(el, binding) {
    if (REDUCED) { el.classList.add('in'); return; }
    el.classList.add('reveal');
    if (binding.value) el.style.transitionDelay = binding.value + 'ms';
    io.observe(el);
  },
});

// register all view components
if (window.VueComponents) {
  Object.entries(window.VueComponents).forEach(([name, def]) => app.component(name, def));
}

/* Show a visible error instead of a blank page if boot fails */
function showError(err) {
  const box = document.getElementById('app-error');
  const detail = document.getElementById('app-error-detail');
  if (box && detail) {
    detail.textContent = (err && err.message) || String(err);
    box.hidden = false;
  }
}

// initialise the store, then mount
try {
  if (typeof Pinia === 'undefined' || typeof Vue === 'undefined') {
    throw new Error('Libraries failed to load — please hard-refresh with Ctrl+Shift+R.');
  }
  const store = useAppStore();
  store.init()
    .then(() => { app.mount('#app'); })
    .catch(showError);
} catch (err) {
  showError(err);
}

// PWA: register the service worker for offline caching (localhost / https)
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.warn('[CampusEase] SW registration:', err));
  });
}
