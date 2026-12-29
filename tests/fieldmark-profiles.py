"""Test profile navigation and the ChatGPT handoff without sending anything."""
from playwright.sync_api import sync_playwright
from shutil import which
import sys

url = sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8088/fieldmark/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.add_init_script('window.open = url => window.sent = url')
    loc=page.locator
    page.goto(url+'#bird/4885', wait_until='domcontentloaded')
    loc('.field').wait_for()
    assert loc('.profile section h2').all_text_contents()==['In the field','Field marks','Commonly confused with','Taxonomy']
    assert 'Did you know' not in loc('.profile').inner_text()
    assert loc('.taxon strong').all_text_contents()==['Charadriiformes','Recurvirostridae','Recurvirostra','Recurvirostra americana']
    loc('.other').last.tap()
    assert 'Marbled Godwit' in loc('.viewBird').inner_text()
    loc('.askPair').tap()
    assert page.evaluate("""new URL(window.sent).searchParams.get('q')===favoritesPrompt(['#bird/4885','#bird/3954'])&&favorites.size===0""")
    loc('.viewBird').tap()
    page.wait_for_url('**/#bird/3954')
    assert loc('#birdName').inner_text()=='Marbled Godwit'
    loc('[data-act=close]').tap()
    page.wait_for_url('**/#bird/4885')
    for key,route in [('genus','genus/Recurvirostra'),('order','order/Charadriiformes'),('family','family/Recurvirostridae'),('species','family/Recurvirostridae')]:
        loc('.taxon[data-key="'+key+'"]').tap()
        page.wait_for_url('**/#'+route)
        if key in ['species','genus']:
            assert loc('.card').count()==1 and loc('.speciesName').inner_text()=='American Avocet'
        page.go_back()
        page.wait_for_url('**/#bird/4885')
    page.goto(url+'#bird/17375')
    loc('.taxon[data-key=genus]').tap()
    assert loc('#levelTitle').inner_text()=='Vireo'
    assert loc('#total').inner_text()=='12 species'
    loc('#trail a').tap()
    assert loc('#levelTitle').inner_text()=='Vireonidae'
    for width in (320,390,1280):
        page.set_viewport_size(dict(width=width,height=760))
        for bird in [4885,9919,17375,144233]:
            page.goto(url+'#bird/'+str(bird),wait_until='domcontentloaded')
            loc('.field').wait_for()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            loc('.other').first.tap()
            assert loc('#pair').evaluate('d=>d.open && d.scrollWidth<=d.clientWidth')
            assert loc('.askPair').is_visible() and loc('.viewBird').is_visible()
            page.keyboard.press('Escape')
            loc('#pair').wait_for(state='hidden')
            assert loc('.profile').is_visible()
    print('PASS species, exact genus, family and order lists, comparisons, sparkle prompt, narrow and wide layouts')
    assert not errors,errors
    browser.close()
