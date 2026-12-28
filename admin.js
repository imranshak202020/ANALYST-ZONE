/* ============================================================
   Analyst Zone — Fast Read-Only Firestore Bootstrap (Jarvis)
   ============================================================ */

const firebaseConfig = {
  apiKey: "AIzaSyDpVmh2-6YpQUWVGjiXfhT9mmua_s_gwx8",
  authDomain: "my-website-f5012.firebaseapp.com",
  projectId: "my-website-f5012",
  storageBucket: "my-website-f5012.firebasestorage.app",
  messagingSenderId: "945567270401",
  appId: "1:945567270401:web:ca626d7d90bd6dcbd92200"
};

let db = null;
const __azDbWaiters = [];

window.azWhenDbReady = function (cb) {
  if (typeof cb !== 'function') return;
  if (db) {
    cb(db);
  } else {
    __azDbWaiters.push(cb);
  }
};

(function loadFirebaseSdk() {
  ['https://www.gstatic.com', 'https://firestore.googleapis.com'].forEach(href => {
    const l = document.createElement('link');
    l.rel = 'preconnect';
    l.href = href;
    l.crossOrigin = 'anonymous';
    document.head.appendChild(l);
  });

  // Load both scripts in parallel with async=false so browser downloads
  // them simultaneously while executing strictly in order.
  const s1 = document.createElement('script');
  s1.src = "https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js";
  s1.async = false;

  const s2 = document.createElement('script');
  s2.src = "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js";
  s2.async = false;
  s2.onload = initFirestore;

  document.head.appendChild(s1);
  document.head.appendChild(s2);
})();

function initFirestore() {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.firestore();
  try {
    db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
  } catch (e) {}

  window.db = db;
  window.__azIsAdmin = false;
  window.__azEditMode = false;

  while (__azDbWaiters.length) {
    const fn = __azDbWaiters.shift();
    try { fn(db); } catch (e) { console.error(e); }
  }
  document.dispatchEvent(new CustomEvent('az-db-ready', { detail: { db } }));
}
