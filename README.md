# ⚡ Mega Man X Field Guide

[![Mega Man X on the highway](./.github/readme/banner.webp)](./assets/banners/x1.webp)

<div align="center">

**YOUR MISSION. YOUR ROUTE. YOUR POCKET GUIDE.**

*A fast, focused companion for the Maverick hunt.*

[🌐 Open the Live Field Guide](https://romellbermundo.github.io/mmxguide/) · [📦 Source Code](https://github.com/romellbermundo/mmxguide)

![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-238636) ![HTML](https://img.shields.io/badge/Built%20with-HTML%20%26%20CSS-1769aa) ![Mobile First](https://img.shields.io/badge/Design-Mobile--First-00a6b2) ![Version](https://img.shields.io/badge/Version-3.4.0-64748b)

</div>

---

## Using the guide

Each game has a separate illustrated header and uses an unofficial [vector adaptation](./assets/branding/mega-man-x.svg) of the PlayStation-era Mega Man X lettering with the installment number removed. Mega Man X belongs to Capcom. Each illustration is composed for a 1296 × 432 horizontal banner in the guide. The eight AI-generated fan illustrations are inspired by the games and are unofficial. The offline cache includes all eight WebP banners.

Choose X1 through X8 at the top. Bookmark a game directly, for example [X3](https://romellbermundo.github.io/mmxguide/#x3). Read down the left column, then the right. Each card puts weapon advice first and stage pickups below it. Tap the blue **?** beside a weapon to reveal that boss’s strategy. Tap the minus button to close it. The second section covers late and alternate encounters. **Cheats & secrets** lists the relevant platform or difficulty.

Tap a portrait to mark a boss defeated or an item icon to mark a pickup. Tap again to undo. All checkmarks are optional. There are no completion percentages or rescue counters. The guide covers 64 regular Mavericks, 42 additional encounter cards and 155 item and upgrade checkmarks. The four mutually exclusive X3 enhancement chips are separate notes on their stages. Skip them all if you want Gold Armor.

## Cheats and secrets

Each entry pairs a portrait or item icon with its instructions. The guide caches these images for offline use along with the stage cards. Optional checkmarks stay in this browser on this device. Clearing site data removes them.

## Repository layout

| Folder | Contents |
| --- | --- |
| [assets/portraits](./assets/portraits/) | Boss portraits by game, for example [X1](./assets/portraits/x1/) and [X6](./assets/portraits/x6/) |
| [assets/banners](./assets/banners/) | One wide illustration per game |
| [assets/items](./assets/items/) and [assets/secrets](./assets/secrets/) | Collectibles and illustrated tips |
| [assets/branding](./assets/branding/) and [assets/icons](./assets/icons/) | Logo and app icons |
| [assets/css](./assets/css/) and [assets/js](./assets/js/) | Styles and guide behavior |
| [scripts](./scripts/) | Validation, browser checks and Pages packaging |
| [archive](./archive/) | Retired PNG logo and sprite sheet |

Use lowercase names with hyphens. Keep the game number in the portrait folder, for example [x1/chill-penguin.png](./assets/portraits/x1/chill-penguin.png). The page, web manifest and service worker stay at the site root so existing bookmarks and offline scope keep working.

## Development and publishing

The site is static HTML, CSS and JavaScript. No build is needed. Run `python3 -m http.server 8000` from the repository and open [localhost](http://localhost:8000/). Service workers need HTTPS or localhost. The manifest defines the installable app. Update the asset list and cache version in `sw.js` when shipping changes.

- Run `python3 scripts/validate_artwork.py` before publishing. For artwork work, follow [AGENTS.md](AGENTS.md) and [ASSET_MAP.md](ASSET_MAP.md).
- To run the browser checks, use Node.js 20+ with Playwright and Chromium available. In a clean checkout run `npm install --no-save --package-lock=false playwright`, then `npx playwright install chromium` and `node scripts/check-guide.cjs`. Optionally set `MMX_BROWSER` to an installed Chromium-based browser executable. The test serves a local copy and uses a temporary browser profile.
- The test checks the 261 controls, saved checkmarks, offline reopens, all 27 illustrated secrets, tips and two-column layouts at 320, 360, 375, 390, 412 and 1280 CSS pixels.
- Pushes to main run the GitHub Pages workflow, which validates the artwork before deployment. The Pages package also includes copies at historical image URLs listed in [legacy-paths.json](./scripts/legacy-paths.json). Keep these aliases out of the offline cache. Review the deployed guide after publishing.

## Gameplay references

The routes are suggestions. Recommendations can depend on character, equipment, platform, difficulty and prior stage clears. The weakness line generally uses X’s weapons. A recommended attack can also be a practical fallback. A guide comparison does not replace play-testing each route.

| Game | Item locations | Boss tactics |
| --- | --- | --- |
| X1 | [Items](https://megaman.retropixel.net/mmx/1/items.php) | [Bosses](https://megaman.retropixel.net/mmx/1/bosses.php) |
| X2 | [Items](https://megaman.retropixel.net/mmx/2/items.php) | [Bosses](https://megaman.retropixel.net/mmx/2/bosses.php) |
| X3 | [Items](https://megaman.retropixel.net/mmx/3/items.php) | [Bosses](https://megaman.retropixel.net/mmx/3/bosses.php) |
| X4 | [Items](https://megaman.retropixel.net/mmx/4/items.php) | [Bosses](https://megaman.retropixel.net/mmx/4/xbosses.php) |
| X5 | [Items](https://megaman.retropixel.net/mmx/5/items.php) | [Bosses](https://megaman.retropixel.net/mmx/5/xbosses.php) |
| X6 | [Items](https://megaman.retropixel.net/mmx/6/items.php) | [Bosses](https://megaman.retropixel.net/mmx/6/xbosses.php) |
| X7 | [Items](https://megaman.retropixel.net/mmx/7/items.php) | [Bosses](https://megaman.retropixel.net/mmx/7/xbosses.php) |
| X8 | [Items](https://megaman.retropixel.net/mmx/8/items.php) | [Bosses](https://megaman.retropixel.net/mmx/8/bosses.php) |

Sources include Mega Man XZ: The Maverick Hunters, [HonestGamers on Bubble Crab](https://www.honestgamers.com/guides/mega-man-x2/31/read/685.html), [Mega Man Wiki on X7 unlocks](https://megamanwiki.com/wiki/List_of_Reploids_in_Mega_Man_X7) and [MMHP on X8 difficulty](https://mmhp.net/GameHints/MMX8.html).

## 🙏 Credits

**Mega Man X** and its characters belong to **Capcom**. This independent, unofficial reference is intended for fans.

**Guide implementation and project development:** Romell Bermundo.

---

## 🏷️ Version History

### v3.4.0 — Gameplay review and backup compatibility

- Named the X1 and X2 weapons, clarified pickup routes, added four X3 chip locations and expanded late-game tactics.
- Explained X8 Easy mode restrictions and restored support for earlier version 1 backups.
- Added offline and backup regression tests and refreshed the service worker cache.

### v3.2–3.3 — Eight-game guide

- Expanded stage cards, final encounters, optional tips and local checkmarks. Added offline support and backup transfer.
- Removed rescue counters and aligned the final-stage cards in two columns.

### v3.1.0 — X1 Sigma Fortress bosses

- Added a separate seven-encounter Sigma Fortress weakness guide directly after X1's eight Maverick stages.
- Covers Vile, Bospider, Rangda Bangda, D-Rex, Velguarder, Sigma's first form, and Wolf Sigma, grouped by fortress stage.
- Uses compact existing card styling and question-mark artwork placeholders; no new images created.
- Renumbered X1 Cheats & Secrets as section 03. X2–X8 content remains unchanged.

### v3.0.0 — X1–X8 game pages

- Enabled all eight game tabs with independent panels and hash-based deep links (`#x1` through `#x8`).
- Added eight Maverick stage cards for each of X3–X8, with deliberately blank artwork placeholders.
- Added game-specific upgrade checklists and secrets sections, keeping locations and weaknesses marked as unverified rather than guessing.
- Extended per-game localStorage collection tracking to X3–X8 without resetting existing X1/X2 progress.
- X1/X2 existing content and images remain unchanged. Future work: verify stage details, assign items to stages, and create art only after approval.

### v2.2.1 — Revised PS1-style artwork uploaded

- Replaced all eight X1 boss portraits and six item icons with the approved v2 pack.
- Confirmed the 14 expected PNG filenames and updated `ASSET_MAP.md` are present in the repository root.
- Preserved native-size image bindings, collectible checkmarks, and X2 placeholders.
- Artwork still requires a rendered mobile visual check; automated checks cover dimensions and references.

### v2.2.0 — Artwork sizing contract and automated QA

- Removed obsolete SNES sprite styling from the live page; X1 uses individual PNG images.
- Fixed X1 portrait and collectible display sizes at native 28 × 31 and 22 × 24 pixels, with no CSS scaling or cropping.
- Added `scripts/validate_artwork.py` to verify all 14 PNG files, X1 image references, and eight collectible controls.
- Added `.github/workflows/validate-artwork.yml` and a pre-deployment artwork check in the Pages workflow.
- **Art direction:** keep subjects framed with visible breathing room *inside* the fixed PNG canvas. Dimensions alone do not guarantee a good crop. Inspect at actual size on mobile before approving future art.

**Artwork workflow:** design at target aspect ratio → frame the subject with internal margins → export native-size PNG → run `python3 scripts/validate_artwork.py` → visually review in the actual mobile cards → publish. Do not add CSS overrides to compensate for incorrect source artwork.

### v2.1.0 — PS1-style X1 artwork

- Connected eight native-size 28 × 31 PNG Maverick portraits and six 22 × 24 PNG item designs uploaded to the repository root.
- Reused item PNGs across collectible checkboxes and cheat icons, retaining completion overlays and saved progress.
- Kept X2 placeholders untouched; X1 no longer depends on sprite-sheet cropping for its displayed images.
- `ASSET_MAP.md` documents the image filenames and native dimensions.

### v2.0.0 — Mega Man X2 guide

- Enabled X2 tab with eight Maverick stages in two vertical columns.
- Added X2 boss-source weakness labels, four armor upgrades and four Sub-Tanks, with stage tips.
- Added clickable collectible checkmarks with separate browser-local progress for X1 and X2.
- Added short Zero Parts and Shoryuken secrets.
- Kept X2 boss and item images as placeholders until artwork is ready.

### v1.7.2 — Cleaner footer

- Removed the unnecessary route and password notice above the version number.
- Kept gameplay details and the version footer intact.

### v1.7.1 — Checkmark overlay

- Keep the collectible artwork visible when marked complete.
- Display a checkmark directly over the Sub-Tank or armor icon.

### v1.7.0 — Collectible checkmarks

- Added tappable checkmark toggles for all eight armor and Sub-Tank collectibles.
- Saves progress in browser localStorage; tapping again restores the icon.
- Preserved the compact two-column layout and boss artwork.

### v1.6.1 — Vertical boss columns

- Changed the two-column guide to read 1–4 down the left and 5–8 down the right.
- Kept alternating panel colors across the visual rows and preserved all stage details.

### v1.6.0 — Boss-based weakness labels

- Replaced weakness weapon names with the Maverick that grants each weapon.
- Kept Chill Penguin marked as the recommended X-Buster-first fight, with Flame Mammoth listed as its weakness source.
- Preserved the existing boss order and stage collectibles.

### v1.5.1 — Alternating row colors

- Corrected the Maverick card palette to alternate by row instead of by column.
- Each horizontal pair now shares the same panel color, alternating blue and violet-blue down the guide.

### v1.5.0 — Compact mobile dashboard

- Reduced stage card height, sprite dimensions, padding, and section spacing to minimize scrolling.
- Kept two-column Maverick cards, readable text, alternating futuristic panel colors, and cheats at the bottom.
- Maintained responsive sizing for narrow phones and larger screens.

### v1.4.0 — Futuristic mission panels

- Moved Cheats & Secrets beneath the eight Maverick stage cards.
- Improved the fit and scale of armor, Sub-Tank, and cheat sprites.
- Introduced alternating blue stage-card backgrounds with clearer contrast from the page.
- Added subtle cyan console lighting and metallic borders while preserving the compact two-column mobile layout.

### v1.3.0 — Stage-by-stage guide

- Consolidated boss weaknesses, armor upgrades, and Sub-Tanks into eight Maverick stage cards.
- Placed each collectible's location hint directly beneath the corresponding boss.
- Preserved cheats, SNES-style sprites, recommended boss order, and mobile-first layout.

### v1.2.2 — SNES-style artwork

- Added pixel-art portraits to all eight Maverick weakness cards.
- Added armor, Sub-Tank, and cheat icons using the uploaded WebP sprite sheet.
- Kept the single-page mobile layout and existing gameplay reference content.

### v1.2.1 — Automatic GitHub Pages deployment

- Added GitHub Actions workflow to deploy the static site on pushes to `main` or manual runs.
- Updated deployment instructions and project structure to match the repository.

### v1.2.0 — Portfolio README and GitHub Pages reference

- Rebuilt the README following the NEXUS 01 documentation structure.
- Added prominent live-site and repository links, technology badges, and a table of contents.
- Documented the guide's features, architecture, deployment options, design principles, and limitations.
- Preserved the existing X1 website without modifying gameplay reference content.

### v1.1 — Compact X1 pocket guide

- Extended selector to X1–X8 while keeping X2–X8 disabled.
- Added cheats and secrets at the top, including the four Sub-Tanks password.
- Added all four Sub-Tank locations.
- Preserved eight Maverick weaknesses and four armor locations.
- Removed any mention of collecting Heart Tanks as guide content.
- Tightened spacing for a compact, mobile-first page.

### v1.0 — Mega Man X1 and X2 guide

- Added X1–X4 tabs with X1 active.
- Added eight Maverick bosses, recommended order, and weapon weaknesses.
- Added four armor upgrade locations.
- Created a responsive, dark-blue game-inspired layout.
