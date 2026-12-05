/* ============================================================
 * CampusEase — navigation bar
 * Glass header with search, theme toggle, notification centre,
 * language switch, profile menu and a mobile slide-over menu.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

window.VueComponents.AppNavbar = {
  name: 'AppNavbar',
  setup() {
    const store = useAppStore();
    const menuOpen = Vue.ref(false);
    const notifOpen = Vue.ref(false);
    const notifItems = Vue.ref([]);
    const notifLoading = Vue.ref(false);

    const unread = Vue.computed(() => Notifier.unreadCount(notifItems.value));
    const shortcut = /mac|iphone|ipad/i.test(navigator.platform || '') ? '⌘K' : 'Ctrl K';

    function items() {
      const list = [
        { key: 'home', label: store.t('navHome'), icon: 'home' },
        { key: 'enrollment', label: store.t('navEnrollment'), icon: 'clipboard' },
        { key: 'campus', label: store.t('navCampus'), icon: 'pin' },
        { key: 'events', label: store.t('navEvents'), icon: 'bell' },
        { key: 'faq', label: store.t('navFaq'), icon: 'chat' },
        { key: 'academic', label: store.t('navAcademic'), icon: 'cap' },
      ];
      if (store.isAdmin) list.push({ key: 'admin', label: store.t('navAdmin'), icon: 'gear' });
      return list;
    }

    async function refreshNotif() {
      if (!store.isLoggedIn) { notifItems.value = []; return; }
      notifLoading.value = true;
      try {
        notifItems.value = await Notifier.build(store);
      } finally {
        notifLoading.value = false;
      }
    }

    function openNotif() {
      notifOpen.value = true;
      refreshNotif();
    }

    function markAllRead() {
      Notifier.markAll(notifItems.value);
      notifItems.value = notifItems.value.map(it => ({ ...it, unread: false }));
    }

    function clickNotif(it) {
      Notifier.markRead(it.id);
      notifItems.value = notifItems.value.map(x =>
        x.id === it.id ? { ...x, unread: false } : x);
      notifOpen.value = false;
      if (it.eventId) store.pendingEventId = it.eventId;
      go(it.route);
    }

    const kindLabel = kind => store.t(
      kind === 'deadline' ? 'deadlineType' :
      kind === 'event' ? 'eventType' : 'announcementType');
    const kindIcon = kind => kind === 'deadline' ? 'clock' :
      kind === 'event' ? 'calendar' : 'doc';

    function openSearch() {
      window.dispatchEvent(new CustomEvent('ce-open-search'));
    }

    function navigate(key) {
      menuOpen.value = false;
      go(key);
    }

    function onUserCommand(cmd) {
      if (cmd === 'logout') store.signOut();
      else if (cmd === 'profile') go('profile');
      else if (cmd === 'admin') go('admin');
    }

    function onOpenNotifEvent() { openNotif(); }
    function onRefreshNotif() { refreshNotif(); }

    Vue.onMounted(() => {
      refreshNotif();
      window.addEventListener('ce-open-notif', onOpenNotifEvent);
      window.addEventListener('ce-refresh-notif', onRefreshNotif);
    });
    Vue.onUnmounted(() => {
      window.removeEventListener('ce-open-notif', onOpenNotifEvent);
      window.removeEventListener('ce-refresh-notif', onRefreshNotif);
    });
    Vue.watch(() => store.route, refreshNotif);
    Vue.watch(() => store.isLoggedIn, refreshNotif);
    Vue.watch(() => store.lang, refreshNotif);

    return {
      store, icon, menuOpen, notifOpen, notifItems, notifLoading, unread, shortcut,
      items, refreshNotif, openNotif, markAllRead, clickNotif, kindLabel, kindIcon,
      openSearch, navigate, onUserCommand,
    };
  },
  template: `
    <header class="navbar">
      <div class="navbar-inner">
        <button class="brand brand-btn" @click="go('home')" aria-label="CampusEase home">
          <span class="brand-badge">CE</span>
          <span class="brand-text">
            <strong>{{ store.t('appName') }}</strong>
            <small>{{ store.t('appSlogan') }}</small>
          </span>
        </button>

        <nav class="nav-links" v-if="store.isLoggedIn" aria-label="Main navigation">
          <a v-for="it in items()" :key="it.key"
             :class="{ active: store.route === it.key }"
             :aria-current="store.route === it.key ? 'page' : null"
             @click="go(it.key)">
            <span class="nav-icon" v-html="icon(it.icon)"></span>{{ it.label }}
          </a>
        </nav>

        <div class="nav-right">
          <button v-if="store.isLoggedIn" class="search-trigger" @click="openSearch"
                  :aria-label="store.t('openSearch')">
            <span class="search-trigger-icon" v-html="icon('search')"></span>
            <span class="search-trigger-label">{{ store.t('search') }}</span>
            <kbd class="kbd">{{ shortcut }}</kbd>
          </button>

          <el-tooltip :content="store.t('toggleTheme')" placement="bottom" :show-after="400">
            <button class="icon-btn theme-btn" @click="store.toggleTheme()"
                    :aria-label="store.t('toggleTheme')">
              <span v-if="store.isDark" v-html="icon('sun')"></span>
              <span v-else v-html="icon('moon')"></span>
            </button>
          </el-tooltip>

          <el-dropdown trigger="click" @command="store.setLang">
            <button class="lang-btn" aria-label="Language">
              <span class="lang-ic" v-html="icon('globe')"></span>
              {{ store.lang === 'zh' ? '中文' : 'EN' }}
            </button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="en" :disabled="store.lang==='en'">English</el-dropdown-item>
                <el-dropdown-item command="zh" :disabled="store.lang==='zh'">中文</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <template v-if="store.isLoggedIn">
            <el-badge :value="unread" :max="9" :hidden="!unread" class="nav-badge">
              <button class="icon-btn bell-btn" @click="openNotif"
                      :aria-label="store.t('notifications')">
                <span v-html="icon('bell')"></span>
              </button>
            </el-badge>

            <el-dropdown trigger="click" @command="onUserCommand">
              <button class="user-chip" aria-label="Account menu">
                <el-avatar :size="30" class="user-avatar">{{ (store.user.name || store.user.email || '?').slice(0,1).toUpperCase() }}</el-avatar>
                <span class="user-name">{{ store.user.name || store.user.email }}</span>
              </button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <span class="dd-icon" v-html="icon('user')"></span>{{ store.t('navProfile') }}
                  </el-dropdown-item>
                  <el-dropdown-item v-if="store.isAdmin" command="admin">
                    <span class="dd-icon" v-html="icon('gear')"></span>{{ store.t('navAdmin') }}
                  </el-dropdown-item>
                  <el-dropdown-item divided command="logout">
                    <span class="dd-icon" v-html="icon('arrow')"></span>{{ store.t('logout') }}
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>

            <button class="icon-btn menu-btn" @click="menuOpen = true" aria-label="Menu">
              <span v-html="icon('menu')"></span>
            </button>
          </template>
        </div>
      </div>

      <!-- ================= Notification centre ================= -->
      <el-drawer v-model="notifOpen" direction="rtl" size="420px" :with-header="false"
                 class="notif-drawer" append-to-body>
        <div class="notif-panel">
          <div class="notif-head">
            <div>
              <span class="panel-kicker">{{ store.t('notifications') }}</span>
              <h3 class="panel-title">
                {{ unread ? unread + ' ' + store.t('unread') : store.t('allCaughtUp') }}
              </h3>
            </div>
            <button class="icon-btn ghost" @click="notifOpen = false"
                    :aria-label="store.t('close') || 'Close'" v-html="icon('close')"></button>
          </div>
          <div class="notif-toolbar">
            <span class="notif-count">{{ notifItems.length }} {{ store.t('notifications').toLowerCase() }}</span>
            <el-button text size="small" type="primary" :disabled="!unread" @click="markAllRead">
              {{ store.t('markAllRead') }}
            </el-button>
          </div>

          <div class="notif-list">
            <button v-for="it in notifItems" :key="it.id" class="notif-item"
                    :class="{ unread: it.unread, urgent: it.urgent }" @click="clickNotif(it)">
              <span class="notif-ic" :class="'k-' + it.kind" v-html="icon(kindIcon(it.kind))"></span>
              <span class="notif-body">
                <span class="notif-kind">{{ kindLabel(it.kind) }}</span>
                <strong>{{ it.title }}</strong>
                <small>{{ it.sub }}</small>
              </span>
              <span v-if="it.unread" class="notif-dot"></span>
            </button>

            <div v-if="notifLoading && !notifItems.length" class="notif-empty">
              <span class="spinner"></span>
            </div>
            <div v-else-if="!notifItems.length" class="notif-empty">
              <span class="empty-ic" v-html="icon('check')"></span>
              <p>{{ store.t('noNotifications') }}</p>
            </div>
          </div>
        </div>
      </el-drawer>

      <!-- ================= Mobile menu ================= -->
      <el-drawer v-model="menuOpen" direction="ltr" size="304px" :with-header="false"
                 class="mobile-drawer" append-to-body>
        <div class="mobile-menu">
          <div class="mobile-brand">
            <span class="brand-badge">CE</span>
            <div class="brand-text">
              <strong>{{ store.t('appName') }}</strong>
              <small>{{ store.t('appSlogan') }}</small>
            </div>
            <button class="icon-btn ghost" @click="menuOpen = false" :aria-label="store.t('close')" v-html="icon('close')"></button>
          </div>

          <div class="mobile-user" v-if="store.isLoggedIn">
            <el-avatar :size="44" class="user-avatar">{{ (store.user.name || store.user.email || '?').slice(0,1).toUpperCase() }}</el-avatar>
            <div>
              <strong>{{ store.user.name || store.user.email }}</strong>
              <small>{{ store.t(store.isAdmin ? 'administrator' : 'student') }}</small>
            </div>
          </div>

          <nav class="mobile-links">
            <a v-for="it in items()" :key="it.key" :class="{ active: store.route === it.key }"
               @click="navigate(it.key)">
              <span class="nav-icon" v-html="icon(it.icon)"></span>
              <span>{{ it.label }}</span>
              <span class="ml-arrow" v-html="icon('arrow')"></span>
            </a>
            <a @click="navigate('profile')" :class="{ active: store.route === 'profile' }">
              <span class="nav-icon" v-html="icon('user')"></span>
              <span>{{ store.t('navProfile') }}</span>
              <span class="ml-arrow" v-html="icon('arrow')"></span>
            </a>
          </nav>

          <div class="mobile-footer">
            <div class="mobile-pref-row">
              <button class="icon-btn" @click="store.toggleTheme()" :aria-label="store.t('toggleTheme')">
                <span v-html="icon(store.isDark ? 'sun' : 'moon')"></span>
              </button>
              <button class="lang-btn" @click="store.toggleLang()">
                <span class="lang-ic" v-html="icon('globe')"></span>
                {{ store.lang === 'zh' ? '中文' : 'EN' }}
              </button>
            </div>
            <el-button v-if="store.isLoggedIn" class="full" plain type="danger" @click="store.signOut()">
              {{ store.t('logout') }}
            </el-button>
          </div>
        </div>
      </el-drawer>
    </header>`,
};
