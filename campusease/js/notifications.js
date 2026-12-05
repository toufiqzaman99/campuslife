/* ============================================================
 * CampusEase — notification feed
 * ------------------------------------------------------------
 * Derives a live inbox from the student's deadlines, upcoming
 * campus events and recent announcements. Read state is kept in
 * localStorage so the unread badge survives reloads.
 * ============================================================ */
const Notifier = (() => {
  const READ_KEY = 'ce_notif_read';

  function readSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(READ_KEY));
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }
  let read = readSet();

  function persist() {
    try {
      localStorage.setItem(READ_KEY, JSON.stringify([...read].slice(-500)));
    } catch { /* storage unavailable */ }
  }

  function daysUntil(dateStr) {
    return daysUntilDate(dateStr);
  }

  function relative(store, days) {
    if (days < 0) return store.t('overdueBy').replace('{n}', Math.abs(days));
    if (days === 0) return store.t('today');
    if (days === 1) return store.t('tomorrow');
    return store.t('inDays').replace('{n}', days);
  }

  async function build(store) {
    const prefs = store.notifPrefs;
    const [events, announcements] = await Promise.all([
      DB.list('events'),
      DB.list('announcements'),
    ]);
    const items = [];

    if (prefs.deadline) {
      (store.deadlines || []).forEach(d => {
        if (d.done || !d.due) return;
        const days = daysUntil(d.due);
        if (days > 30) return;
        items.push({
          id: 'dl:' + d.id + ':' + d.due,
          kind: 'deadline',
          title: store.L(d, 'title'),
          sub: d.due + ' · ' + relative(store, days),
          days,
          route: 'enrollment',
          urgent: days <= 3,
          order: 0,
        });
      });
    }

    if (prefs.event) {
      events.forEach(e => {
        const days = daysUntil(e.date);
        if (days < 0 || days > 30) return;
        items.push({
          id: 'ev:' + e.id + ':' + e.date,
          kind: 'event',
          title: store.L(e, 'title'),
          sub: e.date + ' · ' + (days === 0 ? store.t('todayEvent') : relative(store, days)),
          days,
          route: 'events',
          eventId: e.id,
          urgent: days <= 2,
          order: 1,
        });
      });
    }

    if (prefs.announcement) {
      announcements.forEach(a => {
        const days = daysUntil(a.date);
        if (days < -30 || days > 14) return;
        items.push({
          id: 'an:' + a.id + ':' + a.date,
          kind: 'announcement',
          title: store.L(a, 'title'),
          sub: a.date + (days >= 0 ? ' · ' + relative(store, days) : ''),
          days,
          route: 'events',
          urgent: false,
          order: 2,
        });
      });
    }

    items.sort((a, b) => (a.order - b.order) || (a.days - b.days) ||
      a.title.localeCompare(b.title));

    return items.map(it => ({ ...it, unread: !read.has(it.id) }));
  }

  function markRead(id) {
    read.add(id);
    persist();
  }

  function markAll(items) {
    items.forEach(it => read.add(it.id));
    /* prune read ids that no longer appear in the live feed */
    const live = new Set(items.map(it => it.id));
    read = new Set([...read].filter(id => live.has(id)));
    persist();
  }

  function unreadCount(items) {
    return items.filter(it => !read.has(it.id)).length;
  }

  return { build, markRead, markAll, unreadCount };
})();
