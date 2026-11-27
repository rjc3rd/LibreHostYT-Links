/* global browser, LibreHostRedirect */
const input = document.getElementById('base');
const msg = document.getElementById('msg');
browser.storage.local.get({ base: 'https://yt.librehost.lan' }).then(s => { input.value = s.base; });
document.getElementById('f').addEventListener('submit', async e => {
  e.preventDefault();
  const base = LibreHostRedirect.cleanBase(input.value);
  if (!base) { msg.textContent = 'That is not an address the extension can use. Type it the way you open the app, for example https://yt.librehost.lan.'; return; }
  input.value = base;
  await browser.storage.local.set({ base });
  msg.textContent = `Saved. YouTube links now open at ${base}.`;
});
