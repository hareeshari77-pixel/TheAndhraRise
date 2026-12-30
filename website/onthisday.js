/* TheAndhraRise: "On this day" on the home page. Shows dated events for today's day and month,
   topped up with the next few days when today has fewer than three. Each event links to its era chapter and its source. */
(function(){
  var box = document.getElementById('otd'); if (!box) return;
  var MON = {en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
             te: ['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జులై','ఆగస్టు','సెప్టెంబరు','అక్టోబరు','నవంబరు','డిసెంబరు']};
  var U = {en: {h: 'On this day: {d}', p: 'What happened in the Telugu lands on this date, across the centuries.', p2: 'Nothing is recorded for today itself, so here are the next few days.', era: 'Read the era →', src: 'Source', soon: 'Coming up'},
           te: {h: 'ఈ రోజు చరిత్రలో: {d}', p: 'శతాబ్దాలుగా తెలుగు నేలపై ఈ తేదీన జరిగినవి.', p2: 'ఈ రోజుకు నమోదైనవి లేవు, అందుకే రాబోయే రోజులవి.', era: 'ఆ యుగం చదవండి →', src: 'ఆధారం', soon: 'త్వరలో'}};
  var D = null;
  function lang(){ return document.documentElement.lang === 'te' ? 'te' : 'en'; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function md(d){ return ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function fmt(m, L){ var p = m.split('-'), n = +p[1], mo = MON[L][+p[0] - 1]; return L === 'te' ? mo + ' ' + n : n + ' ' + mo; }
  function pick(){
    var now = new Date(), today = md(now), byMd = {};
    D.events.forEach(function(e, i){ if (e.md) (byMd[e.md] = byMd[e.md] || []).push(e); });
    var list = (byMd[today] || []).slice().sort(function(a, b){ return a.k - b.k; }).map(function(e){ return [e, today]; });
    var only = !list.length;
    for (var k = 1; list.length < 3 && k <= 10; k++){
      var d = new Date(now.getTime() + k * 864e5), m = md(d);
      (byMd[m] || []).sort(function(a, b){ return a.k - b.k; }).forEach(function(e){ if (list.length < 4) list.push([e, m]); });
    }
    return {today: today, list: list.slice(0, 6), only: only};
  }
  function render(){
    if (!D) return; var L = lang(), T = U[L], r = pick(); if (!r.list.length) return;
    document.getElementById('oh').textContent = T.h.replace('{d}', fmt(r.today, L));
    document.getElementById('op').textContent = r.only ? T.p2 : T.p;
    document.getElementById('otdl').innerHTML = r.list.map(function(x){
      var e = x[0], s = D.src[e.s], soon = x[1] !== r.today;
      return '<li><span class="y">' + e.y + '</span><span class="dd">' + (soon ? T.soon + ' · ' : '') + fmt(x[1], L) + '</span>' +
        '<p>' + esc(L === 'te' ? (e.tt || e.t) : e.t) + '</p><span class="lk"><a href="era/' + e.e + '.html">' + T.era + '</a>' +
        (s ? '<a class="src" href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + T.src + ': ' + esc(s[0]) + '</a>' : '') + '</span></li>';
    }).join('');
    box.hidden = false;
  }
  fetch('data/events.json').then(function(r){ return r.json(); }).then(function(j){ D = j; render(); }).catch(function(){});
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
})();
