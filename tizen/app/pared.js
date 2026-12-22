// The TV's own app: a page kept on the TV that shows the wall (the web page tv/, the same the browser opens) over the whole
// screen. The wall is updated on the web as always, so this app is installed once. It speaks with the wall by messages
// (js/tvapp.js is the other side). Written for the 2020 TVs' engine (Chromium 69).
(function () {
  var mine = window.AJUSTES || {};
  var PAGE = mine.page || 'https://alodoo.github.io/ipad-wall/tv/';
  var HOST = PAGE.replace(/^(https?:\/\/[^\/]+).*$/, '$1');
  var CHECK = PAGE.replace(/tv\/(index\.html)?$/, 'version.json');
  var BACK = 10009, ESC = 27;
  var START = 25000, ALIVE = 90000; // how long without a word from the wall before opening it again: starting, and running
  var $ = function (id) { return document.getElementById(id); };
  var frame = $('wall'), cover = $('cover'), note = $('note'), bye = $('bye');
  var ready = false, heard = 0, opened = 0, offline = false, asking = false, byeAt = 0, byeTimer = 0;

  /* the wall is laid out at 1920×1080, the size Samsung gives to apps; if a TV gave more, it is drawn at that size */
  function fit() {
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    frame.style.transform = Math.abs(k - 1) < 0.02 ? 'none' : 'scale(' + k + ')';
  }

  function open() {
    ready = false; opened = heard = Date.now();
    cover.className = '';
    frame.src = PAGE + '?app=' + opened; // a new address each time, so no old copy is shown
  }

  function clock() {
    var d = new Date(), m = d.getMinutes();
    $('time').textContent = d.getHours() + ':' + (m < 10 ? '0' : '') + m;
  }

  /* is the web there? */
  function ask() {
    if (asking) return;
    asking = true;
    var done = function (ok) {
      if (!asking) return;
      asking = false;
      if (!ok) { offline = true; note.textContent = 'Sin conexión. Vuelvo a probar enseguida…'; return; }
      note.textContent = 'Abriendo la pared…';
      if (offline) { offline = false; open(); }
    };
    setTimeout(function () { done(false); }, 8000);
    fetch(CHECK + '?x=' + Date.now(), { cache: 'no-store', mode: 'no-cors' }).then(function () { done(true); }, function () { done(false); }); // any answer will do
  }

  function watch() {
    if (document.hidden) { heard = Date.now(); return; } // another app is in front: the TV stops our clocks
    clock();
    var quiet = Date.now() - heard;
    if (quiet > (ready ? ALIVE : offline ? 60000 : START)) { open(); return; }
    if (!ready && Date.now() - opened > 6000) ask();
  }

  function say(what) { frame.contentWindow.postMessage(what, HOST); }
  function focus() { try { frame.focus(); frame.contentWindow.focus(); } catch (e) { /* not there yet */ } }

  window.addEventListener('message', function (e) {
    if (e.source !== frame.contentWindow || e.origin !== HOST || !e.data) return;
    heard = Date.now();
    var what = e.data.wall;
    if (what === 'hello') { // it starts, or starts again by itself (every hour, and with each new version)
      if (ready) { ready = false; opened = heard; cover.className = ''; }
      say({ wall: 'app', calendarUrl: mine.calendarUrl || '' });
      focus();
    }
    if (what === 'ready' || (what === 'alive' && !ready)) { ready = true; offline = false; cover.className = 'off'; focus(); }
    if (what === 'exit') leave();
  });

  /* Atrás with nothing open: twice to leave, so one press too many does not close the wall */
  function leave() {
    if (Date.now() - byeAt < 3500) { quit(); return; }
    byeAt = Date.now();
    bye.className = 'on';
    clearTimeout(byeTimer);
    byeTimer = setTimeout(function () { bye.className = ''; }, 3500);
  }
  function quit() { try { window.tizen.application.getCurrentApplication().exit(); } catch (e) { bye.className = ''; } }

  /* the remote's keys go to the wall; if the TV gives them to this page, they are passed on */
  window.addEventListener('keydown', function (e) {
    e.preventDefault();
    if (!ready) { if (e.keyCode === BACK || e.keyCode === ESC) leave(); return; }
    say({ wall: 'key', code: e.keyCode });
    focus();
  });

  /* the wall is there to be looked at: no screensaver */
  function awake() {
    try {
      window.webapis.appcommon.setScreenSaver(window.webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF, function () {}, function () {});
    } catch (e) { /* not a TV */ }
  }

  document.addEventListener('visibilitychange', function () { if (!document.hidden) { heard = Date.now(); awake(); focus(); } });
  window.addEventListener('resize', fit);
  fit(); clock(); awake(); open();
  setInterval(watch, 5000);
  setInterval(awake, 600000);
})();
