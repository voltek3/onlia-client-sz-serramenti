"""Loopback-only QA. Intercept UI submissions. Never submit to a provider."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json
base="http://localhost:3021"
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844),has_touch=True)
 p.set_default_timeout(5000)
 calls=[]
 def intercept(route):
  calls.append((route.request.headers['idempotency-key'],route.request.post_data_json))
  if len(calls)==1:route.abort()
  else:route.fulfill(status=503,json={'ok':False,'message':'QA unavailable'})
 p.route('**/api/contatti',intercept)
 p.goto(base+'/contatti?linea=unknown#richiesta')
 p.wait_for_timeout(800)
 assert p.input_value('#linea')==''
 for key,value in dict(nome='QA Locale',telefono='0000000000',email='qa@example.invalid',comune='Test',messaggio='Solo test locale').items():p.fill('#'+key,value)
 p.select_option('#linea','portoni-garage');p.check('input[name=privacy]')
 for i in range(2):
  p.evaluate("()=>{const f=document.querySelector('form'); f.requestSubmit();f.requestSubmit()}")
  p.wait_for_timeout(550)
  assert len(calls)==i+1 and p.input_value('#messaggio')=='Solo test locale'
 assert calls[0]==calls[1] and calls[0][1]['linea']=='portoni-garage'
 print('PASS unknown slug, editable, duplicate submit, offline, retry key, payload retained')
 # Invalid requests only. A valid payload is never sent over the network.
 for key,value in dict(email='',telefono='',linea='unknown',privacy='yes',messaggio=[]).items():
  result=p.request.post(base+'/api/contatti',data={**calls[0][1],key:value})
  assert result.status==400 and key in result.json()['errors']
 print('PASS server validation')
 p.goto(base+'/');p.wait_for_timeout(750)
 p.click('.hero a');p.wait_for_url('**/contatti#richiesta');p.wait_for_timeout(600)
 assert abs(p.locator('#richiesta').bounding_box()['y'])<80
 p.go_back();p.wait_for_timeout(550);p.go_forward();p.wait_for_timeout(550)
 assert p.url.endswith('#richiesta')
 print('PASS hero, back and forward')
 p.goto(base+'/');p.wait_for_timeout(700)
 p.evaluate("document.querySelector('#linee').scrollIntoView()")
 c=p.context.new_cdp_session(p)
 def swipe(dx,dy):
  for i in range(13):
   c.send('Input.dispatchTouchEvent',dict(type='touchStart' if not i else 'touchMove',touchPoints=[dict(x=290+dx*i/12,y=340+dy*i/12)]))
   p.wait_for_timeout(20)
  c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]));p.wait_for_timeout(600)
 def product(): return p.locator('.story-caption a').last.get_attribute('href')
 swipe(-200,12);assert product().endswith('serramenti-alluminio'), product()
 swipe(-30,-180);assert product().endswith('serramenti-alluminio')
 print('PASS single swipe, vertical gesture')
 p.evaluate('scrollTo(0,0)');p.wait_for_timeout(500)
 p.keyboard.press('Tab');p.focus('.menu-toggle');p.keyboard.press('Enter');p.wait_for_timeout(450)
 p.keyboard.press('Shift+Tab');assert p.evaluate('document.activeElement.href.endsWith("918879")')
 p.keyboard.press('Escape');assert p.evaluate('document.activeElement.matches(".menu-toggle")')
 print('PASS keyboard loop and escape')
