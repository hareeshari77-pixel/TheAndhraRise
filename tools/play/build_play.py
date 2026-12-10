"""Build data/born.json and data/quiz.json for the "Born in…" page and the daily quiz.

Reads the site's own checked data (events.json, eras.json, te.json) and adds
the leaders table below (Wikipedia lists of chief ministers / prime ministers).
Run:  python3 build_play.py <website dir>
"""
import json, random, re, sys, os

WEB = sys.argv[1] if len(sys.argv) > 1 else '../web'
J = lambda f: json.load(open(os.path.join(WEB, 'data', f), encoding='utf-8'))
EV = J('events.json'); EVS = EV['events']; SRC = EV['src']
ERAS = J('eras.json')['ERAS']; TE = J('te.json')

# ---------- leaders: [from, to (inclusive, '' = today), en, te, party_en, party_te]
INC, INC_T = 'Congress', 'కాంగ్రెస్'
TDP, TDP_T = 'TDP', 'తెలుగుదేశం'
PR, PR_T = "President's rule", 'రాష్ట్రపతి పాలన'
AP = [
 ['1953-10-01','1954-11-14','Tanguturi Prakasam','టంగుటూరి ప్రకాశం',INC,INC_T],
 ['1954-11-15','1955-03-27',PR,PR_T,'',''],
 ['1955-03-28','1956-10-31','Bezawada Gopala Reddy','బెజవాడ గోపాలరెడ్డి',INC,INC_T],
 ['1956-11-01','1960-01-10','Neelam Sanjiva Reddy','నీలం సంజీవరెడ్డి',INC,INC_T],
 ['1960-01-11','1962-03-11','Damodaram Sanjivayya','దామోదరం సంజీవయ్య',INC,INC_T],
 ['1962-03-12','1964-02-19','Neelam Sanjiva Reddy','నీలం సంజీవరెడ్డి',INC,INC_T],
 ['1964-02-20','1971-09-29','Kasu Brahmananda Reddy','కాసు బ్రహ్మానందరెడ్డి',INC,INC_T],
 ['1971-09-30','1973-01-17','P. V. Narasimha Rao','పి.వి. నరసింహారావు',INC,INC_T],
 ['1973-01-18','1973-12-09',PR,PR_T,'',''],
 ['1973-12-10','1978-03-05','Jalagam Vengala Rao','జలగం వెంగళరావు',INC,INC_T],
 ['1978-03-06','1980-10-10','Marri Chenna Reddy','మర్రి చెన్నారెడ్డి',INC,INC_T],
 ['1980-10-11','1982-02-23','T. Anjaiah','టి. అంజయ్య',INC,INC_T],
 ['1982-02-24','1982-09-19','Bhavanam Venkatarami Reddy','భవనం వెంకట్రామిరెడ్డి',INC,INC_T],
 ['1982-09-20','1983-01-08','Kotla Vijaya Bhaskara Reddy','కోట్ల విజయభాస్కరరెడ్డి',INC,INC_T],
 ['1983-01-09','1984-08-15','N. T. Rama Rao','ఎన్.టి. రామారావు',TDP,TDP_T],
 ['1984-08-16','1984-09-15','Nadendla Bhaskara Rao','నాదెండ్ల భాస్కరరావు','',''],
 ['1984-09-16','1989-12-02','N. T. Rama Rao','ఎన్.టి. రామారావు',TDP,TDP_T],
 ['1989-12-03','1990-12-16','Marri Chenna Reddy','మర్రి చెన్నారెడ్డి',INC,INC_T],
 ['1990-12-17','1992-10-08','N. Janardhana Reddy','ఎన్. జనార్దనరెడ్డి',INC,INC_T],
 ['1992-10-09','1994-12-11','Kotla Vijaya Bhaskara Reddy','కోట్ల విజయభాస్కరరెడ్డి',INC,INC_T],
 ['1994-12-12','1995-08-31','N. T. Rama Rao','ఎన్.టి. రామారావు',TDP,TDP_T],
 ['1995-09-01','2004-05-13','N. Chandrababu Naidu','ఎన్. చంద్రబాబు నాయుడు',TDP,TDP_T],
 ['2004-05-14','2009-09-02','Y. S. Rajasekhara Reddy','వై.ఎస్. రాజశేఖరరెడ్డి',INC,INC_T],
 ['2009-09-03','2010-11-24','K. Rosaiah','కె. రోశయ్య',INC,INC_T],
 ['2010-11-25','2014-02-28','N. Kiran Kumar Reddy','ఎన్. కిరణ్ కుమార్ రెడ్డి',INC,INC_T],
 ['2014-03-01','2014-06-07',PR,PR_T,'',''],
 ['2014-06-08','2019-05-29','N. Chandrababu Naidu','ఎన్. చంద్రబాబు నాయుడు',TDP,TDP_T],
 ['2019-05-30','2024-06-11','Y. S. Jagan Mohan Reddy','వై.ఎస్. జగన్ మోహన్ రెడ్డి','YSR Congress','వైఎస్సార్ కాంగ్రెస్'],
 ['2024-06-12','','N. Chandrababu Naidu','ఎన్. చంద్రబాబు నాయుడు',TDP,TDP_T],
]
# Telangana region before 1956 (Hyderabad State) and the state of Telangana from 2014
TG = [
 ['1869-02-26','1911-08-28','Nizam Mir Mahbub Ali Khan','నిజాం మీర్ మహబూబ్ అలీ ఖాన్','',''],
 ['1911-08-29','1948-09-17','Nizam Mir Osman Ali Khan','నిజాం మీర్ ఉస్మాన్ అలీ ఖాన్','',''],
 ['1948-09-18','1952-03-05','Union government administration','కేంద్ర ప్రభుత్వ పాలన','',''],
 ['1952-03-06','1956-10-31','Burgula Ramakrishna Rao','బూర్గుల రామకృష్ణారావు',INC,INC_T],
 ['2014-06-02','2023-12-06','K. Chandrashekar Rao','కె. చంద్రశేఖరరావు','TRS (now BRS)','టీఆర్ఎస్ (ఇప్పుడు బీఆర్ఎస్)'],
 ['2023-12-07','','A. Revanth Reddy','ఎ. రేవంత్ రెడ్డి',INC,INC_T],
]
PM = [
 ['1947-08-15','1964-05-27','Jawaharlal Nehru','జవహర్‌లాల్ నెహ్రూ'],
 ['1964-05-27','1964-06-09','Gulzarilal Nanda (acting)','గుల్జారీలాల్ నందా (తాత్కాలిక)'],
 ['1964-06-09','1966-01-11','Lal Bahadur Shastri','లాల్ బహదూర్ శాస్త్రి'],
 ['1966-01-11','1966-01-24','Gulzarilal Nanda (acting)','గుల్జారీలాల్ నందా (తాత్కాలిక)'],
 ['1966-01-24','1977-03-24','Indira Gandhi','ఇందిరా గాంధీ'],
 ['1977-03-24','1979-07-28','Morarji Desai','మొరార్జీ దేశాయ్'],
 ['1979-07-28','1980-01-14','Charan Singh','చరణ్ సింగ్'],
 ['1980-01-14','1984-10-31','Indira Gandhi','ఇందిరా గాంధీ'],
 ['1984-10-31','1989-12-02','Rajiv Gandhi','రాజీవ్ గాంధీ'],
 ['1989-12-02','1990-11-10','V. P. Singh','వి.పి. సింగ్'],
 ['1990-11-10','1991-06-21','Chandra Shekhar','చంద్రశేఖర్'],
 ['1991-06-21','1996-05-16','P. V. Narasimha Rao','పి.వి. నరసింహారావు'],
 ['1996-05-16','1996-06-01','Atal Bihari Vajpayee','అటల్ బిహారీ వాజ్‌పేయి'],
 ['1996-06-01','1997-04-21','H. D. Deve Gowda','హెచ్.డి. దేవెగౌడ'],
 ['1997-04-21','1998-03-19','I. K. Gujral','ఐ.కె. గుజ్రాల్'],
 ['1998-03-19','2004-05-22','Atal Bihari Vajpayee','అటల్ బిహారీ వాజ్‌పేయి'],
 ['2004-05-22','2014-05-26','Manmohan Singh','మన్మోహన్ సింగ్'],
 ['2014-05-26','','Narendra Modi','నరేంద్ర మోదీ'],
]

# ---------- eras with numeric bounds (start year inclusive)
BOUNDS = {'prehistory':-500000,'maurya':-600,'satavahana':-230,'ikshvaku':220,'vishnukundina':420,'vengi':624,
 'chola-chalukya':973,'kakatiya':1163,'nayaka-reddy':1323,'vijayanagara':1424,'qutb-shahi':1565,'nizam-company':1687,
 'raj':1800,'andhra-state':1947,'congress-era':1956,'ntr':1983,'naidu-1':1995,'ysr':2004,'post-ysr':2009,
 'bifurcation':2014,'jagan':2019,'coalition':2024}
eras = [[e['id'], BOUNDS[e['id']], e['short'], TE['eras'][e['id']]['short'], e['name'], TE['eras'][e['id']]['name']] for e in ERAS]
ERA_IX = {e[0]: i for i, e in enumerate(eras)}
ERA_SHORT = {e[0]: (e[2], e[3]) for e in eras}

LAB = dict(TE['labels']); LAB.setdefault('Mahbubnagar', 'మహబూబ్‌నగర్')

def src(e):
    s = SRC.get(e.get('s'))
    return [s[0], s[1]] if s else None

def base(e):
    return {'en': e['t'], 'te': e['tt'], 'l': e['l'], 'e': e['e'], 'src': src(e)}

rnd = random.Random(1956)
YEARS4 = re.compile(r'\b1[0-9]\d\d\b|\b20\d\d\b')

# ---------- question type: year
qy = []
for e in EVS:
    if e['pr'] not in ('day', 'month', 'year') or not (1800 <= e['y'] <= 2026): continue
    if YEARS4.search(e['t']) or not (25 <= len(e['t']) <= 170): continue
    y = e['y']; pool = [d for d in range(y - 12, y + 13) if d != y and d <= 2026]
    opts = sorted(rnd.sample(pool, 3) + [y])
    q = base(e); q.update(t='y', o=[[str(v), str(v)] for v in opts], a=opts.index(y)); qy.append(q)

# ---------- question type: chief minister at the time (AP, 1956 to bifurcation)
CMNAMES = ['Naidu','Chandrababu','Rama Rao','NTR','Rajasekhara','YSR','Jagan','Rosaiah','Kiran','Chenna','Anjaiah','Vengala',
 'Narasimha','Brahmananda','Sanjiva','Sanjivayya','Bhaskara','Janardhana','Venkatarami','Kotla','Nadendla','chief minister','CM ','Chief Minister']
persons = []
for r in AP:
    if r[2] != PR and r[0] >= '1956' and r[2] not in [p[0] for p in persons]: persons.append((r[2], r[3], r[0][:4]))
def cm_on(d):
    for r in AP:
        if r[0] <= d and (r[1] == '' or d <= r[1]): return r
qc = []
for e in EVS:
    if e['pr'] != 'day' or not (1957 <= e['y'] < 2014) or 'md' not in e: continue
    if any(n in e['t'] for n in CMNAMES): continue
    d = '%d-%s' % (e['y'], e['md']); r = cm_on(d)
    if not r or r[2] == PR: continue
    # skip events within 10 days of a change of chief minister
    import datetime as dt
    D = dt.date.fromisoformat(d)
    if any(abs((dt.date.fromisoformat(x[0]) - D).days) < 10 for x in AP): continue
    others = [p for p in persons if p[0] != r[2]]
    near = [p for p in others if abs(int(p[2]) - e['y']) <= 15]
    pick = rnd.sample(near, min(2, len(near)))
    rest = [p for p in others if p not in pick]; pick += rnd.sample(rest, 3 - len(pick))
    opts = pick + [(r[2], r[3], '')]; rnd.shuffle(opts)
    q = base(e); q.update(t='c', o=[[p[0], p[1]] for p in opts], a=[p[0] for p in opts].index(r[2]))
    q['l'] = e['l']; qc.append(q)

# ---------- question type: which period (before independence)
GIVE = ['Kakatiya','Satavahana','Chalukya','Vijayanagara','Qutb','Nizam','British','Maurya','Ashoka','Reddi','Reddy kingdom','Nayaka','Ikshvaku',
 'Vishnukundina','Chola','Company','Raj','Madras Presidency','Viceroy','Governor','Krishnadevaraya','Rudrama','Prataparudra','Asaf Jah','Aurangzeb','Mughal']
qe = []
for e in EVS:
    if e['y'] >= 1947 or e['e'] not in ERA_IX or e['e'] == 'prehistory': continue
    if any(g.lower() in e['t'].lower() for g in GIVE) or len(e['t']) < 25: continue
    i = ERA_IX[e['e']]
    cands = [k for k in range(1, ERA_IX['andhra-state']) if abs(k - i) >= 2]
    opts = sorted(rnd.sample(cands, 3) + [i])
    q = base(e); q.update(t='e', o=[[eras[k][2], eras[k][3]] for k in opts], a=opts.index(i)); qe.append(q)

# ---------- question type: which came first (two dated events)
qp = []
good = [e for e in EVS if e['pr'] != 'approx' and e['y'] >= 1000 and not YEARS4.search(e['t']) and 25 <= len(e['t']) <= 120]
rnd.shuffle(good); used = set()
for e in good:
    if e['k'] in used: continue
    mates = [f for f in good if f['k'] not in used and f is not e and 3 <= abs(f['y'] - e['y']) <= 40 and f['c'] != e['c']]
    if not mates: continue
    f = rnd.choice(mates); used |= {e['k'], f['k']}
    pair = [e, f]; rnd.shuffle(pair)
    first = min(pair, key=lambda x: x['k'])
    q = {'t': 'f', 'o': [[x['t'], x['tt']] for x in pair], 'a': pair.index(first),
         'd': [x['l'] for x in pair], 'e': first['e'], 'src': src(first), 'en': '', 'te': '', 'l': ''}
    qp.append(q)

for L in (qy, qc, qe, qp): rnd.shuffle(L)
print('year', len(qy), 'cm', len(qc), 'era', len(qe), 'first', len(qp))

def dump(name, obj):
    path = os.path.join(WEB, 'data', name)
    json.dump(obj, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(path, os.path.getsize(path), 'bytes')
dump('born.json', {'eras': eras, 'leaders': {'ap': AP, 'tg': TG, 'pm': PM}})
dump('quiz.json', {'start': '2026-12-10', 'eras': [[e[0], e[2], e[3]] for e in eras], 'q': {'y': qy, 'c': qc, 'e': qe, 'f': qp}})
