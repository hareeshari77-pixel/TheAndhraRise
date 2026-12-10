"""Build web/data/amaravati.json from log.jsonl, milestones.tsv, facts.json and story.py."""
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
import story
rows = sorted((json.loads(l) for l in open(os.path.join(D, 'log.jsonl'))), key=lambda r: r['d'])
ms = [l.rstrip('\n').split('\t') for l in open(os.path.join(D, 'milestones.tsv')) if l.strip()]
for d, sub, te in ms:
    hit = [r for r in rows if r['d'] == d and sub.lower() in r['t'].lower()]
    assert len(hit) == 1, (d, sub); hit[0]['m'] = 1; hit[0]['tt'] = te
log = []
for r in rows:
    e = {'d': r['d'], 'c': r['c'], 'w': r['who'], 't': r['t'], 's': r['s'], 'u': r['u']}
    if r['cl']: e['cl'] = 1
    if not r['v']: e['nv'] = 1
    if r.get('m'): e['m'] = 1; e['tt'] = r['tt']
    log.append(e)
facts = json.load(open(os.path.join(D, 'facts.json')))
import datetime
status = json.load(open(os.path.join(D, 'status.json')))
out = {'updated': os.environ.get('UPDATED', datetime.date.today().isoformat()), 'status': {'target': status['target'], 'cards': status['cards']}, 'log': log, 'facts': facts, 'chapters': story.CH,
       'eras': [dict(zip(('a', 'b', 'h', 'h_te', 'who', 'k'), e)) for e in story.ERAS]}
P = os.path.join(D, '..', '..', 'website', 'data', 'amaravati.json') if os.path.isdir(os.path.join(D, '..', '..', 'website')) else os.path.join(D, '..', 'web', 'data', 'amaravati.json')
json.dump(out, open(P, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(log), 'entries,', sum(1 for e in log if e.get('m')), 'milestones,', os.path.getsize(P), 'bytes')
