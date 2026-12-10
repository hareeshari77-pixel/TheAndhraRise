/* Amaravati master plan explorer: redrawn from the APCRDA Detailed Master Plan (2016). */
(function(){
'use strict';
var root = document.getElementById('pm'); if (!root) return;
var T = {
 en:{h:'Explore the master plan', s:'The official 2016 zoning map, redrawn. Tap anywhere to see what that land is planned for, or find a village.', find:'Find a village', all:'All', names:'Village names', lines:'Village boundaries', reset:'Reset view',
   tap:'Tap the map to see what the plan says about that spot.', near:'Near', share:'{p}% of the city · {k} sq km', share_note:'Areas are measured from the plan map and are approximate.',
   mix:'How the 217 sq km is planned', src:'Source', drawn:'Redrawn by TheAndhraRise from APCRDA’s Detailed Master Plan of 22 Feb 2016. Zone meanings from the Amaravati Zoning Regulations 2016. Later changes, such as the 2023 R5 housing zone and the 2024 Government Complex plan, are not shown.',
   out:'Outside the capital city line', zoom_in:'Zoom in', zoom_out:'Zoom out', vil:'village', krishna:'Krishna river', govt:'Government complex', hint:'Drag to move · pinch or scroll to zoom in for village names'},
 te:{h:'మాస్టర్ ప్లాన్‌ను చూడండి', s:'అధికారిక 2016 జోనింగ్ మ్యాప్, మళ్ళీ గీసినది. ఏ చోటైనా తాకి ఆ భూమిని దేనికి ప్లాన్ చేశారో చూడండి, లేదా గ్రామాన్ని వెతకండి.', find:'గ్రామాన్ని వెతకండి', all:'అన్నీ', names:'గ్రామాల పేర్లు', lines:'గ్రామ సరిహద్దులు', reset:'మొదటి వీక్షణ',
   tap:'ఆ చోటు గురించి ప్లాన్ ఏమి చెబుతుందో చూడటానికి మ్యాప్‌ను తాకండి.', near:'సమీపంలో', share:'నగరంలో {p}% · {k} చ.కి.మీ.', share_note:'విస్తీర్ణాలు ప్లాన్ మ్యాప్ నుంచి కొలిచినవి, సుమారుగా.',
   mix:'217 చ.కి.మీ.ను ఎలా ప్లాన్ చేశారు', src:'ఆధారం', drawn:'APCRDA 22 ఫిబ్ర 2016 వివరణాత్మక మాస్టర్ ప్లాన్ నుంచి TheAndhraRise మళ్ళీ గీసింది. జోన్ల అర్థాలు అమరావతి జోనింగ్ నిబంధనలు 2016 నుంచి. 2023 R5 గృహ జోన్, 2024 ప్రభుత్వ సముదాయ ప్లాన్ వంటి తర్వాతి మార్పులు ఇందులో లేవు.',
   out:'రాజధాని నగర సరిహద్దు బయట', zoom_in:'దగ్గరగా', zoom_out:'దూరంగా', vil:'గ్రామం', krishna:'కృష్ణా నది', govt:'ప్రభుత్వ సముదాయం', hint:'లాగి కదపండి · గ్రామాల పేర్ల కోసం రెండు వేళ్ళతో లేదా స్క్రోల్‌తో జూమ్ చేయండి'}};
function lang(){ return document.documentElement.lang === 'te' ? 'te' : 'en'; }
function t(k){ return T[lang()][k]; }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
var D, cls, W, H, ctx, base, grp = '', sel = null, showNames = true, showLines = true;
var view = {s:1, x:0, y:0}, fitS = 1;
var stage = root.querySelector('.pm-stage'), wrap = root.querySelector('.pm-wrap'), cv = root.querySelector('canvas'), lines = root.querySelector('.pm-lines'), svg = root.querySelector('svg');

function hexRgb(h){ return [parseInt(h.substr(1,2),16), parseInt(h.substr(3,2),16), parseInt(h.substr(5,2),16)]; }
function draw(){
  var img = ctx.createImageData(W, H), px = img.data, zi = {}, dim = [239,231,216];
  D.zones.forEach(function(z){ zi[z.i] = z; });
  var col = [];
  for (var i = 0; i < 25; i++){ var z = zi[i];
    if (i === 24){ col[i] = [194,89,59,255]; continue; }
    if (!z){ col[i] = [0,0,0,0]; continue; }
    var c = hexRgb(z.col), on = !grp || z.g === grp;
    if (sel !== null) on = on && (z.i === sel);
    col[i] = on ? [c[0],c[1],c[2],255] : [Math.round(c[0]*.25+dim[0]*.75), Math.round(c[1]*.25+dim[1]*.75), Math.round(c[2]*.25+dim[2]*.75), 255]; }
  for (var p = 0, n = W*H; p < n; p++){ var c2 = col[cls[p]]; px[p*4] = c2[0]; px[p*4+1] = c2[1]; px[p*4+2] = c2[2]; px[p*4+3] = c2[3]; }
  ctx.putImageData(img, 0, 0);
}
function apply(){
  wrap.style.transform = 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.s + ')';
  var fs = Math.max(7, 12.5 / view.s), zoomed = view.s >= fitS * 1.45;
  svg.classList.toggle('far', !zoomed);
  svg.querySelectorAll('text').forEach(function(el){ el.setAttribute('font-size', (el.classList.contains('big') ? fs * 1.15 : fs).toFixed(1)); el.setAttribute('stroke-width', (fs*0.28).toFixed(1)); });
  svg.querySelectorAll('circle.v').forEach(function(el){ el.setAttribute('r', (3.2 / view.s * 1.6).toFixed(1)); });
  var m = svg.querySelector('.mark'); if (m) m.setAttribute('r', (9 / view.s * 1.6).toFixed(1));
}
var bb = [0, 0, 1, 1];
function fit(){ var r = stage.getBoundingClientRect(), bw = bb[2]-bb[0], bh = bb[3]-bb[1]; fitS = Math.min(r.width / bw, r.height / bh) * 0.96; view.s = fitS; view.x = (r.width - bw*fitS) / 2 - bb[0]*fitS; view.y = (r.height - bh*fitS) / 2 - bb[1]*fitS; apply(); }
function clampView(){ var r = stage.getBoundingClientRect(), w = W*view.s, h = H*view.s;
  view.x = Math.min(Math.max(view.x, r.width - w - r.width*0.4), r.width*0.4); view.y = Math.min(Math.max(view.y, r.height - h - r.height*0.4), r.height*0.4); }
function zoomAt(f, cx, cy){ var ns = Math.min(Math.max(view.s * f, fitS*0.9), fitS*9); f = ns / view.s; view.x = cx - (cx - view.x)*f; view.y = cy - (cy - view.y)*f; view.s = ns; clampView(); apply(); }
function labels(){
  var L = lang(), o = '';
  o += '<text class="big" x="470" y="95" fill="#2C6B7D">' + esc(t('krishna')) + '</text>';
  o += '<text class="big" x="790" y="420" fill="#A9472C" text-anchor="start">' + esc(t('govt')) + '</text>';
  if (showNames) D.vil.forEach(function(v){ o += '<circle class="v" cx="' + v.p[0] + '" cy="' + v.p[1] + '" fill="#1F3A40" stroke="#fff" stroke-width="1"/><text class="vn" x="' + (v.p[0]+6) + '" y="' + (v.p[1]+4) + '" fill="#1F3A40">' + esc(L === 'te' ? v.te : v.n) + '</text>'; });
  D.lm.forEach(function(v){ o += '<text x="' + v.p[0] + '" y="' + (v.p[1]+18) + '" class="vn" fill="#8A5E10" font-style="italic" text-anchor="middle">' + esc(L === 'te' ? v.te : v.n) + '</text>'; });
  if (mark) o += '<circle class="mark" cx="' + mark[0] + '" cy="' + mark[1] + '" fill="none" stroke="#C2593B" stroke-width="3"/>';
  svg.innerHTML = o; apply();
}
var mark = null;
function nearest(x, y){ var b = null, bd = 1e12; D.vil.forEach(function(v){ var d = (v.p[0]-x)*(v.p[0]-x) + (v.p[1]-y)*(v.p[1]-y); if (d < bd){ bd = d; b = v; } }); return b; }
function info(x, y){
  var box = root.querySelector('.pm-info'), L = lang();
  if (x == null){ box.innerHTML = '<p class="pm-tip">' + esc(t('tap')) + '</p>'; return; }
  var k = cls[y*W + x], z = D.zones.filter(function(q){ return q.i === k; })[0];
  var v = nearest(x, y), near = v ? '<span class="pm-near">' + esc(t('near')) + ' ' + esc(L === 'te' ? v.te : v.n) + '</span>' : '';
  if (!z){ box.innerHTML = '<p class="pm-tip">' + esc(t('out')) + '</p>'; return; }
  box.innerHTML = '<div class="pm-zh"><i style="background:' + z.col + '"></i><b>' + esc(L === 'te' ? z.te : z.en) + '</b><code>' + esc(z.c === 'P3h' ? 'P3' : z.c) + '</code></div><p>' + esc(L === 'te' ? z.dt : z.de) + '</p><p class="pm-meta">' + esc(t('share').replace('{p}', z.pct).replace('{k}', z.km)) + (near ? ' · ' + near : '') + '</p>';
}
function chips(){
  var L = lang(), o = '<button type="button" data-g="" aria-pressed="' + (grp === '') + '">' + esc(t('all')) + '</button>';
  Object.keys(D.groups).forEach(function(g){ o += '<button type="button" data-g="' + g + '" aria-pressed="' + (grp === g) + '">' + esc(D.groups[g][L === 'te' ? 1 : 0]) + '</button>'; });
  root.querySelector('.pm-chips').innerHTML = o;
}
function mix(){
  var L = lang(), gs = Object.keys(D.groups), tot = D.total, bar = '', rows = '';
  var gcol = {res:'#f2c86b', com:'#2f8ef0', ind:'#a45be0', inst:'#ef4b3f', green:'#4fcf7a', infra:'#9a9aa6'};
  gs.forEach(function(g){ var zs = D.zones.filter(function(z){ return z.g === g; }), km = zs.reduce(function(s, z){ return s + z.km; }, 0), pc = km / tot * 100;
    bar += '<span style="width:' + pc.toFixed(2) + '%;background:' + gcol[g] + '" title="' + esc(D.groups[g][L === 'te' ? 1 : 0]) + ' ' + pc.toFixed(0) + '%"></span>';
    rows += '<li><button type="button" data-g="' + g + '"><i style="background:' + gcol[g] + '"></i><b>' + esc(D.groups[g][L === 'te' ? 1 : 0]) + '</b><span>' + pc.toFixed(0) + '% · ' + km.toFixed(1) + (L === 'te' ? ' చ.కి.మీ.' : ' sq km') + '</span></button><div class="pm-sub">' +
      zs.slice().sort(function(a, b){ return b.km - a.km; }).map(function(z){ return '<button type="button" data-z="' + z.i + '" aria-pressed="' + (sel === z.i) + '"><i style="background:' + z.col + '"></i>' + esc(L === 'te' ? z.te : z.en) + ' <em>' + z.pct + '%</em></button>'; }).join('') + '</div></li>'; });
  root.querySelector('.pm-mix').innerHTML = '<h3>' + esc(t('mix')) + '</h3><div class="pm-bar">' + bar + '</div><ul>' + rows + '</ul><p class="note">' + esc(t('share_note')) + '</p>';
}
function text(){
  var L = lang();
  root.querySelector('.pm-h').textContent = t('h'); root.querySelector('.pm-s').textContent = t('s');
  root.querySelector('.pm-find').placeholder = t('find');
  root.querySelector('.pm-names span').textContent = t('names'); root.querySelector('.pm-lns span').textContent = t('lines');
  root.querySelector('.pm-reset').textContent = t('reset'); root.querySelector('.pm-zi').setAttribute('aria-label', t('zoom_in')); root.querySelector('.pm-zo').setAttribute('aria-label', t('zoom_out'));
  root.querySelector('.pm-hint').textContent = t('hint');
  root.querySelector('#pm-vl').innerHTML = D.vil.slice().sort(function(a, b){ return a.n < b.n ? -1 : 1; }).map(function(v){ return '<option value="' + esc(L === 'te' ? v.te : v.n) + '">'; }).join('');
  root.querySelector('.pm-src').innerHTML = esc(t('drawn')) + ' ' + esc(t('src')) + ': <a href="' + esc(D.src[1]) + '" target="_blank" rel="noopener">' + esc(D.src[0]) + '</a> · <a href="' + esc(D.src2[1]) + '" target="_blank" rel="noopener">' + esc(D.src2[0]) + '</a>';
  chips(); mix(); labels(); info(lastPt ? lastPt[0] : null, lastPt ? lastPt[1] : null);
}
var lastPt = null;
function toImg(cx, cy){ var r = stage.getBoundingClientRect(); return [Math.floor((cx - r.left - view.x) / view.s), Math.floor((cy - r.top - view.y) / view.s)]; }
function pick(cx, cy){ var p = toImg(cx, cy); if (p[0] < 0 || p[1] < 0 || p[0] >= W || p[1] >= H) return; lastPt = p; mark = p; labels(); info(p[0], p[1]); }
function goVillage(q){ q = q.trim().toLowerCase(); if (!q) return;
  var v = D.vil.filter(function(x){ return x.n.toLowerCase() === q || x.te === q.trim(); })[0] || D.vil.filter(function(x){ return x.n.toLowerCase().indexOf(q) === 0 || x.te.indexOf(q) === 0; })[0];
  if (!v) return; var r = stage.getBoundingClientRect(); view.s = fitS * 4; view.x = r.width/2 - v.p[0]*view.s; view.y = r.height/2 - v.p[1]*view.s; clampView(); apply();
  lastPt = v.p.slice(); mark = v.p.slice(); labels(); info(v.p[0], v.p[1]); }

// pointer pan / pinch
var pts = {}, moved = 0, last = null, pinch = null;
stage.addEventListener('pointerdown', function(e){ stage.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; moved = 0; last = [e.clientX, e.clientY];
  var ks = Object.keys(pts); if (ks.length === 2){ var a = pts[ks[0]], b = pts[ks[1]]; pinch = {d: Math.hypot(a[0]-b[0], a[1]-b[1])}; } });
stage.addEventListener('pointermove', function(e){ if (!pts[e.pointerId]) return; pts[e.pointerId] = [e.clientX, e.clientY]; var ks = Object.keys(pts), r = stage.getBoundingClientRect();
  if (ks.length === 2 && pinch){ var a = pts[ks[0]], b = pts[ks[1]], d = Math.hypot(a[0]-b[0], a[1]-b[1]); zoomAt(d / pinch.d, (a[0]+b[0])/2 - r.left, (a[1]+b[1])/2 - r.top); pinch.d = d; moved = 99; return; }
  var dx = e.clientX - last[0], dy = e.clientY - last[1]; moved += Math.abs(dx) + Math.abs(dy); last = [e.clientX, e.clientY]; if (moved > 4){ view.x += dx; view.y += dy; clampView(); apply(); } });
function up(e){ var was = pts[e.pointerId]; delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null; if (was && moved <= 4 && e.type === 'pointerup') pick(e.clientX, e.clientY); }
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('wheel', function(e){ e.preventDefault(); var r = stage.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.2 : 1/1.2, e.clientX - r.left, e.clientY - r.top); }, {passive: false});
root.addEventListener('click', function(e){
  var b = e.target.closest('[data-g]'); if (b){ var g = b.getAttribute('data-g'); grp = (grp === g && b.closest('.pm-mix')) ? '' : g; sel = null; draw(); chips(); mix(); return; }
  b = e.target.closest('[data-z]'); if (b){ var z = +b.getAttribute('data-z'); sel = sel === z ? null : z; grp = ''; draw(); chips(); mix(); return; }
  if (e.target.closest('.pm-zi')){ var r = stage.getBoundingClientRect(); zoomAt(1.5, r.width/2, r.height/2); }
  if (e.target.closest('.pm-zo')){ var r2 = stage.getBoundingClientRect(); zoomAt(1/1.5, r2.width/2, r2.height/2); }
  if (e.target.closest('.pm-reset')){ grp = ''; sel = null; mark = null; lastPt = null; draw(); fit(); text(); }
});
root.querySelector('.pm-find').addEventListener('change', function(){ goVillage(this.value); });
root.querySelector('.pm-find').addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); goVillage(this.value); } });
root.querySelector('.pm-names input').addEventListener('change', function(){ showNames = this.checked; labels(); });
root.querySelector('.pm-lns input').addEventListener('change', function(){ showLines = this.checked; lines.style.display = showLines ? '' : 'none'; });
window.addEventListener('resize', function(){ var s = view.s / fitS; var r = stage.getBoundingClientRect(); if (s <= 1.01) fit(); else { var bw = bb[2]-bb[0], bh = bb[3]-bb[1]; fitS = Math.min(r.width / bw, r.height / bh) * 0.96; } });
new MutationObserver(function(){ if (D) text(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});

Promise.all([fetch('data/amaravati-plan.json').then(function(r){ return r.json(); }), new Promise(function(res, rej){ var im = new Image(); im.onload = function(){ res(im); }; im.onerror = rej; im.src = 'img/amaravati-plan.png'; })])
.then(function(a){ D = a[0]; var im = a[1]; W = D.w; H = D.h; cv.width = W; cv.height = H; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  wrap.style.width = W + 'px'; wrap.style.height = H + 'px';
  var tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; var tc = tmp.getContext('2d'); tc.drawImage(im, 0, 0); var px = tc.getImageData(0, 0, W, H).data;
  var lut = {}; D.zones.forEach(function(z){ var c = hexRgb(z.col); lut[c.join(',')] = z.i; }); lut['255,122,82'] = 24;
  cls = new Uint8Array(W*H); for (var p = 0, n = W*H; p < n; p++){ if (px[p*4+3] < 128) continue; var k = lut[px[p*4] + ',' + px[p*4+1] + ',' + px[p*4+2]]; cls[p] = k || 0; }
  var x0 = W, y0 = H, x1 = 0, y1 = 0; for (var q = 0; q < W*H; q++){ var cc = cls[q]; if (cc && cc !== 15){ var xx = q % W, yy = (q / W) | 0; if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; } } bb = [x0, y0, x1, y1];
  ctx = cv.getContext('2d'); draw(); fit(); text(); root.classList.add('ready'); })
.catch(function(){ root.querySelector('.pm-info').textContent = 'Could not load the plan map.'; });
})();
