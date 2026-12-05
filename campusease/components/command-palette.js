/* ============================================================
 * CampusEase — global command palette (Ctrl / ⌘ + K)
 * ------------------------------------------------------------
 * One search box over pages, FAQ answers, events and campus
 * places, plus quick actions (theme, language, notifications).
 * Full keyboard support: ↑ ↓ to move, Enter to open, Esc close.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

window.VueComponents.CommandPalette = {
  name: 'CommandPalette',
  setup() {
    const store = useAppStore();
    const visible = Vue.ref(false);
    const query = Vue.ref('');
    const active = Vue.ref(0);
    const loading = Vue.ref(false);
    const nativeInput = Vue.ref(null);
    const data = Vue.reactive({ faq: [], events: [], pois: [] });
    let loaded = false;

    const PAGES = [
      { key: 'home', icon: 'home', nav: 'navHome' },
      { key: 'enrollment', icon: 'clipboard', nav: 'navEnrollment' },
      { key: 'campus', icon: 'pin', nav: 'navCampus' },
      { key: 'events', icon: 'bell', nav: 'navEvents' },
      { key: 'faq', icon: 'chat', nav: 'navFaq' },
      { key: 'academic', icon: 'cap', nav: 'navAcademic' },
      { key: 'profile', icon: 'user', nav: 'navProfile' },
    ];

    const q = Vue.computed(() => query.value.trim().toLowerCase());
    const norm = s => String(s || '').toLowerCase();
    const has = hay => norm(hay).includes(q.value);
    const anyHas = fields => fields.some(f => norm(f).includes(q.value));

    async function loadData() {
      if (loaded) return;
      loading.value = true;
      try {
        const [faq, events, pois] = await Promise.all([
          DB.list('faq'), DB.list('events'), DB.list('pois'),
        ]);
        data.faq = faq; data.events = events; data.pois = pois;
        loaded = true;
      } finally {
        loading.value = false;
      }
    }

    function close() { visible.value = false; }

    const actions = Vue.computed(() => {
      const list = [
        {
          id: 'act:theme', icon: store.isDark ? 'sun' : 'moon',
          title: store.t('actionToggleTheme'), sub: store.t('quickActions'),
          run: () => store.toggleTheme(),
        },
        {
          id: 'act:lang', icon: 'globe',
          title: store.t('actionToggleLang'), sub: store.lang === 'zh' ? 'English' : '中文',
          run: () => store.toggleLang(),
        },
      ];
      if (store.isLoggedIn) {
        list.push({
          id: 'act:notif', icon: 'bell',
          title: store.t('actionNotifications'), sub: store.t('notifications'),
          run: () => window.dispatchEvent(new CustomEvent('ce-open-notif')),
        });
        list.push({
          id: 'act:profile', icon: 'user',
          title: store.t('actionProfile'), sub: store.t('navProfile'),
          run: () => go('profile'),
        });
      }
      return list;
    });

    const pages = Vue.computed(() => {
      const defs = PAGES.slice();
      if (store.isAdmin) defs.push({ key: 'admin', icon: 'gear', nav: 'navAdmin' });
      return defs.map(p => ({
        id: 'page:' + p.key,
        icon: p.icon,
        title: store.t(p.nav),
        sub: p.key === 'home' ? 'CampusEase' : '',
        terms: [I18N.en[p.nav], I18N.zh[p.nav], p.key],
        run: () => go(p.key),
      }));
    });

    const faqItems = Vue.computed(() => data.faq.map(e => ({
      id: 'faq:' + e.id,
      icon: 'chat',
      title: store.L(e, 'question'),
      sub: store.L(e, 'answer').slice(0, 92) + '…',
      terms: [e.question_en, e.question_zh, e.answer_en, e.answer_zh, (e.keywords || []).join(' ')],
      run: () => {
        store.pendingFaqAsk = store.L(e, 'question');
        go('faq');
      },
    })));

    const eventItems = Vue.computed(() => data.events.map(e => ({
      id: 'ev:' + e.id,
      icon: 'calendar',
      title: store.L(e, 'title'),
      sub: e.date + (e.category ? ' · ' + e.category : ''),
      terms: [e.title_en, e.title_zh, e.content_en, e.content_zh, e.category, (e.tags || []).join(' ')],
      run: () => {
        store.pendingEventId = e.id;
        go('events');
      },
    })));

    const placeItems = Vue.computed(() => data.pois.map(p => ({
      id: 'poi:' + p.id,
      icon: 'pin',
      title: store.L(p, 'name'),
      sub: store.L(p, 'desc'),
      terms: [p.name_en, p.name_zh, p.desc_en, p.desc_zh, p.cat],
      run: () => {
        store.pendingPoiId = p.id;
        go('campus');
      },
    })));

    function filterItems(list) {
      if (!q.value) return list;
      return list.filter(it => anyHas(it.terms || [it.title]));
    }

    const groups = Vue.computed(() => {
      const raw = [];
      const actionList = q.value
        ? actions.value.filter(a => anyHas([a.title, a.sub]))
        : actions.value;
      raw.push({ key: 'actions', label: store.t('searchActions'), items: actionList.slice(0, 5) });
      raw.push({ key: 'pages', label: store.t('searchPages'), items: filterItems(pages.value).slice(0, 8) });
      if (q.value) {
        raw.push({ key: 'faq', label: store.t('searchFaq'), items: filterItems(faqItems.value).slice(0, 5) });
        raw.push({ key: 'events', label: store.t('searchEvents'), items: filterItems(eventItems.value).slice(0, 4) });
        raw.push({ key: 'places', label: store.t('searchPlaces'), items: filterItems(placeItems.value).slice(0, 4) });
      }
      let i = 0;
      return raw
        .map(g => ({ ...g, items: g.items.map(it => ({ ...it, _i: i++ })) }))
        .filter(g => g.items.length);
    });

    const flat = Vue.computed(() => groups.value.flatMap(g => g.items));
    const activeItem = Vue.computed(() => flat.value[active.value]);

    Vue.watch(query, () => { active.value = 0; });

    function move(delta) {
      const n = flat.value.length;
      if (!n) return;
      active.value = (active.value + delta + n) % n;
      Vue.nextTick(() => {
        const el = document.querySelector('.cmd-item.active');
        if (el) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function run(item) {
      if (!item) return;
      close();
      try { item.run(); } catch (e) { console.warn('[CampusEase] command failed', e); }
    }

    function onKeydown(e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); run(activeItem.value); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    }

    function focusInput() {
      Vue.nextTick(() => {
        const el = nativeInput.value;
        if (el && el.focus) el.focus();
      });
    }

    function open() {
      loadData();
      query.value = '';
      active.value = 0;
      visible.value = true;
      setTimeout(focusInput, 70);
    }

    function onGlobalKey(e) {
      if ((e.metaKey || e.ctrlKey) && String(e.key).toLowerCase() === 'k') {
        e.preventDefault();
        if (visible.value) close(); else open();
      }
    }

    Vue.onMounted(() => {
      window.addEventListener('keydown', onGlobalKey);
      window.addEventListener('ce-open-search', open);
    });
    Vue.onUnmounted(() => {
      window.removeEventListener('keydown', onGlobalKey);
      window.removeEventListener('ce-open-search', open);
    });

    function escapeHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
      }[c]));
    }

    function highlight(text) {
      const safe = escapeHtml(text);
      if (!q.value) return safe;
      try {
        const re = new RegExp('(' + q.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        return safe.replace(re, '<mark>$1</mark>');
      } catch { return safe; }
    }

    return {
      store, icon, visible, query, active, loading, nativeInput, groups, flat,
      highlight, onKeydown, run, close, move,
    };
  },
  template: `
    <el-dialog v-model="visible" class="cmd-palette" width="640px" top="9vh"
               :show-close="false" append-to-body :close-on-click-modal="true">
      <template #header>
        <div class="cmd-search-row">
          <span class="cmd-search-ic" v-html="icon('search')"></span>
          <input ref="nativeInput" v-model="query" class="cmd-input" type="text"
                 :placeholder="store.t('searchPlaceholder')" :aria-label="store.t('searchPlaceholder')"
                 @keydown="onKeydown"
                 role="combobox" aria-controls="cmd-results" :aria-expanded="true"
                 aria-autocomplete="list" />
          <kbd class="kbd">Esc</kbd>
        </div>
      </template>

      <div class="cmd-results" id="cmd-results" role="listbox">
        <div v-if="loading" class="cmd-empty"><span class="spinner"></span></div>
        <template v-else>
          <div v-for="g in groups" :key="g.key" class="cmd-group">
            <div class="cmd-group-label">{{ g.label }}</div>
            <button v-for="it in g.items" :key="it.id" class="cmd-item"
                    :class="{ active: it._i === active }" role="option"
                    :aria-selected="it._i === active"
                    @click="run(it)" @mousemove="active = it._i">
              <span class="cmd-item-ic" v-html="icon(it.icon)"></span>
              <span class="cmd-item-text">
                <strong v-html="highlight(it.title)"></strong>
                <small v-if="it.sub">{{ it.sub }}</small>
              </span>
              <span class="cmd-item-kind">{{ g.label }}</span>
              <span class="cmd-enter" v-html="icon('arrow')"></span>
            </button>
          </div>
          <div v-if="!flat.length" class="cmd-empty">
            <span class="empty-ic" v-html="icon('search')"></span>
            <p>{{ store.t('searchNoResults') }}</p>
          </div>
        </template>
      </div>

      <div class="cmd-footer">
        <span class="cmd-hint"><kbd>↑</kbd><kbd>↓</kbd> {{ store.t('searchHint') }}</span>
        <span class="cmd-brand">CampusEase</span>
      </div>
    </el-dialog>`,
};
