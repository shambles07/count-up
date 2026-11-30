#!/usr/bin/env node
// Serves the game locally with no dependencies:  npx @shambles07/count-up [--port 8080] [--host 127.0.0.1]
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('Usage: count-up [--port <n>] [--host <addr>]\nServes Count Up at http://<host>:<port>/ (defaults: 127.0.0.1:8080, or $PORT).');
  process.exit(0);
}
const port = Number(arg('port', process.env.PORT || 8080));
const host = arg('host', '127.0.0.1');

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(ROOT, rel);
  // Only files inside the package, and only known static types (no package.json, no dotfiles).
  if (!file.startsWith(ROOT + path.sep) || !TYPES[path.extname(file)] || rel.split('/').some((p) => p.startsWith('.'))) {
    res.writeHead(404).end('Not found'); return;
  }
  fs.readFile(file, (err, body) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)], 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : body);
  });
});

server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `Port ${port} is in use — try --port ${port + 1}` : err.message);
  process.exit(1);
});
server.listen(port, host, () => console.log(`🎮 Count Up is running at http://${host === '0.0.0.0' ? 'localhost' : host}:${port}/  (Ctrl+C to stop)`));
