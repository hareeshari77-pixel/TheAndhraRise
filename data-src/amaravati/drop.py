"""Remove log entries whose text contains a given substring. Usage: python3 drop.py 'substring' ..."""
import sys, json, os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'log.jsonl')
rows = [json.loads(l) for l in open(F) if l.strip()]
keep = [r for r in rows if not any(s in r['t'] for s in sys.argv[1:])]
open(F, 'w').write(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in keep))
print('removed', len(rows) - len(keep), 'left', len(keep))
