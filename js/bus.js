// 即時同步層：有 Firebase 設定就用 Firebase；沒有就用「同一台電腦示範模式」（localStorage）
window.Bus = (function () {
  const cfg = window.FIREBASE_CONFIG;
  const live = !!(cfg && cfg.apiKey && cfg.databaseURL);
  let db = null, uid = null;
  const listeners = [];

  function lsTree() { try { return JSON.parse(localStorage.getItem('mm_local') || '{}'); } catch (e) { return {}; } }
  function getPath(tree, path) { return path.split('/').filter(Boolean).reduce((o, k) => (o && typeof o === 'object') ? o[k] : undefined, tree); }
  function setPath(tree, path, val) {
    const ks = path.split('/').filter(Boolean); let o = tree;
    ks.slice(0, -1).forEach(k => { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; o = o[k]; });
    if (val === null) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = val;
  }
  function fire() { const t = lsTree(); listeners.forEach(l => l.cb(getPath(t, l.path) ?? null)); }

  async function init() {
    if (live) {
      firebase.initializeApp(cfg);
      const cred = await firebase.auth().signInAnonymously();
      uid = cred.user.uid; db = firebase.database();
    } else {
      uid = sessionStorage.getItem('mm_uid');
      if (!uid) { uid = 'u' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('mm_uid', uid); }
      window.addEventListener('storage', e => { if (e.key === 'mm_local') fire(); });
    }
    return uid;
  }
  async function set(path, val) {
    if (live) {
      // Firebase 不接受 undefined，先清掉（null 代表刪除欄位）
      const clean = val === undefined ? null : JSON.parse(JSON.stringify(val));
      return db.ref(path).set(clean).catch(e => { console.error('Firebase 寫入失敗', path, e); throw e; });
    }
    const t = lsTree(); setPath(t, path, val); localStorage.setItem('mm_local', JSON.stringify(t)); fire();
  }
  async function get(path) {
    if (live) return (await db.ref(path).get()).val();
    return getPath(lsTree(), path) ?? null;
  }
  function on(path, cb) {
    if (live) { const r = db.ref(path); const h = s => cb(s.val()); r.on('value', h); return () => r.off('value', h); }
    const l = { path, cb }; listeners.push(l); cb(getPath(lsTree(), path) ?? null);
    return () => { const i = listeners.indexOf(l); if (i >= 0) listeners.splice(i, 1); };
  }
  return { init, set, get, on, live, get uid() { return uid; } };
})();
