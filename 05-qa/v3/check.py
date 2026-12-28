"""Run against local production build on port 3021 only. No external actions."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,sys
BASE='http://localhost:3021'
out=Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
failed=False
sizes=[(320,568),(360,740),(375,667),(390,844),(430,932),(844,390),(768,1024),(1440,900),(1920,1080)]
routes=['serramenti-pvc','serramenti-alluminio','alluminio-legno','scuri-pvc','portoncini-blindati','portoni-garage']
with sync_playwright() as pw:
 wk='--webkit' in sys.argv
 b=pw.webkit.launch() if wk else pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for i,(w,h) in enumerate(sizes):
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=w<1024,reduced_motion='reduce' if w==375 else 'no-preference')
  p.set_default_timeout(4000)
  p.on('pageerror',lambda e: print('ERROR',e))
  p.on('response', lambda r:print('ERROR',w,r.status,r.url) if r.status>=400 else None)
  L=p.locator
  def shot(name):p.screenshot(path=out/f'{w}-{name}.jpg')
  def go(path):
   p.goto(BASE+path);p.wait_for_timeout(550)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),path+' overflow'
  try:
   go('/');shot('hero')
   assert L('form').count()==0 and L('.hero a').get_attribute('href')=='/contatti#richiesta'
   if w<1024:
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('a[href^=tel]')){window.lastTel=e.target.href;e.preventDefault()}},true)")
    p.tap('.menu-toggle');p.wait_for_timeout(520)
    p.mouse.move(w-80,h/2)
    for _ in range(2):p.mouse.wheel(0,600);p.wait_for_timeout(180)
    shot('drawer')
    a=L('.drawer-foot a').last.bounding_box()
    assert a['y']+a['height']<=h+1,a
    p.touchscreen.tap(a['x']+8,a['y']+15)
    assert p.evaluate("window.lastTel")=='tel:+390422918879'
    p.tap('.drawer-close');p.wait_for_timeout(300)
    assert p.evaluate("scrollY===0 && document.activeElement.matches('.menu-toggle')")
   print(w,'nav PASS')
   for k in [0,.5,1,.5,0]:
    p.evaluate('k=>scrollTo(0,document.querySelector(".history-run").offsetTop+document.querySelector(".history-track").offsetHeight*k)',k)
    p.wait_for_timeout(145)
    if w in (390,1440,375):shot('history'+str(k))
   L('#faq summary').first.click();assert L('#faq details').first.evaluate('el=>el.open')
   if w<768:
    p.click('.sede-tab:nth-child(2)')
    assert L('.sede-card.is-active a').first.get_attribute('href')=='tel:+390422918879'
    assert 'google' in L('.sede-card.is-active a').last.get_attribute('href')
    p.evaluate("document.querySelector('#linee').scrollIntoView()");p.wait_for_timeout(400)
    def state():return p.evaluate("""[document.querySelector('.story-title').textContent,document.querySelector('.story-short').textContent,document.querySelector('.story-slide-img').src,...Array.from(document.querySelectorAll('.story-caption a'),a=>a.href)]""")
    start=state()
    if w==390 and not wk:p.wait_for_timeout(15000);assert state()==start
    p.touchscreen.tap(w-26,130);p.wait_for_timeout(500)
    after=state()
    assert after[-1].endswith(routes[1]) and all(x!=y for x,y in zip(start,after)),after
    if w==390 and not wk:p.wait_for_timeout(15000);assert state()==after
    p.touchscreen.tap(22,130);p.wait_for_timeout(420);assert state()==start
    p.tap('.story-caption-actions .btn-sz')
   else:
    p.click('.line-tab');p.click('.line-panel .btn-sz')
   p.wait_for_url('**/contatti?linea=serramenti-pvc#richiesta')
   p.wait_for_timeout(450)
   assert L('#linea').input_value()==routes[0]
   p.go_back();p.wait_for_timeout(300)
   print(w,'catalog PASS')
   route=routes[i%6]
   go('/prodotti/'+route)
   p.click('.page-hero .btn-sz');p.wait_for_url('**/contatti?linea='+route+'#richiesta');p.wait_for_timeout(420)
   shot('form')
   assert L('#linea').input_value()==route
   assert p.evaluate("Array.from(document.querySelectorAll('.form-input')).every(e=>parseFloat(getComputedStyle(e).fontSize)>=16)")
   assert L('#richiesta').bounding_box()['y']<100
   go('/realizzazioni');p.click('.project-grid button');p.keyboard.press('ArrowRight');p.keyboard.press('Escape');assert not L('dialog').first.is_visible()
   print(w,'product form gallery PASS')
  except Exception as e:
   print(w,'FAIL',repr(e)[:320]);shot('failure');failed=True
  p.close()
if failed: sys.exit(1)
