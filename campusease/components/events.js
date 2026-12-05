/* ============================================================
 * CampusEase — events, announcements and content-based
 * personalised recommendation
 * ------------------------------------------------------------
 * Searchable, filterable event grid with saved events, a detail
 * dialog and .ics calendar export.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;

window.VueComponents.EventsView = {
  name: 'EventsView',
  setup() {
    const store = useAppStore();
    const events = Vue.ref([]);
    const announcements = Vue.ref([]);
    const cat = Vue.ref('all');
    const search = Vue.ref('');
    const detail = Vue.ref(null);
    const detailVisible = Vue.ref(false);
    const interestsVisible = Vue.ref(false);
    const picked = Vue.ref([...store.interests]);

    const savedSet = Vue.computed(() => new Set(store.savedEvents));
    const isSaved = e => !!(e && savedSet.value.has(e.id));

    function daysUntil(dateStr) {
      return daysUntilDate(dateStr);
    }

    const cats = Vue.computed(() => {
      const counts = new Map();
      events.value.forEach(e => counts.set(e.category, (counts.get(e.category) || 0) + 1));
      const list = [
        { key: 'all', label: store.t('allEvents'), count: events.value.length },
        { key: 'saved', label: store.t('mySaved'), count: store.savedEvents.length },
      ];
      counts.forEach((count, key) => list.push({ key, label: catName(key), count }));
      return list;
    });

    function matchQuery(e) {
      const q = search.value.trim().toLowerCase();
      if (!q) return true;
      const hay = [e.title_en, e.title_zh, e.content_en, e.content_zh,
        e.category, (e.tags || []).join(' ')].join(' ').toLowerCase();
      return hay.includes(q);
    }

    const filtered = Vue.computed(() => {
      return events.value
        .filter(e => cat.value === 'all' || (cat.value === 'saved' ? isSaved(e) : e.category === cat.value))
        .filter(matchQuery)
        .sort((a, b) => {
          const da = daysUntil(a.date);
          const db = daysUntil(b.date);
          if (da >= 0 && db < 0) return -1;
          if (db >= 0 && da < 0) return 1;
          if (da >= 0 && db >= 0) return da - db;
          return db - da; /* both past: most recent first */
        });
    });

    /* Content-based recommendation: overlap between event tags
       and the student's declared interests (upcoming only). */
    const recommended = Vue.computed(() => {
      const interestSet = new Set(store.interests);
      return events.value
        .map(e => ({
          ...e,
          score: (e.tags || []).filter(t => interestSet.has(t)).length,
          days: daysUntil(e.date),
        }))
        .filter(e => e.score > 0 && e.days >= 0)
        .sort((a, b) => b.score - a.score || a.days - b.days)
        .slice(0, 3);
    });

    function catName(key) {
      if (!key) return '';
      const cap = key.slice(0, 1).toUpperCase() + key.slice(1);
      const keyName = 'ecat' + cap;
      const label = store.t(keyName);
      return label === keyName ? cap : label;
    }

    function monthShort(date) {
      const locale = store.lang === 'zh' ? 'zh-CN' : 'en-GB';
      try {
        return new Intl.DateTimeFormat(locale, { month: 'short' })
          .format(new Date(date + 'T00:00:00'));
      } catch { return date.slice(5, 7); }
    }

    function daysLabel(e) {
      const days = daysUntil(e.date);
      if (days < 0) return store.t('eventPast');
      if (days === 0) return store.t('todayEvent');
      if (days === 1) return store.t('tomorrow');
      return days + ' ' + store.t('daysAway');
    }

    function openEvent(e) {
      detail.value = e;
      detailVisible.value = true;
    }

    async function toggleSave(e) {
      const saved = await store.toggleSavedEvent(e.id);
      ElMessage.success(store.t(saved ? 'eventSaved' : 'eventUnsaved'));
    }

    function addToCalendar(e) {
      downloadIcs({
        uid: e.id,
        title: store.L(e, 'title'),
        description: store.L(e, 'content'),
        date: e.date,
        location: store.lang === 'zh' ? '台州学院' : 'Taizhou University',
      });
      ElMessage.success(store.t('calendarDownloaded'));
    }

    async function saveInterests() {
      await store.saveInterests(picked.value);
      interestsVisible.value = false;
      ElMessage.success('OK');
    }

    function consumePending() {
      if (!store.pendingEventId || !events.value.length) return;
      const found = events.value.find(x => x.id === store.pendingEventId);
      if (found) {
        openEvent(found);
        store.pendingEventId = '';
      }
    }

    Vue.onMounted(async () => {
      events.value = await DB.list('events');
      announcements.value = (await DB.list('announcements'))
        .sort((a, b) => b.date.localeCompare(a.date));
      consumePending();
    });
    Vue.watch(() => store.pendingEventId, consumePending);

    return {
      store, SEED, icon, events, announcements, cat, search, detail, detailVisible,
      interestsVisible, picked, cats, filtered, recommended, isSaved, catName,
      monthShort, daysLabel, openEvent, toggleSave, addToCalendar, saveInterests,
      daysUntil,
    };
  },
  template: `
    <div class="container">
      <section v-if="recommended.length || !store.interests.length" v-reveal>
        <h2 class="section-title">
          <span class="title-icon" v-html="icon('sparkle')"></span>{{ store.t('recommended') }}
          <el-button size="small" text type="primary" style="margin-left:auto" @click="interestsVisible = true">{{ store.t('editInterests') }}</el-button>
        </h2>
        <div v-if="recommended.length" class="grid-3">
          <article v-for="e in recommended" :key="e.id" class="card hoverable event-card rec"
                   tabindex="0" role="button" @click="openEvent(e)" @keydown.enter="openEvent(e)">
            <div class="event-card-top">
              <div class="event-date-badge">
                <strong>{{ e.date.slice(8, 10) }}</strong><small>{{ monthShort(e.date) }}</small>
              </div>
              <el-tag size="small" type="warning" effect="dark" round>
                <span class="tag-star">★</span> {{ store.t('recommended') }}
              </el-tag>
              <button class="event-star" :class="{ on: isSaved(e) }" @click.stop="toggleSave(e)"
                      :aria-label="isSaved(e) ? store.t('saved') : store.t('saveEvent')">
                <span v-html="icon(isSaved(e) ? 'starFill' : 'star')"></span>
              </button>
            </div>
            <h3>{{ store.L(e, 'title') }}</h3>
            <p class="muted">{{ store.L(e, 'content').slice(0, 100) }}…</p>
            <div class="event-foot">
              <span class="event-when"><span class="event-when-ic" v-html="icon('calendar')"></span>{{ e.date }}</span>
              <span class="event-days">{{ daysLabel(e) }}</span>
            </div>
          </article>
        </div>
        <div v-else class="card hint-card">
          <span class="hint-ic" v-html="icon('sparkle')"></span>
          <p>{{ store.t('recommendationHint') }}</p>
          <el-button size="small" type="primary" @click="interestsVisible = true">{{ store.t('editInterests') }}</el-button>
        </div>
      </section>

      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('bell')"></span>{{ store.t('navEvents') }}</h2>

        <div class="event-toolbar">
          <div class="filter-pills" role="tablist">
            <button v-for="c in cats" :key="c.key" class="filter-pill"
                    :class="{ active: cat === c.key }" role="tab"
                    :aria-selected="cat === c.key" @click="cat = c.key">
              {{ c.label }}<span class="pill-count">{{ c.count }}</span>
            </button>
          </div>
          <el-input v-model="search" class="event-search" clearable
                    :placeholder="store.t('searchEventsPlaceholder')">
            <template #prefix><span class="input-ic" v-html="icon('search')"></span></template>
          </el-input>
        </div>

        <div class="grid-3">
          <article v-for="e in filtered" :key="e.id" class="card hoverable event-card"
                   tabindex="0" role="button" @click="openEvent(e)" @keydown.enter="openEvent(e)">
            <div class="event-card-top">
              <div class="event-date-badge">
                <strong>{{ e.date.slice(8, 10) }}</strong><small>{{ monthShort(e.date) }}</small>
              </div>
              <el-tag size="small" type="primary" effect="plain">{{ catName(e.category) }}</el-tag>
              <button class="event-star" :class="{ on: isSaved(e) }" @click.stop="toggleSave(e)"
                      :aria-label="isSaved(e) ? store.t('saved') : store.t('saveEvent')">
                <span v-html="icon(isSaved(e) ? 'starFill' : 'star')"></span>
              </button>
            </div>
            <h3>{{ store.L(e, 'title') }}</h3>
            <p class="muted">{{ store.L(e, 'content').slice(0, 130) }}…</p>
            <div class="event-tags">
              <el-tag v-for="t in (e.tags || []).slice(0, 2)" :key="t" size="small" type="info" effect="plain">{{ t }}</el-tag>
            </div>
            <div class="event-foot">
              <span class="event-when"><span class="event-when-ic" v-html="icon('calendar')"></span>{{ e.date }}</span>
              <span class="event-days" :class="{ past: daysUntil(e) < 0 }">{{ daysLabel(e) }}</span>
            </div>
          </article>
        </div>

        <el-empty v-if="!filtered.length" :description="cat === 'saved' ? store.t('noSavedEvents') : store.t('searchNoResults')" :image-size="60">
          <el-button v-if="cat === 'saved' || search" size="small" @click="cat = 'all'; search = ''">{{ store.t('allEvents') }}</el-button>
        </el-empty>
      </section>

      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('doc')"></span>{{ store.t('announcements') }}</h2>
        <div class="card hoverable ann-card" v-for="a in announcements" :key="a.id">
          <div class="feed-date"><strong>{{ a.date.slice(8, 10) }}</strong><small>{{ monthShort(a.date) }}</small></div>
          <div class="ann-body">
            <h3>{{ store.L(a, 'title') }}</h3>
            <p class="muted">{{ store.L(a, 'content') }}</p>
          </div>
        </div>
      </section>

      <!-- ================= Event detail ================= -->
      <el-dialog v-model="detailVisible" :title="store.t('eventDetails')" width="580px" class="event-dialog">
        <div v-if="detail" class="event-detail">
          <div class="event-detail-hero">
            <div class="event-date-badge big">
              <strong>{{ detail.date.slice(8, 10) }}</strong><small>{{ monthShort(detail.date) }}</small>
            </div>
            <div class="event-detail-titles">
              <el-tag size="small" type="primary" effect="plain">{{ catName(detail.category) }}</el-tag>
              <h2 class="serif">{{ store.L(detail, 'title') }}</h2>
              <p class="muted">{{ detail.date }} · {{ daysLabel(detail) }}</p>
            </div>
          </div>
          <p class="event-detail-content">{{ store.L(detail, 'content') }}</p>
          <div class="event-tags" v-if="detail.tags && detail.tags.length">
            <el-tag v-for="t in detail.tags" :key="t" size="small" type="info" effect="plain">{{ t }}</el-tag>
          </div>
          <div class="event-detail-actions">
            <el-button :type="isSaved(detail) ? 'warning' : 'default'" :plain="isSaved(detail)" @click="toggleSave(detail)">
              <span class="btn-ic" v-html="icon(isSaved(detail) ? 'starFill' : 'star')"></span>
              {{ isSaved(detail) ? store.t('saved') : store.t('saveEvent') }}
            </el-button>
            <el-button type="primary" @click="addToCalendar(detail)">
              <span class="btn-ic" v-html="icon('calendarPlus')"></span>{{ store.t('addToCalendar') }}
            </el-button>
          </div>
        </div>
      </el-dialog>

      <el-dialog v-model="interestsVisible" :title="store.t('editInterests')" width="440px">
        <p class="muted" style="margin-top:-6px">{{ store.t('recommendationHint') }}</p>
        <el-checkbox-group v-model="picked">
          <el-checkbox v-for="o in SEED.interestOptions" :key="o.key" :value="o.key" :label="o.key">
            {{ store.L(o, 'label') }}
          </el-checkbox>
        </el-checkbox-group>
        <template #footer>
          <el-button @click="interestsVisible = false">{{ store.t('adminCancel') }}</el-button>
          <el-button type="primary" @click="saveInterests">{{ store.t('adminSave') }}</el-button>
        </template>
      </el-dialog>
    </div>`,
};
