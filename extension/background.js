// Opens YouTube links in LibreHost YT instead: a link in an email, a typed address or a
// bookmark to youtube.com or youtu.be goes to the same video, playlist, channel or search in
// the app, and the address bar shows the app's address.
//
// Left alone: YouTube's embedded player inside the app and on other sites (only whole-page
// visits are redirected), pages the app can't show (see redirect.js), and anything opened
// from the app itself, such as its "Watch on YouTube" button for videos that can't be embedded.
/* global browser, LibreHostRedirect */
const DEFAULT_BASE = 'https://yt.librehost.lan';
let base = DEFAULT_BASE;
let on = true;

async function load() {
  const s = await browser.storage.local.get({ base: DEFAULT_BASE, on: true });
  base = LibreHostRedirect.cleanBase(s.base) || DEFAULT_BASE;
  on = s.on !== false;
  badge();
}

function badge() {
  browser.browserAction.setBadgeText({ text: on ? '' : 'off' });
  browser.browserAction.setBadgeBackgroundColor({ color: '#6b7280' });
  browser.browserAction.setTitle({ title: on ? `YouTube links open in LibreHost YT (${base}). Click to turn off.` : 'Turned off: YouTube links open on YouTube. Click to turn on.' });
}

function fromApp(details) {
  // originUrl: the page the visit came from (a click in the app, or the app's own redirect).
  try { return !!details.originUrl && new URL(details.originUrl).origin === base; } catch { return false; }
}

browser.webRequest.onBeforeRequest.addListener(details => {
  if (!on || details.method !== 'GET' || fromApp(details)) return {};
  const path = LibreHostRedirect.appPath(details.url);
  return path ? { redirectUrl: base + path } : {};
}, { urls: ['*://youtube.com/*', '*://www.youtube.com/*', '*://m.youtube.com/*', '*://youtu.be/*'], types: ['main_frame'] }, ['blocking']);

browser.browserAction.onClicked.addListener(async () => {
  on = !on;
  await browser.storage.local.set({ on });
  badge();
});

browser.storage.onChanged.addListener(load);
load();
