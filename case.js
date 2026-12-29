/* Shared by the four case study pages: side-nav dash lengths and the back-to-top button. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Each dash is as long as the section it points to (square-root scale, 8px to 32px).
  function sizeDashes() {
    var links = [].slice.call(document.querySelectorAll('.pillnav [data-toc]'));
    if (!links.length) return;
    var hs = links.map(function (l) {
      var s = document.getElementById(l.getAttribute('data-toc'));
      return s ? s.getBoundingClientRect().height : 0;
    });
    var max = Math.max.apply(null, hs) || 1;
    links.forEach(function (l, i) {
      if (!hs[i]) return;
      var len = Math.round(Math.max(8, Math.min(32, 32 * Math.sqrt(hs[i] / max))));
      l.style.setProperty('--dl', len + 'px');
    });
  }

  function topButton() {
    var b = document.querySelector('.to-top');
    if (b && b.isConnected) return b;
    b = document.createElement('button');
    b.type = 'button';
    b.className = 'to-top';
    b.setAttribute('aria-label', 'Back to top');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    document.body.appendChild(b);
    return b;
  }

  function onScroll() {
    topButton().classList.toggle('on', window.scrollY > window.innerHeight * 0.8);
  }

  function init() {
    sizeDashes();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { sizeDashes(); onScroll(); });
    window.addEventListener('load', sizeDashes);
    if (window.ResizeObserver) new ResizeObserver(sizeDashes).observe(document.body);
    // The page framework can re-render the nav after we sized it: size it again when that happens.
    if (window.MutationObserver) new MutationObserver(function () {
      var l = document.querySelector('.pillnav [data-toc]');
      if (l && !l.style.getPropertyValue('--dl')) sizeDashes();
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
