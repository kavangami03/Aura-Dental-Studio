/**
 * Warms the image cache after a deploy: visits every page in sitemap.xml and requests each
 * optimized image (every srcset width, AVIF and WebP) once, so real visitors never wait for
 * the first-time conversion of a hero photo.
 *
 *   npm run warm:images -- https://www.auratrevosedental.com
 *   npm run warm:images -- http://localhost:3000
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const formats = ["image/avif,image/webp,*/*", "image/webp,*/*"];

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const urls = new Set();
for (const path of pages) {
  const html = await (await fetch(base + path)).text();
  for (const m of html.matchAll(/\/_next\/image\?[^\s"',]+/g))
    urls.add(m[0].replace(/&amp;/g, "&"));
}

const jobs = [...urls].flatMap((u) => formats.map((accept) => [u, accept]));
let done = 0;
let failed = 0;
const started = Date.now();
async function worker() {
  while (jobs.length) {
    const [u, accept] = jobs.shift();
    try {
      const r = await fetch(base + u, { headers: { accept } });
      await r.arrayBuffer();
      if (!r.ok) failed++;
    } catch {
      failed++;
    }
    done++;
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
console.log(
  `${pages.length} pages · ${urls.size} image sizes · ${done} requests · ${failed} failed · ${Math.round((Date.now() - started) / 1000)}s`,
);
