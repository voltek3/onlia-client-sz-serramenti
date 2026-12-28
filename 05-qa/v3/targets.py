from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=320,height=568),has_touch=True)
 for url in ['/','/contatti','/prodotti/serramenti-pvc','/realizzazioni']:
  p.goto('http://localhost:3021'+url);p.wait_for_timeout(650)
  print(url,p.evaluate("""Array.from(document.querySelectorAll('button,a,summary,label:has([type=checkbox])')).filter(x=>x.offsetWidth && !x.closest('[inert]') && (x.offsetHeight<44||x.offsetWidth<44)).map(x=>[x.className,x.offsetWidth,x.offsetHeight]).slice(0,8)"""))
