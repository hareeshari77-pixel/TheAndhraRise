/* TheAndhraRise: shared header links, in the page's language, with a menu on small screens */
(function(){
  var N = {en:{home:'Home', story:'3D story', map:"Today's map", atlas:'Atlas', amaravati:'Amaravati', born:'Born in', quiz:'Quiz', about:'About', menu:'Menu'},
           te:{home:'హోమ్', story:'3D కథ', map:'నేటి పటం', atlas:'అట్లాస్', amaravati:'అమరావతి', born:'పుట్టిన ఏడు', quiz:'క్విజ్', about:'మా గురించి', menu:'మెనూ'}};
  function lang(){ return document.documentElement.lang === 'te' ? 'te' : 'en'; }
  function paint(){ var L = N[lang()];
    document.querySelectorAll('[data-nav]').forEach(function(el){ el.textContent = L[el.getAttribute('data-nav')]; });
    document.querySelectorAll('.mbtn').forEach(function(b){ b.setAttribute('aria-label', L.menu); }); }
  function init(){
    paint();
    new MutationObserver(paint).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
    function mark(){ var here = location.pathname.split('/').pop() || 'index.html', exp = location.hash === '#explore';
      document.querySelectorAll('.snav a').forEach(function(a){ var h = a.getAttribute('href'), page = h.split('#')[0] || 'index.html';
        if (page === here && (h.indexOf('#explore') >= 0) === exp) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
    mark(); addEventListener('hashchange', mark);
    document.querySelectorAll('.mbtn').forEach(function(b){ var nav = document.getElementById(b.getAttribute('aria-controls'));
      b.addEventListener('click', function(e){ e.stopPropagation(); var o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
      document.addEventListener('click', function(e){ if (!nav.contains(e.target)){ nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
      nav.addEventListener('click', function(e){ if (e.target.closest('a')){ nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape'){ nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
