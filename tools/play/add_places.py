"""Merge more_places.PLACES into <website>/data/places.json (idempotent). usage: add_places.py <website dir>"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__)); from more_places import PLACES
P = os.path.join(sys.argv[1], 'data', 'places.json')
D = json.load(open(P, encoding='utf-8')); have = {p['id'] for p in D['places']}; n = 0
for pid, name, te, cat, ll, st, d, dte, stitle, surl in PLACES:
    if pid in have: continue
    D['places'].append({'id': pid, 'n': name, 'te': te, 'c': cat, 'll': ll, 'r': 3, 's': st, 'd': d, 'dte': dte, 'ev': [], 'st': [], 'src': [stitle, surl]}); n += 1
json.dump(D, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('added', n, 'places; total', len(D['places']))
