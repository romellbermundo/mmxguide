"""Stage public site files and preserve direct links from the old flat layout."""
import json
from pathlib import Path
from shutil import copy2, copytree
import sys

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]).resolve()
out.mkdir(parents=True, exist_ok=False)
for file in ("index.html", "sw.js", "manifest.webmanifest"):
    copy2(root / file, out / file)
copytree(root / "assets", out / "assets")

# Existing bookmarks and older cached pages can still request root-level images.
aliases = json.loads((root / "scripts/legacy-paths.json").read_text(encoding="utf-8"))
for old, new in aliases.items():
    source = (root / new).resolve()
    if (Path(old).name != old or Path(old).suffix not in {".png", ".webp", ".svg"}
            or not any(source.is_relative_to(root / folder) for folder in ("assets", "archive"))):
        sys.exit(f"Invalid legacy mapping: {old} -> {new}")
    copy2(source, out / old)
print(f"Packaged the guide and {len(aliases)} legacy image URLs.")
