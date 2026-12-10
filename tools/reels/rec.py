"""Record frames of the Amaravati 3D story with virtual time.
usage: rec.py OUTDIR plan.json   (plan: {"fps":30, "w":540,"h":960, "keys":[[t_sec, chapter_pos], ...], "dur": sec, "lang":"en"})
"""
import asyncio, json, sys, os, time, math
from playwright.async_api import async_playwright
INIT = """(()=>{let vt=0,q=[];window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};
performance.now=()=>vt; window.__step=(ms)=>{vt+=ms;const c=q;q=[];c.forEach(f=>{try{f(vt)}catch(e){console.error(e)}})};})();"""
CSS = """html{scroll-behavior:auto!important;scroll-snap-type:none!important}
header.top,#story,#rail,#prog,.yearbox,#cnt,#band,#flash,.hud,#explore,.lang,.skip{visibility:hidden!important}
#story *{visibility:hidden!important}"""

OVL_CSS = """
#rv{position:fixed;inset:0;z-index:999;pointer-events:none;font-family:"Hind Guntur",system-ui,sans-serif;color:#1F3A40}
#rv .bar{position:absolute;top:50px;left:18px;right:18px;height:3px;border-radius:2px;background:rgba(31,58,64,.15);overflow:hidden}
#rv .bar i{display:block;height:100%;background:#C2593B;transform-origin:0 0}
#rv .brand{position:absolute;top:64px;left:22px;display:flex;align-items:center;gap:8px;font-size:16px;font-weight:500;background:rgba(255,253,248,.82);padding:5px 12px 3px 6px;border-radius:14px}
#rv .brand svg{width:26px;height:26px;border-radius:7px}
#rv .brand b{font-weight:700}#rv .brand em{font-style:normal;font-weight:700;color:#C2593B}
#rv .ttl{position:absolute;top:65px;right:22px;font-size:12.5px;font-weight:700;letter-spacing:.1em;color:#fff;background:#1F3A40;padding:6px 11px 4px;border-radius:12px}
#rv .yr{position:absolute;top:118px;left:22px}
#rv .yr .n{font-size:84px;line-height:.9;font-weight:700;color:#A8741A;letter-spacing:-.02em;text-shadow:0 2px 0 #fff,0 0 24px rgba(255,253,248,.95),0 0 4px #fff;font-variant-numeric:tabular-nums}
#rv .yr .m{font-size:22px;font-weight:700;color:#1F3A40;margin-left:6px;text-shadow:0 0 10px #fff,0 0 3px #fff}
#rv .chip{display:inline-block;margin-top:8px;background:rgba(255,253,248,.92);border:1px solid rgba(31,58,64,.15);border-radius:14px;padding:5px 12px 3px;font-size:14px;font-weight:600;box-shadow:0 4px 14px rgba(31,58,64,.12)}
#rv .pc{display:block;width:max-content;margin-top:8px;background:#C2593B;color:#fff;border-radius:14px;padding:5px 12px 3px;font-size:15px;font-weight:700}
#rv .cap{position:absolute;left:20px;right:20px;bottom:215px;background:rgba(255,253,248,.95);border-radius:22px;padding:16px 20px 14px;box-shadow:0 14px 40px rgba(31,58,64,.22);border-left:5px solid #C2593B}
#rv .cap .k{font-size:13.5px;font-weight:700;letter-spacing:.08em;color:#A8741A;text-transform:uppercase}
#rv .cap .h{font-size:31px;line-height:1.15;font-weight:700;margin-top:4px}
#rv .cap .p{font-size:16.5px;line-height:1.35;margin-top:6px;color:#3A5258}
#rv .hook{position:absolute;left:24px;right:24px;top:38%;text-align:center;font-size:44px;line-height:1.12;font-weight:700;color:#1F3A40;text-shadow:0 0 30px #FFFDF8,0 0 12px #FFFDF8,0 0 4px #fff}
#rv .hook small{display:block;font-size:20px;color:#A8741A;margin-top:12px;letter-spacing:.04em}
#rv .end{position:absolute;inset:0;background:rgba(247,242,232,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 34px}
#rv .end svg{width:96px;height:96px;border-radius:24px;box-shadow:0 14px 40px rgba(31,58,64,.25)}
#rv .end .b{font-size:34px;margin-top:18px;font-weight:500}#rv .end .b b{font-weight:700}#rv .end .b em{font-style:normal;font-weight:700;color:#C2593B}
#rv .end .l1{font-size:26px;font-weight:700;margin-top:26px;line-height:1.25}
#rv .end .l2{font-size:19px;color:#3A5258;margin-top:10px;line-height:1.4}
#rv .end .url{margin-top:26px;background:#C2593B;color:#fff;font-size:22px;font-weight:700;padding:12px 22px 9px;border-radius:24px}
#rv .end .src{margin-top:22px;font-size:13px;color:#6B7A78;line-height:1.4}
:lang(te) #rv .cap .k{letter-spacing:.02em;text-transform:none;font-size:14.5px}
:lang(te) #rv .cap .h{font-size:28px;line-height:1.35}
:lang(te) #rv .hook{font-size:38px;line-height:1.35}
"""
LOGO = '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1F3A40"/><path d="M17 42a15 15 0 0 1 30 0z" fill="#E8B24A"/><g stroke="#E8B24A" stroke-width="3.4" stroke-linecap="round"><path d="M32 13v6M18.5 19.5l4 4M45.5 19.5l-4 4M10 31h5M49 31h5"/></g><path d="M9 43h46" stroke="#E2774F" stroke-width="3.6" stroke-linecap="round"/><path d="M17 50h30" stroke="#E2774F" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>'
OVL_JS = """(P)=>{const d=document.createElement('div');d.id='rv';d.innerHTML=`<div class="bar"><i></i></div><div class="brand">LOGO<span>The<b>Andhra</b><em>Rise</em></span></div><div class="ttl">${P.title}</div>
<div class="yr"><span class="n"></span><span class="m"></span><br><span class="chip"></span><span class="pc"></span></div><div class="cap"><div class="k"></div><div class="h"></div><div class="p"></div></div>
<div class="hook"></div><div class="end"></div>`;document.body.appendChild(d);
window.__ov=(t,st)=>{const q=s=>d.querySelector(s);q('.bar i').style.transform=`scaleX(${Math.min(1,t/P.dur)})`;
 const showYr=t>=(P.yrFrom||0)&&t<P.end[0]; q('.yr').style.opacity=showYr?1:0;
 q('.yr .n').textContent=st.fut?P.planWord:st.yr; q('.yr .m').textContent=st.fut?'':st.m;
 q('.chip').textContent=st.era; q('.chip').style.display=st.eraOn&&st.era?'inline-block':'none';
 q('.pc').textContent=st.pcn+' '+P.pcWord; q('.pc').style.display=st.pc?'block':'none';
 let c=null;for(const x of P.caps){if(t>=x[0])c=x;} const cap=q('.cap');
 if(c&&t<P.end[0]){const a=Math.min(1,(t-c[0])/.35), out=c[4]!=null?Math.min(1,Math.max(0,(c[4]-t)/.25)):1; cap.style.opacity=Math.min(a,out); cap.style.transform=`translateY(${(1-a)*26}px)`;
   q('.cap .k').textContent=c[1];q('.cap .h').textContent=c[2];q('.cap .p').textContent=c[3]||'';q('.cap .p').style.display=c[3]?'block':'none';} else cap.style.opacity=0;
 const hk=q('.hook'); if(P.hook&&t<P.hook[1]){const a=Math.min(1,t/.4,(P.hook[1]-t)/.35);hk.style.opacity=a;hk.style.transform=`scale(${.96+.04*Math.min(1,t/.6)})`;hk.innerHTML=P.hook[2];} else hk.style.opacity=0;
 const en=q('.end'); if(t>=P.end[0]){const a=Math.min(1,(t-P.end[0])/.5);en.style.opacity=a;en.innerHTML=P.end[1];en.style.transform=`translateY(${(1-a)*20}px)`;} else en.style.opacity=0;};}""".replace('LOGO', LOGO)

def interp(keys, t):
    for (t0,s0),(t1,s1) in zip(keys, keys[1:]):
        if t0 <= t <= t1:
            k = (t-t0)/(t1-t0) if t1>t0 else 1; k = k*k*(3-2*k); return s0+(s1-s0)*k
    return keys[-1][1]
async def main(out, plan):
    P = json.load(open(plan)); os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':P['w'],'height':P['h']}, device_scale_factor=P.get('dpr',2))
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.add_init_script(INIT)
        await pg.add_init_script("localStorage.setItem('ap-lang','%s')" % P.get('lang','en'))
        await pg.goto('http://localhost:8766/amaravati-3d.html')
        for _ in range(60):
            await pg.evaluate('window.__step(16)'); await pg.wait_for_timeout(100)
            if await pg.evaluate("document.body.classList.contains('ready')"): break
        await pg.add_style_tag(content=CSS+OVL_CSS)
        await pg.evaluate('('+OVL_JS+')(%s)' % json.dumps(P['ov'], ensure_ascii=False))
        await pg.evaluate("document.fonts.ready")
        vh = await pg.evaluate('innerHeight')
        s0 = P['keys'][0][1]
        await pg.evaluate(f'scrollTo(0,{s0*vh})')
        for _ in range(int(P.get('warm',90))): await pg.evaluate('window.__step(33)')
        n = int(P['dur']*P['fps']); meta=[]; T=time.time()
        for i in range(n):
            t = i/P['fps']; s = interp(P['keys'], min(t, P['keys'][-1][0]))
            yr = await pg.evaluate(f"""(()=>{{scrollTo(0,{s}*innerHeight); window.__step({1000/P['fps']});
              const d=[...document.querySelectorAll('#yr .strip')].map(e=>{{const m=/translateY\\((-?[\\d.]+)em/.exec(e.style.transform);return m?Math.round(-m[1]):0}}).join('');
              const st={{yr:d, m:document.querySelector('#ym').textContent, fut:document.querySelector('#yr').classList.contains('txt'), pc:document.querySelector('#pc').classList.contains('show'), pcn:document.querySelector('#pcn').textContent, era:document.querySelector('#era').textContent, eraOn:document.querySelector('#era').classList.contains('show')}};
              window.__ov({t}, st); return [d, st.m, st.fut, st.pc, st.pcn]}})()""")
            await pg.screenshot(path=f'{out}/f{i:05d}.jpg', type='jpeg', quality=90)
            meta.append({'t':t,'s':s,'yr':yr[0],'m':yr[1],'fut':yr[2],'pc':yr[3],'pcn':yr[4]})
            if i % 30 == 0: print(i, n, round(time.time()-T,1), yr, flush=True)
        json.dump(meta, open(f'{out}/meta.json','w'))
        print('errors', errs[:5]); await b.close()
asyncio.run(main(sys.argv[1], sys.argv[2]))
