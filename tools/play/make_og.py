import asyncio, json
from playwright.async_api import async_playwright
J=json.load(open('/home/claude/geo/web/data/journey.json'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1200,'height':630})
        await pg.goto('http://localhost:8766/_og.html'); await pg.wait_for_timeout(500)
        for i,e in enumerate(J['eras']):
            sp = e['from'] + (' – ' + e['to'] if e['to'] else '')
            await pg.evaluate("""([id,n,h,s])=>{document.getElementById('im').src='img/'+id+'.svg';document.getElementById('n').textContent=n;document.getElementById('h').textContent=h;document.getElementById('s').textContent=s;}""",
              [e['id'], 'Era %d of %d · Andhra Pradesh & Telangana' % (i+1, len(J['eras'])), e['name'][0], sp])
            await pg.wait_for_timeout(250); await pg.evaluate('document.fonts.ready')
            await pg.screenshot(path='/home/claude/geo/web/og/%s.jpg' % e['id'], type='jpeg', quality=86)
        await b.close()
asyncio.run(main())
