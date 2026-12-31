#!/usr/bin/env python3
"""Fail CI when X1-X8 artwork or its HTML contract drifts."""
from pathlib import Path
import hashlib
import json
import re
import struct
import sys

ROOT = Path(__file__).resolve().parents[1]
BOSSES = ("chill-penguin", "spark-mandrill", "armored-armadillo",
          "launch-octopus", "boomer-kuwanger", "sting-chameleon",
          "storm-eagle", "flame-mammoth")
FORTRESS = ("vile", "bospider", "rangda-bangda", "d-rex", "velguarder", "sigma-phase-1", "wolf-sigma")
ITEMS = ("legs", "body", "helmet", "arms", "sub-tank", "extra-life")
def check_reference():
    reference = ROOT / 'assets/portraits/x1/chill-penguin.png'
    pinned = 'b10e43436ae518150fa6338603724ecb8effbe07abfe0f2f180d3ee7eca4178f'
    if not reference.is_file() or hashlib.sha256(reference.read_bytes()).hexdigest() != pinned:
        sys.exit("Restore the approved Chill Penguin PNG before making artwork.")
    if pinned not in (ROOT / 'ASSET_MAP.md').read_text(encoding='utf-8'):
        sys.exit("Artwork guide and approved reference digest disagree.")
    print("Approved artwork verified. Open assets/portraits/x1/chill-penguin.png for visual comparison.")


check_reference()
if sys.argv[1:] == ['--reference-only']:
    sys.exit(0)

errors = []
html = (ROOT / "index.html").read_text(encoding="utf-8")
x1 = html.split('data-game="x1"', 1)[-1].split('data-game="x2"', 1)[0]

def validate_png(name, expected):
    path = ROOT / (name + ".png")
    if not path.is_file():
        errors.append(f"Missing: {path.name}")
        return
    raw = path.read_bytes()
    if len(raw) < 24 or raw[:8] != b"\x89PNG\r\n\x1a\n" or raw[12:16] != b"IHDR":
        errors.append(f"Invalid PNG header: {path.name}")
        return
    size = struct.unpack(">II", raw[16:24])
    if size != expected:
        errors.append(f"{path.name}: {size}, expected {expected}")

if re.search(r'<img\b[^>]*\bsrcset\s*=', html, re.I):
    errors.append("Use the validated PNG directly for guide artwork")
first_card = x1.split('<article', 1)[-1].split('</article>', 1)[0]
if 'src="./assets/portraits/x1/chill-penguin.png"' not in first_card or '<strong>Chill Penguin</strong>' not in first_card:
    errors.append("X1 card 01 must display the approved Chill Penguin portrait")
if html.count('class="boss-art"') != 106:
    errors.append("Expected 106 boss portraits")

for boss in BOSSES + FORTRESS:
    name = f"assets/portraits/x1/{boss}"
    validate_png(name, (28, 31))
    if f'src="./{name}.png" width="28" height="31"' not in x1:
        errors.append(f"Missing native-size HTML portrait reference: {name}")
for item in ITEMS:
    name = f"assets/items/{item}"
    validate_png(name, (22, 24))
    if f'src="./{name}.png" width="22" height="24"' not in x1:
        errors.append(f"Missing native-size HTML icon reference: {name}")

if x1.count('class="boss-art"') != len(BOSSES + FORTRESS):
    errors.append("X1 must contain eight Maverick and seven fortress portraits")
if x1.count('class="item-art"') != 16:
    errors.append("X1 must contain sixteen collectible images")
icons = re.findall(r'<button class="collect-toggle"[^>]*><img class="item-art" src="\./(assets/items/[a-z0-9-]+)\.png" width="22" height="24"', html)
if len(icons) != html.count('class="collect-toggle"') or len(icons) != 155:
    errors.append("Every collectible must have a native-size image")
for icon in set(icons):
    validate_png(icon, (22, 24))
secrets = re.findall(r'<div class="cheat"><img class="cheat-art" src="\./(assets/[a-z0-9/-]+)\.png" width="(\d+)" height="(\d+)"', html)
if len(secrets) != 27 or len(secrets) != html.count('class="cheat"'):
    errors.append("Every cheat and secret needs an illustration")
for name, width, height in secrets:
    size = (int(width), int(height))
    if size not in ((28, 31), (22, 24)):
        errors.append(f"Unexpected secret art dimensions: {name}")
    validate_png(name, size)

portrait_counts = {"x2": 14, "x3": 17, "x4": 13, "x5": 13, "x6": 12, "x7": 11, "x8": 11}
for game in ("x1", *portrait_counts):
    panel = html.split(f'class="game-panel" data-game="{game}"')[-1].split('class="game-panel"')[0]
    if game in portrait_counts:
        expected = portrait_counts[game]
        portraits = re.findall(rf'<img class="boss-art" src="\./(assets/portraits/{game}/[a-z0-9-]+)\.png" width="28" height="31"', panel)
        if len(portraits) != expected or len(set(portraits)) != expected:
            errors.append(f"{game} needs {expected} distinct portraits")
        for portrait in portraits:
            validate_png(portrait, (28, 31))
    if game not in ("x1", "x2"):
        continue
    buttons = re.findall(r'<button [^>]*class="collect-toggle"[^>]*>', panel)
    if len(buttons) != 16:
        errors.append(f"{game} must have 16 collectible toggles")
    for kind in ("collect", "heart"):
        for number in range(1, 9):
            item = f'{game}-{kind}-{number}'
            if sum(f'data-item="{item}"' in button for button in buttons) != 1:
                errors.append(f"Expected exactly one toggle for {item}")
if 'mmxguide-snes-sprites.webp' in x1 or '--sx:' in x1:
    errors.append("X1 must not use legacy sprite-sheet cropping")
css = (ROOT / 'assets/css/guide.css').read_text(encoding='utf-8')
if '.boss-art' not in css or '.item-art' not in css:
    errors.append("Native-size artwork CSS rules missing")
if 'object-fit:contain' not in css:
    errors.append("Artwork must use contain, not crop")

# Check the files actually used by the page and installed app against the precache.
worker = (ROOT / "sw.js").read_text(encoding="utf-8")
precache = worker.split("const assets = [", 1)[-1].split("];", 1)[0]
cached = set(re.findall(r'"[.]/([^"]+)"', precache))
required = set(re.findall(r'(?:src|href)="[.]/([^"]+[.](?:png|webp|svg|css|js|webmanifest))"', html))
manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
for size in (180, 192, 512):
    name = f"assets/icons/icon-{size}"
    validate_png(name, (size, size))
    required.add(name + ".png")
    if size != 512 and f'href="./{name}.png"' not in html:
        errors.append(f"Missing page icon: {name}")
    if size != 180 and not any(icon.get("src") == f"./{name}.png" and
                               icon.get("sizes") == f"{size}x{size}"
                               for icon in manifest.get("icons", [])):
        errors.append(f"Missing manifest icon: {name}")

seen = {}
def check_unique(filename):
    path = ROOT / filename
    if not path.is_file():
        errors.append(f"Missing artwork: {filename}")
        return
    digest = hashlib.sha256(path.read_bytes()).digest()
    if digest in seen:
        errors.append(f"Duplicate artwork: {filename} and {seen[digest]}")
    seen[digest] = filename

for portrait in re.findall(r'class="boss-art" src="[.]/(assets/portraits/x[1-8]/[a-z0-9-]+[.]png)"', html):
    check_unique(portrait)
for number in range(1, 9):
    filename = f"assets/banners/x{number}.webp"
    required.add(filename)
    check_unique(filename)
    binding = f'src="./{filename}" alt="" width="1296" height="432" data-banner="x{number}"'
    if html.count(binding) != 1:
        errors.append(f"Missing or mismatched banner: {filename}")
# Compare case-sensitive paths even when running on Windows.
published = {p.relative_to(ROOT).as_posix() for p in (ROOT / "assets").rglob("*") if p.is_file()}
published.update({"index.html", "manifest.webmanifest"})
required.add("index.html")
for filename in sorted((cached | required) - published):
    errors.append(f"Unknown or mis-cased file: {filename}")
for filename in sorted(published - required):
    errors.append(f"Unreferenced site file: {filename}")
for doc in ("README.md", "ASSET_MAP.md"):
    for link in re.findall(r'\]\(\./([^)]+)\)', (ROOT / doc).read_text(encoding="utf-8")):
        if not (ROOT / link).exists():
            errors.append(f"Broken link in {doc}: {link}")
for filename in sorted(required - cached):
    errors.append(f"Missing offline file: {filename}")

if errors:
    print("Artwork QA failed:\n" + "\n".join(" - " + e for e in errors))
    sys.exit(1)
print("Artwork QA passed: 15 X1 bosses, 14 X2 bosses, 17 X3 bosses, 13 X4 bosses, 13 X5 bosses, 12 X6 bosses, 11 X7 bosses, 11 X8 bosses, 155 collectible icons, 27 illustrated secrets, 16 pickups each in X1 and X2; native PNG dimensions, 8 banner bindings, app icons and offline coverage verified.")
