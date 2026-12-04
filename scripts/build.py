#!/usr/bin/env python3
"""Build the public site into docs/ (served by GitHub Pages from main /docs).

The site is static and needs no build step: the pages, assets/ and data/ are copied as they are.
The old topic addresses (docs/NN-name/) get small redirect pages to lesson.html?t=N,
so links and bookmarks to the former topic pages keep working.
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs"

PAGES = ["index.html", "lesson.html", "formes.html", "cards.html", "drive.html"]
DIRS = ["assets", "data"]

# former topic folders → topic number
OLD_TOPICS = {
    "01-ordre-des-pronoms": 1,
    "02-conditionnel-present": 2,
    "03-si-present": 3,
    "04-pronoms-y-en": 4,
    "05-cod-coi": 5,
    "06-pronoms-relatifs": 6,
}

REDIRECT = """<!doctype html>
<meta charset="utf-8">
<title>Тема {n}</title>
<meta http-equiv="refresh" content="0; url=../lesson.html?t={n}">
<link rel="canonical" href="../lesson.html?t={n}">
<p><a href="../lesson.html?t={n}">Тема {n} →</a></p>
"""


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    (OUT / ".nojekyll").write_text("")
    for page in PAGES:
        shutil.copy2(ROOT / page, OUT / page)
    for d in DIRS:
        shutil.copytree(ROOT / d, OUT / d)
    for folder, n in OLD_TOPICS.items():
        (OUT / folder).mkdir()
        (OUT / folder / "index.html").write_text(REDIRECT.format(n=n), encoding="utf-8")
    print(f"Site ready in {OUT}")


if __name__ == "__main__":
    main()
