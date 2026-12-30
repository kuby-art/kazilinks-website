/* KaziLinks: shared page script (mobile menu) */
(function () {
  var nav = document.querySelector('.site-nav');
  var btn = document.querySelector('.menu-toggle');
  if (!nav || !btn) return;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.lbl').textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  // close after choosing a link, or on Escape
  nav.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); } });
})();

/* ── Visitor stats (GoatCounter: free, no cookies, no consent banner needed) ──
   To switch on: create a free account at https://www.goatcounter.com with the
   code "kazilinks", then put that code below. Until then nothing is loaded.
   It counts page views, plus every WhatsApp and advert click as an event, e.g.
   "wa/cv-check", "wa/job", "advert/job", so you can see which buttons bring clients. */
(function () {
  var GOATCOUNTER = 'kazilinks'; // https://kazilinks.goatcounter.com
  if (!GOATCOUNTER || location.protocol === 'file:') return;
  window.goatcounter = { no_onload: false };
  var s = document.createElement('script');
  s.async = true; s.src = '//gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER + '.goatcounter.com/count');
  document.head.appendChild(s);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var href = a.getAttribute('href') || '';
    var kind = /wa\.me\/255/.test(href) ? 'wa' : /wa\.me\/\?/.test(href) ? 'share' : a.closest('.acts, .jp-acts') && /^https?:/.test(href) ? 'advert' : '';
    if (!kind) return;
    var where = a.classList.contains('wa-float') ? 'float'
      : a.closest('.job, .jp') ? 'job'
      : (a.closest('section[id]') || {}).id || 'page';
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: kind + '/' + where, title: (a.textContent || '').trim().slice(0, 60), event: true });
    }
  });
})();

/* ── Language: English / Kiswahili ──
   The page is written in English. Choosing Kiswahili loads assets/sw.js and
   translates the page in place (also text the jobs list adds later).
   The choice is remembered on this phone. A link with ?lang=sw opens in Kiswahili. */
(function () {
  var KEY = 'kazilinks-lang';
  var me = document.currentScript || document.querySelector('script[src*="site.js"]');
  var swSrc = me ? me.src.replace(/site\.js(\?.*)?$/, 'sw.js') : 'assets/sw.js';
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };

  var p = new URLSearchParams(location.search).get('lang');
  if (p === 'sw' || p === 'en') set(p);
  var lang = get() === 'sw' ? 'sw' : 'en';

  // the switch, next to the menu button
  var wrap = document.querySelector('.site-nav > .wrap');
  if (wrap) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-toggle';
    b.lang = lang === 'sw' ? 'en' : 'sw';
    b.textContent = lang === 'sw' ? 'English' : 'Kiswahili';
    b.setAttribute('aria-label', lang === 'sw' ? 'Switch to English' : 'Badili lugha kuwa Kiswahili');
    b.addEventListener('click', function () {
      set(lang === 'sw' ? 'en' : 'sw');
      var u = new URL(location.href); u.searchParams.delete('lang');
      location.replace(u.href);
    });
    wrap.appendChild(b);
  }
  if (lang !== 'sw') return;

  document.documentElement.lang = 'sw';
  document.documentElement.classList.add('lang-sw');
  var s = document.createElement('script');
  s.src = swSrc;
  s.onload = function () {
    var SW = window.KAZI_SW; if (!SW) return;
    var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
    var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };

    function doText(n) {
      var v = n.nodeValue, t = v.replace(/\s+/g, ' ').trim();
      if (!t || !/[A-Za-z]/.test(t)) return;
      var r = SW.text(t);
      // keep a single space where the original had one, so words don't run into links
      if (r && r !== t) n.nodeValue = (/^\s/.test(v) ? ' ' : '') + r + (/\s$/.test(v) ? ' ' : '');
    }
    function doEl(el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute && el.getAttribute(a); if (!v) return;
        var r = SW.text(v.trim()); if (r && r !== v) el.setAttribute(a, r);
      });
      if (el.tagName === 'A' && /wa\.me\//.test(el.getAttribute('href') || '')) {
        try {
          var u = new URL(el.href), msg = u.searchParams.get('text');
          var r = msg && SW.wa(msg);
          if (r && r !== msg) { u.searchParams.set('text', r); el.setAttribute('href', u.href); }
        } catch (e) {}
      }
    }
    function run(root) {
      if (root.nodeType === 3) { if (!SKIP[root.parentNode && root.parentNode.nodeName]) doText(root); return; }
      if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
      doEl(root);
      root.querySelectorAll('*').forEach(function (el) { if (!SKIP[el.nodeName]) doEl(el); });
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) { return SKIP[n.parentNode.nodeName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
      });
      var list = [], n; while ((n = w.nextNode())) list.push(n);
      list.forEach(doText);
    }
    run(document.body);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(run);
        else if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doEl(m.target);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder'] });
  };
  document.head.appendChild(s);
})();

/* ── KaziLinks on the home screen: opens like an app, with our icon ──
   Android and computers with Chrome or Edge: the browser's own install box.
   iPhone and other browsers: short steps, because they have no such box. */
(function () {
  if (location.protocol === 'file:') return;
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/app-sw.js').catch(function () {});
  if (standalone) return;

  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview/i.test(ua);
  var android = /Android/.test(ua);
  var ask = null, dlg = null, spots = [];
  var count = function (p, t) { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: p, title: t, event: true }); };
  var show = function (on) { spots.forEach(function (s) { s.hidden = !on; }); };

  function steps() {
    if (inApp) return ios
      ? ['Tap the menu on this page and choose to open it in Safari.', 'Then tap "Add to home screen" on our page again.']
      : ['Tap the menu on this page and choose to open it in Chrome.', 'Then tap "Add to home screen" on our page again.'];
    if (ios) return ['Tap the Share button of your browser.', 'Scroll down and tap "Add to Home Screen".', 'Tap "Add".'];
    if (android) return ['Tap the menu of your browser (the three dots).', 'Tap "Add to Home screen" or "Install app".', 'Confirm, and the KaziLinks icon appears on your phone.'];
    return ['Open this page in Chrome or Edge.', 'Click the install icon in the address bar.', 'Click "Install".'];
  }
  function help() {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'app-dlg'; dlg.setAttribute('aria-labelledby', 'app-dlg-t');
      dlg.innerHTML = '<img src="/assets/icon-192.png" alt="" width="64" height="64"><h2 id="app-dlg-t">Add KaziLinks to your phone</h2><ol>'
        + steps().map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><button type="button" class="btn btn-primary">Got it</button>';
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('button')) dlg.close(); });
      document.body.appendChild(dlg);
    }
    dlg.showModal();
  }
  function add() {
    count('app/click', 'Add to home screen');
    if (!ask) return help();
    var a = ask; ask = null; // the browser allows each prompt only once
    a.prompt();
  }

  // the menu on phones, the footer of every page, and the card under the jobs list
  var menu = document.getElementById('menu');
  if (menu) {
    var li = document.createElement('li'); li.className = 'menu-app';
    li.innerHTML = '<a href="#" role="button" data-app>Add to home screen</a>';
    menu.insertBefore(li, menu.lastElementChild); spots.push(li);
  }
  var wa = document.querySelector('.foot-wa');
  if (wa) {
    wa.insertAdjacentHTML('afterend', '<button type="button" class="foot-app" data-app><img src="/assets/icon-192.png" alt="" width="24" height="24"><span>Add to home screen</span></button>');
    spots.push(wa.nextElementSibling);
  }
  var card = document.getElementById('app-card'); if (card) spots.push(card);
  show(true);

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-app]'); if (!b) return;
    e.preventDefault(); add();
  });
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; show(true); });
  addEventListener('appinstalled', function () { ask = null; show(false); count('app/installed', 'KaziLinks installed'); });
})();
