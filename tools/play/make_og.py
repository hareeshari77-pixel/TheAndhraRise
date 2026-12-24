"""Render share images website/og/<era>.jpg (1200x630) with Playwright.
usage: (cd website && python3 -m http.server 8766 &) ; python3 tools/play/make_og.py website"""
import asyncio, json, os, shutil, sys
from playwright.async_api import async_playwright
WEB = sys.argv[1] if len(sys.argv) > 1 else 'website'
J = json.load(open(os.path.join(WEB, 'data', 'journey.json'), encoding='utf-8'))
shutil.copy(os.path.join(os.path.dirname(__file__), 'og_template.html'), os.path.join(WEB, '_og.html'))
os.makedirs(os.path.join(WEB, 'og'), exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        await pg.goto('http://localhost:8766/_og.html'); await pg.wait_for_timeout(500)
        for i, e in enumerate(J['eras']):
            sp = e['from'] + (' – ' + e['to'] if e['to'] else '')
            await pg.evaluate("""([id,n,h,s])=>{document.getElementById('im').src='img/'+id+'.svg';document.getElementById('n').textContent=n;document.getElementById('h').textContent=h;document.getElementById('s').textContent=s;}""",
                              [e['id'], 'Era %d of %d · Andhra Pradesh & Telangana' % (i + 1, len(J['eras'])), e['name'][0], sp])
            await pg.wait_for_timeout(250); await pg.evaluate('document.fonts.ready')
            await pg.screenshot(path=os.path.join(WEB, 'og', e['id'] + '.jpg'), type='jpeg', quality=86)
        await b.close()
try: asyncio.run(main())
finally: os.remove(os.path.join(WEB, '_og.html'))
