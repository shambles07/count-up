<div align="center">

# 📜 Count Up — Changelog

Every notable change, newest first. Versions follow [Semantic Versioning](https://semver.org);
entries are written with [changie](https://changie.dev) — see [Contributing](README.md#-contributing).

</div>


## [v0.7.0](https://github.com/shambles07/count-up/releases/tag/v0.7.0) · November 30, 2026

### ✨ Added

- **Tooling** — `npm run build` produces dist/count-up.html, a single self-contained HTML file with game.js inlined.
- **Visuals** — Merges blast nearby background particles outward; bigger tiles push harder and further.
- **Controls** — Multi-choice settings show ‹ › arrows on hover and an "i / n" position; right-click or ← steps back, → forward. On switches → turns on, ← turns off.
- **Tooling** — Debug option (Settings → Advanced) shows each recognised shortcut and a millisecond-stamped log of every shortcut run.

### 🎨 Changed

- **Visuals** — Thinner animated border around the selected menu item.


<sub>🔍 [Compare with v0.6.0](https://github.com/shambles07/count-up/compare/v0.6.0...v0.7.0)</sub>


## [v0.6.0](https://github.com/shambles07/count-up/releases/tag/v0.6.0) · November 30, 2026

### ✨ Added

- **Controls** — Reset-game icon in the Settings header, opposite the close button.
- **Controls** — Hold-to-reset on R: after 400ms a dial appears and fills; releasing early cancels.

### 🎨 Changed

- **Controls** — Tapping R no longer resets instantly — the key must be held (about 1.4s).


<sub>🔍 [Compare with v0.5.0](https://github.com/shambles07/count-up/compare/v0.5.0...v0.6.0)</sub>


## [v0.5.0](https://github.com/shambles07/count-up/releases/tag/v0.5.0) · November 30, 2026

### ✨ Added

- **Gameplay** — Animation speed slider in Settings (0.25×–2×); fast-play speed-up applies on top of it.
- **Gameplay** — Advanced settings section with a switch to turn adaptive animation speed off.

### 🎨 Changed

- **Visuals** — On/off settings are sliding toggle switches instead of On/Off labels.


<sub>🔍 [Compare with v0.4.0](https://github.com/shambles07/count-up/compare/v0.4.0...v0.5.0)</sub>


## [v0.4.0](https://github.com/shambles07/count-up/releases/tag/v0.4.0) · November 29, 2026

### ✨ Added

- **Gameplay** — Adaptive animation speed: fast play (over ~2 moves/s) speeds tile animations up to 4×.
- **Tooling** — npm package with a zero-dependency `count-up` server (`npx count-up`) and a GitHub Pages workflow.
- **Tooling** — Changelog managed with changie using custom templates.

### 🎨 Changed

- **Tooling** — README redesigned with badges, feature tour and keyboard reference.

<sub>🔍 [Compare with v0.3.0](https://github.com/shambles07/count-up/compare/v0.3.0...v0.4.0)</sub>

## [v0.3.0](https://github.com/shambles07/count-up/releases/tag/v0.3.0) · November 27, 2026

### ✨ Added

- **Visuals** — Score feedback: merges pulse the background; 128+ tiles splash colour and shake the screen.
- **3D** — Big merges kick the 3D camera, which springs back with a damped bounce.
- **Visuals** — Background studio: multi-colour palettes plus particle effects (particles, links, bubbles, stars, snow, confetti).
- **Controls** — M toggles milliseconds; the time column springs open with a bounce.

<sub>🔍 [Compare with v0.2.0](https://github.com/shambles07/count-up/compare/v0.2.0...v0.3.0)</sub>

## [v0.2.0](https://github.com/shambles07/count-up/releases/tag/v0.2.0) · November 27, 2026

### ✨ Added

- **Controls** — R resets the puzzle, C cycles colour schemes, and −/+/0 change the UI size.
- **Visuals** — Radial, linear and conic background gradients with a rotation slider.
- **3D** — 3D mode: real CSS 3D board, scores and buttons with a cursor-driven camera.
- **Controls** — Shortcuts thought bubble beside the board — hover to peek; click, ? or P to pin.
- **Visuals** — HUD indicator (normal / always / hidden) and an auto-placing UI-size dock.
- **Visuals** — Sunset colour scheme.

### 🎨 Changed

- **Visuals** — Settings reorganised into Game and Appearance sections with a corner close button.
- **Gameplay** — Move history is a one-line-per-move table with an optional milliseconds column.

### 🗑️ Removed

- **Visuals** — Separate shortcuts and move-history dialogs (replaced by the bubble and side panel).

<sub>🔍 [Compare with v0.1.0](https://github.com/shambles07/count-up/compare/v0.1.0...v0.2.0)</sub>

## [v0.1.0](https://github.com/shambles07/count-up/releases/tag/v0.1.0) · November 22, 2026

### ✨ Added

- **Gameplay** — 4×4 merge puzzle: slide tiles to combine equal numbers and reach 2048.
- **Controls** — Arrow keys, drag/swipe with live preview, and an on-screen d-pad.
- **Gameplay** — Undo (up to 100 steps), highscores by day/week/month/year, and move history.
- **Visuals** — Light and dark themes, merge animations, and a title that scatters away from the cursor.
