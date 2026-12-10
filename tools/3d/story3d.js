import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MPP = 15.24; const M = (m) => m / MPP; // metres -> world units
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const TODAY = 2026.92;

let L = 'en'; try { L = localStorage.getItem('ap-lang') === 'te' ? 'te' : 'en'; } catch (e) {}
const T = {
  en: { scroll: 'Scroll to travel through time', explore: 'Explore the city yourself', explore_s: 'Turn, zoom, tap any building or zone, and drag the year.', back: 'Amaravati story', year: 'Year', protest: 'days of protest', find: 'Fly to a village', design: 'Approved designs', labels: 'Labels', fx: 'Effects', all: 'All', replay: 'Replay the story',
    pick: 'Tap a building or any spot for details.', near: 'Near', share: '{p}% of the city · {k} sq km', src: 'Sources', approx: 'Position approximate', planned: 'Not started', building: 'Under construction', stopped: 'Work stopped', done: 'Complete', inuse: 'In use', partly: 'Partly complete',
    note: 'Built from APCRDA’s Detailed Master Plan (2016) and the Amaravati Government Complex master plan (2024). Landmark buildings follow published heights and floors; their shapes are simplified. Other buildings are illustrations of what each zone allows. Construction progress is approximate.',
    nogl: 'Your browser cannot show 3D. Read the story on the Amaravati page.', open2d: 'Open the Amaravati page', load: 'Building the city', oldA: 'Old Amaravati, about 30 km upriver', camp: 'Protest camp', krishna: 'Krishna', agc: 'Government Complex', future: 'Plan' },
  te: { scroll: 'కాలంలో ప్రయాణానికి స్క్రోల్ చేయండి', explore: 'నగరాన్ని మీరే చూడండి', explore_s: 'తిప్పండి, జూమ్ చేయండి, ఏ భవనాన్నైనా తాకండి, సంవత్సరాన్ని లాగండి.', back: 'అమరావతి కథ', year: 'సంవత్సరం', protest: 'రోజుల నిరసన', find: 'గ్రామానికి వెళ్ళండి', design: 'ఆమోదించిన డిజైన్లు', labels: 'పేర్లు', fx: 'ఎఫెక్ట్స్', all: 'అన్నీ', replay: 'కథ మళ్ళీ చూడండి',
    pick: 'వివరాల కోసం భవనాన్ని లేదా ఏ చోటునైనా తాకండి.', near: 'సమీపంలో', share: 'నగరంలో {p}% · {k} చ.కి.మీ.', src: 'ఆధారాలు', approx: 'స్థానం సుమారుగా', planned: 'ఇంకా మొదలవలేదు', building: 'నిర్మాణంలో ఉంది', stopped: 'పనులు ఆగాయి', done: 'పూర్తయింది', inuse: 'వాడుకలో ఉంది', partly: 'కొంత పూర్తయింది',
    note: 'APCRDA వివరణాత్మక మాస్టర్ ప్లాన్ (2016), అమరావతి ప్రభుత్వ సముదాయ మాస్టర్ ప్లాన్ (2024) ఆధారంగా. ముఖ్య భవనాలు ప్రకటించిన ఎత్తులు, అంతస్తుల ప్రకారం; ఆకారాలు సరళీకరించినవి. మిగతా భవనాలు ప్రతి జోన్ అనుమతించే దాని ఊహాచిత్రాలు. నిర్మాణ పురోగతి సుమారుగా.',
    nogl: 'మీ బ్రౌజర్ 3D చూపలేదు. అమరావతి పేజీలో కథ చదవండి.', open2d: 'అమరావతి పేజీ తెరవండి', load: 'నగరాన్ని నిర్మిస్తున్నాం', oldA: 'పాత అమరావతి, నదికి ఎగువన సుమారు 30 కి.మీ.', camp: 'నిరసన శిబిరం', krishna: 'కృష్ణ', agc: 'ప్రభుత్వ సముదాయం', future: 'ప్రణాళిక' }
};
const t = (k) => T[L][k];
const NEON = { 1: '#F2D98A', 2: '#EDB866', 3: '#E0904A', 21: '#C9A27A', 4: '#7FB6D6', 5: '#5A9CC9', 6: '#79C2CF', 7: '#4F86C2', 8: '#6C7EC4', 9: '#8B78C6', 10: '#D98CC7', 11: '#C9709F', 12: '#9E7BC6', 17: '#D46A5A', 18: '#E39A8C', 19: '#D9B79C', 20: '#A9B4C0' };
const GROUP = { res: 0, com: 1, ind: 2, inst: 3, green: 4, infra: 5 };

// Landmark buildings: published facts; timeline = [start, pauseAt, pauseFrac, resume, done, curvePower]
const S = {
  print: ['ThePrint (PTI), 5 Apr 2025', 'https://theprint.in/india/crda-meeting-approves-loa-for-construction-of-andhra-assembly-high-court-buildings/2579780'],
  go315: ['APCRDA G.O. Rt. 315 (2025): Assembly and High Court contracts', 'https://crda.ap.gov.in/APCRDADOCS/GOSACTSRULES/APCRDA/01~20432025MAUD_RT315_E.pdf'],
  foster: ['Foster + Partners: Amaravati masterplan', 'https://fosterandpartners.com/projects/amaravati-masterplan'],
  hc: ['Siasat (PTI), 26 Dec 2025: High Court work begins', 'https://www.siasat.com/andhra-pradesh-high-court-work-commences-in-amaravati-3316470/'],
  tw: ['Construction World / The Hindu: five towers', 'https://www.constructionworld.in/latest-construction-news/real-estate-news/iconic-amaravati-govt-complex-with-5-towers-to-rise-on-32-acres/72686'],
  gad: ['SSMB: the GAD Tower diagrid', 'https://ssmb.in/?p=30447'],
  node: ['Deccan Chronicle: HOD Tower-3 node', 'https://www.deccanchronicle.com/southern-states/andhra-pradesh/work-begins-on-hod-tower-3-node-in-amaravati-secretariat-complex-1946276'],
  raft: ['The Hans India, 28 Dec 2018: rafts for the towers', 'https://www.thehansindia.com/posts/index/Andhra-Pradesh/2018-12-28/Chandrababu-Naidu-lays-stone-for-secretariat-towers/465700'],
  hous: ['Projects Today: housing towers', 'https://www.projectstoday.com/News/Andhra-govt-accelerates-capital-city-construction-with-projects-nearing-completion'],
  mla: ['Deccan Chronicle, 12 May 2026: MLA quarters', 'https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/mla-quarters-to-be-handed-over-within-a-week-plot-allocation-for-farmers-almost-completed-1956352'],
  bung: ['The Hans India: ministers’ and judges’ residences', 'https://assets.thehansindia.com/andhra-pradesh/buildings-for-ministers-officials-to-be-completed-by-april-7-narayana-1036217'],
  agc: ['APCRDA: Amaravati Government Complex master plan (2024)', 'https://crda.ap.gov.in/APCRDAV2/Views/AmaravatiMasterPlans.aspx']
};
const HEROES = [
  { id: 'asm', kind: 'assembly', tl: [2025.4, 0, 0, 0, 2028.6, 2.2], src: ['print', 'go315', 'foster'],
    en: ['Legislative Assembly', 'Basement + ground + 3 floors in a lake, with a 250 m tower and viewing platforms. 103 acres, about 11.2 lakh sq ft. Design: Foster + Partners. Civil works: L&T.'],
    te: ['శాసనసభ', 'సరస్సులో బేస్‌మెంట్ + గ్రౌండ్ + 3 అంతస్తులు, 250 మీ. టవర్, వీక్షణ వేదికలు. 103 ఎకరాలు, సుమారు 11.2 లక్షల చ.అ. డిజైన్: ఫాస్టర్ + పార్ట్‌నర్స్. సివిల్ పనులు: ఎల్ అండ్ టీ.'] },
  { id: 'hc', kind: 'highcourt', tl: [2025.98, 0, 0, 0, 2027.99, 1.3], src: ['hc', 'print', 'foster'],
    en: ['High Court', 'Basement + ground + 7 floors, about 55 m tall, 52 court halls, 21 lakh sq ft, under a stepped roof inspired by stupas. Design: Foster + Partners. Target: end of 2027.'],
    te: ['హైకోర్టు', 'బేస్‌మెంట్ + గ్రౌండ్ + 7 అంతస్తులు, సుమారు 55 మీ. ఎత్తు, 52 కోర్టు హాళ్ళు, 21 లక్షల చ.అ., స్తూపాల స్ఫూర్తితో మెట్ల పైకప్పు. డిజైన్: ఫాస్టర్ + పార్ట్‌నర్స్. లక్ష్యం: 2027 చివరి నాటికి.'] },
  { id: 'tw', kind: 'towers', tl: [2018.98, 2019.4, 0.02, 2025.4, 2028.3, 1.6], src: ['tw', 'gad', 'node', 'raft'], approx: true,
    en: ['Secretariat and HoD towers', 'Five steel-diagrid towers: four of ground + 39 floors and the GAD tower (Chief Minister’s office) of ground + 49 floors, about 218 m. Rafts poured in December 2018; work restarted in 2025.'],
    te: ['సచివాలయ, శాఖాధిపతుల టవర్లు', 'ఐదు ఉక్కు డయాగ్రిడ్ టవర్లు: నాలుగు గ్రౌండ్ + 39 అంతస్తులు, జీఏడీ టవర్ (ముఖ్యమంత్రి కార్యాలయం) గ్రౌండ్ + 49 అంతస్తులు, సుమారు 218 మీ. డిసెంబరు 2018లో పునాదులు; 2025లో పనులు పునఃప్రారంభం.'] },
  { id: 'int', kind: 'interim', tl: [2016.15, 0, 0, 0, 2016.75, 1], log: [['2016-10-03', 'AP govt'], ['2017-03-06', 'AP govt']], approx: true, keep: true,
    en: ['Interim Government Complex, Velagapudi', 'Low-rise blocks that house the Secretariat and the Legislature since 2016–17, until the permanent buildings are ready.'],
    te: ['తాత్కాలిక ప్రభుత్వ సముదాయం, వెలగపూడి', '2016–17 నుంచి సచివాలయం, శాసనసభ ఇక్కడే పనిచేస్తున్నాయి, శాశ్వత భవనాలు సిద్ధమయ్యే వరకు.'] },
  { id: 'oldhc', kind: 'oldhc', tl: [2018.2, 0, 0, 0, 2019.05, 1], log: [['2019-02-03', 'High Court']], approx: true, keep: true,
    en: ['High Court building, Nelapadu', 'Opened by the Chief Justice of India on 3 February 2019. The High Court works from here until the new building is ready.'],
    te: ['హైకోర్టు భవనం, నేలపాడు', '3 ఫిబ్రవరి 2019న భారత ప్రధాన న్యాయమూర్తి ప్రారంభించారు. కొత్త భవనం సిద్ధమయ్యే వరకు హైకోర్టు ఇక్కడి నుంచే.'] },
  { id: 'crda', kind: 'crda', tl: [2018.6, 2019.4, 0.45, 2024.8, 2025.78, 1], log: [['2024-10-19', 'TDP'], ['2025-10-13', 'TDP']], approx: true, keep: true,
    en: ['APCRDA project office', 'Seven storeys near Rayapudi. Restarted in October 2024 and opened on 13 October 2025: the first building finished after the restart.'],
    te: ['ఏపీసీఆర్‌డీఏ ప్రాజెక్టు కార్యాలయం', 'రాయపూడి దగ్గర ఏడు అంతస్తులు. అక్టోబరు 2024లో పనులు మళ్ళీ మొదలై 13 అక్టోబరు 2025న ప్రారంభం: పునఃప్రారంభం తర్వాత పూర్తయిన తొలి భవనం.'] }
];
const KINDS = {
  housing: { tl: [2017.95, 2019.4, 0.8, 2024.9, 2026.5, 1], src: ['hous', 'mla'],
    en: ['Housing towers for MLAs, officers and staff', 'Towers of stilt + 12 floors: 12 for MLAs and MLCs (288 flats), 6 for All India Services officers, 21 for non-gazetted officers and more for gazetted officers and Group-D staff. Begun in 2017–18, left unfinished in 2019, completed from 2026.'],
    te: ['ఎమ్మెల్యేలు, అధికారులు, సిబ్బంది గృహ టవర్లు', 'స్టిల్ట్ + 12 అంతస్తుల టవర్లు: ఎమ్మెల్యేలు, ఎమ్మెల్సీలకు 12 (288 ఫ్లాట్లు), అఖిల భారత సర్వీసు అధికారులకు 6, నాన్-గెజిటెడ్ అధికారులకు 21, గెజిటెడ్ అధికారులు, గ్రూప్-డీ సిబ్బందికి మరిన్ని. 2017–18లో మొదలై, 2019లో ఆగి, 2026 నుంచి పూర్తవుతున్నాయి.'] },
  bungalow: { tl: [2018.4, 2019.4, 0.55, 2025.0, 2026.8, 1], src: ['bung'],
    en: ['Bungalows for ministers, judges and senior officers', 'Low-density residences in the Government Complex, in the final stages in 2026.'],
    te: ['మంత్రులు, న్యాయమూర్తులు, సీనియర్ అధికారుల బంగళాలు', 'ప్రభుత్వ సముదాయంలో తక్కువ సాంద్రత నివాసాలు, 2026లో చివరి దశలో.'] },
  planned: { tl: [2027.6, 0, 0, 0, 2030.5, 1], src: ['agc'],
    en: ['Planned plot', 'Plots in the Government Complex plan for offices, mixed use, education, culture and health. Shapes and heights are illustrative.'],
    te: ['ప్రణాళికలోని ప్లాట్', 'కార్యాలయాలు, మిశ్రమ వినియోగం, విద్య, సంస్కృతి, వైద్యం కోసం ప్రభుత్వ సముదాయ ప్రణాళికలోని ప్లాట్లు. ఆకారాలు, ఎత్తులు ఊహాచిత్రాలు.'] }
};
function frac(tl, y) {
  const [s, pa, pf, re, d, pw] = tl;
  if (y <= s) return 0;
  if (pa && y < pa) return pf * clamp((y - s) / (pa - s), 0, 1);
  if (pa && y < re) return pf;
  const s2 = pa ? re : s, f0 = pa ? pf : 0;
  const u = clamp((y - s2) / (d - s2), 0, 1); return f0 + (1 - f0) * Math.pow(u, pw || 1);
}
function statusOf(tl, y, keep) {
  const f = frac(tl, y), [s, pa, , re, d] = tl;
  if (f <= 0) return 'planned'; if (y >= d) return keep ? 'inuse' : 'done';
  if (pa && y >= pa && y < re) return 'stopped'; return 'building';
}
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
function gl() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }

async function main() {
  if (!gl()) { document.body.classList.add('nogl'); return; }
  const host = $('#c3');
  const [D, bin, AG, ST, LOG, planImg, maskImg, agcImg] = await Promise.all([
    fetch('data/amaravati-plan.json').then((r) => r.json()),
    fetch('data/amaravati-3d.json').then((r) => r.json()).then((j) => { const s = atob(j.b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }),
    fetch('data/amaravati-agc.json').then((r) => r.json()),
    fetch('data/amaravati-story.json').then((r) => r.json()),
    fetch('data/amaravati.json').then((r) => r.json()),
    loadImg('img/amaravati-plan.png'), loadImg('img/amaravati-mask.png'), loadImg('img/amaravati-agc.png')
  ]);
  const W = D.w, H = D.h, cx = W / 2, cz = H / 2;
  const wx = (x) => x - cx, wz = (z) => z - cz;
  const zoneBy = {}; D.zones.forEach((z) => { zoneBy[z.i] = z; });
  const logBy = {}; LOG.log.forEach((e) => { logBy[e.d + '|' + e.w] = e; });
  const CH = ST.chapters;
  const [[ax0, ay0], [ax1, ay1]] = AG.tex; // AGC overlay rectangle in plan px

  // class lookup (plan) and AGC lookup
  const cls = new Uint8Array(W * H); { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(planImg, 0, 0); const px = x.getImageData(0, 0, W, H).data, lut = {};
    D.zones.forEach((z) => { lut[z.col.slice(1).match(/../g).map((h) => parseInt(h, 16)).join(',')] = z.i; });
    for (let p = 0; p < W * H; p++) { if (px[p * 4 + 3] < 128) continue; cls[p] = lut[px[p * 4] + ',' + px[p * 4 + 1] + ',' + px[p * 4 + 2]] || 0; } }
  const agW = agcImg.width, agH = agcImg.height; const agPx = (() => { const c = document.createElement('canvas'); c.width = agW; c.height = agH; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(agcImg, 0, 0); return x.getImageData(0, 0, agW, agH).data; })();
  const AGZ = { 'f6e58d': ['Low-density homes (bungalows)', 'తక్కువ సాంద్రత నివాసం (బంగళాలు)'], 'e39a2d': ['High-density homes (towers)', 'అధిక సాంద్రత నివాసం (టవర్లు)'], '2f8ef0': ['Mixed use', 'మిశ్రమ వినియోగం'], '7fb4ff': ['Mixed use', 'మిశ్రమ వినియోగం'], '2f8f5b': ['Parks', 'పార్కులు'], '4fcf7a': ['Green spine and sports', 'పచ్చని వెన్నెముక, క్రీడలు'], '3f87b8': ['Lake and canals', 'సరస్సు, కాలువలు'], 'ef4b3f': ['Government', 'ప్రభుత్వం'], 'f78f86': ['Education', 'విద్య'], 'b26bd6': ['Culture', 'సంస్కృతి'], 'c9f29a': ['Health', 'వైద్యం'], 'cf7a5a': ['Special uses', 'ప్రత్యేక వినియోగం'], '3a4049': ['Roads and utilities', 'రోడ్లు, వసతులు'] };

  // renderer, scene
  const mobile = matchMedia('(max-width: 760px)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75)); renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.toneMapping = THREE.NoToneMapping; host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); const BG = new THREE.Color('#EEF1EA'); scene.background = BG;
  const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, 4, 9000);
  const controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.dampingFactor = .07; controls.maxPolarAngle = Math.PI * .47; controls.minDistance = 25; controls.maxDistance = 2600; controls.enabled = false;
  const U = { uTime: { value: 0 }, uYear: { value: 2014 }, uBg: { value: BG }, uSel: { value: -1 }, uScan: { value: -3000 } };

  // ground
  const tex = (img, nearest) => { const tx = new THREE.Texture(img); tx.needsUpdate = true; if (nearest) tx.magFilter = THREE.NearestFilter; tx.colorSpace = THREE.SRGBColorSpace; return tx; };
  const planTex = tex(planImg, true), maskTex = new THREE.Texture(maskImg); maskTex.needsUpdate = true; const agcTex = tex(agcImg, true);
  const GROUND_FS = `
    uniform sampler2D uPlan, uMask, uAgc; uniform float uTime, uYear, uScan; uniform vec3 uBg; uniform vec4 uAgcRect; varying vec2 vUv; varying vec3 vW;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
    float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
    float ss(float a,float b,float x){ return smoothstep(a,b,x); }
    vec3 L(vec3 c){ return pow(c,vec3(2.2)); }
    void main(){
      vec2 uv=vec2(vUv.x,1.-vUv.y); vec4 pc=texture2D(uPlan,uv); vec4 m=texture2D(uMask,uv);
      vec2 P=uv*vec2(${W}.,${H}.);
      vec2 au=(P-uAgcRect.xy)/(uAgcRect.zw-uAgcRect.xy); vec4 ac=texture2D(uAgc,au); float inAgc=step(0.,au.x)*step(au.x,1.)*step(0.,au.y)*step(au.y,1.)*ac.a;
      vec2 wp=vW.xz; float y=uYear;
      float plan=ss(2015.9,2016.6,y), roads=ss(2016.8,2018.6,y), jungle=ss(2019.6,2021.2,y)*(1.-ss(2024.45,2025.0,y)), future=ss(2027.,2031.,y);
      float inside=m.a;
      vec3 ivory=L(vec3(.957,.937,.894));
      vec3 col=ivory;
      float km=1000./${MPP.toFixed(2)}; vec2 g=abs(fract(wp/km-.5)-.5)/fwidth(wp/km); float grid=1.-min(min(g.x,g.y),1.);
      col=mix(col,L(vec3(.62,.74,.74)),grid*.35);
      // paddy fields in daylight
      vec2 cell=floor(wp/9.); float r=hash(cell); vec2 q=wp*(r>.5?vec2(1.,0.):vec2(0.,1.));
      float rows=.5+.5*sin(q.x*2.2+q.y*2.2+r*20.);
      vec3 field=mix(L(vec3(.74,.82,.58)),L(vec3(.62,.75,.47)),r)*(.92+.1*rows);
      col=mix(col,field,inside*(1.-plan*.85));
      // the plan in soft pastels
      vec3 zc=mix(pc.rgb,ac.rgb,inAgc);
      col=mix(col, mix(zc, ivory, .5), inside*plan*.95);
      float vill=step(distance(pc.rgb,vec3(.541,.451,.376)),.06)*inside*(1.-inAgc);
      col=mix(col, L(vec3(.84,.70,.56))*(.9+.15*hash(floor(wp*1.7))), vill*.85);
      // water
      float n=noise(wp*.09+vec2(uTime*.25,uTime*.12))*.6+noise(wp*.33-vec2(uTime*.4,0.))*.4;
      vec3 water=mix(L(vec3(.55,.75,.84)),L(vec3(.80,.91,.95)),pow(n,2.5));
      col=mix(col,water,max(m.g,inAgc*step(distance(ac.rgb,vec3(.247,.529,.722)),.05)));
      col=mix(col,L(vec3(.66,.80,.60)),m.b*plan*.55);
      // roads and city line
      bool edge=pc.r>.9&&pc.g<.6&&pc.b<.45&&pc.g>.35;
      float pulse=.5+.5*sin((wp.x+wp.y)*.06-uTime*2.2);
      float rd=max(m.r*(1.-inAgc), inAgc*step(distance(ac.rgb,vec3(.227,.251,.286)),.05));
      vec3 roadC=mix(vec3(1.),L(vec3(.42,.72,.78)),pulse*.35);
      col=mix(col, edge? L(vec3(.76,.35,.23)) : roadC, rd*(edge? ss(2014.6,2015.,y) : roads*.9));
      // jungle over the unfinished city
      float jn=noise(wp*.35)*.6+noise(wp*1.3)*.4; col=mix(col, L(vec3(.38,.53,.30))*(.8+.4*jn), jungle*inside*ss(.35,.65,jn+.2)*.85);
      float scan=exp(-pow((wp.x-uScan)/10.,2.)); col=mix(col,vec3(1.),scan*.25*inside);
      col=mix(col,uBg,ss(1300.,2600.,length(vW.xz)));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`;
  const gmat = new THREE.ShaderMaterial({ uniforms: { ...U, uPlan: { value: planTex }, uMask: { value: maskTex }, uAgc: { value: agcTex }, uAgcRect: { value: new THREE.Vector4(ax0, ay0, ax1, ay1) } },
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: GROUND_FS });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(W, H), gmat); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const outer = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.ShaderMaterial({ uniforms: U,
    vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 uBg; varying vec3 vW; void main(){ vec2 wp=vW.xz/65.6; vec2 g=abs(fract(wp-.5)-.5)/fwidth(wp); float l=1.-min(min(g.x,g.y),1.); float d=length(vW.xz); vec3 c=mix(uBg,pow(vec3(.62,.74,.74),vec3(2.2)),l*.3*(1.-smoothstep(900.,2800.,d))); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }` })); outer.rotation.x = -Math.PI / 2; outer.position.y = -.4; scene.add(outer);

  // shared building shader: per instance timeline (aT = start,pauseAt,pauseFrac,resume ; aD = done, power)
  const B_VS = `
    attribute vec3 aCol; attribute vec2 aInfo; attribute vec4 aT; attribute vec2 aD; uniform float uYear; varying vec3 vCol, vN, vW; varying float vH, vG, vSeed, vF, vStop;
    float fr(){ float s=aT.x, pa=aT.y, pf=aT.z, re=aT.w, d=aD.x, pw=aD.y; float y=uYear;
      if(y<=s) return 0.; if(pa>0. && y<pa) return pf*clamp((y-s)/(pa-s),0.,1.); if(pa>0. && y<re) return pf;
      float s2=pa>0.?re:s; float f0=pa>0.?pf:0.; return f0+(1.-f0)*pow(clamp((y-s2)/(d-s2),0.,1.),pw); }
    void main(){ float f=fr(); vF=f; vStop=(aT.y>0. && uYear>=aT.y && uYear<aT.w)?1.:0.;
      vec3 p=position; p.y*=max(f,.0005); vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
      vW=w.xyz; vH=position.y; vCol=aCol; vG=aInfo.x; vSeed=aInfo.y; vN=normalize(mat3(modelMatrix*instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*w; }`;
  const B_FS = `
    uniform float uTime, uScan, uSel, uYear; uniform vec3 uBg; varying vec3 vCol, vN, vW; varying float vH, vG, vSeed, vF, vStop;
    float hash(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); }
    vec3 L(vec3 c){ return pow(c,vec3(2.2)); }
    void main(){ if(vF<=0.001) discard;
      vec3 n=normalize(vN); bool roof=n.y>.5; bool done=vF>=.999;
      vec3 base=mix(vec3(1.),vCol,.62);
      float lt=.52+.48*max(dot(n,normalize(vec3(.45,.8,.35))),0.)+.06*n.y;
      vec3 col=base*lt;
      if(!roof){ float win=step(.55,fract(vW.y*1.25))*step(.35,fract((vW.x+vW.z)*1.6)); col=mix(col,col*L(vec3(.70,.78,.84)),win*.5*(done?1.:0.));
        col*=mix(.82,1.,clamp(vH*3.,0.,1.)); }
      if(!done){ vec3 conc=L(vec3(.80,.78,.74))*lt; float gx=step(.86,fract(vW.y*.9))+step(.9,fract((vW.x+vW.z)*.45)); col=mix(conc,L(vec3(.91,.56,.30)),min(gx,1.)*.7); }
      if(vStop>.5){ col=mix(col,L(vec3(.48,.60,.38)),.55); }
      float scan=exp(-pow((vW.x-uScan)/7.,2.)); col=mix(col,vec3(1.),scan*.35);
      if(uSel>-.5 && abs(vG-uSel)>.1) col=mix(col,L(vec3(.9,.88,.84)),.75);
      col=mix(col,uBg,smoothstep(1400.,3000.,length(cameraPosition-vW)));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`;
  const bmat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: B_VS, fragmentShader: B_FS });
  function makeInstanced(list) { // list: {x,z(world), w,d,h (world), col, g, seed, tl}
    const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, .5, 0);
    const n = list.length, mesh = new THREE.InstancedMesh(geo, bmat, n);
    const aCol = new Float32Array(n * 3), aInfo = new Float32Array(n * 2), aT = new Float32Array(n * 4), aD = new Float32Array(n * 2);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
    list.forEach((b, i) => { p.set(b.x, 0, b.z); s.set(b.w, b.h, b.d); m4.compose(p, q, s); mesh.setMatrixAt(i, m4); c.set(b.col);
      aCol.set([c.r, c.g, c.b], i * 3); aInfo.set([b.g, b.seed], i * 2); aT.set([b.tl[0], b.tl[1], b.tl[2], b.tl[3]], i * 4); aD.set([b.tl[4], b.tl[5] || 1], i * 2); });
    geo.setAttribute('aCol', new THREE.InstancedBufferAttribute(aCol, 3)); geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(aInfo, 2));
    geo.setAttribute('aT', new THREE.InstancedBufferAttribute(aT, 4)); geo.setAttribute('aD', new THREE.InstancedBufferAttribute(aD, 2));
    mesh.frustumCulled = false; scene.add(mesh); return mesh;
  }
  // city from the 2016 plan (skip the Government Complex strip, replaced by the 2024 plan)
  const dv = new DataView(bin), N = bin.byteLength / 7, city = [];
  for (let i = 0; i < N; i++) { const o = i * 7, x = dv.getUint16(o, true) / 10, z = dv.getUint16(o + 2, true) / 10, k = dv.getUint8(o + 4), h = dv.getUint8(o + 5) * 2, f = dv.getUint8(o + 6) / 100;
    if (x > ax0 - 2 && x < ax1 + 2 && z > ay0 - 2 && z < ay1 + 2) continue;
    const z0 = zoneBy[k], seed = ((i * 2654435761) % 1000) / 1000, fp = 4 * f, st = 2027.3 + 3.2 * seed + Math.hypot(x - 745, z - 553) / 900;
    const tl = k === 21 ? [2009, 0, 0, 0, 2010, 1] : [st, 0, 0, 0, st + 2.6, 1];
    city.push({ x: wx(x), z: wz(z), w: fp * (.85 + .3 * ((i * 7919) % 10) / 10), d: fp, h: Math.max(M(h), .3), col: NEON[k] || '#888', g: z0 ? GROUP[z0.g] : 5, seed, tl }); }
  makeInstanced(city);
  // Government Complex from the 2024 plan
  const agcList = AG.b.map((b, i) => { const kd = KINDS[b[5]], seed = ((i * 7919) % 1000) / 1000;
    const tl = b[5] === 'planned' ? [2027.4 + seed * 2.2, 0, 0, 0, 2029.8 + seed * 2.2, 1] : kd.tl.map((v, j) => (j === 0 ? v + seed * .3 : v));
    return { x: wx(b[0]), z: wz(b[1]), w: M(b[2]), d: M(b[3]), h: M(b[4]), col: b[5] === 'housing' ? '#E8A45A' : b[5] === 'bungalow' ? '#E9C46A' : '#7FB6D6', g: b[5] === 'planned' ? 3 : 0, seed, tl, kind: b[5] }; });
  makeInstanced(agcList);

  // landmark meshes
  const heroMat = (hex) => new THREE.ShaderMaterial({ uniforms: { ...U, uCol: { value: new THREE.Color(hex) }, uF: { value: 1 }, uStop: { value: 0 }, uDiag: { value: 0 } },
    vertexShader: `uniform float uF; varying vec3 vN, vW, vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 uCol, uBg; uniform float uF, uStop, uDiag, uTime; varying vec3 vN, vW, vL;
      vec3 L(vec3 c){ return pow(c,vec3(2.2)); }
      void main(){ vec3 n=normalize(vN); bool roof=n.y>.5; float lt=.55+.45*max(dot(n,normalize(vec3(.45,.8,.35))),0.)+.06*n.y;
        vec3 c=mix(vec3(1.),uCol,.5)*lt;
        if(!roof){ float d1=abs(fract((vL.x+vL.z+vL.y*1.15)*.18)-.5), d2=abs(fract((vL.x+vL.z-vL.y*1.15)*.18)-.5);
          float dg=(1.-smoothstep(.0,.06,min(d1,d2)))*uDiag; c=mix(c,L(vec3(.17,.42,.49)),dg*.8);
          float win=step(.55,fract(vW.y*1.25))*step(.35,fract((vW.x+vW.z)*1.3)); c=mix(c,c*L(vec3(.75,.82,.88)),win*.4*step(.99,uF)*(1.-uDiag)); }
        if(uF<.999){ float gx=step(.85,fract(vW.y*.9))+step(.88,fract((vW.x+vW.z)*.45)); c=mix(L(vec3(.82,.80,.76))*lt,L(vec3(.91,.56,.30)),min(gx,1.)*.7); }
        if(uStop>.5) c=mix(c,L(vec3(.48,.60,.38)),.55);
        c=mix(c,uBg,smoothstep(1400.,3000.,length(cameraPosition-vW))); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
  const box = (w, h, d, y0 = 0) => { const g = new THREE.BoxGeometry(M(w), M(h), M(d)); g.translate(0, M(h) / 2 + M(y0), 0); return g; };
  const merge = (geos) => { // simple merge of non-indexed copies
    const gs = geos.map((g) => g.toNonIndexed()); const pos = [], nor = []; gs.forEach((g) => { pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); });
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return out; };
  const P = (p) => [wx(p[0]), wz(p[1])];
  const heroes = []; const ghosts = new THREE.Group(); scene.add(ghosts);
  const ghostMat = new THREE.LineBasicMaterial({ color: new THREE.Color('#C2593B'), transparent: true, opacity: .75 });
  function addHero(def, geo, pos, colHex, opts = {}) {
    const mat = heroMat(colHex); if (opts.diag) mat.uniforms.uDiag.value = 1;
    const mesh = new THREE.Mesh(geo, mat); mesh.position.set(pos[0], 0, pos[1]); if (opts.rot) mesh.rotation.y = opts.rot; scene.add(mesh);
    const gh = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), ghostMat); gh.position.copy(mesh.position); gh.rotation.y = mesh.rotation.y; ghosts.add(gh);
    const h = { def, mesh, mat, pos, top: opts.top || 10, crane: opts.crane !== false }; heroes.push(h); mesh.userData.hero = h; return h;
  }
  // Assembly: square podium in the lake + 250 m tower
  { const g = [box(150, 18, 150), box(104, 28, 104), box(60, 34, 60)];
    const tw = new THREE.CylinderGeometry(M(7), M(14), M(200), 4, 1); tw.rotateY(Math.PI / 4); tw.translate(0, M(34) + M(100), 0); g.push(tw);
    const deck = new THREE.CylinderGeometry(M(20), M(16), M(14), 16); deck.translate(0, M(212), 0); g.push(deck);
    const sp = new THREE.ConeGeometry(M(5), M(36), 8); sp.translate(0, M(232), 0); g.push(sp);
    addHero(HEROES[0], merge(g), P(AG.assembly), '#E3B55A', { top: M(250) }); }
  // High Court: base and stepped stupa-like roof
  { const g = [box(150, 36, 150), box(176, 4, 176, 36), box(140, 5, 140, 41), box(100, 5, 100, 46), box(58, 4, 58, 51)];
    addHero(HEROES[1], merge(g), P(AG.hc), '#B89BD9', { top: M(55) }); }
  // Five Secretariat / HoD towers (diagrid)
  { const g = []; AG.towers.forEach((p) => { const b = box(46, 180, 46); b.translate(wx(p[0]) - wx(AG.towers[0][0]), 0, wz(p[1]) - wz(AG.towers[0][1])); g.push(b); });
    const gp = box(52, 218, 52); gp.translate(wx(AG.gad[0]) - wx(AG.towers[0][0]), 0, wz(AG.gad[1]) - wz(AG.towers[0][1])); g.push(gp);
    addHero(HEROES[2], merge(g), P(AG.towers[0]), '#8FC3D6', { diag: true, top: M(218) }); }
  // interim complex, old High Court, CRDA office (positions approximate)
  { const g = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) g.push((() => { const b = box(80, 11, 44); b.translate(M((c - 1) * 100), 0, M((r - .5) * 70)); return b; })());
    addHero(HEROES[3], merge(g), P([895, 586]), '#9CC7C2', { top: M(12), crane: false }); }
  addHero(HEROES[4], merge([box(120, 22, 80), box(60, 8, 40, 22)]), P([712, 694]), '#C9B8E6', { top: M(30), crane: false });
  addHero(HEROES[5], box(64, 32, 40), P([688, 392]), '#8FCFB4', { top: M(32), crane: false });

  // cranes
  const craneMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#E0893C') });
  const lightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#E03A2F') });
  heroes.forEach((h, i) => { if (!h.crane) return; h.cranes = [];
    for (let k = 0; k < (h.def.id === 'tw' ? 4 : 2); k++) { const grp = new THREE.Group(); const mh = h.top * .55 + M(30);
      const mast = new THREE.Mesh(new THREE.BoxGeometry(M(3), mh, M(3)).translate(0, mh / 2, 0), craneMat); const jib = new THREE.Mesh(new THREE.BoxGeometry(M(60), M(2.5), M(2.5)).translate(M(18), mh, 0), craneMat);
      const lt = new THREE.Mesh(new THREE.SphereGeometry(M(4), 6, 6), lightMat); lt.position.y = mh + M(4);
      grp.add(mast, jib, lt); const a = k * 2.1 + i; grp.position.set(h.pos[0] + Math.cos(a) * M(80), 0, h.pos[1] + Math.sin(a) * M(80)); grp.rotation.y = a * 1.7; grp.userData = { mh, lt }; scene.add(grp); h.cranes.push(grp); } });

  // protest camps and pins
  const pinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#C2593B'), transparent: true, opacity: .7, depthWrite: false });
  const camps = ['Mandadam', 'Tulluru', 'Uddandarayunipalem', 'Velagapudi', 'Krishnayapalem', 'Venkatapalem', 'Rayapudi'].map((n) => { const v = D.vil.find((x) => x.n === n); const m = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 40, 12, 1, true).translate(0, 20, 0), pinMat); m.position.set(wx(v.p[0]), 0, wz(v.p[1])); scene.add(m); return m; });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 80, 12, 1, true).translate(0, 40, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#2C8C9A'), transparent: true, opacity: .45, depthWrite: false, side: THREE.DoubleSide })); beam.visible = false; scene.add(beam);

  // post
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new OutputPass()); let fx = false;

  // labels
  const lab = $('#labels'); const items = []; let showLabels = true;
  function addLabel(kind, x, z, y, html, ref) { const el = document.createElement('div'); el.className = 'lb ' + kind; el.innerHTML = html; lab.appendChild(el); items.push({ el, v: new THREE.Vector3(x, y, z), kind, ref }); return el; }
  function buildLabels() { lab.innerHTML = ''; items.length = 0;
    D.vil.forEach((v) => addLabel('v', wx(v.p[0]), wz(v.p[1]), 1.5, '<i></i>' + esc(L === 'te' ? v.te : v.n)));
    addLabel('river', wx(470), wz(95), 1, esc(t('krishna')));
    addLabel('old', wx(20), wz(150), 2, '↖ ' + esc(t('oldA')));
    heroes.forEach((h) => { h.label = addLabel('lmk', h.pos[0], h.pos[1], h.top + 4, '', h); });
    camps.forEach((m) => addLabel('camp', m.position.x, m.position.z, 42, esc(t('camp')), m)); }
  const pv = new THREE.Vector3();
  function placeLabels(y) { if (!showLabels) return; const w = host.clientWidth, h = host.clientHeight, cam = camera.position;
    for (const it of items) { let vis = true;
      if (it.kind === 'lmk') { const f = frac(it.ref.def.tl, y); vis = f > 0 || designOn; it.v.y = Math.max(it.ref.top * Math.max(f, designOn ? 1 : 0), M(20)) + 4;
        const st = statusOf(it.ref.def.tl, y, it.ref.def.keep); it.el.innerHTML = `<b>${esc(it.ref.def[L][0])}</b><span class="st ${st}">${esc(t(st))}</span>`; }
      if (it.kind === 'camp') vis = it.ref.visible; if (it.kind === 'old') vis = storyIdx <= 1 && !exploring;
      pv.copy(it.v).project(camera); const d = cam.distanceTo(it.v);
      vis = vis && pv.z < 1 && Math.abs(pv.x) < 1.1 && Math.abs(pv.y) < 1.1 && (it.kind === 'v' ? d < 1300 : true) && (it.kind === 'lmk' ? d < (exploring ? 1600 : 900) : true);
      it.el.style.display = vis ? '' : 'none'; if (!vis) continue;
      it.el.style.transform = `translate(${((pv.x + 1) / 2 * w).toFixed(1)}px,${((1 - pv.y) / 2 * h).toFixed(1)}px)`;
      if (it.kind === 'v') it.el.style.opacity = Math.max(0, Math.min(1, (1300 - d) / 450)).toFixed(2); } }

  // year state
  let designOn = false, storyIdx = 0, exploring = false, lastIdx = -1, sCur = 0, lastYr = '', lastEra = '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MON = { en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], te: ['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జూలై','ఆగస్టు','సెప్టెంబరు','అక్టోబరు','నవంబరు','డిసెంబరు'] };
  const ERA = (y) => y < 2014.43 ? ['', '', 'pre'] : y < 2019.4 ? ['TDP government · Chandrababu Naidu', 'టీడీపీ ప్రభుత్వం · చంద్రబాబు నాయుడు', 'tdp'] : y < 2024.45 ? ['YSRCP government · Y. S. Jagan Mohan Reddy', 'వైఎస్ఆర్‌సీపీ ప్రభుత్వం · వై.ఎస్. జగన్ మోహన్ రెడ్డి', 'ysr'] : y < 2027 ? ['TDP–Jana Sena–BJP government · Chandrababu Naidu', 'టీడీపీ–జనసేన–బీజేపీ ప్రభుత్వం · చంద్రబాబు నాయుడు', 'nda'] : ['', '', 'fut'];
  // rolling year digits
  const yrEl = $('#yr'); yrEl.innerHTML = '<span class="odo">' + [0, 1, 2, 3].map(() => '<span class="dg"><span class="strip">' + '0123456789'.split('').map((d) => `<i>${d}</i>`).join('') + '</span></span>').join('') + '</span><span class="yt"></span>';
  const strips = yrEl.querySelectorAll('.strip');
  function setYear(y) { U.uYear.value = y;
    heroes.forEach((h) => { const f = frac(h.def.tl, y); h.mesh.visible = f > 0; h.mesh.scale.y = Math.max(f, .002); h.mat.uniforms.uF.value = f;
      const st = statusOf(h.def.tl, y, h.def.keep); h.mat.uniforms.uStop.value = st === 'stopped' ? 1 : 0;
      if (h.cranes) h.cranes.forEach((c) => { c.visible = st === 'building'; c.scale.y = Math.max(.4, f * 1.6 + .25); }); });
    ghosts.visible = designOn; const pr = y >= 2019.96 && y < 2024.45; camps.forEach((m) => { m.visible = pr; });
    const fut = y >= 2030, key = fut ? 'F' : String(Math.floor(y)) + '|' + Math.floor((y % 1) * 12) + L;
    if (key !== lastYr) { lastYr = key; yrEl.classList.toggle('txt', fut); yrEl.querySelector('.yt').textContent = fut ? t('future') : '';
      if (!fut) { String(Math.floor(y)).split('').forEach((d, k) => { strips[k].style.transform = `translateY(${-d}em)`; }); $('#ym').textContent = MON[L][clamp(Math.floor((y % 1) * 12), 0, 11)]; } else $('#ym').textContent = ''; }
    const e = ERA(y); if (e[2] + L !== lastEra) { lastEra = e[2] + L; $('#era').textContent = e[L === 'te' ? 1 : 0]; $('#era').classList.toggle('show', !!e[0]); document.body.dataset.era = e[2]; }
    const dd = Math.round(clamp((y - 2019.96) * 365.25, 0, 1631)); $('#pc').classList.toggle('show', pr || (y >= 2024.45 && y < 2024.7)); $('#pcn').textContent = dd.toLocaleString('en-IN'); }

  // story layout
  const story = $('#story'), rail = $('#rail');
  const words = (txt, base = 0) => txt.split(/\s+/).map((w, k) => `<span class="w" style="--i:${k + base}">${esc(w)}</span>`).join(' ');
  const pad = (n) => String(n).padStart(2, '0');
  const graphemes = (str) => { try { return [...new Intl.Segmenter(L, { granularity: 'grapheme' }).segment(str)].map((x) => x.segment); } catch (e) { return [str]; } };
  function renderStory() {
    story.innerHTML = CH.map((c, i) => { const logs = (c.log || []).map((k) => logBy[k[0] + '|' + k[1]]).filter(Boolean).map((e, n) => {
        const txt = (L === 'te' && e.tt) ? e.tt : e.t; const d = e.d.split('-');
        return `<li class="${e.cl ? 'cl' : ''}" style="--n:${n}"><span class="d">${esc(+d[2] + ' ' + MON.en[+d[1] - 1] + ' ' + d[0])} · ${esc(e.w)}${e.cl ? ' · ' + (L === 'te' ? 'వాదన' : 'claim') : ''}</span>${esc(txt)} <a href="${esc(e.u)}" target="_blank" rel="noopener" title="${esc(e.s)}">↗</a></li>`; }).join('');
      const h = L === 'te' ? c.h_te : c.h, ps = (L === 'te' ? c.p_te : c.p), st = c.stat;
      const statH = st ? `<div class="stat"><b data-to="${st.v}">0</b><span>${esc(L === 'te' ? st.s_te : st.s)}</span></div>` : '';
      if (c.lay === 'hero') return `<section class="ch hero" data-i="${i}"><div class="hero-in"><div class="k mono">${esc(L === 'te' ? c.k_te : c.k)}</div><h1 class="ttl">${(() => { const g = graphemes(h); return g.map((ch, k) => `<span class="ltr${k >= Math.ceil(g.length * .55) ? ' acc' : ''}" style="--i:${k}">${esc(ch)}</span>`).join(''); })()}</h1><p>${esc(ps[0])}</p><div class="cue"><span></span>${esc(t('scroll'))}</div></div></section>`;
      return `<section class="ch ${c.lay}" data-i="${i}"><div class="card${c.lay === 'statement' ? '' : ' glass'}"><div class="num">${pad(i)}</div><div class="k mono">${esc(L === 'te' ? c.k_te : c.k)}</div><h2>${words(h)}</h2>${statH}${ps.map((p) => `<p>${esc(p)}</p>`).join('')}${logs ? `<ul class="lg">${logs}</ul>` : ''}</div></section>`; }).join('') +
      `<section class="ch end" data-i="${CH.length}"><div class="card glass"><div class="k mono">${esc(L === 'te' ? 'మీ వంతు' : 'Your turn')}</div><h2>${words(t('explore'))}</h2><p>${esc(t('explore_s'))}</p><button class="btn big" id="go">${esc(t('explore'))} →</button></div></section>`;
    $('#go').addEventListener('click', startExplore);
    rail.innerHTML = CH.map((c, i) => `<button type="button" data-i="${i}" aria-label="${esc(L === 'te' ? c.h_te : c.h)}"><span class="lb2">${esc(c.y >= 2030 ? t('future') : (i < 2 ? '' : Math.floor(c.y)))}<em>${esc(L === 'te' ? c.h_te : c.h)}</em></span><i></i></button>`).join('');
    lastIdx = -1;
  }
  rail.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) scrollTo({ top: +b.dataset.i * innerHeight, behavior: reduce ? 'auto' : 'smooth' }); });
  addEventListener('keydown', (e) => { if (exploring || e.target.closest('input,select,textarea')) return; const d = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }[e.key]; if (!d) return; e.preventDefault();
    const nxt = clamp(Math.round(scrollY / innerHeight) + d, 0, CH.length); scrollTo({ top: nxt * innerHeight, behavior: reduce ? 'auto' : 'smooth' }); });
  function countUp(el) { const to = +el.dataset.to, t1 = performance.now(), dur = reduce ? 1 : 1500;
    const step = (now) => { const k = clamp((now - t1) / dur, 0, 1), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(to * e).toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
  function onChapter(i) {
    document.querySelectorAll('.ch').forEach((el) => el.classList.toggle('on', +el.dataset.i === i));
    rail.querySelectorAll('button').forEach((b) => { const k = +b.dataset.i; b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); });
    const c = CH[i]; document.body.classList.toggle('stmt', !!(c && c.lay === 'statement')); document.body.classList.toggle('athero', i === 0); document.body.classList.toggle('rlay', !!(c && c.lay === 'right'));
    const sec = document.querySelector(`.ch[data-i="${i}"]`); if (sec) sec.querySelectorAll('.stat b').forEach(countUp);
    $('#cnt').textContent = i < CH.length ? `${pad(i)} / ${pad(CH.length - 1)}` : '';
    const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; if (i > 0 && !reduce) fl.classList.add('go');
  }
  const camFrom = (c) => { const [tx, tz, dist, hgt, ang] = c.cam, a = ang * Math.PI / 180; const tg = new THREE.Vector3(wx(tx), 0, wz(tz)); return { tg, pos: tg.clone().add(new THREE.Vector3(Math.sin(a) * dist, hgt, Math.cos(a) * dist)) }; };
  const keys = CH.map(camFrom);
  const posCurve = new THREE.CatmullRomCurve3(keys.map((k) => k.pos), false, 'centripetal'), tgCurve = new THREE.CatmullRomCurve3(keys.map((k) => k.tg), false, 'centripetal');
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const P0 = new THREE.Vector3(), T0 = new THREE.Vector3();
  function storyFrame(time, dt) {
    const n = CH.length, target = clamp(scrollY / innerHeight, 0, n - 1);
    sCur += (target - sCur) * (reduce ? 1 : 1 - Math.exp(-dt * 2.6)); if (Math.abs(target - sCur) < 1e-4) sCur = target;
    const s = sCur, i = Math.min(Math.floor(s), n - 2), f = ease(clamp((s - i - .22) / .78, 0, 1));
    const idx = Math.round(clamp(scrollY / innerHeight, 0, n)); if (idx !== lastIdx) { lastIdx = idx; storyIdx = Math.min(idx, n - 1); onChapter(idx); }
    const y = CH[i].y + (CH[i + 1].y - CH[i].y) * f; setYear(y);
    designOn = !!(CH[storyIdx].ghost) || CH[storyIdx].id === 'future'; ghosts.visible = designOn;
    const u = (i + f) / (n - 1); posCurve.getPoint(u, P0); tgCurve.getPoint(u, T0);
    P0.y += Math.sin(Math.PI * f) * keys[i].pos.distanceTo(keys[i + 1].pos) * .16;
    const sw = reduce ? 0 : 1; camera.position.set(P0.x + Math.sin(time * .00011) * 14 * sw, P0.y + Math.sin(time * .00017) * 4 * sw, P0.z + Math.cos(time * .00009) * 14 * sw); camera.lookAt(T0);
    const pin = CH[storyIdx].pin; beam.visible = !!pin; if (pin) beam.position.set(wx(pin[0]), 0, wz(pin[1]));
    $('#prog i').style.transform = `scaleX(${(s / (n - 1)).toFixed(4)})`;
    return y; }

  // explore mode
  let year = TODAY;
  function startExplore() { exploring = true; designOn = false; ghosts.visible = false; $('#dsg').setAttribute('aria-pressed', 'false'); document.body.classList.add('exploring'); controls.enabled = true;
    controls.target.copy(keys[keys.length - 2].tg); camera.position.copy(keys[keys.length - 2].pos); year = TODAY; document.body.classList.remove('stmt', 'athero', 'rlay'); $('#ys').value = year; setYear(year); hud(); scrollTo(0, 0); }
  $('#replay').addEventListener('click', () => { exploring = false; document.body.classList.remove('exploring'); controls.enabled = false; designOn = false; sCur = 0; lastIdx = -1; scrollTo(0, 0); });
  $('#ys').addEventListener('input', (e) => { year = +e.target.value; setYear(year); });
  $('#dsg').addEventListener('click', (e) => { designOn = !designOn; e.currentTarget.setAttribute('aria-pressed', designOn); ghosts.visible = designOn; });
  $('#lbl').addEventListener('click', (e) => { showLabels = !showLabels; e.currentTarget.setAttribute('aria-pressed', showLabels); lab.style.display = showLabels ? '' : 'none'; });
  $('#fxb').addEventListener('click', (e) => { fx = !fx; e.currentTarget.setAttribute('aria-pressed', fx); });
  $('#chips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const g = +b.dataset.g; U.uSel.value = U.uSel.value === g ? -1 : g; hud(); });
  let fly = null;
  function flyTo(x, z, dist) { const tg = new THREE.Vector3(wx(x), 0, wz(z)), dir = camera.position.clone().sub(controls.target).setY(0).normalize(); const pos = tg.clone().add(dir.multiplyScalar(dist * .8)).setY(dist * .55); fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: tg }; }
  const go = (q) => { q = q.trim().toLowerCase(); if (!q) return; const v = D.vil.find((x) => x.n.toLowerCase() === q || x.te === q) || D.vil.find((x) => x.n.toLowerCase().startsWith(q) || x.te.startsWith(q)); if (v) flyTo(v.p[0], v.p[1], 180); };
  $('#find').addEventListener('change', (e) => go(e.target.value)); $('#find').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(e.target.value); } });
  $('#land').addEventListener('change', (e) => { const h = heroes.find((x) => x.def.id === e.target.value); if (h) { flyTo(h.pos[0] + cx, h.pos[1] + cz, Math.max(220, h.top * 3)); card({ hero: h }); } e.target.value = ''; });

  function srcLinks(keysArr, logs) { const a = (keysArr || []).map((k) => S[k]).filter(Boolean).map((s) => `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`);
    (logs || []).forEach((k) => { const e = logBy[k[0] + '|' + k[1]]; if (e) a.push(`<a href="${esc(e.u)}" target="_blank" rel="noopener">${esc(e.s)}</a>`); }); return a.length ? `<p class="src">${esc(t('src'))}: ${a.join(' · ')}</p>` : ''; }
  function card(o) { const el = $('#card'); if (!o) { el.innerHTML = `<p class="tip">${esc(t('pick'))}</p>`; return; }
    if (o.hero) { const d = o.hero.def, st = statusOf(d.tl, year, d.keep); el.innerHTML = `<div class="zh"><b>${esc(d[L][0])}</b><span class="st ${st}">${esc(t(st))}</span></div><p>${esc(d[L][1])}</p>${d.approx ? `<p class="meta">${esc(t('approx'))}</p>` : ''}${srcLinks(d.src, d.log)}`; return; }
    if (o.kind) { const k = KINDS[o.kind], st = statusOf(k.tl, year); el.innerHTML = `<div class="zh"><b>${esc(k[L][0])}</b><span class="st ${st}">${esc(t(o.kind === 'housing' && year >= 2026.3 && year < 2026.8 ? 'partly' : st))}</span></div><p>${esc(k[L][1])}</p>${srcLinks(k.src)}`; return; }
    if (o.agz) { el.innerHTML = `<div class="zh"><i style="background:#${o.hex}"></i><b>${esc(o.agz[L === 'te' ? 1 : 0])}</b><code>AGC</code></div><p class="meta">${esc(t('agc'))}</p>${srcLinks(['agc'])}`; return; }
    const z = o.zone; const v = o.near; el.innerHTML = `<div class="zh"><i style="background:${NEON[z.i] || z.col}"></i><b>${esc(L === 'te' ? z.te : z.en)}</b><code>${esc(z.c === 'P3h' ? 'P3' : z.c)}</code></div><p>${esc(L === 'te' ? z.dt : z.de)}</p><p class="meta">${esc(t('share').replace('{p}', z.pct).replace('{k}', z.km))}${v ? ' · <span>' + esc(t('near')) + ' ' + esc(L === 'te' ? v.te : v.n) + '</span>' : ''}</p>`; }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  function pickAt(ex, ey) { const r = renderer.domElement.getBoundingClientRect(); ndc.set((ex - r.left) / r.width * 2 - 1, -(ey - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera);
    const hs = ray.intersectObjects(heroes.filter((h) => h.mesh.visible).map((h) => h.mesh), false); if (hs.length) { card({ hero: hs[0].object.userData.hero }); beam.visible = false; return; }
    if (!ray.ray.intersectPlane(plane, hit)) return; const ix = Math.floor(hit.x + cx), iy = Math.floor(hit.z + cz); if (ix < 0 || iy < 0 || ix >= W || iy >= H) return;
    beam.visible = true; beam.position.set(hit.x, 0, hit.z);
    if (ix >= ax0 && ix < ax1 && iy >= ay0 && iy < ay1) { // Government Complex: nearest modelled building, else zone
      let best = null, bd = 1e9; agcList.forEach((b) => { const d = Math.hypot(b.x - hit.x, b.z - hit.z); if (d < bd) { bd = d; best = b; } });
      if (best && bd < Math.max(best.w, best.d) * .9 && frac(best.tl, year) > 0) { card({ kind: best.kind }); return; }
      const u = Math.floor((ix + (hit.x + cx - ix) - ax0) / (ax1 - ax0) * agW), v = Math.floor((hit.z + cz - ay0) / (ay1 - ay0) * agH); const o = (v * agW + u) * 4;
      if (agPx[o + 3] > 128) { const hex = [agPx[o], agPx[o + 1], agPx[o + 2]].map((n) => n.toString(16).padStart(2, '0')).join(''); if (AGZ[hex]) { card({ agz: AGZ[hex], hex }); return; } } }
    const z = zoneBy[cls[iy * W + ix]]; if (!z) { card(null); beam.visible = false; return; }
    let nv = null, nd = 1e12; D.vil.forEach((v) => { const d = (v.p[0] - ix) ** 2 + (v.p[1] - iy) ** 2; if (d < nd) { nd = d; nv = v; } }); card({ zone: z, near: nv }); }
  let down = null; renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => { if (exploring && down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) pickAt(e.clientX, e.clientY); down = null; });

  function hud() { document.documentElement.lang = L; document.title = (L === 'te' ? 'అమరావతి కథ 3Dలో' : 'The Amaravati story in 3D') + ' · TheAndhraRise';
    document.querySelectorAll('[data-k]').forEach((el) => { el.textContent = t(el.dataset.k); }); $('#find').placeholder = t('find');
    $('#vl').innerHTML = D.vil.slice().sort((a, b) => a.n < b.n ? -1 : 1).map((v) => `<option value="${esc(L === 'te' ? v.te : v.n)}">`).join('');
    $('#land').innerHTML = `<option value="">${L === 'te' ? 'ముఖ్య భవనానికి వెళ్ళండి…' : 'Fly to a landmark…'}</option>` + heroes.map((h) => `<option value="${h.def.id}">${esc(h.def[L][0])}</option>`).join('');
    const gcol = { res: '#ffc86a', com: '#46b4ff', ind: '#c06bff', inst: '#ff4a5a', infra: '#a9b4c8' };
    $('#chips').innerHTML = `<button data-g="-1" aria-pressed="${U.uSel.value < 0}">${esc(t('all'))}</button>` + Object.keys(gcol).map((g) => `<button data-g="${GROUP[g]}" aria-pressed="${U.uSel.value === GROUP[g]}"><i style="background:${gcol[g]}"></i>${esc(D.groups[g][L === 'te' ? 1 : 0])}</button>`).join('');
    $('#note').textContent = t('note'); document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === L));
    renderStory(); buildLabels(); card(null); }
  document.querySelector('.lang').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.dataset.l === L) return; L = b.dataset.l; try { localStorage.setItem('ap-lang', L); } catch (er) {} hud(); });
  addEventListener('resize', () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); });

  hud(); document.body.classList.add('ready');
  const clock = new THREE.Clock(); let t0 = 0;
  renderer.setAnimationLoop((time) => { const dt = Math.min(clock.getDelta(), .05); t0 += dt; U.uTime.value = t0; U.uScan.value = ((t0 * 120) % (W + 600)) - cx - 300;
    let y;
    if (exploring) { y = year; if (fly) { fly.t = Math.min(1, fly.t + dt / 2); const k = fly.t < .5 ? 4 * fly.t ** 3 : 1 - (-2 * fly.t + 2) ** 3 / 2; camera.position.lerpVectors(fly.p0, fly.p1, k); controls.target.lerpVectors(fly.t0, fly.t1, k); if (fly.t >= 1) fly = null; } controls.update(); }
    else y = storyFrame(time, dt);
    heroes.forEach((h) => h.cranes && h.cranes.forEach((c, k) => { c.rotation.y += dt * .15 * (k % 2 ? 1 : -1); c.userData.lt.visible = Math.sin(t0 * 3 + k) > 0; }));
    camps.forEach((m, k) => { m.material.opacity = .45 + .3 * Math.sin(t0 * 2.5 + k); });
    beam.material.opacity = .3 + .25 * Math.sin(t0 * 4);
    placeLabels(y); if (fx) composer.render(); else renderer.render(scene, camera); });
}
main().catch((e) => { console.error(e); document.body.classList.add('nogl'); });
