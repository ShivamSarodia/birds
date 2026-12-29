"""Exercise real touch swipes, dates and photo evidence on mobile."""
from shutil import which
import sys
from playwright.sync_api import sync_playwright

def exercise(browser, url, width):
    page = browser.new_page(viewport=dict(width=width, height=780), is_mobile=True, has_touch=True)
    page.set_default_timeout(12000)
    page.clock.set_fixed_time('2026-06-15T12:00:00')
    client = page.context.new_cdp_session(page)
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    loc = page.locator

    def swipe(left):
        for k in range(12):
            x = width*(.82-.64*k/11)
            client.send('Input.dispatchTouchEvent', dict(type='touchMove' if k else 'touchStart',
                        touchPoints=[dict(x=x if left else width-x, y=215)]))
        client.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
        page.wait_for_timeout(540)

    def at(i):
        loc("#zoom[open]").wait_for()
        assert loc('.num').inner_text() == f'{i+1} / 11'
        assert loc('#slides').evaluate('(s,i)=>Math.abs(s.scrollLeft-s.clientWidth*i)<2', i)
        assert not loc('#slides .sizeBadge').count()
        assert loc('#slides img').count() <= 3
        loc(f'.slide[data-index="{i}"] img').wait_for()

    page.goto(url+'#bird/9919', wait_until='domcontentloaded')
    assert loc('.tile').first.locator('strong').inner_text() == 'Breeding male'
    assert loc('.tile .season[data-match=true]').count() == 1
    assert loc('.tile .season[data-match=false]').count() == 1
    assert loc('.tile .season').count() == 2
    assert loc('.tile .season[data-match=false]').evaluate('el=>getComputedStyle(el).backgroundColor')=='rgb(239, 240, 241)'
    assert loc('.tile .season[data-match=true]').evaluate('el=>getComputedStyle(el).backgroundColor')=='rgb(227, 242, 230)'
    assert 'unknown' not in loc('#viewer').inner_text().lower()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    loc('.tile').first.tap()
    at(0)
    assert loc('.months [aria-current=true]').inner_text() == 'Jun'
    assert loc('.months [data-state=yes]').count() == 6
    swipe(True)
    at(1)
    assert loc('#caption strong').inner_text() == 'Nonbreeding male'
    assert loc('.months [aria-current=true]').get_attribute('data-state') == 'no'
    swipe(False)
    at(0)
    page.keyboard.press('ArrowRight')
    at(1)
    page.keyboard.press('Escape')
    loc('#zoom').wait_for(state='hidden')
    swipe(True)
    assert loc('[data-act=flight]').get_attribute('aria-pressed')=='true'
    assert 'Flight' not in loc('#viewer').inner_text()
    assert 'Breeding male' in loc('.tile strong').all_text_contents()
    loc('.tile').filter(has_text='Breeding male').first.tap()
    loc("#zoom[open]").wait_for()
    assert loc('#caption strong').inner_text() == 'Breeding male'
    loc('[data-act=collapse]').tap()
    swipe(True)
    assert loc('[data-act=photos]').get_attribute('aria-pressed')=='true'
    assert loc('.tile').count()==4
    assert loc('.tile strong').all_text_contents().count('Breeding male')>=1
    assert loc('.observed[data-match=true]').count()==0
    assert loc(".tile:has(.season:not(.observed)) .observed").count()==0
    assert loc('.tile').last.inner_text().strip() == ''
    assert loc('.detailBar .sizeBadge').inner_text().endswith('″')
    assert not loc('#viewer .sizeBadge').count()
    assert 'Photo ' not in loc('#viewer').inner_text()
    gray = 'rgb(239, 240, 241)'
    other = loc('.observed[data-match=false]')
    assert other.evaluate('el=>getComputedStyle(el).backgroundColor') == gray
    other.tap()
    loc("#zoom[open]").wait_for()
    assert loc('#caption .observed').evaluate('el=>getComputedStyle(el).backgroundColor') == gray
    assert loc('#caption [data-state=observed]').inner_text() == 'Sep'
    assert loc('#caption strong, #caption p').count() == 0
    loc('[data-act=collapse]').tap()
    loc('.tile').last.tap()
    loc("#zoom[open]").wait_for()
    assert loc('#caption').inner_text() == ''
    loc('[data-act=collapse]').tap()
    loc('.tile').first.tap()
    at(7)
    swipe(True)
    at(8)
    swipe(False)
    at(7)
    loc('[data-act=collapse]').tap()
    swipe(False)
    assert loc('[data-act=flight]').get_attribute('aria-pressed')=='true'
    assert not errors, errors
    page.close()
    print('PASS', width, 'gallery tabs, touch swipe in both directions, keyboard, month highlighting and photos')

if __name__ == '__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=which('chromium'))
        for width in [390,320]:
            exercise(b,sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8088/fieldmark/',width)
        b.close()
