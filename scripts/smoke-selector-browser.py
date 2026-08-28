import subprocess
import time
import urllib.request
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


PORT = 4187
ORIGIN = f"http://127.0.0.1:{PORT}"
server = subprocess.Popen(
    ["python3", "-m", "http.server", str(PORT), "--directory", "dist"],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

try:
    for _ in range(60):
        try:
            with urllib.request.urlopen(f"{ORIGIN}/selector/", timeout=1) as response:
                if response.status == 200:
                    break
        except Exception:
            time.sleep(0.25)
    else:
        raise RuntimeError("Design selector server did not become ready")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome", headless=True)
        for viewport in ({"width": 390, "height": 844}, {"width": 1280, "height": 800}):
            page = browser.new_page(viewport=viewport)
            page.add_init_script("""
                window.__COPY_SHOULD_FAIL__ = false;
                Object.defineProperty(navigator, 'clipboard', { value: {
                  writeText: async (text) => {
                    if (window.__COPY_SHOULD_FAIL__) throw new Error('synthetic clipboard denial');
                    window.__COPIED_PROMPT__ = text;
                  }
                }});
            """)
            errors = []
            external_requests = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on(
                "request",
                lambda request: external_requests.append(request.url)
                if not request.url.startswith(ORIGIN)
                else None,
            )

            page.goto(f"{ORIGIN}/selector/", wait_until="networkidle")
            page.get_by_text("工具产品", exact=True).click()
            page.get_by_text("普通用户", exact=True).click()
            page.get_by_text("强烈有力", exact=True).click()
            page.get_by_text("个性独特", exact=True).click()
            page.wait_for_function("location.search.includes('siteType=tool') && location.search.includes('tone=bold')")

            cards = page.locator(".selector-result-card")
            assert 2 <= cards.count() <= 3, cards.count()
            first_title = cards.first.locator(".card-title").inner_text()
            first_href = cards.first.locator("a.text-link").get_attribute("href")
            assert first_title.strip()
            assert first_href and first_href.startswith("/browse/")
            cards.first.locator("a.text-link").click()
            page.wait_for_url(f"**{first_href}**")
            page.locator("h1.detail-title").wait_for()
            page.get_by_text("长这样 / Looks Like", exact=True).wait_for()
            page.get_by_text("不适合做 / Not For", exact=True).wait_for()
            prompt = page.locator("code[id^='style-prompt-']").inner_text()
            assert len(prompt) > 100
            page.locator("button[data-copy-target]").first.click()
            page.get_by_text("已复制 / Copied", exact=True).wait_for()
            assert page.evaluate("window.__COPIED_PROMPT__") == prompt
            page.evaluate("window.__COPY_SHOULD_FAIL__ = true")
            page.locator("button[data-copy-target]").first.click()
            page.get_by_role("alert").get_by_text("复制失败，已选中 Prompt", exact=False).wait_for()
            assert page.evaluate("window.getSelection().toString()") == prompt

            layout = page.evaluate("() => ({client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth})")
            assert layout["client"] == layout["scroll"], layout
            assert not errors, errors
            external_hosts = {urlparse(url).hostname for url in external_requests}
            assert external_hosts <= {"fonts.googleapis.com", "fonts.gstatic.com"}, external_requests
            page.close()
        browser.close()

    print("Design selector browser PASS: 2 viewports, 3-question query, 2-3 recommendations, prompt copy readback and manual-copy recovery")
finally:
    server.terminate()
    try:
        server.wait(timeout=3)
    except subprocess.TimeoutExpired:
        server.kill()
