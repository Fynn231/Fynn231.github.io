// Minimal GitHub-Pages-like static server for tests: serves <dir> under <base>, directory index.html, 404.html fallback.
// Usage: node scripts/serve-static.mjs <dir> <base> <port>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [dir = 'dist', base = '/', port = '4400'] = process.argv.slice(2);
const root = path.resolve(dir);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4', '.pdf': 'application/pdf', '.woff2': 'font/woff2' };

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (file, status = 200) => { res.writeHead(status, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res); };
  const notFound = () => send(path.join(root, '404.html'), 404);
  if (!url.startsWith(base)) return notFound();
  let file = path.join(root, url.slice(base.length));
  if (!file.startsWith(root)) return notFound();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith('/')) { res.writeHead(301, { location: url + '/' }); return res.end(); }
    file = path.join(file, 'index.html');
  }
  return fs.existsSync(file) ? send(file) : notFound();
}).listen(Number(port), '127.0.0.1', () => console.log(`serving ${root} at http://127.0.0.1:${port}${base}`));
