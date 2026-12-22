// The wall inside the TV's own app (tizen/). The app is a small page kept on the TV that shows this one full screen and talks
// to it with messages: here is the wall's side. Nothing of this runs in a browser, nor on the iPad.
import { isScriptUrl } from './agenda.js';

/** Is this message from the app around us? The app's page is a file on the TV, never a web page. */
export function fromApp(e, parent) {
  return !!e && e.source === parent && !/^https?:/.test(String(e.origin)) && !!e.data && typeof e.data === 'object' && typeof e.data.wall === 'string';
}

/** What to do with the calendar address the app brings: 'keep' the one here, or 'save' the new one. */
export const addressFor = (mine, brought) => (!mine && isScriptUrl(brought) ? 'save' : 'keep');

/**
 * settings: the wall's; save(): keeps them on the TV; again(): starts with the new address when it can't be kept there.
 * remote(): the remote control, made when the app answers.
 */
export function connectTvApp({ settings, save, again, remote }) {
  if (window.parent === window) return;
  const app = window.parent, say = (wall, more) => app.postMessage({ wall, ...more }, '*');
  let keys = null;
  addEventListener('message', (e) => {
    if (!fromApp(e, app)) return;
    const { wall, calendarUrl, code } = e.data;
    if (wall === 'key') { keys?.key(code); return; } // the TV gave the key to the app's page
    if (wall !== 'app' || keys) return;
    document.documentElement.classList.add('tv-app');
    if (addressFor(settings.calendarUrl, calendarUrl) === 'save') {
      settings.calendarUrl = calendarUrl.trim();
      if (save()) { location.reload(); return; }
      again();
    }
    keys = remote({ exit: () => say('exit') });
    setInterval(() => say('alive'), 20000);
    const ready = () => { if (window.wallReady) say('ready'); else setTimeout(ready, 100); };
    ready();
  });
  say('hello');
}
