/* ============================================================
 * CampusEase — Pinia store (global state)
 * ------------------------------------------------------------
 * Language, session, profile data (deadlines, checklist,
 * interests) and locale wiring for Element Plus.
 * ============================================================ */
const useAppStore = Pinia.defineStore('app', {
  state: () => ({
    lang: localStorage.getItem('ce_lang') || 'en',
    theme: (document.documentElement.getAttribute('data-theme') === 'dark') ? 'dark' : 'light',
    user: null,
    profile: null,
    dbReady: false,
    /* one-shot handoffs from the command palette */
    pendingFaqAsk: '',
    pendingPoiId: '',
    pendingEventId: '',
  }),

  getters: {
    isAdmin: s => !!(s.user && s.user.role === 'admin'),
    isLoggedIn: s => !!s.user,
    isDark: s => s.theme === 'dark',
    localeObj() {
      const zh = (typeof ElementPlusLocaleZhCn !== 'undefined') ? ElementPlusLocaleZhCn : {};
      const en = (typeof ElementPlusLocaleEn !== 'undefined') ? ElementPlusLocaleEn : {};
      return this.lang === 'zh' ? zh : en;
    },
    route() { return Router.name; },
    deadlines() { return (this.profile && this.profile.deadlines) || []; },
    interests() { return (this.profile && this.profile.interests) || []; },
    checklistDone() { return (this.profile && this.profile.checklistDone) || {}; },
    savedEvents() { return (this.profile && this.profile.savedEvents) || []; },
    grades() { return (this.profile && this.profile.grades) || {}; },
    notifPrefs() {
      return Object.assign({ deadline: true, event: true, announcement: true },
        (this.profile && this.profile.notifPrefs) || {});
    },
  },

  actions: {
    t(key) { return (I18N[this.lang] && I18N[this.lang][key]) || key; },
    /* pick the right-language field: L(obj, 'title') -> obj.title_en / obj.title_zh */
    L(obj, base) {
      if (!obj) return '';
      const field = base + (this.lang === 'zh' ? '_zh' : '_en');
      return obj[field] || obj[base + '_en'] || obj[base] || '';
    },
    setLang(lang) {
      this.lang = lang;
      localStorage.setItem('ce_lang', lang);
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    },
    toggleLang() { this.setLang(this.lang === 'zh' ? 'en' : 'zh'); },

    setTheme(theme, persist = true) {
      this.theme = theme === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', this.theme);
      if (persist) localStorage.setItem('ce_theme', this.theme);
      const meta = document.querySelector('#theme-color-meta');
      if (meta) meta.setAttribute('content', this.theme === 'dark' ? '#0E141B' : '#F6F3EC');
    },
    toggleTheme() { this.setTheme(this.theme === 'dark' ? 'light' : 'dark'); },

    async init() {
      this.setTheme(this.theme, false);
      DB.init();
      this.dbReady = true;
      DB.onAuth(async u => {
        if (u) {
          const profile = await DB.getProfile(u.uid);
          this.user = {
            ...u,
            name: u.name || profile.name || '',
            role: u.role || profile.role || 'student',
          };
          this.profile = profile;
        } else {
          this.user = null;
          this.profile = null;
        }
      });
      const u = DB.currentUser();
      if (u) {
        const profile = await DB.getProfile(u.uid);
        this.user = {
          ...u,
          name: u.name || profile.name || '',
          role: u.role || profile.role || 'student',
        };
        this.profile = profile;
      }
      parseHash();
    },

    async signIn(email, password) { await DB.login(email, password); },
    async signUp(name, email, password) { await DB.register({ name, email, password }); },
    async signOut() { await DB.logout(); go('home'); },

    async refreshProfile() {
      if (!this.user) return;
      this.profile = await DB.getProfile(this.user.uid);
    },

    async toggleChecklist(id) {
      const done = { ...this.checklistDone, [id]: !this.checklistDone[id] };
      this.profile.checklistDone = done;
      await DB.saveProfile(this.user.uid, { checklistDone: done });
    },

    async toggleDeadline(id) {
      const dl = this.deadlines.find(d => d.id === id);
      if (!dl) return;
      const deadlines = this.deadlines.map(d => d.id === id ? { ...d, done: !d.done } : d);
      this.profile.deadlines = deadlines;
      await DB.saveProfile(this.user.uid, { deadlines });
    },

    async addDeadline({ title_en, title_zh, due, priority }) {
      const item = { id: 'd_' + Date.now(), title_en, title_zh, due, priority: !!priority, done: false };
      const deadlines = [...this.deadlines, item];
      this.profile.deadlines = deadlines;
      await DB.saveProfile(this.user.uid, { deadlines });
    },

    async removeDeadline(id) {
      const deadlines = this.deadlines.filter(d => d.id !== id);
      this.profile.deadlines = deadlines;
      await DB.saveProfile(this.user.uid, { deadlines });
    },

    async saveInterests(keys) {
      this.profile.interests = keys;
      await DB.saveProfile(this.user.uid, { interests: keys });
    },

    async toggleSavedEvent(id) {
      if (!this.profile) return false;
      const current = this.profile.savedEvents || [];
      const has = current.includes(id);
      const savedEvents = has ? current.filter(x => x !== id) : [...current, id];
      this.profile.savedEvents = savedEvents;
      await DB.saveProfile(this.user.uid, { savedEvents });
      return !has;
    },

    async saveGrades(grades) {
      if (!this.profile) return;
      this.profile.grades = grades;
      await DB.saveProfile(this.user.uid, { grades });
    },

    async saveNotifPrefs(prefs) {
      if (!this.profile) return;
      this.profile.notifPrefs = prefs;
      await DB.saveProfile(this.user.uid, { notifPrefs: prefs });
    },
  },
});
