"""Build data/journey.json for the home page journey and era pages: region shapes, rivers,
capitals and per-era text, from the site's own data. usage: build_journey.py <website dir>"""
import json, os, re, sys
from shapely.geometry import Polygon, MultiPolygon
from shapely.ops import unary_union
WEB = sys.argv[1]
J = lambda f: json.load(open(os.path.join(WEB, 'data', f), encoding='utf-8'))
G = J('geo.json'); E = J('eras.json'); T = J('te.json'); M = J('more.json'); X = J('extra.json'); LY = J('layers.json')
LAB = T['labels']

def rings(d):
    out = []
    for part in re.split(r'(?=M)', d.strip()):
        nums = list(map(float, re.findall(r'-?\d+(?:\.\d+)?', part)))
        pts = list(zip(nums[0::2], nums[1::2]))
        if len(pts) >= 3: out.append(pts)
    return out
def poly(d):
    ps = [Polygon(r).buffer(0) for r in rings(d)]
    return unary_union([p for p in ps if p.area > 0])
def tod(g, nd=1):
    gs = g.geoms if isinstance(g, MultiPolygon) else [g]
    s = []
    for p in gs:
        if p.area < 6: continue
        for ring in [p.exterior]:
            c = list(ring.coords)[:-1]
            s.append('M' + 'L'.join('%s %s' % (round(x, nd), round(y, nd)) for x, y in c) + 'Z')
    return ''.join(s)

reg = {}
for dd in G['dist']: reg.setdefault(dd['r'], []).append(poly(dd['d']))
regions = {k: tod(unary_union(v).buffer(0.6).buffer(-0.6).simplify(0.9)) for k, v in reg.items()}
allg = unary_union([g for v in reg.values() for g in v])
minx, miny, maxx, maxy = allg.bounds
outline = {k: tod(poly(v).simplify(0.7)) for k, v in G['outline'].items()}
nb = [{'r': n['r'], 'n': n['n'], 'd': tod(poly(n['d']).simplify(1.2), 0)} for n in G['nb']]
# district lines (thin texture)
dl = tod(unary_union([g.boundary.buffer(0.01) for v in reg.values() for g in v]).simplify(1.2)) if False else ''

rivers = []
want = ['Godavari', 'Krishna', 'Penna', 'Tungabhadra', 'Manjira', 'Musi', 'Pranahita', 'Nagavali', 'Vamsadhara', 'Sileru', 'Gundlakamma', 'Bhima', 'Indravati', 'Wainganga']
for r in LY['rivers']:
    if r.get('m') and r['n'] in want:
        from shapely.geometry import LineString
        for line in r['l']:
            if len(line) < 2: continue
            ls = LineString(line).simplify(0.8)
            rivers.append({'n': r['n'], 'te': r.get('te', ''), 'km': r.get('km', 0), 'd': 'M' + 'L'.join('%s %s' % (round(x, 1), round(y, 1)) for x, y in ls.coords)})
rivers.sort(key=lambda r: -r['km'])

PCOL = {k: v for k, v in E['P'].items()}
for e in E['ERAS']:
    for k, v in e['powers'].items(): PCOL.setdefault(k, v)
def pw(k, era):
    v = era['powers'].get(k) or PCOL.get(k) or ['', '#d8cfbf']
    return [v[0], LAB.get(v[0], v[0]), v[1]]
C = G['cities']
def city(n):
    if n not in C: return None
    lab = E['NBCAPLAB'].get(n, n)
    return [lab, LAB.get(lab, LAB.get(n, lab)), C[n][0], C[n][1]]

eras = []
for e in E['ERAS']:
    i = e['id']; te = T['eras'][i]; mo = M.get(i, {}); ex = X.get(i, {})
    tex = T['extra'].get(i, {}) if isinstance(T['extra'], dict) else {}
    used = sorted(set(e['map'].values()) | set((E['NBX'].get(i) or {}).values()))
    eras.append({
        'id': i, 'from': e['from'], 'to': e.get('to', ''),
        'name': [e['name'], te['name']], 'short': [e['short'], te['short']],
        'sum': [e['sum'], te['sum']], 'rule': [e['rule'], te['rule']], 'opp': [e['opp'], te['opp']],
        'capital': [e['capital'], te['capital']], 'culture': [e['culture'], te.get('culture', '')],
        'events': [[a[0], a[1], (te['events'][k][1] if k < len(te.get('events', [])) else a[1])] for k, a in enumerate(e['events'])],
        'dyk': [ex.get('dyk', []), tex.get('dyk', [])],
        'art': ex.get('art', ''),
        'powers': {k: pw(k, e) for k in used},
        'map': e['map'], 'nb': E['NBX'].get(i, {}),
        'caps': [c for c in (city(n) for n in e['caps']) if c],
        'nbcaps': [c for c in (city(n) for n in E['NBCAPS'].get(i, [])) if c],
        'note': [E['NBNOTE'].get(i, ''), T['nbnote'].get(i, '')],
    })
out = {'box': [round(minx - 30), round(miny - 30), round(maxx - minx + 60), round(maxy - miny + 60)],
       'regions': regions, 'regname': E['REG'], 'outline': outline, 'nb': nb, 'rivers': rivers, 'eras': eras}
p = os.path.join(WEB, 'data', 'journey.json')
json.dump(out, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(p, os.path.getsize(p), 'bytes; box', out['box'], 'rivers', len(rivers), 'regions', {k: len(v) for k, v in regions.items()})
