#!/usr/bin/env python3
"""Write sitemap.xml and robots.txt into the built site folder.

Run after the Angular build:  python3 scripts/build_seo.py out
Every pre-rendered page goes in the sitemap only if it is indexable: it has no
robots noindex tag and its canonical link points at itself. So a new blog post
appears on the next build, and a removed one drops out, with nothing to edit here.
"""
import html, re, sys
from pathlib import Path

SITE = "https://www.gmatclap.com"  # keep in step with src/app/seo.config.ts

def main(out_dir: str) -> None:
    out = Path(out_dir)
    urls, skipped = [], []
    for page in sorted(out.rglob("index.html")):
        rel = page.parent.relative_to(out).as_posix()
        if rel.startswith("api"):
            continue
        path = "/" if rel == "." else "/" + rel
        s = page.read_text(encoding="utf-8", errors="ignore")
        robots = re.search(r'<meta[^>]+name="robots"[^>]+content="([^"]*)"', s)
        canon = re.search(r'<link[^>]+rel="canonical"[^>]+href="([^"]*)"', s)
        want = SITE + path
        if robots and "noindex" in robots.group(1):
            skipped.append((path, "noindex")); continue
        if not canon or html.unescape(canon.group(1)) != want:
            skipped.append((path, "canonical is " + (canon.group(1) if canon else "missing"))); continue
        urls.append(want)
    if len(urls) < 10:
        sys.exit(f"Only {len(urls)} indexable pages found: something is wrong with canonical tags. Not writing a sitemap.")
    body = "".join(f"  <url><loc>{html.escape(u)}</loc></url>\n" for u in urls)
    (out / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n", encoding="utf-8")
    (out / "robots.txt").write_text(
        "User-agent: *\nDisallow: /api/\n\nSitemap: " + SITE + "/sitemap.xml\n", encoding="utf-8")
    print(f"sitemap.xml: {len(urls)} pages")
    for p, why in skipped:
        print(f"  left out {p}: {why}")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "out")
