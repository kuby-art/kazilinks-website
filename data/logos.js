/* ================================================================
   KAZILINKS: NEMBO ZA WAAJIRI
   ----------------------------------------------------------------
   Kazi ya mwajiri aliye hapa inapata nembo yake yenyewe (kwenye
   orodha ya kazi na ukurasa wa kazi), hata ikiongezwa na automation.
   Kila mstari: [jina la mwajiri (regex, herufi kubwa/ndogo sawa), picha]
   Picha: mraba, 192x192, background nyeupe, ndani ya assets/logos/.
   Nembo zimechukuliwa kutoka website rasmi za waajiri (9 Dec 2026).
   ================================================================ */
window.KAZI_LOGOS = [
  ['National Insurance Corporation|\\bNIC\\b', 'assets/logos/nic.png'],
  ['UDA Rapid Transit|\\bUDART\\b', 'assets/logos/udart.png'],
  ['Care ?& ?Cure', 'assets/logos/carecure.png'],
  ['Diamond Trust|\\bDTB\\b', 'assets/logos/dtb.png'],
  ['VisionFund', 'assets/logos/visionfund.png'],
  ['Amacha', 'assets/logos/amacha.png'],
  ['\\bDCB\\b', 'assets/logos/dcb.png']
];
window.kaziLogo = function (org) {
  var list = window.KAZI_LOGOS || [];
  for (var i = 0; i < list.length; i++) if (new RegExp(list[i][0], 'i').test(org || '')) return list[i][1];
  return '';
};
