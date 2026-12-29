"""Exercise real layout, thumbnail selection and navigation under the Pages path."""
import sys
from shutil import which
from playwright.sync_api import sync_playwright


def exercise(browser, url):
    page = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True,
                            has_touch=True, device_scale_factor=3)
    errors = []
    page.set_default_timeout(12000)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    loc = page.locator
    page.goto(url, wait_until='networkidle', timeout=45000)
    page.wait_for_selector('.sample[data-index="2"] img[src]')
    page.wait_for_function("""()=>[...document.querySelectorAll('.sample img')].every(img=>{
        const r=img.getBoundingClientRect(),p=img.closest('.samples').getBoundingClientRect();
        return r.top>=innerHeight||r.left>=p.right-1||img.naturalWidth>0
    })""")
    stats = page.evaluate("""()=>{
      const rs=performance.getEntriesByType('resource'),images=rs.filter(r=>r.initiatorType==='img');
      return {links:document.querySelectorAll('.sample').length,nodes:document.querySelectorAll('*').length,
        requests:images.length,bytes:images.reduce((n,r)=>n+r.encodedBodySize,0),
        total:rs.reduce((n,r)=>n+r.encodedBodySize,0)}
    }""")
    print('Cold order view', stats, flush=True)
    assert stats['links'] < 100 and 0 < stats['bytes'] < 800000
    assert stats['requests'] < 65
    assert loc('.samples').evaluate_all('rows=>rows.reduce((n,s)=>n+Number(s.dataset.count),0)') == 696

    # A single preview occupies the left slot of a two-bird row.
    def check_single_preview():
        single = loc('.samples[data-count="1"]').first
        single.wait_for()
        assert single.evaluate("""row=>{
            const image=row.querySelector('.plate').getBoundingClientRect();
            const area=row.getBoundingClientRect(), gap=parseFloat(getComputedStyle(row).columnGap);
            return Math.abs(image.left-area.left)<1 && Math.abs(image.width*2+gap-area.width)<1;
        }""")

    check_single_preview()
    # Resize using CSS alone. The same gallery should adapt without hardcoded breakpoints.
    first = loc('.sample img').first
    assert 'thumbs/320/' in first.get_attribute('src')
    style = page.add_style_tag(content='.sample .plate {height:145px !important}')
    page.wait_for_selector('.sample img[src*="thumbs/480/"]')
    assert 'thumbs/480/' in first.get_attribute('src')
    style.evaluate('s=>s.remove()')
    row = loc('.branch[data-key=Passeriformes] .samples')
    row.scroll_into_view_if_needed()
    row.locator('[data-index="2"]').wait_for()
    total = int(row.get_attribute('data-count'))
    assert row.evaluate('s=>s.children.length') < 12
    row.evaluate('s=>s.scrollLeft=s.scrollWidth')
    last = row.locator(f'[data-index="{total-1}"]')
    last.wait_for()
    last_id = last.get_attribute('href')
    assert last.evaluate('a=>Math.abs(a.getBoundingClientRect().right-a.parentNode.getBoundingClientRect().right)<2')
    last.tap()
    page.wait_for_url('**/'+last_id)
    assert 'thumbs/' not in loc('#viewer img').first.get_attribute('src')
    loc('[data-act=close]').tap()
    last.wait_for()
    page.wait_for_function('''()=>document.activeElement.matches('.sample')''')
    assert last.evaluate('a=>a===document.activeElement')
    for _ in range(12):
        page.keyboard.press('ArrowLeft')
    assert page.evaluate("document.activeElement.dataset.index") == str(total-13)
    page.set_viewport_size(dict(width=1280,height=850))
    page.wait_for_function("()=>document.documentElement.scrollWidth<=innerWidth")
    row.scroll_into_view_if_needed()
    row.evaluate("s=>s.scrollLeft=0")
    row.locator('[data-index="3"]').wait_for()
    page.set_viewport_size(dict(width=390,height=844))
    assert loc('#levelTitle').inner_text() == 'Aves'
    assert loc('#levelRank').inner_text() == 'Class'
    assert not loc('#query').is_visible()
    loc('#searchButton').tap()
    assert loc('#query').evaluate('e=>document.activeElement===e')
    assert loc('.sampleName').count() == 0
    loc('#query').fill('plover')
    loc('.sampleName').first.wait_for()
    assert loc('.sampleName').count() == loc('.sample').count()
    assert all('plover' in name.lower() for name in loc('.sampleName').all_text_contents())
    assert loc('.branch').count() == 1
    assert loc('.samples').get_attribute('data-count') == '11'
    loc('.branchTitle').tap()
    loc('.sampleName').first.wait_for()
    assert loc('#levelRank').inner_text() == 'Order'
    assert loc('#query').input_value() == 'plover'
    assert all('plover' in name.lower() for name in loc('.sampleName').all_text_contents())
    page.keyboard.press('Escape')
    assert not loc('#query').is_visible()
    assert loc('.branch').count() > 1
    # No vireos in this order. Search all Aves, keep the query when
    # drilling down, and restore the original order after clearing it.
    loc('#searchButton').tap()
    loc('#query').fill('vireo')
    assert loc('#levelTitle').inner_text() == 'Aves'
    assert loc('#query').evaluate('e=>document.activeElement===e')
    loc('.branch[data-key=Passeriformes] .branchTitle').tap()
    assert loc('#query').input_value() == 'vireo'
    assert loc('#levelTitle').inner_text() == 'Passeriformes'
    page.go_back()
    page.wait_for_selector('.branch[data-key=Passeriformes]')
    assert loc('#query').input_value() == 'vireo'
    loc('#query').fill('')
    assert loc('#levelTitle').inner_text() == 'Charadriiformes'
    page.goto(url+'#family/Anatidae')
    page.wait_for_selector('.listBlock .card')
    assert loc('#levelRank').inner_text() == 'Family'
    assert loc('.card').count() < 53
    page.evaluate('window.scrollTo(0,document.body.scrollHeight)')
    page.wait_for_selector('.listBlock:last-child .card img[src]')
    assert loc('.listBlock:last-child .card').last.locator('.speciesName').inner_text() == page.evaluate('findBirds().at(-1).name')
    loc('#searchButton').tap()
    loc('#query').fill('Snowy Plover')
    assert loc('#levelTitle').inner_text() == 'Aves'
    assert loc('.sampleName').inner_text() == 'Snowy Plover'
    loc('.sampleName').tap()
    page.wait_for_selector('#birdName')
    assert loc('#birdName').inner_text() == 'Snowy Plover'
    loc('[data-act=close]').tap()
    page.wait_for_selector('.sampleName')
    assert loc('#query').input_value() == 'Snowy Plover'
    loc('[data-act=closeSearch]').tap()
    assert loc('#levelTitle').inner_text() == 'Anatidae'
    assert not loc('#query').is_visible()
    page.goto(url+'#order/Passeriformes')
    for width in (320, 390, 1200):
        page.set_viewport_size(dict(width=width,height=844))
        check_single_preview()
        single = loc('.samples[data-count="1"] .plate').first.bounding_box()
        pair = loc('.samples[data-count="2"] .plate').first.bounding_box()
        for field in ('x', 'width', 'height'):
            assert abs(single[field] - pair[field]) < 1, (width, single, pair)
    page.goto(url+'#bird/1505663')
    page.wait_for_selector('#viewer .tile img')
    assert loc('#viewer img').first.get_attribute('src').startswith('guide/')
    assert loc('#viewer img').first.get_attribute('loading') == 'eager'
    page.wait_for_function("document.querySelector('#viewer img').naturalWidth>320")
    assert not errors, errors
    page.close()
    desktop = browser.new_page(viewport=dict(width=1200,height=820), device_scale_factor=1)
    desktop.goto(url+'#family/Falconidae', wait_until='domcontentloaded')
    desktop.wait_for_selector('.card img[src*="thumbs/160/"]')
    desktop.add_style_tag(content='.list .plate{width:215px;height:170px}')
    desktop.wait_for_selector('.card img[src*="thumbs/320/"]')
    desktop.locator('.cardMain').first.click()
    desktop.wait_for_selector('#viewer img')
    assert 'thumbs/' not in desktop.locator('#viewer img').first.get_attribute('src')
    desktop.close()
    # Delay the main image, then fail a different full-size variant.
    # Keep the same bird and plumage, with a usable photo switcher.
    slow = browser.new_page(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True)
    slow.set_default_timeout(12000)
    # Use June so the breeding male is first regardless of the test date.
    slow.clock.set_fixed_time('2026-06-15T12:00:00')
    pending = []
    slow.route('**/fieldmark/guide/**', lambda route: route.abort())
    slow.route('**/fieldmark/guide/1505663.webp', lambda route: pending.append(route))
    slow.goto(url+'#bird/1505663', wait_until='domcontentloaded')
    slow.wait_for_function("document.querySelector('#viewer img')?.style.backgroundImage.includes('thumbs/320/guide/1505663.webp')")
    pending.pop().continue_()
    slow.wait_for_function('''()=>{
        const img=document.querySelector('#viewer img');
        return img.naturalWidth>320 && !img.style.backgroundImage;
    }''')
    slow.locator('#viewer .tile').first.tap()
    slow.locator('#zoom [data-act=next]').tap()
    slow.wait_for_function('''()=>{
        const img=document.querySelector('#slides [data-index="1"] img');
        return img && img.src.includes('thumbs/320/guide/') && img.naturalWidth>0;
    }''')
    assert slow.locator('#caption strong').inner_text() == 'Nonbreeding adult'
    slow.locator('[data-act=collapse]').tap()
    assert slow.locator('[data-act=photos]').is_visible()
    slow.route('**/photos/35566782.webp', lambda route: route.abort()
               if '/thumbs/' not in route.request.url else route.continue_())
    slow.goto(url+'#bird/144233', wait_until='domcontentloaded')
    slow.wait_for_function('''()=>{
        const img=document.querySelector('#viewer img');
        return img && img.src.includes('thumbs/320/photos/') && img.naturalWidth>0;
    }''')
    slow.close()
    print('PASS delayed and failed detail images, including photo-only species')
    print('PASS thumbnail resolution, scroll extent, keyboard, history, search and long lists')


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=which('chromium'))
        exercise(browser, sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8088/fieldmark/')
        browser.close()
