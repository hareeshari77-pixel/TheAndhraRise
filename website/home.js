/* TheAndhraRise home: hero map, the scroll journey through the eras, this week in Amaravati */
(function(){
  'use strict';
  var S = {te:{
    skip:'ప్రధాన భాగానికి వెళ్ళండి', eye:'తెలుగు నేల చరిత్ర',
    h1:'<span class="ln"><span style="--i:0">రెండున్నర వేల ఏళ్ళు,</span></span><span class="ln"><span style="--i:1"><em>ఒకే స్క్రోల్‌లో.</em></span></span>',
    sub:'అశోకుని శాసనాల నుంచి అమరావతి కొత్త రాజధాని వరకు, ఆంధ్రప్రదేశ్, తెలంగాణ పటం ఎలా చేతులు మారిందో చూడండి. ఎవరు పాలించారు, ఎవరు ఎదిరించారు, ఏం మిగిల్చారు.',
    begin:'ప్రయాణం మొదలుపెట్టండి ↓', see3d:'3Dలో ఎగురుతూ చూడండి', c1:'యుగాలు', c2:'తేదీలున్న సంఘటనలు', c3:'భాషలు', c4n:'ఒకే పటం', c4:'మారుతూనే ఉంటుంది', scr:'కిందికి',
    skipj:'ప్రయాణం దాటవేయండి ↓', wh:'మీకు నచ్చిన దారిలో రండి', wp:'నేల మీదుగా 3Dలో ఎగరండి, ప్రతి యుగాన్ని లోతుగా చదవండి, రాజధాని నిర్మాణాన్ని అనుసరించండి, లేదా మిమ్మల్ని మీరు పరీక్షించుకోండి.',
    t1k:'3D కథ', t1h:'2,500 ఏళ్ళ మీదుగా ఎగరండి', t1p:'యుగం యుగంగా నేల మీదుగా సాగే ప్రయాణం; రాజధానులు, యుద్ధాలు, ఆలయాలు జరిగిన చోటే.',
    t2k:'అట్లాస్', t2h:'ప్రతి యుగం లోతుగా', t2p:'పాలకులు, ప్రత్యర్థులు, వ్యక్తులు, ప్రదేశాలు, వెతికి వడపోయగల 910 సంఘటనలు.',
    t3k:'అమరావతి', t3h:'రాజధాని, వారం వారం', t3p:'2014 నుంచి ప్రతి నిర్ణయం, కోర్టు కేసు, వాదన; ప్రతి వారం నవీకరణ.',
    t4k:'పుట్టిన ఏడు', t4h:'చరిత్రలో మీ ఏడాది', t4p:'మీరు పుట్టిన ఏడాది రాష్ట్రాన్ని ఎవరు పాలించారు, ఏం వార్తలు వచ్చాయి.',
    t6k:'ప్రదేశాలు', t6h:'చరిత్రలో 229 ప్రదేశాలు', t6p:'ఆలయాలు, కోటలు, బౌద్ధ క్షేత్రాలు, పాత రేవులు, హస్తకళల ఊళ్ళు; అవి ఏ యుగాలకు చెందినవో కూడా.', t5k:'రోజువారీ క్విజ్', t5h:'రోజుకు ఐదు ప్రశ్నలు', t5p:'వరుస కొనసాగించి, స్కోరు పంచుకోండి.',
    kh:'ఈ వారం అమరావతి', kmore:'పూర్తి అమరావతి లాగ్ →', fP:'తెలుగు నేల చరిత్ర, పటం మీద.',
    fData:'పటం డేటా © OpenStreetMap సహకారులు, GeoNames, India-WRIS, భారతీయ రైల్వే, ఇతరులు.',
    title:'TheAndhraRise · ఆంధ్రప్రదేశ్, తెలంగాణ 2,500 ఏళ్ళ చరిత్ర, యుగం యుగంగా'}};
  var U = {
    en:{era:'Era {i} of {n}', cap:'Capital', rule:'Rulers', opp:'Rivals', dyk:'Did you know?', read:'Read the chapter →', atlas:'Open in the atlas',
      days:'days since Amaravati\'s foundation stone (22 Oct 2015)', claim:'claim', upd:'Updated {d}', who:{}},
    te:{era:'{n}లో {i}వ యుగం', cap:'రాజధాని', rule:'పాలకులు', opp:'ప్రత్యర్థులు', dyk:'మీకు తెలుసా?', read:'అధ్యాయం చదవండి →', atlas:'అట్లాస్‌లో చూడండి',
      days:'అమరావతి శంకుస్థాపన (22 అక్టోబరు 2015) నుంచి గడిచిన రోజులు', claim:'వాదన', upd:'{d} నవీకరణ', who:{'AP govt':'ఏపీ ప్రభుత్వం', 'TDP':'టీడీపీ', 'YSRCP':'వైఎస్ఆర్‌సీపీ', 'Jana Sena':'జనసేన', 'BJP':'బీజేపీ', 'Centre':'కేంద్రం', 'Farmers':'రైతులు', 'High Court':'హైకోర్టు', 'Supreme Court':'సుప్రీంకోర్టు', 'NGT':'హరిత ట్రైబ్యునల్', 'Singapore':'సింగపూర్', 'World Bank':'ప్రపంచ బ్యాంకు', 'ADB':'ఏడీబీ', 'APCRDA':'ఏపీసీఆర్‌డీఏ', 'HUDCO':'హడ్కో', 'Legislative Council':'శాసన మండలి', 'Governor':'గవర్నర్', 'CPI(M)':'సీపీఐ(ఎం)', 'CPI':'సీపీఐ', 'IBM':'ఐబీఎం', 'Election':'ఎన్నికలు', 'Expert committee':'నిపుణుల కమిటీ', 'Critics':'విమర్శకులు', 'Media':'మీడియా'}}};
  var MON = {en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], te:['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జులై','ఆగస్టు','సెప్టెంబరు','అక్టోబరు','నవంబరు','డిసెంబరు']};
  var EN = {title: document.title}; document.querySelectorAll('[data-t]').forEach(function(el){ EN[el.getAttribute('data-t')] = el.innerHTML; }); S.en = EN;
  var L = 'en'; try { L = localStorage.getItem('ap-lang') === 'te' ? 'te' : 'en'; } catch(e){}
  var LI = function(){ return L === 'te' ? 1 : 0; };
  var $ = function(id){ return document.getElementById(id); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  function u(k, o){ var s = U[L][k]; if (o) for (var x in o) s = s.split('{' + x + '}').join(o[x]); return s; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function el(tag, attrs, parent){ var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }

  var J = null, AM = null, cur = -1, N = 0;

  function paint(){ var T = S[L]; document.documentElement.lang = L; document.title = T.title;
    document.querySelectorAll('[data-t]').forEach(function(e){ var v = T[e.getAttribute('data-t')]; if (v != null) e.innerHTML = v; });
    document.querySelectorAll('.lang button').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-l') === L); });
    if (J){ heroLabels(); var c = cur; cur = -1; show(c < 0 ? 0 : c, 0, true); rail(); }
    if (AM) week(); }
  document.querySelector('.lang').addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b || b.getAttribute('data-l') === L) return;
    L = b.getAttribute('data-l'); try { localStorage.setItem('ap-lang', L); } catch(e){} paint(); });

  // header turns solid after the hero
  var top = $('top'); function hdr(){ top.classList.toggle('solid', scrollY > 40); } addEventListener('scroll', hdr, {passive: true}); hdr();

  // reveal on scroll
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); }, {rootMargin: '0px 0px -10% 0px'}) : null;
  document.querySelectorAll('.rv').forEach(function(e){ if (io) io.observe(e); else e.classList.add('in'); });

  fetch('data/journey.json').then(function(r){ return r.json(); }).then(function(d){ J = d; N = d.eras.length; hero(); build(); paint(); onScroll(); });
  fetch('data/amaravati.json').then(function(r){ return r.json(); }).then(function(d){ AM = d; week(); }).catch(function(){});

  // ---------- hero map: the land draws itself, rivers start to flow
  var HL = null;
  function hero(){
    var s = $('hmap'), b = J.box; s.setAttribute('viewBox', [b[0] - 20, b[1] - 20, b[2] + 40, b[3] + 40].join(' '));
    var g = el('g', {}, s);
    J.nb.forEach(function(n){ el('path', {d: n.d, fill: '#EFE6D3', opacity: .55}, g); });
    var cols = {ncoast:'#E7CFA6', godavari:'#E9C58F', krishna:'#E3BC86', scoast:'#EACFA0', rayala:'#E2C9A0', tnorth:'#D9C6A2', tsouth:'#DFC59B'}, i = 0;
    for (var r in J.regions){ var p = el('path', {d: J.regions[r], fill: cols[r] || '#E6CFA6', stroke: '#FBF7EF', 'stroke-width': 1.4, opacity: 0}, g);
      p.style.transition = 'opacity 1.4s ' + (0.4 + i++ * 0.12) + 's'; (function(p){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ p.setAttribute('opacity', .9); }); }); })(p); }
    for (var k in J.outline){ var o = el('path', {d: J.outline[k], fill: 'none', stroke: '#1F3A40', 'stroke-width': 1.4, 'stroke-linejoin': 'round', 'class': 'draw'}, g);
      var len = o.getTotalLength ? o.getTotalLength() : 3000; o.style.setProperty('--len', len); }
    J.rivers.forEach(function(rv, i){ var w = rv.km > 600 ? 2.6 : rv.km > 250 ? 1.7 : 1.1;
      var p = el('path', {d: rv.d, 'class': 'riv draw', 'stroke-width': w}, g); var len = p.getTotalLength ? p.getTotalLength() : 1000;
      p.style.setProperty('--len', len); p.style.setProperty('--d', (0.9 + Math.min(i, 12) * 0.08) + 's');
      if (rv.km > 250) el('path', {d: rv.d, 'class': 'riv flow', stroke: '#fff', 'stroke-width': w * .55, opacity: .75}, g); });
    HL = el('g', {}, s);
    heroLabels();
  }
  function heroLabels(){
    if (!HL) return; HL.innerHTML = ''; var seen = {}, list = [];
    J.eras.forEach(function(e){ e.caps.forEach(function(c){ if (!seen[c[0]]){ seen[c[0]] = 1; list.push(c); } }); });
    var keep = ['Warangal', 'Hyderabad', 'Amaravati (Dharanikota)', 'Rajahmundry', 'Nagarjunakonda', 'Tirupati', 'Visakhapatnam', 'Kurnool', 'Kotilingala'], left = {'Nagarjunakonda': 1};
    list.filter(function(c){ return keep.indexOf(c[0]) >= 0; }).forEach(function(c, i){
      var g = el('g', {'class': 'ncap'}, HL); g.style.setProperty('--i', 10 + i);
      el('circle', {cx: c[2], cy: c[3], r: 6, fill: 'none', stroke: '#C2593B', 'stroke-width': 1.4, 'class': 'pin', style: '--d:' + (i * .35) + 's'}, g);
      el('circle', {cx: c[2], cy: c[3], r: 2.6, fill: '#1F3A40', stroke: 'none'}, g);
      var t = el('text', left[c[0]] ? {x: c[2] - 8, y: c[3] + 4, 'text-anchor': 'end'} : {x: c[2] + 8, y: c[3] + 4}, g); t.textContent = c[LI()].replace(/ \(.*\)/, ''); });
  }

  // ---------- the journey
  var M = {}, regEls = {}, nbEls = {}, capG, stEls = [];
  function build(){
    var s = $('jmap'), b = J.box; s.setAttribute('viewBox', [b[0] - 70, b[1] - 46, b[2] + 140, b[3] + 92].join(' '));
    el('rect', {x: b[0] - 3000, y: b[1] - 3000, width: b[2] + 6000, height: b[3] + 6000, fill: '#DCE8EA'}, s);
    var gn = el('g', {}, s); J.nb.forEach(function(n){ nbEls[n.r] = el('path', {d: n.d, 'class': 'nbr', fill: '#EEE6D6'}, gn); });
    var gr = el('g', {}, s); for (var r in J.regions){ regEls[r] = el('path', {d: J.regions[r], 'class': 'reg', fill: '#E6DCC8'}, gr);
      var t = el('title', {}, regEls[r]); }
    var gv = el('g', {}, s); J.rivers.forEach(function(rv){ el('path', {d: rv.d, 'class': 'riv', 'stroke-width': rv.km > 600 ? 2.2 : rv.km > 250 ? 1.5 : 1}, gv); });
    for (var k in J.outline){ var o = el('path', {d: J.outline[k], 'class': 'state'}, s); stEls.push(o); }
    capG = el('g', {}, s);
    $('journey').style.height = (N * 100 + 40) + 'vh';
    addEventListener('scroll', onScroll, {passive: true}); addEventListener('resize', onScroll);
    document.addEventListener('keydown', function(e){ var r = $('stage').getBoundingClientRect(); if (r.top > 1 || r.bottom < innerHeight - 1) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown'){ if (cur < N - 1){ e.preventDefault(); jump(cur + 1); } }
      else if (e.key === 'ArrowUp' || e.key === 'PageUp'){ if (cur > 0){ e.preventDefault(); jump(cur - 1); } } });
  }
  function jTop(){ return $('journey').getBoundingClientRect().top + scrollY; }
  function jump(i){ scrollTo({top: jTop() + i * innerHeight + 2, behavior: RM ? 'auto' : 'smooth'}); }
  function onScroll(){
    if (!J) return; var jt = $('journey'), r = jt.getBoundingClientRect(), span = r.height - innerHeight;
    var p = Math.max(0, Math.min(1, -r.top / span)), f = Math.min(N - 1, Math.floor(-r.top / innerHeight + .35));
    if (f < 0) f = 0;
    var fill = $('rail').querySelector('.fill'); if (fill) fill.style.width = (Math.min(1, Math.max(0, -r.top / (innerHeight * (N - 1)))) * 100) + '%';
    if (f !== cur) show(f, f > cur ? 1 : -1);
  }
  function rail(){
    var R = $('rail'), labs = {0: 1, 2: 1, 5: 1, 7: 1, 9: 1, 12: 1, 14: 1, 19: 1, 21: 1};
    R.innerHTML = '<div class="track"></div><div class="fill"></div>' + J.eras.map(function(e, i){ var x = (i / (N - 1) * 100).toFixed(2);
      return '<button type="button" data-i="' + i + '" style="left:' + x + '%" aria-label="' + esc(e.short[LI()]) + '"><span>' + esc(e.short[LI()]) + '</span></button>' +
        (labs[i] ? '<div class="lab" style="left:' + x + '%">' + esc(yr(e.from)) + '</div>' : ''); }).join('');
    R.onclick = function(ev){ var b = ev.target.closest('button'); if (b) jump(+b.getAttribute('data-i')); };
    mark(); onScroll();
  }
  function yr(s){ s = String(s).replace(/^c\.\s*/, '').replace(/^before\s*/, '‹ '); if (L === 'te') s = s.replace('BCE', 'క్రీ.పూ.').replace('CE', 'క్రీ.శ.'); return s; }
  function span(e){ var a = String(e.from), b = String(e.to || '');
    if (L === 'te'){ a = a.replace('before', '').replace('c.', 'సు.').replace('BCE', 'క్రీ.పూ.').replace('CE', 'క్రీ.శ.'); b = b.replace('c.', 'సు.').replace('BCE', 'క్రీ.పూ.').replace('CE', 'క్రీ.శ.').replace('today', 'నేటి వరకు');
      return b ? a.trim() + ' – ' + b : a.trim() + ' కి ముందు'; }
    return b ? a + ' – ' + b : a; }
  function mark(){ $('rail').querySelectorAll('button').forEach(function(b, i){ b.classList.toggle('on', i === cur); b.classList.toggle('past', i < cur); }); }

  function col(v){ return v === 'hatch' ? 'url(#hatch)' : v; }
  function show(i, dir, instant){
    var e = J.eras[i], li = LI(), prev = cur; cur = i; mark();
    // map
    var count = {};
    for (var r in regEls){ var k = e.map[r], pw = e.powers[k] || ['', '', '#E6DCC8'], f = col(pw[2]);
      if (regEls[r].getAttribute('fill') !== f && !instant){ regEls[r].classList.remove('pulse'); void regEls[r].getBBox(); regEls[r].classList.add('pulse'); }
      regEls[r].setAttribute('fill', f); regEls[r].firstChild.textContent = J.regname[r] + ': ' + pw[li];
      count[k] = (count[k] || 0) + 1; }
    for (var n in nbEls){ var nk = e.nb[n], np = nk && e.powers[nk]; nbEls[n].setAttribute('fill', np ? col(np[2]) : '#EEE6D6'); }
    var split = e.id === 'bifurcation' || e.id === 'jagan' || e.id === 'coalition';
    stEls.forEach(function(o){ o.style.opacity = split ? 1 : 0; });
    capG.innerHTML = '';
    e.nbcaps.forEach(function(c, j){ var g = el('g', {'class': 'ncap'}, capG); g.style.setProperty('--i', j);
      el('circle', {cx: c[2], cy: c[3], r: 3.2}, g); var t = el('text', {x: c[2] + 6, y: c[3] + 4}, g); t.textContent = c[li]; });
    e.caps.forEach(function(c, j){ var g = el('g', {'class': 'cap'}, capG); g.style.setProperty('--i', j + e.nbcaps.length);
      el('circle', {cx: c[2], cy: c[3], r: 5, 'class': 'h'}, g); el('circle', {cx: c[2], cy: c[3], r: 4.6, 'class': 'c'}, g);
      var t = el('text', {x: c[2] + 9, y: c[3] + 4.5}, g); t.textContent = c[li]; });
    // legend: powers inside the Telugu lands first, then neighbours
    var keys = Object.keys(count).sort(function(a, b){ return count[b] - count[a]; });
    var main = e.powers[keys[0]]; var tint = main && main[2] !== 'hatch' ? main[2] : '#A8741A';
    $('stage').style.setProperty('--tint', hexa(tint, .16));
    $('legend').innerHTML = keys.concat(Object.keys(e.powers).filter(function(k){ return keys.indexOf(k) < 0; })).slice(0, 6).map(function(k, j){ var p = e.powers[k];
      var sw = p[2] === 'hatch' ? 'background:repeating-linear-gradient(45deg,#E9E1D2 0 3px,#B9AE9A 3px 5px)' : 'background:' + p[2] + (keys.indexOf(k) < 0 ? ';opacity:.55' : '');
      return '<span style="--i:' + j + '"><i style="' + sw + '"></i>' + esc(p[li]) + '</span>'; }).join('');
    $('mapnote').textContent = e.note[li] || '';
    $('bigyr').innerHTML = esc(span(e)) + '<small>' + esc(u('era', {i: i + 1, n: N})) + '</small>';
    // panel
    var card = $('card'), old = card.querySelector('.lay.cur');
    var lay = document.createElement('div'); lay.className = 'lay cur' + (instant || RM ? '' : ' in' + (dir < 0 ? ' up' : ''));
    var words = e.name[li].split(' ').map(function(w, j){ return '<span class="w" style="--i:' + j + '">' + esc(w) + '</span>'; }).join(' ');
    var dyk = (e.dyk[li] && e.dyk[li][0]) || (e.dyk[0] && e.dyk[0][0]) || '';
    lay.innerHTML = '<div class="art"><img src="img/' + e.id + '.svg" alt="' + esc(e.art) + '" loading="' + (i < 2 ? 'eager' : 'lazy') + '"><span class="no">' + String(i + 1).padStart(2, '0') + '</span></div>' +
      '<p class="k">' + esc((L === 'te' ? 'అధ్యాయం ' : 'Chapter ') + String(i + 1).padStart(2, '0') + ' · ' + e.short[li]) + '</p><h2>' + (instant || RM ? esc(e.name[li]) : words) + '</h2><p class="s">' + esc(e.sum[li]) + '</p>' +
      '<dl class="facts"><dt>' + u('cap') + '</dt><dd>' + esc(e.capital[li]) + '</dd><dt>' + u('rule') + '</dt><dd>' + esc(e.rule[li]) + '</dd><dt>' + u('opp') + '</dt><dd>' + esc(e.opp[li]) + '</dd></dl>' +
      (dyk ? '<p class="dyk2"><b>' + u('dyk') + '</b> ' + esc(dyk) + '</p>' : '') +
      '<div class="go"><a class="btn" href="era/' + e.id + '.html">' + u('read') + '</a><a class="btn ghost" href="atlas.html#' + e.id + '">' + u('atlas') + '</a></div>';
    if (old && !instant && !RM){ old.classList.remove('cur'); old.classList.add('out'); old.style.setProperty('--dy', dir < 0 ? '28px' : '-28px'); setTimeout(function(){ old.remove(); }, 560); }
    else if (old) old.remove();
    card.appendChild(lay);
    // warm the next picture
    var nx = J.eras[i + 1]; if (nx){ var im = new Image(); im.src = 'img/' + nx.id + '.svg'; }
  }
  function hexa(h, a){ var m = /^#?([0-9a-f]{6})$/i.exec(h); if (!m) return 'rgba(168,116,26,' + a + ')'; var n = parseInt(m[1], 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }

  // ---------- this week in Amaravati
  function week(){
    var st = AM.status && AM.status.cards || [], days = Math.floor((Date.now() - Date.UTC(2015, 9, 22)) / 864e5);
    var nf = function(n){ return n.toLocaleString('en-IN'); };
    $('ws').innerHTML = '<div><b>' + nf(days) + '</b><span>' + u('days') + '</span></div>' +
      st.slice(0, 3).map(function(c){ return '<div><b>' + esc(L === 'te' ? c.v_te : c.v) + '</b><span>' + esc(L === 'te' ? c.l_te : c.l) + '</span></div>'; }).join('');
    var log = AM.log.slice().sort(function(a, b){ return a.d < b.d ? 1 : -1; }).slice(0, 4);
    $('wl').innerHTML = log.map(function(x){ var p = x.d.split('-'), t = (L === 'te' && x.tt) ? x.tt : x.t;
      return '<li><time datetime="' + x.d + '">' + (p[2] ? (+p[2]) + ' ' : '') + MON[L][+p[1] - 1] + ' ' + p[0] + '</time><p>' + esc(t) + '<em>' + esc(U[L].who[x.w] || x.w || '') + (x.cl ? ' · ' + u('claim') : '') + '</em></p></li>'; }).join('');
  }
})();
