#!/usr/bin/env node
// Builds dist/count-up.html: index.html with game.js inlined, so the whole game is one file
// you can double-click, email or drop on any host.  Run: npm run build
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const { version } = require('../package.json');

const TAG = '<script src="game.js"></script>';
if (!html.includes(TAG)) throw new Error(`index.html no longer contains ${TAG}`);
if (/<\/script/i.test(js)) throw new Error('game.js contains "</script", which would end the inline block early');

const out = html.replace(TAG, () => `<script>\n// game.js (inlined by scripts/build-single.js, v${version})\n${js}</script>`);
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'count-up.html'), out);
console.log(`Wrote dist/count-up.html (${(out.length / 1024).toFixed(1)} KB, v${version})`);
