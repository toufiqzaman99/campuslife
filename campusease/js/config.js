/* ============================================================
 * CampusEase — Firebase configuration
 * ------------------------------------------------------------
 * Leave apiKey empty to run in DEMO MODE (localStorage).
 * To enable the cloud backend, create a Firebase project at
 * https://console.firebase.google.com and paste the config.
 * ============================================================ */
const FIREBASE_CONFIG = {
  apiKey: '',            // e.g. "AIzaSy..."
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

const USE_FIREBASE = !!(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);

/* Campus centre used by the map module (demo coordinates) */
const CAMPUS_CENTER = [28.6657, 121.4112];
