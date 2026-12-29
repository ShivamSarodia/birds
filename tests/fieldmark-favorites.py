"""Exercise favorite gestures and intercept the ChatGPT link without sending it."""
from shutil import which
import sys
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


def exercise(browser, url, width):
    mobile = width < 800
    page = browser.new_page(viewport=dict(width=width, height=844), is_mobile=mobile, has_touch=True)
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("window.opens=[];window.open=(url,target,opts)=>window.opens.push({url,target,opts})")
    page.goto(url+'#favorites', wait_until='domcontentloaded')
    loc = page.locator
    loc('.favorites').wait_for()
    assert loc('#askFavorites').is_disabled()
    assert loc('#askFavorites svg path').evaluate("p=>p.getAttribute('d')===paths.sparkle && !!paths.sparkle")
    client = page.context.new_cdp_session(page)
    keys = ['#order/Charadriiformes', '#family/Charadriidae', '#bird/1505663']

    def seed(items):
        page.evaluate("""items=>{
          const key='fieldmark.favorites.v1';
          localStorage.setItem(key,JSON.stringify(items));
          window.dispatchEvent(new StorageEvent('storage',{key}));
        }""", items)

    def saved():
        return page.evaluate("JSON.parse(localStorage.getItem('fieldmark.favorites.v1'))")

    def prompt():
        page.evaluate('window.opens=[]')
        loc('#askFavorites').tap()
        opened, = page.evaluate("window.opens")
        url = urlsplit(opened['url'])
        assert url.scheme == 'https' and url.netloc == 'chatgpt.com'
        assert opened['target'] == '_blank' and 'noreferrer' in opened['opts']
        return parse_qs(url.query)['q'][0]

    def drag(dx, dy=0, cancel=False):
        rect = loc('.favorites .card').first.bounding_box()
        x, y = rect['x']+rect['width']*.82, rect['y']+rect['height']/2
        if mobile:
            for j in range(11):
                client.send('Input.dispatchTouchEvent', dict(type='touchMove' if j else 'touchStart',
                    touchPoints=[dict(x=x-dx*j/10, y=y+dy*j/10)]))
            client.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
        else:
            page.mouse.move(x, y)
            page.mouse.down()
            page.mouse.move(x-dx, y+dy, steps=10)
            # Motion slows while the bin is exposed, then catches up past the threshold.
            if dx>0:
                offset = loc('.card').first.evaluate("r=>parseFloat(r.style.getPropertyValue('--slide'))")
                assert (60<offset<dx) if dx==72 else offset==dx
            page.mouse.up()
        page.wait_for_timeout(230)

    seed(keys)
    assert page.evaluate("document.body.scrollWidth<=innerWidth")
    text = prompt()
    assert text.startswith('I’m trying to identify a bird.')
    assert 'How can I tell them apart in the field?' in text
    assert 'markings, calls, or behaviors would make the identification unmistakable?' in text
    assert 'If no single clue is conclusive' in text
    assert 'What other species, if any, should I consider' in text
    assert 'I’m near' not in text and text.count('\n- ') == 3
    assert 'Species: Snowy Plover' in text and 'Family: Charadriidae' in text and 'Order: Charadriiformes' in text
    # At rest, even the rightmost part of the row opens the profile.
    def covered():
        return loc('.card').first.evaluate('''row=>{
            const {right,y,height}=row.getBoundingClientRect();
            return row.querySelector('.cardMain').contains(document.elementFromPoint(right-16,y+height/2));
        }''')

    assert covered()
    if not mobile:
        loc('.cardMain').first.focus()
        page.keyboard.press('Tab')
        loc('.remove').first.click(trial=True)
        assert not covered()
        page.keyboard.press('Escape')
        page.wait_for_timeout(220)
        assert covered() and saved() == keys
    if mobile:
        drag(180, cancel=True)
        assert saved() == keys and not loc('.swiping').count()
    drag(72)
    trash = loc('.revealed .remove')
    assert trash.locator('svg').count() == 1 and 'Snowy Plover' in trash.get_attribute('aria-label')
    assert saved() == keys
    trash.tap()
    loc('#removal').wait_for()
    assert saved() == keys[:-1]
    loc('#removal button').tap()
    assert saved() == keys
    drag(150, 4)
    loc('#removal').wait_for()
    assert saved() == keys[:-1]
    assert 'Snowy Plover' not in prompt()
    loc('#removal button').tap()
    assert saved() == keys
    if mobile:
        # Safari can interrupt pointer tracking without ending the touch.
        # A stale lift coordinate must not unwind a completed drag.
        loc('.cardMain').first.evaluate("""target=>{
          const emit=(type,x)=>{
            const t={clientX:x,clientY:130,identifier:1};
            const touches=type==='touchend'?[]:[t];
            target.dispatchEvent(Object.assign(new Event(type,{bubbles:true,cancelable:true}),
              {touches,changedTouches:[t]}));
          };
          emit('touchstart',250);
          emit('touchmove',219);
          target.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerType:'touch',pointerId:1}));
          emit('touchmove',95);
          emit('touchend',250);
        }""")
        assert saved() == keys[:-1]
        page.reload(wait_until='domcontentloaded')
        loc('.favorites').wait_for()
        assert saved() == keys[:-1] and loc('.card').count() == 2
    many = page.evaluate("birds.slice(0,45).map(b=>'#bird/'+b.id)")
    seed(many)
    assert loc('.card').count() < len(many)
    assert prompt().count('\n- ') == len(many)
    if mobile:
        page.evaluate('window.scrollTo(0,240)')
        page.wait_for_timeout(200)
        page.evaluate('window.scrollTo(0,0)')
        drag(15, -75)
        assert saved() == many and not loc('.revealed').count()
    assert not errors, errors
    page.close()
    print('PASS', width, 'favorites swipe, undo, trash and ChatGPT link')


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=which('chromium'))
        for width in (390, 320, 1280):
            exercise(browser, sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8088/fieldmark/', width)
        browser.close()
