// build.mjs — Builds ResumeCraft static + SPA production bundle into dist/
import { cpSync, existsSync, mkdirSync, rmSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname);
const SITE_DIR = join(ROOT, 'site');
const DIST_DIR = join(ROOT, 'dist');

function buildDist() {
  if (existsSync(DIST_DIR)) {
    rmSync(DIST_DIR, { recursive: true, force: true });
  }
  mkdirSync(DIST_DIR, { recursive: true });
  cpSync(SITE_DIR, DIST_DIR, { recursive: true });
  console.log('Built ResumeCraft production assets into dist/');
}

buildDist();

if (process.argv.includes('--serve')) {
  const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webmanifest': 'application/manifest+json',
    '.json': 'application/json'
  };
  const port = Number(process.env.PORT || 5173);
  const server = createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let filePath = join(DIST_DIR, cleanUrl === '/' ? 'index.html' : cleanUrl);
    if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
      filePath = join(DIST_DIR, 'index.html');
    }
    const ext = extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(readFileSync(filePath));
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`ResumeCraft SPA server listening on http://127.0.0.1:${port}`);
  });
}
