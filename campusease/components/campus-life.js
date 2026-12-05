/* ============================================================
 * CampusEase — campus life
 * Interactive map with pulsing pins, animated route, category
 * filters, place search, walk times from the dormitory and
 * one-tap directions.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

const POI_COLORS = { office: '#3E6278', study: '#8F7648', life: '#5C7F62' };
const WALK_SPEED_M_PER_MIN = 80;

window.VueComponents.CampusLifeView = {
  name: 'CampusLifeView',
  setup() {
    const store = useAppStore();
    const pois = Vue.ref([]);
    const filter = Vue.ref('all');
    const search = Vue.ref('');
    const selected = Vue.ref('');
    let map = null;
    let markers = new Map();

    const dorm = Vue.computed(() =>
      pois.value.find(p => /dormitory/i.test(p.name_en || '')) || null);

    const filters = Vue.computed(() => {
      const defs = [
        { key: 'all', label: store.t('allPlaces'), icon: 'pin' },
        { key: 'office', label: store.t('catOffice'), icon: 'clipboard' },
        { key: 'study', label: store.t('catStudy'), icon: 'book' },
        { key: 'life', label: store.t('catLife'), icon: 'home' },
      ];
      return defs.map(f => ({
        ...f,
        count: f.key === 'all' ? pois.value.length : pois.value.filter(p => p.cat === f.key).length,
      }));
    });

    const filtered = Vue.computed(() => {
      const q = search.value.trim().toLowerCase();
      return pois.value.filter(p => {
        if (filter.value !== 'all' && p.cat !== filter.value) return false;
        if (!q) return true;
        return [p.name_en, p.name_zh, p.desc_en, p.desc_zh, p.cat]
          .join(' ').toLowerCase().includes(q);
      });
    });

    function catName(key) {
      const map = { office: 'catOffice', study: 'catStudy', life: 'catLife' };
      const fallback = key ? key.slice(0, 1).toUpperCase() + key.slice(1) : '';
      return map[key] ? store.t(map[key]) : fallback;
    }

    function distanceFor(p) {
      if (!dorm.value || p.id === dorm.value.id) return null;
      const m = haversineMeters([p.lat, p.lng], [dorm.value.lat, dorm.value.lng]);
      if (m == null) return null;
      return {
        meters: Math.round(m),
        minutes: Math.max(1, Math.round(m / WALK_SPEED_M_PER_MIN)),
      };
    }

    function directionsUrl(p) {
      const from = dorm.value ? `${dorm.value.lat},${dorm.value.lng}` : `${CAMPUS_CENTER[0]},${CAMPUS_CENTER[1]}`;
      return 'https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=' +
        encodeURIComponent(from + ';' + p.lat + ',' + p.lng) + '#map=18/' + p.lat + '/' + p.lng;
    }

    function escapeHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
      }[c]));
    }

    function initMap() {
      const el = document.getElementById('campus-map');
      if (!el) return;
      if (map) { map.remove(); map = null; markers = new Map(); }

      map = L.map('campus-map', { zoomControl: false }).setView(CAMPUS_CENTER, 16);
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      /* pulsing location pins */
      pois.value.forEach(p => {
        const color = POI_COLORS[p.cat] || '#3E6278';
        const pin = L.divIcon({
          className: '',
          html: '<span class="pulse-pin" style="background:' + color + '"></span>',
          iconSize: [14, 14],
          iconAnchor: [7, 7],
          popupAnchor: [0, -12],
        });
        const m = L.marker([p.lat, p.lng], { icon: pin, title: store.L(p, 'name') }).addTo(map);
        m.bindTooltip(store.L(p, 'name'), { direction: 'top', offset: [0, -10], opacity: 0.95 });
        m.bindPopup(
          '<div class="poi-popup">' +
          '<strong>' + escapeHtml(store.L(p, 'name')) + '</strong>' +
          '<span class="poi-popup-cat" style="color:' + color + '">' + escapeHtml(catName(p.cat)) + '</span>' +
          '<p>' + escapeHtml(store.L(p, 'desc')) + '</p>' +
          '<a class="popup-dir" href="' + directionsUrl(p) + '" target="_blank" rel="noopener">' +
          escapeHtml(store.t('directions')) + ' →</a>' +
          '</div>'
        );
        m.on('click', () => { selected.value = p.id; });
        markers.set(p.id, m);
      });

      /* animated route: West Gate → Int'l Office → Library → Canteen → Dorm */
      const routeNames = ['West Gate', 'International Student Office', 'Library', 'Student Canteen', 'International Student Dormitory'];
      const route = routeNames
        .map(n => pois.value.find(p => p.name_en === n))
        .filter(Boolean);
      if (route.length >= 2) {
        const line = route.map(p => [p.lat, p.lng]);
        L.polyline(line, {
          color: '#A98F5F', weight: 9, opacity: 0.14, lineCap: 'round',
        }).addTo(map);
        L.polyline(line, {
          color: '#A98F5F', weight: 3, opacity: 0.9,
          className: 'route-anim', dashArray: '8 10', lineCap: 'round',
        }).addTo(map);
      }

      syncMarkers(true);
      setTimeout(() => { if (map) map.invalidateSize(); }, 120);
    }

    function syncMarkers(fit) {
      if (!map) return;
      const visible = new Set(filtered.value.map(p => p.id));
      markers.forEach((m, id) => {
        if (visible.has(id)) {
          if (!map.hasLayer(m)) m.addTo(map);
        } else if (map.hasLayer(m)) {
          m.remove();
        }
      });
      if (fit) {
        const bounds = L.latLngBounds(filtered.value.map(p => [p.lat, p.lng]));
        if (bounds.isValid()) map.fitBounds(bounds.pad(0.22), { maxZoom: 18 });
      }
    }

    function focusPoi(p) {
      selected.value = p.id;
      if (!map) return;
      if (!markers.has(p.id)) return;
      const m = markers.get(p.id);
      if (!map.hasLayer(m)) m.addTo(map);
      map.flyTo([p.lat, p.lng], 18, { duration: 0.75 });
      m.openPopup();
      if (window.innerWidth < 900) {
        const el = document.getElementById('campus-map');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    function consumePending() {
      if (!store.pendingPoiId || !pois.value.length || !map) return;
      const p = pois.value.find(x => x.id === store.pendingPoiId);
      if (p) {
        focusPoi(p);
        store.pendingPoiId = '';
      }
    }

    Vue.onMounted(async () => {
      pois.value = await DB.list('pois');
      Vue.nextTick(() => {
        initMap();
        consumePending();
      });
    });

    Vue.watch(() => store.pendingPoiId, consumePending);
    Vue.watch(filter, () => Vue.nextTick(() => syncMarkers(true)));
    Vue.watch(search, () => Vue.nextTick(() => syncMarkers(false)));

    return {
      store, icon, pois, filter, search, selected, filters, filtered, dorm,
      POI_COLORS, catName, distanceFor, directionsUrl, focusPoi,
    };
  },
  template: `
    <div class="container">
      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('pin')"></span>{{ store.t('campusMap') }}
          <span class="sub">· {{ filtered.length }} {{ store.t('statPlaces').toLowerCase() }}</span>
        </h2>
        <div class="card map-card">
          <div class="map-frame">
            <div class="map-legend">
              <span class="pulse-pin"></span>
              <span>{{ store.t('mapHint') }}</span>
            </div>
            <div id="campus-map"></div>
          </div>
        </div>
      </section>

      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('book')"></span>{{ store.t('campusServices') }}</h2>

        <div class="event-toolbar poi-toolbar">
          <div class="filter-pills" role="tablist">
            <button v-for="f in filters" :key="f.key" class="filter-pill"
                    :class="{ active: filter === f.key }" role="tab"
                    :aria-selected="filter === f.key" @click="filter = f.key">
              {{ f.label }}<span class="pill-count">{{ f.count }}</span>
            </button>
          </div>
          <el-input v-model="search" class="event-search" clearable
                    :placeholder="store.t('searchPlacesPlaceholder')">
            <template #prefix><span class="input-ic" v-html="icon('search')"></span></template>
          </el-input>
        </div>

        <div class="grid-3 poi-grid">
          <article v-for="p in filtered" :key="p.id" class="card hoverable poi-card"
                   :class="{ active: selected === p.id }" tabindex="0" role="button"
                   @click="focusPoi(p)" @keydown.enter="focusPoi(p)">
            <div class="poi-head">
              <span class="poi-dot" :style="{ background: POI_COLORS[p.cat] || '#3E6278' }"></span>
              <h3>{{ store.L(p, 'name') }}</h3>
              <el-tag size="small" :color="POI_COLORS[p.cat]" effect="dark" class="poi-cat-tag">{{ catName(p.cat) }}</el-tag>
            </div>
            <p class="muted">{{ store.L(p, 'desc') }}</p>
            <div class="poi-meta">
              <span class="poi-chip" v-if="distanceFor(p)">
                <span class="poi-chip-ic" v-html="icon('pin')"></span>
                {{ distanceFor(p).meters }} m {{ store.t('distanceFromDorm') }}
              </span>
              <span class="poi-chip" v-if="distanceFor(p)">
                <span class="poi-chip-ic" v-html="icon('compass')"></span>
                {{ distanceFor(p).minutes }} {{ store.t('walkTime') }}
              </span>
              <span class="poi-chip" v-if="!distanceFor(p)">
                <span class="poi-chip-ic" v-html="icon('home')"></span>{{ store.t('catLife') }}
              </span>
            </div>
            <div class="poi-actions">
              <el-button size="small" text type="primary" @click.stop="focusPoi(p)">
                <span class="btn-ic" v-html="icon('pin')"></span>{{ store.t('viewOnMap') }}
              </el-button>
              <a class="poi-dir" :href="directionsUrl(p)" target="_blank" rel="noopener" @click.stop>
                <span class="btn-ic" v-html="icon('compass')"></span>{{ store.t('directions') }}
              </a>
            </div>
          </article>
        </div>
        <el-empty v-if="!filtered.length" :description="store.t('searchNoResults')" :image-size="60" />
      </section>

      <section v-reveal>
        <h2 class="section-title"><span class="title-icon" v-html="icon('globe')"></span>{{ store.t('serviceGuide') }}</h2>
        <el-alert type="info" :closable="false" :title="store.t('faqContact')" show-icon />
      </section>
    </div>`,
};
