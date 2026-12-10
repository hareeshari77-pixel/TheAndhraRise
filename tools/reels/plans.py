import json
ST = json.load(open('/home/claude/geo/web/data/amaravati-story.json'))['chapters']
T = {
 'en': dict(title='AMARAVATI · 2014 → 2026', plan='Plan', pc='days of protest',
   hook1='Amaravati<br>12 years in 40 seconds<small>2014 → TODAY</small>',
   hook2='Amaravati, as designed<small>WATCH THE CAPITAL RISE</small>', title2='AMARAVATI · AS PLANNED',
   cap16p='Assembly tower 250 m · secretariat towers up to 218 m · High Court. From the approved designs.',
   end='<svg-logo><div class="b">The<b>Andhra</b><em>Rise</em></div><div class="l1">Every date. Both sides\' claims. Every source.</div><div class="l2">Scroll the full Amaravati story in 3D, in English and Telugu.</div><div class="url">theandhrarise.com/amaravati</div><div class="src">Buildings modelled from APCRDA plans and published designs. Some positions are approximate.</div>'),
 'te': dict(title='అమరావతి · 2014 → 2026', plan='ప్రణాళిక', pc='రోజుల నిరసన',
   hook1='అమరావతి<br>12 ఏళ్ళు, 40 సెకన్లలో<small>2014 → ఈరోజు</small>',
   hook2='అమరావతి, డిజైన్ ప్రకారం<small>రాజధాని ఎదుగుదల చూడండి</small>', title2='అమరావతి · ప్రణాళిక ప్రకారం',
   cap16p='అసెంబ్లీ టవర్ 250 మీ · సచివాలయ టవర్లు 218 మీ వరకు · హైకోర్టు. ఆమోదించిన డిజైన్ల ఆధారంగా.',
   end='<svg-logo><div class="b">The<b>Andhra</b><em>Rise</em></div><div class="l1">ప్రతి తేదీ. ఇరుపక్షాల వాదనలు. ప్రతి ఆధారం.</div><div class="l2">అమరావతి పూర్తి కథను 3Dలో చూడండి, తెలుగు, ఇంగ్లీషులో.</div><div class="url">theandhrarise.com/amaravati</div><div class="src">APCRDA ప్రణాళికలు, ప్రచురించిన డిజైన్ల ఆధారంగా భవనాలు. కొన్నింటి స్థానాలు సుమారుగా.</div>')}
LOGO = '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1F3A40"/><path d="M17 42a15 15 0 0 1 30 0z" fill="#E8B24A"/><g stroke="#E8B24A" stroke-width="3.4" stroke-linecap="round"><path d="M32 13v6M18.5 19.5l4 4M45.5 19.5l-4 4M10 31h5M49 31h5"/></g><path d="M9 43h46" stroke="#E2774F" stroke-width="3.6" stroke-linecap="round"/><path d="M17 50h30" stroke="#E2774F" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>'
def kh(c, L): return (c['k_te'] if L == 'te' else c['k']), (c['h_te'] if L == 'te' else c['h'])
for L in ('en', 'te'):
    t = T[L]; endh = t['end'].replace('<svg-logo>', LOGO)
    # reel 1: the whole journey
    keys = [[0, 0], [2.2, 0]]; caps = []; tt = 2.2
    for i in range(1, len(ST)):
        keys += [[tt + .85, i], [tt + .85 + (2.7 if i == len(ST) - 1 else 1.1), i]]
        k, h = kh(ST[i], L); p = t['cap16p'] if ST[i]['id'] == 'future' else ''
        caps.append([tt + .45, k, h, p, None]); tt = keys[-1][0]
    for a, b in zip(caps, caps[1:]): a[4] = b[0] - .05
    dur = tt + 3.4
    json.dump({'fps': 30, 'w': 540, 'h': 960, 'dur': dur, 'lang': L, 'keys': keys, 'warm': 60,
      'ov': {'title': t['title'], 'dur': dur, 'yrFrom': 1.6, 'planWord': t['plan'], 'pcWord': t['pc'], 'caps': caps, 'hook': [0, 2.0, t['hook1']], 'end': [tt, endh]}},
      open(f'reel1_{L}.json', 'w'), ensure_ascii=False)
    print('reel1', L, round(dur, 1))
    # reel 2: rise to the plan
    keys = [[0, 14], [1.5, 14], [6.5, 15], [7.5, 15], [12.5, 16], [15, 16]]
    c14, c15, c16 = [kh(ST[i], L) for i in (14, 15, 16)]
    caps = [[1.6, c14[0], c14[1], '', 7.0], [7.1, c15[0], c15[1], '', 11.0], [11.1, c16[0], c16[1], t['cap16p'], None]]
    dur = 18.2
    json.dump({'fps': 30, 'w': 540, 'h': 960, 'dur': dur, 'lang': L, 'keys': keys, 'warm': 60,
      'ov': {'title': t['title2'], 'dur': dur, 'yrFrom': 1.4, 'planWord': t['plan'], 'pcWord': t['pc'], 'caps': caps, 'hook': [0, 1.5, t['hook2']], 'end': [15, endh]}},
      open(f'reel2_{L}.json', 'w'), ensure_ascii=False)
