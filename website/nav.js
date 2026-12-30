/* TheAndhraRise: shared header links, in the page's language, with a menu on small screens */
(function(){
  var N = {en:{home:'Home', story:'3D story', map:"Today's map", atlas:'Atlas', places:'Places', amaravati:'Amaravati', born:'Born in', quiz:'Quiz', about:'About', menu:'Menu'},
           te:{home:'హోమ్', story:'3D కథ', map:'నేటి పటం', atlas:'అట్లాస్', places:'ప్రదేశాలు', amaravati:'అమరావతి', born:'పుట్టిన ఏడు', quiz:'క్విజ్', about:'మా గురించి', menu:'మెనూ'}};
  function lang(){ return document.documentElement.lang === 'te' ? 'te' : 'en'; }
  function paint(){ var L = N[lang()];
    document.querySelectorAll('[data-nav]').forEach(function(el){ el.textContent = L[el.getAttribute('data-nav')]; });
    document.querySelectorAll('.mbtn').forEach(function(b){ b.setAttribute('aria-label', L.menu); }); }

  // ---------- looks: Godavari Morning (default), Palm Leaf, Night Ghat
  var LOOKS = [
    {id: '', en: 'Godavari Morning', te: 'గోదావరి ఉదయం', sen: 'Calm cream, teal and gold', ste: 'ప్రశాంతమైన క్రీమ్, నీలి, బంగారు రంగులు', sw: 'linear-gradient(135deg,#F7F2E8 0 48%,#1F3A40 48% 70%,#D9A441 70%)', tc: '#F7F2E8'},
    {id: 'palm', en: 'Palm Leaf', te: 'తాటాకు', sen: 'An inked palm-leaf manuscript', ste: 'సిరాతో రాసిన తాటాకు గ్రంథం', sw: 'linear-gradient(135deg,#EFE3C6 0 48%,#2B1D12 48% 70%,#A33A2E 70%)', tc: '#EFE3C6'},
    {id: 'night', en: 'Night Ghat', te: 'రాత్రి రేవు', sen: 'River steps at night, lamp-lit', ste: 'రాత్రి నది రేవు, దీపాల వెలుగు', sw: 'linear-gradient(135deg,#0E1A1E 0 48%,#E2AE4A 48% 70%,#F08A5D 70%)', tc: '#0E1A1E'},
    {id: 'kalam', en: 'Kalamkari', te: 'కలంకారీ', sen: 'Hand-painted cotton: madder red and indigo', ste: 'చేతితో రంగులద్దిన నూలు: మంజిష్ఠ ఎరుపు, నీలిమందు', sw: 'linear-gradient(135deg,#F4EADB 0 44%,#9E2B25 44% 66%,#1E3A6E 66% 84%,#C8962E 84%)', tc: '#F4EADB'}];
  var LT = {en: {title: 'Change the look', day: 'The 3D pages always show Godavari Morning.'}, te: {title: 'రూపం మార్చండి', day: '3D పేజీలు ఎప్పుడూ గోదావరి ఉదయం రూపంలోనే.'}};
  function curLook(){ try { return localStorage.getItem('ap-look') || ''; } catch(e){ return ''; } }
  function applyLook(id){ var h = document.documentElement; h.classList.add('looking');
    if (id && !h.hasAttribute('data-daylight')) h.setAttribute('data-look', id); else h.removeAttribute('data-look');
    try { if (id) localStorage.setItem('ap-look', id); else localStorage.removeItem('ap-look'); } catch(e){}
    var lk = LOOKS.filter(function(l){ return l.id === id; })[0] || LOOKS[0], m = document.querySelector('meta[name=theme-color]'); if (m && !h.hasAttribute('data-daylight')) m.content = lk.tc;
    setTimeout(function(){ h.classList.remove('looking'); }, 650);
    document.querySelectorAll('.looks .menu button').forEach(function(b){ b.setAttribute('aria-checked', b.getAttribute('data-look') === id); }); }
  function looks(){
    var top = document.querySelector('.top'); if (!top || top.querySelector('.looks')) return;
    var w = document.createElement('div'); w.className = 'looks';
    w.innerHTML = '<button type="button" aria-haspopup="true" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7" r="1.2" fill="currentColor"/><circle cx="15" cy="7.5" r="1.2" fill="currentColor"/></svg></button><div class="menu" role="menu"></div>';
    var lang = top.querySelector('.lang'); if (lang) top.insertBefore(w, lang); else { var mb = top.querySelector('.mbtn'); top.insertBefore(w, mb || null); }
    var btn = w.firstChild;
    btn.addEventListener('click', function(e){ e.stopPropagation(); var o = w.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function(e){ if (!w.contains(e.target)){ w.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape'){ w.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
    w.querySelector('.menu').addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b) return; applyLook(b.getAttribute('data-look')); });
    paintLooks(); }
  function paintLooks(){ var L = lang(), m = document.querySelector('.looks .menu'); if (!m) return; var c = curLook();
    document.querySelector('.looks>button').setAttribute('aria-label', LT[L].title); document.querySelector('.looks>button').title = LT[L].title;
    m.innerHTML = LOOKS.map(function(l){ return '<button type="button" role="menuitemradio" data-look="' + l.id + '" aria-checked="' + (l.id === c) + '"><i style="background:' + l.sw + '"></i><span>' + l[L] + '<small>' + (L === 'te' ? l.ste : l.sen) + '</small></span></button>'; }).join('') +
      (document.documentElement.hasAttribute('data-daylight') ? '<p>' + LT[L].day + '</p>' : ''); }
  function init(){
    paint(); looks();
    new MutationObserver(function(){ paint(); paintLooks(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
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
