"""Merge more_events.ROWS into <website>/data/events.json (idempotent). usage: add_events.py <website dir>"""
import json, sys, os, urllib.parse
sys.path.insert(0, os.path.dirname(__file__)); from more_events import ROWS
WEB = sys.argv[1]; P = os.path.join(WEB, 'data', 'events.json')
D = json.load(open(P, encoding='utf-8')); EV = D['events']; SRC = D['src']
MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
STARTS = [('raj','1800-01-01'),('andhra-state','1947-08-15'),('congress-era','1956-11-01'),('ntr','1983-01-09'),('naidu-1','1995-09-01'),
          ('ysr','2004-05-14'),('post-ysr','2009-09-03'),('bifurcation','2014-06-02'),('jagan','2019-05-30'),('coalition','2024-06-12')]
have = {e['t'] for e in EV}; n = 0
for row in ROWS:
    d, c, en, te, title = row[:5]
    if en in have: continue
    y = int(d[:4]); day = len(d) == 10
    if len(row) > 5:  # (label, url) of a non-Wikipedia source
        key = 'U:' + row[5][0]; SRC.setdefault(key, [row[5][0], row[5][1]])
    else:
        key = 'W:' + title
        SRC.setdefault(key, [title + ' (Wikipedia)', 'https://en.wikipedia.org/w/index.php?search=' + urllib.parse.quote(title)])
    iso = d if day else '%d-07-01' % y
    era = [e for e, s in STARTS if iso >= s][-1]
    e = {'k': y * 10000 + (int(d[5:7]) * 100 + int(d[8:10]) if day else 0), 'y': y,
         'l': ('%d %s %d' % (int(d[8:10]), MON[int(d[5:7]) - 1], y)) if day else str(y),
         't': en, 'c': c, 'e': era, 'pr': 'day' if day else 'year', 's': key, 'tt': te}
    if day: e['md'] = d[5:]
    EV.append(e); n += 1
# keep existing order: places.json refers to events by index; new events go at the end
json.dump(D, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('added', n, 'total', len(EV))
