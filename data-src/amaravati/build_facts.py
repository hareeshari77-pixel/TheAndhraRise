"""Builds facts.json: city plan, theme cities, connectivity and institutions for the Amaravati page."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
S = {
 'crda_intro': ('APCRDA: Amaravati master plan introduction', 'https://crda.ap.gov.in/apcrdaCOMMUNI/media/apcrdadocs/WorkshopPanelPresentations/Global%20Health%20_%20Wellness%20Destination/Power/Amaravati%20Introduction%20V1.pdf'),
 'crda_2016': ('APCRDA project report, March 2016', 'https://crda.ap.gov.in/APCRDADOCS/DataModuleFIles/Reports/01~Amaravati%20Project%20Report%20Edition%20No1%20Status%20March%202016.pdf'),
 'news24': ('News24: 9 theme cities and 27 townships', 'https://news24online.com/india/amaravati-naidus-capital-choice-features-mega-plans-of-9-themes-and-27-townships/284790/'),
 'tt2025': ('Telangana Today (PTI), 13 Apr 2025', 'https://telanganatoday.com/andhra-pradesh-kicks-off-rs-65000-cr-amaravati-project-pm-invited-for-ground-breaking'),
 'dc2015': ('Deccan Chronicle, 15 Oct 2015', 'https://www.deccanchronicle.com/151025/nation-current-affairs/article/amaravati-villages-get-their-navratna-roles'),
 'hans2015': ('The Hans India, 28 Oct 2015', 'https://www.thehansindia.com/posts/index/Andhra-Pradesh/2015-10-28/Location-for-Navaratna-cities-in-capital-cleared/182930'),
 'bs2015': ('Business Standard (IANS), 20 Jul 2015', 'https://www.business-standard.com/article/news-ians/singapore-presents-final-master-plan-of-andhra-capital-115072001302_1.html'),
 'wiki_city': ('Wikipedia: Amaravati', 'https://en.wikipedia.org/wiki/Amaravati'),
 'agc': ('APCRDA master plans (Government Complex gazette, 29 Jun 2024)', 'https://crda.ap.gov.in/apcrdav2/Views/AmaravatiMasterPlans.aspx'),
 'hans2026': ('The Hans India, 26 Aug 2026', 'https://www.thehansindia.com/news/cities/amaravati/foster-team-to-fine-tune-amaravati-icons-1113982'),
 'dc_sep26': ('Deccan Chronicle, 13 Sep 2026', 'https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/cm-pushes-for-speedy-amaravati-capital-works-1987300'),
 'rail_wiki': ('Wikipedia: Errupalem–Amaravathi–Nambur line', 'https://en.wikipedia.org/wiki/Errupalem%E2%80%93Amaravathi%E2%80%93Nambur_railway_line'),
 'rail_pti': ('ThePrint (PTI), 24 Oct 2024', 'https://theprint.in/india/amravati-to-get-rail-connectivity-as-cabinet-approves-2-projects-covering-andhra-telangana-bihar/2327062'),
 'rail_aug26': ('Metro Rail News, 20 Aug 2026', 'https://metrorailnews.in/amaravati-to-join-national-rail-network/'),
 'orr_ibef': ('IBEF, 5 Oct 2026', 'https://www.ibef.org/news/nhai-s-us-3-21-billion-amaravati-outer-ring-road-plan-190-km-six-lane-corridor-4-construction-packages-3-tunnels-and-2-krishna-bridges'),
 'orr_dec25': ('Bizz Buzz, 26 Dec 2025', 'https://www.bizzbuzz.news/national/andhrapradesh/decks-cleared-for-land-acquisition-for-iconic-amaravati-orr-project-1382715'),
 'irr': ('Deccan Chronicle, 22 Jul 2026', 'https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/amaravati-trunk-road-layouts-to-be-completed-by-2027-says-narayana-1973011'),
 'metro': ('Wikipedia: Vijayawada Metro', 'https://en.wikipedia.org/wiki/Vijayawada_Metro'),
 'ropeway': ('ThePrint (PTI), Aug 2026', 'https://theprint.in/india/andhra-crda-clears-key-amaravati-projects-lt-bags-quantum-facility-contract/3005777/'),
 'allot': ('APCRDA: status of economic projects (land allottees)', 'https://crda.ap.gov.in/APCRDAV2/Views/Statusofeconomicprojectsreport.aspx'),
}
F = {}
F['plan'] = [
 ('Capital city area', '217.23 sq km in 25 revenue villages of Thullur, Mangalagiri and Tadepalli mandals', 'wiki_city'),
 ('Capital region', 'about 8,353 sq km under APCRDA', 'crda_2016'),
 ('Seed capital', '16.9 sq km on the north side along the Krishna, with the government core, a business district and townships; planned in five phases', 'bs2015'),
 ('Population and jobs (2050)', '3.5 million residents and 1.5 million jobs; GDP target of about $35 billion', 'tt2025'),
 ('Blue and green', 'about 30% of the city kept for parks, water bodies and green corridors; over 20 km of public riverfront', 'crda_intro'),
 ('Neighbourhoods', '27 townships and 100+ neighbourhoods, each with schools, clinics and parks within walking distance', 'crda_2016'),
 ('Roads', 'a grid of 60 m and 50 m arterial roads and 25 m collector streets; over 600 km of roads by 2050', 'tt2025'),
 ('Zones', 'Residential R1–R4 (R1 keeps existing villages), Commercial C1–C6, Industrial I1–I3, Parks P1–P3, Institutional S1–S3; an R5 affordable-housing zone was added in 2023', 'crda_intro'),
 ('Government complex', 'about 1,575 acres (master plan notified 29 Jun 2024) holding the Assembly, High Court, five Secretariat towers and Lok Bhavan', 'agc'),
 ('Assembly building', 'a Foster + Partners design with a tower over 250 m, on a lake in the government complex; built by L&T', 'hans2026'),
 ('Secretariat', 'five towers on 32 acres: four of 39 floors above ground and one of 49', 'dc_sep26'),
]
F['theme'] = [
 ('Government City', 1093, 'Assembly, Secretariat, Raj Bhavan (Lok Bhavan) and housing for officials', 'Rayapudi, Lingayapalem, Uddandarayunipalem area', 'crda_intro'),
 ('Justice City', 1339, 'High Court and judicial institutions, next to Government City', 'Nelapadu', 'news24'),
 ('Finance City', 2091, 'the waterfront business district: offices, banks and mixed use', 'Uddandarayunipalem', 'crda_intro'),
 ('Knowledge City', 3459, 'universities, colleges and a knowledge park, south of Justice and Finance cities', 'Sakhamuru, Inavolu, Kuragallu', 'crda_intro'),
 ('Electronics City', 2663, 'IT and electronics industry', '', 'news24'),
 ('Health City', 2647, 'hospitals and medical institutions', '', 'news24'),
 ('Sports City', 1679, 'stadiums and venues for international events, north-west along the river', 'Abbarajupalem', 'news24'),
 ('Media City', 2067, 'media and culture, near the Ananthavaram Venkateswara temple', 'Ananthavaram', 'news24'),
 ('Tourism City', 4716, 'tourism along the Krishna near the Undavalli caves', 'Undavalli', 'news24'),
]
F['theme_note'] = 'The nine areas add up to about 217.5 sq km, the whole city. Village locations come from the 2015 planning notes and may have shifted.'
F['rail'] = {
 'name': 'Errupalem–Amaravati–Nambur new line',
 'facts': [
  ('Length', '56.5 km, broad gauge, for 130 km/h', 'rail_wiki'),
  ('Cost', '₹2,245 crore approved by the Union Cabinet on 24 Oct 2024; later estimates put it at ₹2,047 crore', 'rail_pti'),
  ('Krishna bridge', '3.2 km, among the longest bridges on Indian Railways', 'rail_pti'),
  ('Reach', '9 new stations serving about 168 villages and 12 lakh people', 'rail_pti'),
  ('Links', 'joins the Kazipet–Vijayawada line at Errupalem (Telangana) and the Guntur line at Nambur, giving direct trains towards Hyderabad, Chennai, Kolkata and Nagpur', 'rail_pti'),
  ('Status (Nov 2026)', 'land acquisition under way since Aug 2026 in NTR district; packages being tendered', 'rail_aug26'),
 ],
 'route': ['Errupalem', 'Peddapuram', 'Chennaravupalem', 'Gottimukala', 'Paritala', 'Kothapeta', 'Vaddamanu', 'Amaravati', 'Tadikonda', 'Koppuravuru', 'Nambur'],
 'route_src': 'rail_wiki',
}
F['roads'] = [
 ('Outer Ring Road', '189.9 km six-lane expressway around the capital region through 97 villages in 23 mandals; four packages, three tunnels, two Krishna bridges; about ₹30,491 crore', 'orr_ibef'),
 ('Inner Ring Road', 'planned through Tadikonda, Kanteru, Mothadaka and Kopparavuru; land pooling under way', 'irr'),
 ('Trunk roads', '350 km of trunk roads due by March 2027 and plot layouts by the end of 2027', 'irr'),
 ('Ropeway and bridge', 'a Vijayawada–Amaravati ropeway approved and an iconic Krishna road bridge under study (Aug 2026)', 'ropeway'),
 ('Vijayawada Metro', '38.4 km phase one with 33 stations planned; bids invited in July 2025', 'metro'),
]
rows = [l.rstrip('\n').split('|') for l in open(os.path.join(D, 'institutions_raw.txt')) if l.strip() and not l.startswith('#')]
F['inst'] = [{'cat': c, 'name': n, 'ac': float(a), 'loc': v} for c, n, a, v in rows]
F['inst_src'] = 'allot'
F['inst_open'] = [
 ('SRM University-AP', 'opened 15 Jul 2017', 'Neerukonda'),
 ('VIT-AP University', 'opened Jul 2017', 'Inavolu'),
 ('AIIMS Mangalagiri', 'OPD 12 Mar 2019; dedicated 25 Feb 2024', 'Mangalagiri'),
 ('Amrita Vishwa Vidyapeetham', 'operating', 'Kuragallu'),
 ('NID Andhra Pradesh', 'operating', 'Sakhamuru'),
 ('High Court of AP', 'working since Mar 2019 (interim building)', 'Nelapadu'),
 ('APCRDA project office', 'opened 13 Oct 2025', 'Rayapudi'),
 ('Quantum Reference Facility', 'opened 14 Apr 2026', 'Amaravati'),
]
F['inst_open_note'] = 'In April 2025 officials said SRM, Amrita, VIT and NID had about 22,000 students between them; BITS Pilani and XLRI have since signed for campuses.'
F['src'] = S
json.dump(F, open(os.path.join(D, 'facts.json'), 'w'), ensure_ascii=False, indent=1)
print('theme ha', sum(t[1] for t in F['theme']), 'inst', len(F['inst']))
