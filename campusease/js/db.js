/* ============================================================
 * CampusEase — data layer
 * ------------------------------------------------------------
 * Abstract data layer with two interchangeable backends:
 *   - Firebase (Authentication + Cloud Firestore) when a real
 *     config is present in js/config.js
 *   - DEMO MODE (localStorage) so the platform runs instantly
 *     without any cloud setup.
 * Collections: faq, pois, events, announcements, users, profiles
 * ============================================================ */
const DB = (() => {
  let mode = 'local';
  let fAuth = null;
  let fStore = null;
  const sessKey = 'ce_session';
  const usersKey = 'ce_users';
  const colPrefix = 'ce_col_';
  const profPrefix = 'ce_profile_';
  let authCbs = [];

  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
    del(k) { localStorage.removeItem(k); },
  };

  const uid = () => 'id_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  /* incremental seed version — bumps add new demo content without
     overwriting anything an administrator has edited or deleted */
  const SEED_VERSION = 2;
  const seedVersionKey = 'ce_seed_version';

  function mergeSeed(coll, arr) {
    const known = new Set(arr.map(x => x.title_en || x.question_en || x.name_en).filter(Boolean));
    let changed = false;
    (SEED[coll] || []).forEach((item, i) => {
      const key = item.title_en || item.question_en || item.name_en;
      if (key && known.has(key)) return;
      arr.push({ id: item.id || coll + '_seed_' + i, ...item });
      if (key) known.add(key);
      changed = true;
    });
    return changed;
  }

  /* ---------------- init ---------------- */
  function init() {
    if (typeof USE_FIREBASE !== 'undefined' && USE_FIREBASE && typeof firebase !== 'undefined') {
      try {
        firebase.initializeApp(FIREBASE_CONFIG);
        fAuth = firebase.auth();
        fStore = firebase.firestore();
        mode = 'firebase';
      } catch (e) {
        console.warn('[CampusEase] Firebase init failed — demo mode', e);
        mode = 'local';
      }
    }
    if (mode === 'local') {
      if (!ls.get(usersKey)) {
        ls.set(usersKey, [
          { uid: 'u_admin', email: 'admin@campus.edu', pw: btoa('admin123'), name: 'Administrator', role: 'admin' },
          { uid: 'u_student', email: 'student@campus.edu', pw: btoa('123456'), name: 'Demo Student', role: 'student' },
        ]);
      }
      // Seed database collections (bilingual content) on first run
      for (const coll of ['faq', 'pois', 'events', 'announcements']) {
        const key = colPrefix + coll;
        if (!ls.get(key)) {
          ls.set(key, (SEED[coll] || []).map((item, i) =>
            ({ id: item.id || coll + '_' + i, ...item })));
        }
      }
      // Additive migration: append newly introduced demo content once
      if ((ls.get(seedVersionKey) || 1) < SEED_VERSION) {
        for (const coll of ['faq', 'pois', 'events', 'announcements']) {
          const key = colPrefix + coll;
          const arr = ls.get(key) || [];
          if (mergeSeed(coll, arr)) ls.set(key, arr);
        }
        ls.set(seedVersionKey, SEED_VERSION);
      }
    }
  }

  /* ---------------- auth ---------------- */
  async function register({ email, password, name }) {
    email = String(email).trim().toLowerCase();
    if (mode === 'firebase') {
      const cred = await fAuth.createUserWithEmailAndPassword(email, password);
      await saveProfile(cred.user.uid, { name, role: 'student' });
      return cred.user;
    }
    const users = ls.get(usersKey) || [];
    if (users.some(u => u.email === email)) throw new Error('Email already registered');
    const user = { uid: uid(), email, pw: btoa(password), name: name || email, role: 'student' };
    users.push(user);
    ls.set(usersKey, users);
    ls.set(sessKey, user.uid);
    saveProfile(user.uid, { name: user.name, role: user.role });
    emit(user);
    return user;
  }

  async function login(email, password) {
    email = String(email).trim().toLowerCase();
    if (mode === 'firebase') {
      const cred = await fAuth.signInWithEmailAndPassword(email, password);
      return cred.user;
    }
    const users = ls.get(usersKey) || [];
    const user = users.find(u => u.email === email && u.pw === btoa(password));
    if (!user) throw new Error('Invalid email or password');
    ls.set(sessKey, user.uid);
    emit(user);
    return user;
  }

  async function logout() {
    if (mode === 'firebase') { await fAuth.signOut(); return; }
    ls.del(sessKey);
    emit(null);
  }

  function onAuth(cb) { authCbs.push(cb); }
  function emit(u) { authCbs.forEach(cb => cb(u)); }

  function currentUser() {
    if (mode === 'firebase') {
      const u = fAuth.currentUser;
      return u ? { uid: u.uid, email: u.email } : null;
    }
    const sid = ls.get(sessKey);
    if (!sid) return null;
    const users = ls.get(usersKey) || [];
    const u = users.find(x => x.uid === sid);
    return u ? { uid: u.uid, email: u.email, name: u.name, role: u.role } : null;
  }

  /* ---------------- collections ---------------- */
  async function list(coll) {
    if (mode === 'firebase') {
      const snap = await fStore.collection(coll).get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return ls.get(colPrefix + coll) || [];
  }

  async function add(coll, data) {
    const id = uid();
    if (mode === 'firebase') {
      await fStore.collection(coll).doc(id).set({ ...data });
      return id;
    }
    const arr = ls.get(colPrefix + coll) || [];
    arr.push({ id, ...data });
    ls.set(colPrefix + coll, arr);
    return id;
  }

  async function update(coll, id, patch) {
    if (mode === 'firebase') {
      await fStore.collection(coll).doc(id).update(patch);
      return;
    }
    const arr = ls.get(colPrefix + coll) || [];
    const i = arr.findIndex(x => x.id === id);
    if (i >= 0) { arr[i] = { ...arr[i], ...patch }; ls.set(colPrefix + coll, arr); }
  }

  async function remove(coll, id) {
    if (mode === 'firebase') {
      await fStore.collection(coll).doc(id).delete();
      return;
    }
    let arr = ls.get(colPrefix + coll) || [];
    arr = arr.filter(x => x.id !== id);
    ls.set(colPrefix + coll, arr);
  }

  /* ---------------- user profile (checklists, deadlines, interests) ---------------- */
  function freshProfile() {
    return {
      name: '',
      role: 'student',
      interests: ['culture', 'service'],
      checklistDone: {},      // checklist item id -> true
      deadlines: (SEED.deadlines || []).map(d => ({ ...d, done: false })),
      savedEvents: [],
      grades: {},
    };
  }

  async function getProfile(uid) {
    if (mode === 'firebase') {
      const doc = await fStore.collection('profiles').doc(uid).get();
      return { ...freshProfile(), ...(doc.exists ? doc.data() : {}) };
    }
    return { ...freshProfile(), ...(ls.get(profPrefix + uid) || {}) };
  }

  async function saveProfile(uid, patch) {
    if (mode === 'firebase') {
      await fStore.collection('profiles').doc(uid).set(patch, { merge: true });
      return;
    }
    const cur = ls.get(profPrefix + uid) || {};
    ls.set(profPrefix + uid, { ...cur, ...patch });
  }

  async function listUsers() {
    if (mode === 'firebase') {
      const snap = await fStore.collection('profiles').get();
      return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
    }
    return (ls.get(usersKey) || []).map(u => ({ uid: u.uid, email: u.email, name: u.name, role: u.role }));
  }

  return { init, mode: () => mode, register, login, logout, onAuth, currentUser,
           list, add, update, remove, getProfile, saveProfile, listUsers };
})();
