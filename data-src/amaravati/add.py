"""Append dated Amaravati log entries. Usage: python3 add.py < batch.tsv
Columns (tab separated): date | category | who | text | claim(0/1) | source title | source url | verified(0/1)"""
import sys, json, os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'log.jsonl')
n = 0
with open(F, 'a') as out:
    for line in sys.stdin:
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'): continue
        p = line.split('\t')
        if len(p) != 8: print('BAD', len(p), line[:80]); continue
        d, c, who, t, cl, st, su, v = p
        out.write(json.dumps({'d': d, 'c': c, 'who': who, 't': t, 'cl': int(cl), 's': st, 'u': su, 'v': int(v)}, ensure_ascii=False) + '\n'); n += 1
print('added', n, 'total', sum(1 for _ in open(F)))
