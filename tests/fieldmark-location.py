"""Exercise the real worker and browser storage with a simulated phone location."""
from datetime import datetime, timezone
from shutil import which
import sys

from playwright.sync_api import sync_playwright


def exercise(browser, url):
    ctx = browser.new_context(
        viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True,
        timezone_id="America/Los_Angeles", permissions=["geolocation"],
        geolocation={"latitude": 37.76, "longitude": -122.43})
    page = ctx.new_page()
    workers, downloads, errors = [], [], []
    page.on("worker", lambda w: workers.append(w.url))
    ctx.on("request", lambda r: downloads.append(r.url) if ".bin?" in r.url else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.clock.set_fixed_time(datetime(2026, 2, 7, 23, tzinfo=timezone.utc))
    loc = page.locator

    def ready():
        page.wait_for_selector('#locationButton[data-state="on"]')
        for band, color in [('unlikely', 'rgb(207, 57, 47)'), ('rare', 'rgb(255, 223, 104)')]:
            badges = loc(f'.sample .sizeBadge[data-rate="{band}"]')
            assert badges.count() > 0
            assert badges.evaluate_all("els=>els.every(e=>getComputedStyle(e).backgroundColor===getComputedStyle(els[0]).backgroundColor)")
            assert badges.first.evaluate("e=>getComputedStyle(e).backgroundColor") == color

    page.goto(url, wait_until="domcontentloaded")
    loc(".sample").first.wait_for()
    assert not workers
    loc("#locationButton").tap()
    loc("#place").fill("94114")
    loc("#usePlace button").tap()
    ready()
    page.reload(wait_until="domcontentloaded")
    ready()
    assert len(workers) == 1
    loc("#locationButton").tap()
    loc("#useDevice").tap()
    loc("#locationDialog").wait_for(state="hidden")
    ready()
    # Small steps accumulate from the last prediction. A return trip reuses the first.
    for lat, n in [(37.76004, 1), (37.83, 1), (37.91, 2), (37.76, 2)]:
        ctx.set_geolocation({"latitude": lat, "longitude": -122.43})
        page.reload(wait_until="domcontentloaded")
        ready()
        assert len(workers) == n
    page.clock.set_fixed_time(datetime(2026, 2, 8, 15, tzinfo=timezone.utc))
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    page.wait_for_function("document.querySelector('#period').textContent.includes('8–14')")
    ready()
    assert len(workers) == 3 and len(downloads) == 1
    loc('.sample:has([data-rate="rare"])').first.tap()
    assert loc('.localRate').inner_text() == 'Rare here'
    loc('[data-act=photos]').tap()
    assert loc('#viewer .sizeBadge').get_attribute('data-rate') == 'rare'
    loc('.localRate').tap()
    loc('#disableLocation').tap()
    assert not loc('.sizeBadge[data-rate="rare"]').count()
    assert page.evaluate("""!localStorage.getItem('fieldmark.location.v1') &&
        Object.keys(localStorage).every(k=>!k.startsWith('fieldmark.scores'))""")
    assert not errors, errors
    ctx.close()
    print('PASS ZIP, GPS movement, reload, return trip, weekly rollover, colors and opt-out')


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=which('chromium'))
        exercise(browser, sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8088/fieldmark/')
        browser.close()
