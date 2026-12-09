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
  var GOATCOUNTER = ''; // e.g. 'kazilinks'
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
