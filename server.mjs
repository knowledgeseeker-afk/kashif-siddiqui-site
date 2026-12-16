// Small preview server for ./dist  (run `npm run build` first, then `npm start`)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const port = Number(process.env.PORT || 3000);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

const sendNotFound = async (response, headOnly) => {
  try {
    const body = await readFile(path.join(root, '404.html'));
    response.writeHead(404, { ...securityHeaders, 'Content-Type': 'text/html; charset=utf-8' });
    response.end(headOnly ? undefined : body);
  } catch {
    response.writeHead(404, { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(headOnly ? undefined : 'Page not found');
  }
};

createServer(async (request, response) => {
  const headOnly = request.method === 'HEAD';
  if (request.method !== 'GET' && !headOnly) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end('Method not allowed');
    return;
  }

  const url = new URL(request.url || '/', 'http://localhost');
  let pathname;
  try {
    pathname = path.posix.normalize(decodeURIComponent(url.pathname));
  } catch {
    response.writeHead(400).end('Bad request'); // malformed % sequence (used to crash the server)
    return;
  }
  if (pathname.includes('\0') || pathname.includes('..')) {
    response.writeHead(400).end('Bad request');
    return;
  }

  let target = path.join(root, pathname);
  if (target !== root && !target.startsWith(root + path.sep)) {
    response.writeHead(400).end('Bad request');
    return;
  }

  try {
    const info = await stat(target);
    if (info.isDirectory()) {
      // /about -> /about/  (one canonical URL per page)
      if (!url.pathname.endsWith('/')) {
        response.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      target = path.join(target, 'index.html');
    }
    const body = await readFile(target);
    const type = mime[path.extname(target).toLowerCase()] || 'application/octet-stream';
    response.writeHead(200, {
      ...securityHeaders,
      'Content-Type': type,
      'Cache-Control': 'no-cache', // preview only: always show the latest edits
    });
    response.end(headOnly ? undefined : body);
  } catch {
    await sendNotFound(response, headOnly);
  }
}).listen(port, '0.0.0.0', () => {
  console.log(`Portfolio preview server listening on port ${port}`);
});
