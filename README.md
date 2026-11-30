<div align="center">

<img src="assets/logo.svg" alt="Count Up logo" width="112" height="112">

# Count Up

**A tactile number-merging puzzle — slide, merge, and count your way up to 2048.**

[![Version](https://img.shields.io/github/package-json/v/shambles07/count-up?color=1f6f8b&label=version)](CHANGELOG.md)
[![npm](https://img.shields.io/npm/v/@shambles07/count-up?color=cb3837&logo=npm)](https://www.npmjs.com/package/@shambles07/count-up)
[![Deploy](https://img.shields.io/github/actions/workflow/status/shambles07/count-up/pages.yml?branch=main&label=pages&logo=github)](https://github.com/shambles07/count-up/actions/workflows/pages.yml)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-4aa3c2)
![No build step](https://img.shields.io/badge/build-none-9fc3d3)

[**▶ Play**](https://shambles07.github.io/count-up/) · [Features](#-features) · [Quick start](#-quick-start) · [Shortcuts](#%EF%B8%8F-keyboard-shortcuts) · [Changelog](CHANGELOG.md)

</div>

---

## ✨ Features

| | |
|---|---|
| 🎮 **Feels physical** | Drag or swipe and the tiles follow your finger; let go past the threshold to commit the move. Fast players get **adaptive animations** that speed up (to 4×) to match their pace. |
| 🧊 **Real 3D mode** | The board, scores and buttons are extruded CSS 3D solids. Your cursor steers the camera, and big merges send it flying. |
| 💥 **Scores you can feel** | Every merge pulses the background; 128+ tiles splash colour across the screen and shake it. |
| 🎨 **Background studio** | Multi-colour radial, linear and conic gradients plus particle effects (links, bubbles, stars, snow, confetti). Three colour schemes on <kbd>C</kbd>. |
| ⏱️ **Move history** | A spreadsheet-style log of every move, with millisecond timing on <kbd>M</kbd>. |
| 🪶 **Zero build** | Two files — `index.html` and `game.js`. No framework, no bundler. |

## 🚀 Quick start

```bash
# Play locally (no install)
npx @shambles07/count-up            # → http://127.0.0.1:8080
npx @shambles07/count-up --port 3000

# …or from a clone
git clone https://github.com/shambles07/count-up.git && cd count-up
npm start
```

Prefer no tooling at all? Open `index.html` in a browser — or build a **single self-contained file**:

```bash
npm run build      # → dist/count-up.html (game.js inlined; one file to share or host)
```

### Deploy

| Where | How |
|---|---|
| **GitHub Pages** | Already wired up: set *Settings → Pages → Source* to **GitHub Actions**; every push to `main` tests and deploys. |
| **Any static host** | Upload `index.html`, `game.js` and `assets/` — or just `dist/count-up.html` (Netlify, Vercel, S3, nginx…). |
| **A server** | `npx @shambles07/count-up --host 0.0.0.0 --port $PORT` |

> [!NOTE]
> Background particle effects load [tsParticles](https://particles.js.org) from jsDelivr. Offline, everything else still works.

## ⌨️ Keyboard shortcuts

| Key | Action | | Key | Action |
|---|---|---|---|---|
| <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> | Move tiles | | <kbd>C</kbd> | Cycle colour scheme |
| <kbd>U</kbd> | Undo | | <kbd>M</kbd> | Milliseconds in move times |
| <kbd>S</kbd> / <kbd>Esc</kbd> | Settings | | <kbd>−</kbd> <kbd>+</kbd> <kbd>0</kbd> | UI size smaller / larger / reset |
| <kbd>H</kbd> | Move history panel | | <kbd>?</kbd> | Pin / unpin the shortcuts bubble |
| <kbd>R</kbd> (hold) | Reset the puzzle | | <kbd>P</kbd> | Pin / unpin the hovered bubble |

## 🛠️ Development

```bash
npm test          # board-rule tests (node:test, no dependencies)
npm start         # local server
```

The game rules live in [`game.js`](game.js) (pure, DOM-free, testable under Node); everything visual is in [`index.html`](index.html).

## 🤝 Contributing

Changes are recorded with [changie](https://changie.dev) and compiled into [CHANGELOG.md](CHANGELOG.md):

```bash
changie new        # pick a kind (Added, Changed, Fixed…) and an area, write one line
npm run release    # batch unreleased changes into the next version + rebuild the changelog
```

Then bump `version` in `package.json` to match, tag the release (`git tag v0.x.y`) and `npm publish`.

<div align="center">
<sub>Made with ☕ and a lot of merging.</sub>
</div>
