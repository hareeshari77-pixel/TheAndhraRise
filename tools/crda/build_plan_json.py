import json
E=json.load(open('plan_extra.json')); meta=json.load(open('export_meta.json')); A=E['area']['area']; tot=E['area']['total']
# idx: class index in PNG palette
Z=[
 # idx, code, group, en, te, desc_en, desc_te
 (1,'R2','res','Low density homes','తక్కువ సాంద్రత నివాసం','Independent houses and low-rise homes.','స్వతంత్ర ఇళ్ళు, తక్కువ ఎత్తు భవనాలు.'),
 (2,'R3','res','Medium to high density homes','మధ్యస్థ-అధిక సాంద్రత నివాసం','Apartments and houses. The most common zone in the city.','అపార్ట్‌మెంట్లు, ఇళ్ళు. నగరంలో ఎక్కువ భాగం ఇదే.'),
 (3,'R4','res','High density homes','అధిక సాంద్రత నివాసం','Tall apartment blocks, mostly near centres and the river front.','ఎత్తైన అపార్ట్‌మెంట్లు, ఎక్కువగా కేంద్రాలు, నదీతీరం దగ్గర.'),
 (21,'R1','res','Existing villages','ఉన్న గ్రామాలు','The 29 villages stay where they are; this zone lets them grow and get upgraded roads and services.','29 గ్రామాలు అలాగే ఉంటాయి; ఈ జోన్ వాటి విస్తరణకు, రోడ్లు, సౌకర్యాల మెరుగుదలకు.'),
 (4,'C1','com','Mixed use','మిశ్రమ వినియోగం','Homes, shops and offices in the same buildings.','ఇళ్ళు, దుకాణాలు, కార్యాలయాలు ఒకే భవనాల్లో.'),
 (5,'C2','com','General commercial','సాధారణ వాణిజ్యం','Larger shops, offices and services.','పెద్ద దుకాణాలు, కార్యాలయాలు, సేవలు.'),
 (6,'C3','com','Neighbourhood centre','పరిసర కేంద్రం','Local markets and daily needs within walking distance.','నడిచే దూరంలో రోజువారీ అవసరాల మార్కెట్లు.'),
 (7,'C4','com','Town centre','పట్టణ కేంద్రం','Shopping and offices serving several neighbourhoods.','కొన్ని పరిసరాలకు సేవలందించే షాపింగ్, కార్యాలయాలు.'),
 (8,'C5','com','Regional centre','ప్రాంతీయ కేంద్రం','Big commercial hubs for the whole region.','మొత్తం ప్రాంతానికి పెద్ద వాణిజ్య కేంద్రాలు.'),
 (9,'C6','com','Central business district','కేంద్ర వ్యాపార జిల్లా','The downtown: offices, banks and towers near the river.','నదీతీరం దగ్గర డౌన్‌టౌన్: కార్యాలయాలు, బ్యాంకులు, టవర్లు.'),
 (10,'I1','ind','Business park','బిజినెస్ పార్క్','Office campuses and IT parks set in landscaping.','పచ్చదనం మధ్య కార్యాలయ, ఐటీ ప్రాంగణాలు.'),
 (11,'I2','ind','Logistics','లాజిస్టిక్స్','Warehouses, goods distribution and transport yards.','గిడ్డంగులు, సరుకు పంపిణీ, రవాణా యార్డులు.'),
 (12,'I3','ind','Non-polluting industry','కాలుష్యరహిత పరిశ్రమ','Light manufacturing that does not pollute.','కాలుష్యం లేని తేలికపాటి తయారీ.'),
 (17,'S1','inst','Government','ప్రభుత్వం','Assembly, Secretariat, High Court, Raj Bhavan, department offices and government housing.','అసెంబ్లీ, సచివాలయం, హైకోర్టు, రాజ్‌భవన్, శాఖల కార్యాలయాలు, ప్రభుత్వ గృహాలు.'),
 (18,'S2','inst','Education and health','విద్య, వైద్యం','Land kept for universities, colleges, schools and hospitals.','విశ్వవిద్యాలయాలు, కళాశాలలు, బడులు, ఆసుపత్రులకు కేటాయించిన భూమి.'),
 (19,'S3','inst','White sites','వైట్ సైట్లు','Flexible land the authority can give for whatever the market needs.','మార్కెట్ అవసరాన్ని బట్టి ఏ వినియోగానికైనా ఇవ్వగల భూమి.'),
 (13,'P1','green','Parks and green corridors','పార్కులు, పచ్చని కారిడార్లు','Parks, walking areas and green strips along roads and canals.','పార్కులు, నడక ప్రాంతాలు, రోడ్లు, కాలువల వెంట పచ్చని పట్టీలు.'),
 (14,'P2','green','Sports and play','క్రీడా మైదానాలు','Playgrounds and sports fields.','ఆట స్థలాలు, క్రీడా మైదానాలు.'),
 (15,'P3','green','River and water','నది, జలాలు','The Krishna, canals, lakes and other protected water.','కృష్ణా నది, కాలువలు, సరస్సులు, రక్షిత జలాలు.'),
 (16,'P3h','green','Protected hills','రక్షిత కొండలు','Hills and forest kept free of building.','నిర్మాణాలు లేకుండా కాపాడే కొండలు, అడవి.'),
 (23,'IS','green','River islands and banks','నదీ లంకలు, ఒడ్డులు','Islands and sand banks in the Krishna inside the city line.','నగర సరిహద్దులోని కృష్ణా లంకలు, ఇసుక ఒడ్డులు.'),
 (20,'U1','infra','Infrastructure reserve','మౌలిక వసతుల నిల్వ','Bus terminals, metro depots, water and sewage plants, power substations.','బస్ టెర్మినళ్ళు, మెట్రో డిపోలు, నీటి, మురుగు శుద్ధి కేంద్రాలు, విద్యుత్ సబ్‌స్టేషన్లు.'),
 (22,'RD','infra','Main roads','ప్రధాన రహదారులు','Wider roads in the grid. Narrower roads are counted inside the zones they cross.','గ్రిడ్‌లో వెడల్పైన రోడ్లు. సన్నని రోడ్లు అవి దాటే జోన్లలోనే లెక్కించాం.'),
]
G={'res':('Homes','నివాసం'),'com':('Business','వ్యాపారం'),'ind':('Industry','పరిశ్రమ'),'inst':('Government and institutions','ప్రభుత్వం, సంస్థలు'),'green':('Green and water','పచ్చదనం, జలాలు'),'infra':('Roads and utilities','రోడ్లు, వసతులు')}
area={**A}; area['P3h']=0
# P3 earlier merged P3g; split using counts not kept: keep merged into P3; hills share approx folded
zones=[]
for i,c,g,en,te,de,dt in Z:
  a=area.get(c,0)
  zones.append({'i':i,'c':c,'g':g,'en':en,'te':te,'de':de,'dt':dt,'km':a,'pct':round(a/tot*100,1),'col':'#'+meta['hex'][i]})
out={'w':meta['w'],'h':meta['h'],'mpp':meta['mpp'],'total':tot,'groups':G,'zones':zones,'vil':E['vil'],'lm':E['lm'],
 'src':['Detailed Master Plan of Capital City Amaravati (APCRDA, 22 Feb 2016)','https://crda.ap.gov.in/APCRDAV2/Views/AmaravatiMasterPlans.aspx'],
 'src2':['Amaravati Zoning Regulations 2016 (APCRDA)','https://crda.ap.gov.in/apcrdacommuni/Media/2024/Amaravati%20Zoning%20Regulations-2016.pdf']}
json.dump(out,open('/home/claude/geo/web/data/amaravati-plan.json','w'),ensure_ascii=False,separators=(',',':'))
print(sum(z['km'] for z in zones), tot)
