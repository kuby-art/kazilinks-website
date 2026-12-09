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
