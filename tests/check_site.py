"""Checks the site the way a visitor sees it.

1. Every local href/src in every page points at a file that exists (and #anchors exist).
2. Every page loads in Chromium at desktop and phone width with no JavaScript errors,
   no 404s and no page you can scroll sideways. Outside requests (GitHub API, the
   contact form) are blocked, so this also proves the site works when they are down.

Run:  pip install playwright && playwright install chromium && python tests/check_site.py
"""
import functools, html.parser, http.server, os, socketserver, sys, threading, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = sorted(f for f in os.listdir(ROOT) if f.endswith(".html"))


class Refs(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids = [], set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        for key in ("href", "src", "poster"):
            if a.get(key):
                self.refs.append(a[key])


def check_links():
    parsed = {}
    for name in PAGES:
        p = Refs()
        with open(os.path.join(ROOT, name), encoding="utf-8") as f:
            p.feed(f.read())
        parsed[name] = p
    problems = []
    for name, p in parsed.items():
        for ref in p.refs:
            if ref.startswith(("http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
                continue
            path, _, frag = ref.partition("#")
            path = urllib.parse.unquote(path.split("?")[0]).lstrip("/")
            target = name if not path else os.path.normpath(path)
            if path and not os.path.exists(os.path.join(ROOT, target)):
                problems.append(f"{name}: {ref} -> file not found")
            elif frag and target in parsed and frag not in parsed[target].ids:
                problems.append(f"{name}: {ref} -> no element with id '{frag}'")
    return problems


def check_pages():
    from playwright.sync_api import sync_playwright

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    handler = functools.partial(Quiet, directory=ROOT)
    server = socketserver.TCPServer(("127.0.0.1", 0), handler)
    base = f"http://127.0.0.1:{server.server_address[1]}"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    problems = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width, height in ((1366, 900), (390, 844)):
            ctx = browser.new_context(viewport={"width": width, "height": height})
            ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
            for name in PAGES:
                page = ctx.new_page()
                errors, missing = [], []
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("console", lambda m: errors.append(m.text)
                        if m.type == "error" and "Failed to load resource" not in m.text else None)
                page.on("response", lambda r: missing.append(r.url) if r.status >= 400 else None)
                page.goto(f"{base}/{name}", wait_until="load")
                page.wait_for_timeout(500)
                sideways = page.evaluate("window.scrollTo(5000, 0), window.scrollX")
                label = f"{name} at {width}px"
                problems += [f"{label}: JavaScript error: {e}" for e in errors]
                problems += [f"{label}: 404 for {u}" for u in missing]
                if sideways:
                    problems.append(f"{label}: page scrolls sideways by {sideways}px")
                print(f"checked {label}")
                page.close()
            ctx.close()
        browser.close()
    server.shutdown()
    return problems


if __name__ == "__main__":
    problems = check_links()
    print(f"links: {len(problems)} problem(s) in {len(PAGES)} pages")
    if "--links-only" not in sys.argv:
        problems += check_pages()
    for p in problems:
        print("PROBLEM", p)
    print("OK" if not problems else f"{len(problems)} problem(s)")
    sys.exit(1 if problems else 0)
