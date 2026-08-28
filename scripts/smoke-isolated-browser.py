import shutil
import subprocess
import tempfile
import time
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parent.parent
PORT = 4189
ORIGIN = f"http://127.0.0.1:{PORT}"


def copy_source_snapshot(destination: Path) -> None:
    ignored = {".git", "dist", "_tmp", ".DS_Store"}

    def ignore(directory: str, names: list[str]) -> set[str]:
        return {name for name in names if name in ignored}

    shutil.copytree(ROOT, destination, dirs_exist_ok=True, ignore=ignore)


with tempfile.TemporaryDirectory(prefix="webdesign-isolated-") as temp_dir:
    snapshot = Path(temp_dir) / "repo"
    copy_source_snapshot(snapshot)
    for command in (
        ["node", "scripts/build-site.mjs"],
        ["node", "scripts/smoke-site-readonly.mjs"],
    ):
        result = subprocess.run(command, cwd=snapshot, capture_output=True, text=True)
        if result.returncode != 0:
            raise RuntimeError(f"isolated command failed: {' '.join(command)}\n{result.stdout}\n{result.stderr}")

    server = subprocess.Popen(
        ["python3", "-m", "http.server", str(PORT), "--directory", str(snapshot / "dist")],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        for _ in range(60):
            try:
                with urllib.request.urlopen(f"{ORIGIN}/browse/", timeout=1) as response:
                    if response.status == 200:
                        break
            except Exception:
                time.sleep(0.25)
        else:
            raise RuntimeError("isolated Webdesign server did not become ready")

        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="chrome", headless=True)
            for viewport in ({"width": 390, "height": 844}, {"width": 1280, "height": 800}):
                page = browser.new_page(viewport=viewport)
                page.add_init_script("""
                    Object.defineProperty(navigator, 'clipboard', { value: {
                      writeText: async (text) => {
                        if (window.__COPY_SHOULD_FAIL__) throw new Error('clipboard denied');
                        window.__COPIED_PROMPT__ = text;
                      }
                    }});
                """)
                errors = []
                external_requests = []
                page.on("pageerror", lambda error: errors.append(str(error)))

                def route_request(route):
                    if urlparse(route.request.url).hostname in {"127.0.0.1", "localhost"}:
                        route.continue_()
                    else:
                        external_requests.append(route.request.url)
                        route.abort()

                page.route("**/*", route_request)
                page.goto(f"{ORIGIN}/browse/", wait_until="domcontentloaded")
                search = page.get_by_placeholder("搜索风格名、场景、关键词 / Search styles, scenes, keywords")
                search.fill("电蓝学习资源库")
                visible_cards = page.locator("[data-style-card]:visible")
                assert visible_cards.count() == 1, visible_cards.count()
                visible_cards.first.get_by_text("电蓝学习资源库", exact=True).wait_for()
                visible_cards.first.locator("a.style-card-media").click()
                page.wait_for_url("**/browse/electric-learning-library**")
                page.get_by_role("heading", name="电蓝学习资源库").wait_for()
                prompt = page.locator("#style-prompt-electric-learning-library").inner_text()
                copy_button = page.locator("button[data-copy-target]").first
                copy_button.click()
                page.get_by_role("button", name="已复制 / Copied").wait_for()
                assert page.evaluate("window.__COPIED_PROMPT__") == prompt
                page.evaluate("window.__COPY_SHOULD_FAIL__ = true")
                copy_button.click()
                page.get_by_role("alert").wait_for()
                assert page.evaluate("window.getSelection().toString()") == prompt

                page.evaluate("""
                  () => {
                    const frame = document.createElement('div');
                    frame.className = 'image-frame';
                    const image = document.createElement('img');
                    image.alt = '故障回归样图';
                    frame.appendChild(image);
                    document.body.appendChild(frame);
                    image.dispatchEvent(new Event('error'));
                  }
                """)
                fallback = page.locator(".image-fallback", has_text="图片暂不可用：故障回归样图")
                fallback.wait_for()
                assert fallback.get_attribute("role") == "status"

                page.goto(f"{ORIGIN}/selector/", wait_until="domcontentloaded")
                page.get_by_text("工具产品", exact=True).click()
                page.get_by_text("普通用户", exact=True).click()
                page.get_by_text("强烈有力", exact=True).click()
                page.get_by_text("个性独特", exact=True).click()
                page.wait_for_function("location.search.includes('siteType=tool') && location.search.includes('tone=bold')")
                recommendations = page.locator(".selector-result-card")
                assert 2 <= recommendations.count() <= 3, recommendations.count()
                assert recommendations.first.locator("a.text-link").get_attribute("href").startswith("/browse/")
                selected_query = page.url
                page.reload(wait_until="domcontentloaded")
                assert page.url == selected_query
                assert 2 <= page.locator(".selector-result-card").count() <= 3

                page.goto(f"{ORIGIN}/404.html", wait_until="domcontentloaded")
                page.get_by_role("heading", name="这个页面不存在 / This page does not exist").wait_for()
                assert page.get_by_role("link", name="浏览风格 / Browse styles").get_attribute("href") == "/browse/"

                layout = page.evaluate("() => ({client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth})")
                assert layout["client"] == layout["scroll"], layout
                assert not errors, errors
                external_hosts = {urlparse(url).hostname for url in external_requests}
                assert external_hosts <= {"fonts.googleapis.com", "fonts.gstatic.com"}, external_requests
                page.close()
            browser.close()

        print("Webdesign isolated browser PASS: dirty source rebuild, search/detail, clipboard/image/404 recovery and selector state at 2 viewports")
    finally:
        server.terminate()
        try:
            server.wait(timeout=3)
        except subprocess.TimeoutExpired:
            server.kill()
