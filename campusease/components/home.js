/* ============================================================
 * CampusEase — Home
 * Personal greeting, live campus snapshot, animated hero
 * (SVG scene, GSAP entrance, counters), deadlines, events and
 * quick links — all bilingual and data-driven.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

function daysLeft(due) {
  return daysUntilDate(due);
}

const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.VueComponents.HomeView = {
  name: 'HomeView',
  setup() {
    const store = useAppStore();
    const events = Vue.ref([]);
    const allEvents = Vue.ref([]);
    const announcements = Vue.ref([]);
    const faqCount = Vue.ref(0);
    const poiCount = Vue.ref(0);
    const now = Vue.ref(new Date());
    const root = Vue.ref(null);
    let tick = null;

    const deadlines = Vue.computed(() => {
      return (store.deadlines || [])
        .map(d => ({ ...d, days: daysLeft(d.due) }))
        .filter(d => !d.done && d.days <= 60)
        .sort((a, b) => a.days - b.days);
    });

    const openDeadlines = Vue.computed(() =>
      (store.deadlines || [])
        .filter(d => !d.done)
        .map(d => ({ ...d, days: daysLeft(d.due) }))
        .sort((a, b) => a.days - b.days));

    const nextDeadline = Vue.computed(() => openDeadlines.value[0] || null);

    const nextInfo = Vue.computed(() => {
      const d = nextDeadline.value;
      if (!d) return { main: '', unit: '' };
      if (d.days < 0) {
        return { main: Math.abs(d.days), unit: store.lang === 'zh' ? '天逾期' : 'days overdue' };
      }
      if (d.days === 0) {
        const ms = new Date(d.due + 'T23:59:59') - now.value;
        if (ms > 0 && ms < 86400000) {
          const h = Math.max(1, Math.ceil(ms / 3600000));
          return { main: h, unit: store.lang === 'zh' ? '小时剩余' : 'hours left' };
        }
        return { main: 0, unit: store.t('daysLeft') };
      }
      return { main: d.days, unit: store.t('daysLeft') };
    });

    const doneCount = Vue.computed(() =>
      Object.keys(store.checklistDone).filter(k => store.checklistDone[k]).length);
    const totalDocs = SEED.checklist.length;
    const checklistPct = Vue.computed(() =>
      Math.round((doneCount.value / totalDocs) * 100));
    const ringOffset = Vue.computed(() =>
      (113.1 * (1 - checklistPct.value / 100)).toFixed(1));

    const greeting = Vue.computed(() => {
      const h = now.value.getHours();
      return store.t(h < 12 ? 'goodMorning' : h < 18 ? 'goodAfternoon' : 'goodEvening');
    });
    const todayLabel = Vue.computed(() => {
      const locale = store.lang === 'zh' ? 'zh-CN' : 'en-GB';
      try {
        return new Intl.DateTimeFormat(locale, {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        }).format(now.value);
      } catch { return now.value.toDateString(); }
    });
    const firstName = Vue.computed(() => {
      const name = (store.user && (store.user.name || store.user.email)) || '';
      return name.split(/[\s@]/)[0] || store.t('student');
    });
    const shortcut = /mac|iphone|ipad/i.test(navigator.platform || '') ? '⌘K' : 'Ctrl K';

    const eventsThisMonth = Vue.computed(() => {
      const ym = now.value.getFullYear() + '-' +
        String(now.value.getMonth() + 1).padStart(2, '0');
      return allEvents.value.filter(e => String(e.date || '').startsWith(ym)).length;
    });

    const quick = Vue.computed(() => [
      { key: 'enrollment', icon: 'clipboard', label: store.t('navEnrollment') },
      { key: 'campus', icon: 'pin', label: store.t('navCampus') },
      { key: 'events', icon: 'bell', label: store.t('navEvents') },
      { key: 'faq', icon: 'chat', label: store.t('navFaq') },
      { key: 'academic', icon: 'cap', label: store.t('navAcademic') },
      { key: 'profile', icon: 'user', label: store.t('navProfile') },
    ]);

    const tagType = d => (d.days < 0 ? 'danger' : d.days <= 7 ? 'danger' : d.days <= 30 ? 'warning' : 'success');
    const tagText = d => d.days < 0 ? store.t('overdue') : d.days === 0 ? store.t('today') : `${d.days} ${store.t('daysLeft')}`;

    function openSearch() {
      window.dispatchEvent(new CustomEvent('ce-open-search'));
    }

    Vue.onMounted(async () => {
      const rawEvents = await DB.list('events');
      allEvents.value = rawEvents;
      const ordered = rawEvents.slice().sort((a, b) => {
        const da = daysUntilDate(a.date);
        const db = daysUntilDate(b.date);
        if (da >= 0 && db < 0) return -1;
        if (db >= 0 && da < 0) return 1;
        if (da >= 0 && db >= 0) return da - db;
        return db - da;
      });
      events.value = ordered.slice(0, 5);
      announcements.value = (await DB.list('announcements')).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
      faqCount.value = (await DB.list('faq')).length;
      poiCount.value = (await DB.list('pois')).length;

      tick = setInterval(() => { now.value = new Date(); }, 60000);

      Vue.nextTick(() => {
        /* GSAP entrance choreography + parallax (skipped for reduced motion) */
        if (!REDUCED_MOTION && window.gsap && root.value) {
          const q = sel => root.value.querySelectorAll(sel);
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          tl.fromTo(q('.welcome-strip'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
            .fromTo(q('.hero-eyebrow'), { y: 20, opacity: 0, filter: 'blur(6px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1 }, '-=0.3')
            .fromTo(q('.hero-title > *'), { y: 38, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.14 }, '-=0.6')
            .fromTo(q('.hero-sub'), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, '-=0.8')
            .fromTo(q('.hero-actions > *'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 }, '-=0.6')
            .fromTo(q('.scene-wrap'), { opacity: 0, filter: 'blur(12px)' }, { opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out' }, '-=1.1')
            .fromTo(q('.float-chip'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.14 }, '-=0.9');

          /* animated counters */
          gsap.utils.toArray(q('.stat strong[data-count]')).forEach(el => {
            const target = parseInt(el.dataset.count, 10) || 0;
            const obj = { v: 0 };
            gsap.to(obj, {
              v: target, duration: 1.8, ease: 'power2.out', delay: 1.1,
              onUpdate: () => { el.textContent = Math.round(obj.v); },
            });
          });

          /* cinematic parallax: pointer drift + scroll depth */
          const hero = q('.home-hero')[0];
          const wrap = q('.scene-wrap')[0];
          const chips = q('.float-chip');
          if (hero && wrap && window.matchMedia('(pointer: fine)').matches) {
            hero.addEventListener('pointermove', e => {
              const r = hero.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width - 0.5;
              gsap.to(wrap, { x: x * 16, duration: 1.4, ease: 'power2.out' });
              gsap.to(chips, { x: x * -26, duration: 1.4, ease: 'power2.out' });
            });
          }
          if (hero && wrap) {
            window.addEventListener('scroll', () => {
              const r = hero.getBoundingClientRect();
              if (r.bottom > -200 && r.top < window.innerHeight + 200) {
                gsap.to(wrap, { y: r.top * -0.14, duration: 0.5, ease: 'none' });
              }
            }, { passive: true });
          }
        }
      });
    });

    Vue.onUnmounted(() => { if (tick) clearInterval(tick); });

    return {
      store, root, events, allEvents, announcements, faqCount, poiCount, now,
      deadlines, openDeadlines, nextDeadline, nextInfo, doneCount, totalDocs,
      checklistPct, ringOffset, greeting, todayLabel, firstName, shortcut,
      eventsThisMonth, quick, icon, tagType, tagText, openSearch, EDU_SCENE,
    };
  },
  template: `
    <div class="container" ref="root">
      <!-- ================= Personal welcome ================= -->
      <section class="welcome-strip" v-reveal>
        <div class="welcome-copy">
          <span class="welcome-date">{{ todayLabel }}</span>
          <h2>{{ greeting }}, {{ firstName }}</h2>
          <p class="muted">{{ store.t('welcomeBack') }} · {{ store.t('appSlogan') }}</p>
        </div>
        <div class="welcome-chips">
          <button v-if="nextDeadline" class="status-chip" @click="go('enrollment')">
            <span class="status-chip-ic" v-html="icon('clock')"></span>
            <span class="status-chip-text">
              <strong>{{ store.L(nextDeadline, 'title') }}</strong>
              <small>{{ nextInfo.main }} {{ nextInfo.unit }}</small>
            </span>
          </button>
          <button class="status-chip" @click="openSearch">
            <span class="status-chip-ic" v-html="icon('search')"></span>
            <span class="status-chip-text">
              <strong>{{ store.t('openSearch') }}</strong>
              <small>{{ store.t('pressToSearch') }} {{ shortcut }}</small>
            </span>
          </button>
        </div>
      </section>

      <!-- ================= Hero ================= -->
      <section class="home-hero">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="hero-eyebrow"><span class="rule"></span>{{ store.t('heroEyebrow') }}</div>
            <h1 class="hero-title">
              <span>{{ store.t('heroTitle1') }}</span><br>
              <span class="accent">{{ store.t('heroTitle2') }}</span>
            </h1>
            <p class="hero-sub">{{ store.t('heroSub') }}</p>
            <div class="hero-actions">
              <a class="btn-primary" @click="go('enrollment')"><span v-html="icon('arrow')"></span>{{ store.t('heroPrimary') }}</a>
              <a class="btn-ghost" @click="go('faq')"><span v-html="icon('chat')"></span>{{ store.t('heroSecondary') }}</a>
            </div>
            <div class="hero-stats">
              <div class="stat"><strong :data-count="faqCount">{{ faqCount }}</strong><span>{{ store.t('statFaq') }}</span></div>
              <div class="stat"><strong :data-count="poiCount">{{ poiCount }}</strong><span>{{ store.t('statPlaces') }}</span></div>
              <div class="stat"><strong data-count="2">2</strong><span>{{ store.t('statLanguages') }}</span></div>
              <div class="stat"><strong :data-count="openDeadlines.length">{{ openDeadlines.length }}</strong><span>{{ store.t('statDeadlines') }}</span></div>
            </div>
          </div>
          <div class="hero-scene">
            <div class="scene-wrap">
              <span v-html="EDU_SCENE"></span>
            </div>
            <div class="float-chip chip-1"><span v-html="icon('check')"></span>{{ store.t('docChecklist') }}</div>
            <div class="float-chip chip-2"><span v-html="icon('shield')"></span>{{ store.t('visaGuide') }}</div>
            <div class="float-chip chip-3"><span v-html="icon('chat')"></span>{{ store.t('faqTitle') }}</div>
          </div>
        </div>
      </section>

      <!-- ================= Campus snapshot ================= -->
      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('sparkle')"></span>{{ store.t('campusSnapshot') }}</h2>
        <div class="dashboard-grid">
          <button class="card dash-card" @click="go('enrollment')">
            <div class="dash-top">
              <span class="dash-ic ic-blue" v-html="icon('clipboard')"></span>
              <span class="dash-go" v-html="icon('arrow')"></span>
            </div>
            <div class="dash-ring">
              <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle class="ring-bg" cx="22" cy="22" r="18"></circle>
                <circle class="ring-fg" cx="22" cy="22" r="18"
                        :stroke-dasharray="113.1" :stroke-dashoffset="ringOffset"></circle>
              </svg>
              <span>{{ checklistPct }}%</span>
            </div>
            <h3>{{ store.t('checklist') }}</h3>
            <p class="muted">{{ doneCount }}/{{ totalDocs }} {{ store.t('documentsReady') }}</p>
          </button>

          <button class="card dash-card" :class="{ 'dash-urgent': nextDeadline && nextInfo.main !== '' && (nextDeadline.days <= 7) }" @click="go('enrollment')">
            <div class="dash-top">
              <span class="dash-ic ic-bronze" v-html="icon('clock')"></span>
              <span class="dash-go" v-html="icon('arrow')"></span>
            </div>
            <div class="dash-big" v-if="nextDeadline">
              {{ nextInfo.main }}<small>{{ nextInfo.unit }}</small>
            </div>
            <div class="dash-big dash-big-word" v-else>{{ store.t('allCaughtUp') }}</div>
            <h3>{{ nextDeadline ? store.L(nextDeadline, 'title') : store.t('noDeadlines') }}</h3>
            <p class="muted">{{ store.t('nextDeadline') }}</p>
          </button>

          <button class="card dash-card" @click="go('events')">
            <div class="dash-top">
              <span class="dash-ic ic-green" v-html="icon('calendar')"></span>
              <span class="dash-go" v-html="icon('arrow')"></span>
            </div>
            <div class="dash-big">{{ eventsThisMonth }}<small>{{ store.lang === 'zh' ? '场' : 'events' }}</small></div>
            <h3>{{ store.t('eventsThisMonth') }}</h3>
            <p class="muted">{{ store.t('browseEvents') }}</p>
          </button>

          <button class="card dash-card" @click="go('faq')">
            <div class="dash-top">
              <span class="dash-ic ic-gold" v-html="icon('chat')"></span>
              <span class="dash-go" v-html="icon('arrow')"></span>
            </div>
            <div class="dash-big">{{ faqCount }}<small>{{ store.lang === 'zh' ? '条' : 'topics' }}</small></div>
            <h3>{{ store.t('assistantOnline') }}</h3>
            <p class="muted">{{ store.t('askAssistant') }}</p>
          </button>
        </div>
      </section>

      <!-- ================= Deadlines ================= -->
      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('clock')"></span>{{ store.t('upcomingDeadlines') }}</h2>
        <el-empty v-if="!deadlines.length" :description="store.t('noDeadlines')" :image-size="60" />
        <div class="grid-3">
          <div v-for="d in deadlines.slice(0, 6)" :key="d.id"
               class="card hoverable deadline-card" :class="d.days <= 7 ? 'deadline-urgent' : ''">
            <div class="deadline-top">
              <el-tag :type="tagType(d)" size="small" effect="dark">{{ tagText(d) }}</el-tag>
              <el-tag v-if="d.priority" size="small" type="danger" effect="plain">{{ store.t('priorityHigh') }}</el-tag>
            </div>
            <h3>{{ store.L(d, 'title') }}</h3>
            <p class="muted">{{ d.due }}</p>
            <el-button size="small" type="success" plain @click.stop="store.toggleDeadline(d.id)">{{ store.t('markDone') }}</el-button>
          </div>
        </div>
      </section>

      <!-- ================= Feeds & quick links ================= -->
      <div class="grid-2">
        <section v-reveal>
          <h2 class="section-title"><span class="title-icon" v-html="icon('bell')"></span>{{ store.t('latestEvents') }}</h2>
          <div v-for="e in events" :key="e.id" class="card hoverable feed-item feed-click" @click="go('events')">
            <div class="feed-date"><strong>{{ e.date.slice(5) }}</strong><small>{{ e.date.slice(0,4) }}</small></div>
            <div>
              <h3>{{ store.L(e, 'title') }}</h3>
              <p class="muted">{{ store.L(e, 'content').slice(0, 110) }}…</p>
            </div>
          </div>
        </section>
        <div>
          <section v-reveal>
            <h2 class="section-title"><span class="title-icon" v-html="icon('sparkle')"></span>{{ store.t('quickLinks') }}</h2>
            <div class="grid-2">
              <div v-for="q in quick" :key="q.key" class="card hoverable quick-card" @click="go(q.key)">
                <span class="quick-icon" v-html="icon(q.icon)"></span>
                <strong>{{ q.label }}</strong>
              </div>
            </div>
          </section>
          <section v-reveal style="margin-top:18px">
            <h2 class="section-title"><span class="title-icon" v-html="icon('doc')"></span>{{ store.t('announcements') }}</h2>
            <div v-for="a in announcements" :key="a.id" class="card hoverable feed-item small feed-click" @click="go('events')">
              <span class="dot"></span>
              <div>
                <h3>{{ store.L(a, 'title') }}</h3>
                <p class="muted">{{ a.date }}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>`,
};
