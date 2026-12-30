"""Build one static, Google-readable chapter page per era: <website>/era/<id>.html
Reads data/journey.json (run build_journey.py first), more.json, extra.json, te.json, events.json, eras.json.
usage: build_eras.py <website dir>"""
import json, os, sys, html, re
WEB = sys.argv[1]
J = lambda f: json.load(open(os.path.join(WEB, 'data', f), encoding='utf-8'))
JO = J('journey.json'); MO = J('more.json'); EX = J('extra.json'); TE = J('te.json'); EVD = J('events.json'); ER = {e['id']: e for e in J('eras.json')['ERAS']}
EV, SRC = EVD['events'], EVD['src']
PLACES = J('places.json')['places']
ERAS = JO['eras']; N = len(ERAS)
OUT = os.path.join(WEB, 'era'); os.makedirs(OUT, exist_ok=True)
SITE = 'https://theandhrarise.com'
e_ = lambda s: html.escape(str(s or ''), quote=True)
CAT = {'pol': ('Politics', 'రాజకీయం', '#2F5C8F'), 'war': ('Conflict', 'సంఘర్షణ', '#A33A2E'), 'cul': ('Culture', 'సంస్కృతి', '#A8741A'), 'fai': ('Faith', 'మతం', '#6B4F8A'),
       'eco': ('Economy', 'ఆర్థికం', '#2F6D55'), 'mov': ('Society', 'సమాజం', '#C2593B'), 'ppl': ('People', 'వ్యక్తులు', '#5D6F3A'), 'dis': ('Disaster', 'విపత్తు', '#6B7A78')}
T = lambda en, te: '<span class="L en">%s</span><span class="L te" lang="te">%s</span>' % (en, te)
B = lambda en, te, tag='div', cls='': '<%s class="L en %s">%s</%s><%s class="L te %s" lang="te">%s</%s>' % (tag, cls, en, tag, tag, cls, te, tag)

def span(e, te=False):
    a, b = str(e['from']), str(e['to'] or '')
    if te:
        f = lambda s: s.replace('before', '').replace('c.', 'సు.').replace('BCE', 'క్రీ.పూ.').replace('CE', 'క్రీ.శ.').replace('today', 'నేటి వరకు').strip()
        return f(a) + ' – ' + f(b) if b else f(a) + ' కి ముందు'
    return a + ' – ' + b if b else a

def mapsvg(e):
    bx = JO['box']; vb = [bx[0] - 50, bx[1] - 30, bx[2] + 100, bx[3] + 60]
    col = lambda v: 'url(#htc)' if v == 'hatch' else v
    s = ['<svg viewBox="%d %d %d %d" role="img" aria-label="%s"><defs><pattern id="htc" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#E9E1D2"/><line x1="0" y1="0" x2="0" y2="7" stroke="#B9AE9A" stroke-width="2.4"/></pattern></defs>' % (vb[0], vb[1], vb[2], vb[3], e_('Who ruled each part of the Telugu lands: ' + e['name'][0]))]
    s.append('<rect x="%d" y="%d" width="%d" height="%d" fill="#DCE8EA"/>' % (vb[0] - 10, vb[1] - 10, vb[2] + 20, vb[3] + 20))
    for n in JO['nb']:
        k = e['nb'].get(n['r']); p = e['powers'].get(k) if k else None
        s.append('<use href="%s#n-%s" fill="%s" opacity="%s" stroke="#FBF7EF" stroke-width="1"/>' % (BM, n['r'], col(p[2]) if p else '#EEE6D6', .55 if p else 1))
    for r, d in JO['regions'].items():
        p = e['powers'].get(e['map'].get(r), ['', '', '#E6DCC8'])
        s.append('<use href="%s#r-%s" fill="%s" stroke="#FBF7EF" stroke-width="1.3" stroke-linejoin="round"><title>%s</title></use>' % (BM, r, col(p[2]), e_(JO['regname'][r] + ': ' + p[0])))
    s.append('<use href="%s#rv1" fill="none" stroke="#5E9DBD" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><use href="%s#rv2" fill="none" stroke="#5E9DBD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' % (BM, BM))
    if e['id'] in ('bifurcation', 'jagan', 'coalition'):
        s.append('<use href="%s#st" fill="none" stroke="#1F3A40" stroke-width="1.5"/>' % BM)
    for c in e['nbcaps']:
        s.append('<circle cx="%s" cy="%s" r="3" fill="#fff" stroke="#6B7A78" stroke-width="1.3"/><text x="%s" y="%s" font-size="11" fill="#6B7A78" font-family="Hind Guntur,sans-serif" paint-order="stroke" stroke="#FBF7EF" stroke-width="3.5">%s</text>' % (c[2], c[3], c[2] + 6, c[3] + 4, T(e_(c[0]), e_(c[1])) .replace('<span class="L en">', '<tspan class="L en">').replace('<span class="L te" lang="te">', '<tspan class="L te">').replace('</span>', '</tspan>')))
    for c in e['caps']:
        s.append('<circle cx="%s" cy="%s" r="4.6" fill="#fff" stroke="#1F3A40" stroke-width="2.2"/><text x="%s" y="%s" font-size="13" font-weight="600" fill="#1F3A40" font-family="Hind Guntur,sans-serif" paint-order="stroke" stroke="#FBF7EF" stroke-width="4">%s</text>' % (c[2], c[3], c[2] + 9, c[3] + 4.5, T(e_(c[0]), e_(c[1])).replace('<span class="L en">', '<tspan class="L en">').replace('<span class="L te" lang="te">', '<tspan class="L te">').replace('</span>', '</tspan>')))
    s.append('</svg>')
    keys = []
    for r in JO['regions']:
        k = e['map'].get(r)
        if k and k not in keys: keys.append(k)
    lg = []
    for k in keys + [k for k in e['powers'] if k not in keys][:3]:
        p = e['powers'][k]; sw = 'background:repeating-linear-gradient(45deg,#E9E1D2 0 3px,#B9AE9A 3px 5px)' if p[2] == 'hatch' else 'background:%s%s' % (p[2], ';opacity:.55' if k not in keys else '')
        lg.append('<span><i style="%s"></i>%s</span>' % (sw, T(e_(p[0]), e_(p[1]))))
    note = B(e_(e['note'][0]), e_(e['note'][1]), 'p', 'note') if e['note'][0] else ''
    return '<figure class="mapfig rv">%s<figcaption><div class="lg">%s</div>%s</figcaption></figure>' % (''.join(s), ''.join(lg), note)

def pairs(lst):
    return lst if isinstance(lst, list) else []

def basemap():
    p = ['<svg xmlns="http://www.w3.org/2000/svg"><defs>']
    for n in JO['nb']: p.append('<path id="n-%s" d="%s"/>' % (n['r'], n['d']))
    for r, d in JO['regions'].items(): p.append('<path id="r-%s" d="%s"/>' % (r, d))
    rv = [x['d'] for x in JO['rivers'] if x['km'] >= 120 and x['km'] <= 600]; big = [x['d'] for x in JO['rivers'] if x['km'] > 600]
    p.append('<path id="rv1" d="%s"/><path id="rv2" d="%s"/>' % (' '.join(rv), ' '.join(big)))
    p.append('<path id="st" d="%s"/>' % ' '.join(JO['outline'].values()))
    p.append('</defs></svg>')
    open(os.path.join(WEB, 'img', 'basemap.svg'), 'w', encoding='utf-8').write(''.join(p))
basemap()
BM = '../img/basemap.svg'
HEAD = open(os.path.join(os.path.dirname(__file__), 'era_head.html'), encoding='utf-8').read()
FOOT = open(os.path.join(os.path.dirname(__file__), 'era_foot.html'), encoding='utf-8').read()

for i, e in enumerate(ERAS):
    eid = e['id']; mo = MO.get(eid, {}); men, mte = mo.get('en', {}), mo.get('te', {})
    ex = EX.get(eid, {}); tex = TE['extra'].get(eid, {}) if isinstance(TE['extra'], dict) else {}
    name, name_te = e['name']; spn, spn_te = span(e), span(e, True)
    desc = re.sub(r'\s+', ' ', e['sum'][0]); desc = desc if len(desc) < 158 else desc[:155].rsplit(' ', 1)[0] + '…'
    title = '%s (%s) · History of Andhra Pradesh and Telangana · TheAndhraRise' % (name, spn)
    url = '%s/era/%s.html' % (SITE, eid)
    ld = [{'@context': 'https://schema.org', '@type': 'Article', 'headline': '%s (%s)' % (name, spn), 'description': desc, 'inLanguage': ['en', 'te'],
           'image': '%s/og/%s.jpg' % (SITE, eid), 'url': url, 'mainEntityOfPage': url, 'dateModified': '2026-12-23',
           'author': {'@type': 'Organization', 'name': 'TheAndhraRise'}, 'publisher': {'@type': 'Organization', 'name': 'TheAndhraRise', 'url': SITE + '/'},
           'about': [{'@type': 'Place', 'name': 'Andhra Pradesh'}, {'@type': 'Place', 'name': 'Telangana'}]},
          {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
              {'@type': 'ListItem', 'position': 1, 'name': 'TheAndhraRise', 'item': SITE + '/'},
              {'@type': 'ListItem', 'position': 2, 'name': 'Eras', 'item': SITE + '/atlas.html'},
              {'@type': 'ListItem', 'position': 3, 'name': name, 'item': url}]}]
    h = [HEAD.replace('{TITLE}', e_(title)).replace('{DESC}', e_(desc)).replace('{URL}', url).replace('{ID}', eid).replace('{OGT}', e_('%s (%s) · TheAndhraRise' % (name, spn)))
         .replace('{LD}', json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'))]
    # hero
    capchip = T('<b>Capital</b> ' + e_(e['capital'][0]), '<b>రాజధాని</b> ' + e_(e['capital'][1]))
    nev = sum(1 for v in EV if v['e'] == eid)
    h.append('<header class="ehero"><div class="pic"><img src="../img/%s.svg" alt="%s" fetchpriority="high"></div><div class="in">' % (eid, e_(e['art'])))
    h.append('<p class="crumb"><a href="../index.html">%s</a> / <a href="../atlas.html#%s">%s</a> / <span>%s</span></p>' % (T('Home', 'హోమ్'), eid, T('Eras', 'యుగాలు'), T('Era %d of %d' % (i + 1, N), '%dలో %dవ యుగం' % (N, i + 1))))
    h.append('<span class="no">%02d</span><h1>%s</h1><p class="span">%s</p>' % (i + 1, T(e_(name), '<span class="te">%s</span>' % e_(name_te)), T(e_(spn), '<span class="te">%s</span>' % e_(spn_te))))
    h.append('<div class="chips"><span>%s</span><span>%s</span></div></div></header>' % (capchip, T('<b>%d</b> dated events' % nev, '<b>%d</b> సంఘటనలు' % nev)))
    # era strip
    h.append('<nav class="estrip" aria-label="All eras"><ol>' + ''.join('<li><a href="%s.html"%s><i>%d</i>%s</a></li>' % (x['id'], ' aria-current="page"' if x['id'] == eid else '', k + 1, T(e_(x['short'][0]), e_(x['short'][1]))) for k, x in enumerate(ERAS)) + '</ol></nav>')
    h.append('<main id="main" class="body">')
    h.append('<p class="lead rv">%s</p>' % T(e_(e['sum'][0]), '<span class="te">%s</span>' % e_(e['sum'][1])))
    gl_en, gl_te = pairs(men.get('glance')), pairs(mte.get('glance'))
    if gl_en:
        h.append(B('<dl class="glance rv">' + ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (e_(a), e_(b)) for a, b in gl_en) + '</dl>',
                   '<dl class="glance rv">' + ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (e_(a), e_(b)) for a, b in (gl_te or gl_en)) + '</dl>'))
    # story + map aside
    def story(chs):
        return ''.join('<h2><small>%02d</small>%s</h2>%s' % (k + 1, e_(t), ''.join('<p>%s</p>' % e_(p) for p in re.split(r'\n+', x) if p.strip())) for k, (t, x) in enumerate(chs))
    ch_en, ch_te = pairs(men.get('chapters')), pairs(mte.get('chapters'))
    side = []
    side.append(mapsvg(e))
    side.append('<div class="side-card rv">%s</div>' % B('<h4>Rivals</h4>' + e_(e['opp'][0]), '<h4>ప్రత్యర్థులు</h4>' + e_(e['opp'][1])))
    if e['culture'][0]: side.append('<div class="side-card rv">%s</div>' % B('<h4>Culture</h4>' + e_(e['culture'][0]), '<h4>సంస్కృతి</h4>' + e_(e['culture'][1] or e['culture'][0])))
    h.append('<div class="split"><article class="story">%s</article><aside>%s</aside></div>' % (B(story(ch_en), story(ch_te or ch_en)) if ch_en else '', ''.join(side)))
    # rulers
    ru_en, ru_te = pairs(men.get('rulers') or ex.get('rulers')), pairs(mte.get('rulers') or tex.get('rulers'))
    if ru_en:
        lst = lambda rs: '<ol class="rulers">' + ''.join('<li><b>%s</b><span>%s</span></li>' % (e_(a), e_(b)) for a, b in rs) + '</ol>'
        h.append('<section class="sec2 rv"><h2>%s</h2>%s</section>' % (T('Rulers', 'పాలకులు'), B(lst(ru_en), lst(ru_te or ru_en))))
    pe_en, pe_te = pairs(men.get('people') or ex.get('people')), pairs(mte.get('people') or tex.get('people'))
    if pe_en:
        cd = lambda rs: '<div class="cards">' + ''.join('<div><b>%s</b><p>%s</p></div>' % (e_(a), e_(b)) for a, b in rs) + '</div>'
        h.append('<section class="sec2 rv"><h2>%s</h2>%s</section>' % (T('People of the age', 'ఆ కాలపు వ్యక్తులు'), B(cd(pe_en), cd(pe_te or pe_en))))
    si_en, si_te = pairs(men.get('sites') or ex.get('sites')), pairs(mte.get('sites') or tex.get('sites'))
    if si_en:
        cd = lambda rs: '<div class="cards sites">' + ''.join('<div><b>%s</b><p>%s</p></div>' % (e_(a), e_(b)) for a, b in rs) + '</div>'
        h.append('<section class="sec2 rv"><h2>%s</h2>%s</section>' % (T('What you can still see', 'ఇప్పటికీ చూడగలిగేవి'), B(cd(si_en), cd(si_te or si_en))))
    # places of this era (from places.json "st")
    pls = [(p, st) for p in PLACES for st in p.get('st', []) if st[0] == eid]
    if pls:
        seen = set(); cards = []
        for p, st in pls:
            if (p['id'], st[1]) in seen: continue
            seen.add((p['id'], st[1]))
            cards.append('<a href="../map.html#explore/place/%s"><b>%s</b><span>%s</span><i>%s</i></a>' % (p['id'], T(e_(st[1]), e_(st[3] or st[1])), T(e_(st[2]), e_(st[4] or st[2])), T('On the map →', 'పటంలో →')))
        n_ = len({p['id'] for p, st in pls})
        h.append('<section class="sec2 rv"><h2>%s</h2><div class="plc">%s</div><p class="plc-all"><a class="btn ghost" href="../places.html?era=%s">%s</a></p></section>' % (
            T('Places of this era', 'ఈ యుగపు ప్రదేశాలు'), ''.join(cards), eid, T('See these %d places on the Places page' % n_, 'ఈ %d ప్రదేశాలను ప్రదేశాల పేజీలో చూడండి' % n_)))
    # events
    evs = sorted([v for v in EV if v['e'] == eid], key=lambda v: v['k'])
    if evs:
        def li(v):
            c = CAT.get(v['c'], ('', '', '#A8741A')); s = SRC.get(v.get('s'))
            return '<li style="--c:%s"><time>%s</time><span class="cat">%s</span><p>%s</p>%s</li>' % (c[2], e_(v['l']), T(c[0], c[1]), T(e_(v['t']), e_(v.get('tt') or v['t'])),
                   ('<a href="%s" rel="noopener" target="_blank">%s</a>' % (e_(s[1]), T('Source: ', 'ఆధారం: ') + e_(s[0]))) if s else '')
        first, rest = evs[:24], evs[24:]
        body = '<ol class="tl2">' + ''.join(li(v) for v in first) + '</ol>'
        if rest: body += '<details class="more"><summary>%s</summary><ol class="tl2">%s</ol></details>' % (T('Show all %d events' % len(evs), 'మొత్తం %d సంఘటనలు చూపించు' % len(evs)), ''.join(li(v) for v in rest))
        h.append('<section class="sec2 rv"><h2>%s</h2>%s</section>' % (T('Timeline', 'కాలక్రమం'), body))
    # did you know
    dy_en = list(ex.get('dyk', [])) + list(men.get('dyk_add', [])); dy_te = list(tex.get('dyk', [])) + list(mte.get('dyk_add', []))
    if dy_en:
        if len(dy_te) < len(dy_en): dy_te = dy_te + dy_en[len(dy_te):]
        h.append('<section class="sec2 rv"><h2>%s</h2><div class="dyk3">%s</div></section>' % (T('Did you know?', 'మీకు తెలుసా?'), ''.join('<div>%s</div>' % T(e_(a), e_(b)) for a, b in zip(dy_en, dy_te))))
    # sources
    links = []; seen = set()
    for t_, u_ in list(mo.get('links', [])) + list(ER[eid].get('src', [])):
        if u_ not in seen: seen.add(u_); links.append((t_, u_))
    if links:
        h.append('<section class="sec2 rv"><h2>%s</h2><ul class="srcs">%s</ul></section>' % (T('Sources and further reading', 'ఆధారాలు, మరింత చదవడానికి'), ''.join('<li><a href="%s" rel="noopener" target="_blank">%s</a></li>' % (e_(u_), e_(t_)) for t_, u_ in links)))
    h.append('<div class="ctas"><a class="btn" href="../atlas.html#%s">%s</a><a class="btn ghost" href="../map.html">%s</a><a class="btn ghost" href="../index.html#journey">%s</a></div>' % (eid, T('Search this era in the atlas', 'అట్లాస్‌లో ఈ యుగం'), T('Fly over it in 3D', '3Dలో చూడండి'), T('Back to the journey', 'ప్రయాణానికి తిరిగి')))
    # prev / next
    pn = []
    if i > 0:
        p = ERAS[i - 1]; pn.append('<a href="%s.html" rel="prev"><img src="../img/%s.svg" alt="" loading="lazy"><span>%s</span><b>%s</b></a>' % (p['id'], p['id'], T('← Before', '← ముందు'), T(e_(p['name'][0]), '<span class="te">%s</span>' % e_(p['name'][1]))))
    else: pn.append('<span></span>')
    if i < N - 1:
        x = ERAS[i + 1]; pn.append('<a class="nx" href="%s.html" rel="next"><img src="../img/%s.svg" alt="" loading="lazy"><span>%s</span><b>%s</b></a>' % (x['id'], x['id'], T('Next →', 'తర్వాత →'), T(e_(x['name'][0]), '<span class="te">%s</span>' % e_(x['name'][1]))))
    h.append('<nav class="pn" aria-label="Before and after">%s</nav></main>' % ''.join(pn))
    h.append(FOOT.replace('{TITLE_TE}', e_('%s · TheAndhraRise' % name_te)).replace('{TITLE_EN}', e_(title)))
    open(os.path.join(OUT, eid + '.html'), 'w', encoding='utf-8').write(''.join(h))
sizes = [os.path.getsize(os.path.join(OUT, e['id'] + '.html')) for e in ERAS]
print('wrote', N, 'pages; sizes KB', min(sizes) // 1024, '-', max(sizes) // 1024)
