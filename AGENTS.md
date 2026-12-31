# Mega Man X Field Guide artwork

Before creating, editing, or regenerating any artwork for this guide, including work done through a connector:

1. Read ASSET_MAP.md and run `python3 scripts/validate_artwork.py --reference-only` in a checkout. For remote work, fetch the current assets/portraits/x1/chill-penguin.png from this repository and verify its SHA-256 against ASSET_MAP.md.
2. Open and visually inspect that exact image. Supply it as the style reference to the image tool alongside character-specific references. If the image is missing or the digest differs, recover the approved file before generating anything.
3. Follow the style and export rules in ASSET_MAP.md. Show the result at native size next to the reference and check it in the mobile card layout. Verify identity, framing, contrast and legibility by eye.
4. Run the full artwork validation before publishing. Preserve the reference and its pinned digest unless the user explicitly approves a replacement.
