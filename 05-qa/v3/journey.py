"""Loopback only. No submitted payload leaves the browser."""
from playwright.sync_api import sync_playwright
import sys
base='http://localhost:3021'
with sync_playwright() as pw:
 wk='--webkit' in sys.argv
 b=pw.webkit.launch() if wk else pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
 p.set_default_timeout(6000)
 L=p.locator
 calls=[]
 def capture(route):
  calls.append(route.request.post_data_json)
  route.abort()
 p.route('**/api/contatti',capture)
 routes=['serramenti-pvc','serramenti-alluminio','alluminio-legno','scuri-pvc','portoncini-blindati','portoni-garage']
 for slug in routes:
  p.goto(base+'/prodotti/'+slug);p.wait_for_timeout(450)
  p.tap('.page-hero .btn-sz')
  p.wait_for_function("s=>document.querySelector('#linea')?.value===s",arg=slug)
  for key,val in dict(nome='QA Locale',telefono='0000000000',email='qa@example.invalid',comune='Test',messaggio='solo prova').items():p.fill('#'+key,val)
  p.check('input[name=privacy]');p.click('form button')
  p.wait_for_timeout(400)
  assert calls[-1]['linea']==slug
  print(slug,'PASS')
 assert len(calls)==6
 p.goto(base);p.wait_for_timeout(700)
 for n,tel,geo in [(2,'918879','45.7347871'),(1,'870488','45.7722469')]:
  p.tap(f'.sede-tab:nth-child({n})')
  assert L('.sede-card.is-active .sede-foot a').first.get_attribute('href').endswith(tel)
  assert geo in L('.sede-card.is-active .sede-foot a').last.get_attribute('href')
 print('PASS A-B-A')
 p.evaluate('scrollTo(0,0)');p.wait_for_timeout(400);p.tap('.menu-toggle')
 p.set_viewport_size(dict(width=844,height=390));p.wait_for_timeout(550)
 p.evaluate("document.querySelector('.drawer-content').scrollTop=999")
 assert L('.drawer-foot a').last.bounding_box()['y']<346
 p.tap('.drawer-close')
 p.set_viewport_size(dict(width=390,height=844));p.wait_for_timeout(500)
 if not wk:
  c=p.context.new_cdp_session(p)
  c.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=2))
  assert p.evaluate('visualViewport.scale')==2
  p.screenshot(path=sys.argv[1]+'/zoom.jpg')
  c.send('Emulation.setPageScaleFactor',dict(pageScaleFactor=1))
 p.route('**/luce-collina.webp',lambda r:(p.wait_for_timeout(1000),r.continue_()))
 p.goto(base+'/?test=slow',wait_until='domcontentloaded')
 for w,h,t in [(390,844,0),(390,844,.5),(844,390,.5),(390,844,1),(390,844,.5),(390,844,0)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.evaluate("t=>scrollTo(0,document.querySelector('.history-run').offsetTop+document.querySelector('.history-track').offsetHeight*t)",t)
  p.wait_for_timeout(550)
  print('window',w,t,L('.history-window').evaluate('e=>Math.round(e.getBoundingClientRect().width)'))
 assert L('.history-window img').evaluate('e=>e.naturalWidth>0')
 assert L('#history-title').evaluate('e=>getComputedStyle(e).opacity')=='1'
 print('PASS return')
