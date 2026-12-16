// Builds the static site into ./dist
//   npm run build                                  (placeholders stay as https://YOUR-DOMAIN.com)
//   SITE_URL=https://www.example.com npm run build (placeholders are replaced with your real domain)
import { cp, mkdir, rm, readdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');
const PLACEHOLDER = 'https://YOUR-DOMAIN.com';
const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '');

const exists = (p) => access(p).then(() => true, () => false);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Pages and assets. (The old standalone profile-card.html demo is intentionally not published.)
for (const entry of ['index.html', '404.html', 'about', 'case-studies', 'services', 'contact', 'assets']) {
  await cp(path.join(root, entry), path.join(out, entry), { recursive: true });
}
// Everything in /public (robots.txt, sitemap.xml, _headers, manus-routes.json ...) goes to the site root.
if (await exists(path.join(root, 'public'))) {
  await cp(path.join(root, 'public'), out, { recursive: true });
}

// Swap the placeholder domain for the real one in text files.
let remaining = 0;
const walk = async (dir) => {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) { await walk(file); continue; }
    if (!/\.(html|xml|txt|json|webmanifest)$/.test(item.name)) continue;
    const text = await readFile(file, 'utf8');
    if (!text.includes(PLACEHOLDER)) continue;
    if (siteUrl) await writeFile(file, text.replaceAll(PLACEHOLDER, siteUrl));
    else remaining += text.split(PLACEHOLDER).length - 1;
  }
};
await walk(out);

console.log(`Built static site at ${out}`);
if (!siteUrl) {
  console.warn(`\nWarning: SITE_URL is not set, so ${remaining} placeholder address(es) "${PLACEHOLDER}" are still in the build.`);
  console.warn('Before publishing run:  SITE_URL=https://your-real-domain.com npm run build\n');
}
