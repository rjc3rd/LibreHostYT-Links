// Which YouTube addresses LibreHost YT can open, and where. Shared by the extension's
// background script and the tests (tests/companion.test.js). Anything the app can't open
// (YouTube Music, Studio, sign-in, settings) returns null and stays on YouTube.
(function (root) {
  const VIDEO = /^[\w-]{11}$/;
  const LIST = /^[\w-]{10,64}$/;
  const HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com']);

  // "90", "90s", "1m30s", "1h2m3s" → seconds (0 when it isn't a time).
  function seconds(t) {
    const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(String(t || '').trim());
    if (!m || !String(t).trim()) return 0;
    return (Number(m[1] || 0) * 3600) + (Number(m[2] || 0) * 60) + Number(m[3] || 0);
  }

  function watch(id, q) {
    let out = `/watch?v=${id}`;
    const list = q.get('list');
    if (list && LIST.test(list)) out += `&list=${list}`;
    const t = seconds(q.get('t') || q.get('start'));
    if (t > 0) out += `&t=${t}`;
    return out;
  }

  // The app address for a YouTube address, or null to leave it alone.
  function appPath(address) {
    let u;
    try { u = new URL(address); } catch { return null; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    const host = u.hostname.toLowerCase();
    const q = u.searchParams;
    const p = u.pathname.replace(/\/+$/, '') || '/';
    let m;
    if (host === 'youtu.be') return (m = /^\/([\w-]{11})$/.exec(p)) ? watch(m[1], q) : null;
    if (!HOSTS.has(host)) return null;
    if (p === '/watch') return VIDEO.test(q.get('v') || '') ? watch(q.get('v'), q) : null;
    if ((m = /^\/(?:shorts|live|v|e)\/([\w-]{11})$/.exec(p))) return watch(m[1], q);
    if (p === '/playlist') return LIST.test(q.get('list') || '') ? `/playlist?list=${q.get('list')}` : null;
    if ((m = /^\/channel\/(UC[\w-]{22})(?:\/(?:videos|featured|shorts|streams|playlists))?$/.exec(p))) return `/channel/${m[1]}`;
    // Channel names: youtube.com/@name and the older /c/name and /user/name (needs LibreHost YT 0.4.2).
    if ((m = /^\/(@[^/]{1,300}|c\/[^/]{1,300}|user\/[^/]{1,300})(?:\/(?:videos|featured|shorts|streams|playlists|about))?$/.exec(p))) return `/${m[1]}`;
    if (p === '/results') { const s = (q.get('search_query') || q.get('q') || '').trim(); return s ? `/search?q=${encodeURIComponent(s)}` : null; }
    if (p === '/' || p === '/feed/subscriptions') return '/';
    return null;
  }

  // The app's address as typed in the options page: "https://yt.librehost.lan" (no path).
  function cleanBase(text) {
    let u;
    try { u = new URL(String(text || '').trim()); } catch { return null; }
    if ((u.protocol !== 'https:' && u.protocol !== 'http:') || u.username || u.password) return null;
    if (/(^|\.)(youtube\.com|youtu\.be)$/i.test(u.hostname)) return null; // would send YouTube to itself
    return u.origin;
  }

  const api = { appPath, cleanBase, seconds };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LibreHostRedirect = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
