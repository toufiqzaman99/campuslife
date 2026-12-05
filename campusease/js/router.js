/* ============================================================
 * CampusEase — minimal hash router
 * ============================================================ */
const ROUTES = ['home', 'enrollment', 'campus', 'events', 'faq', 'academic', 'profile', 'auth', 'admin'];

const Router = Vue.reactive({ name: 'home' });

function go(name) {
  if (ROUTES.includes(name)) {
    location.hash = '#/' + name;
  }
}

function parseHash() {
  const h = location.hash.replace(/^#\//, '') || 'home';
  Router.name = ROUTES.includes(h) ? h : 'home';
}
window.addEventListener('hashchange', parseHash);
