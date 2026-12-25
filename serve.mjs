import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const port = Number(process.env.PORT ?? 8923);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

// Live reload: pages subscribe to /__livereload (SSE); any file change under root reloads them.
// Dot-dirs (.git, .wrangler) are skipped: git creates and deletes worktree dirs there, which crashes
// Node's recursive watcher (ENOENT on scandir) and would reload the page on every commit anyway.
const RELOAD_PATH = '/__livereload';
const RELOAD_SNIPPET = Buffer.from(
  `<script>new EventSource('${RELOAD_PATH}').addEventListener('reload', () => location.reload());</script>\n`,
);
const clients = new Set();
let reloadTimer;
function scheduleReload(_event, filename) {
  if (filename?.startsWith('.')) return;
  // Editors emit several events per save; collapse them into one reload.
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => {
    for (const client of clients) client.write('event: reload\ndata: \n\n');
  }, 100);
}
fs.watch(root, scheduleReload);
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.isDirectory() && !entry.name.startsWith('.')) {
    fs.watch(path.join(root, entry.name), { recursive: true }, scheduleReload);
  }
}

function serve(target, res) {
  fs.readFile(target, (err, data) => {
    if (err) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('not found');
    }
    const ext = path.extname(target);
    res.writeHead(200, {
      'content-type': TYPES[ext] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    if (ext === '.html') res.write(data);
    res.end(ext === '.html' ? RELOAD_SNIPPET : data);
  });
}

http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url ?? '/', 'http://localhost');
    if (pathname === RELOAD_PATH) {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' });
      res.write('retry: 1000\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    let decoded;
    try {
      decoded = decodeURIComponent(pathname);
    } catch {
      res.writeHead(400, { 'content-type': 'text/plain' });
      return res.end('bad request');
    }
    const rel = path.normalize(decoded).replace(/^([/\\])+/, '');
    const file = path.join(root, rel);
    if (file !== root && !file.startsWith(root + path.sep)) {
      res.writeHead(403, { 'content-type': 'text/plain' });
      return res.end('forbidden');
    }
    fs.stat(file, (err, stat) => {
      if (err || !stat.isDirectory()) return serve(file, res);
      // Directory URLs need a trailing slash so relative asset paths resolve inside it.
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { location: pathname + '/' });
        return res.end();
      }
      serve(path.join(file, 'index.html'), res);
    });
  })
  .listen(port, '0.0.0.0', () => console.log(`static test site on http://0.0.0.0:${port}`));
