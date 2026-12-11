import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
async function files(dir) {
  const found = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    found.map((e) =>
      e.isDirectory() ? files(path.join(dir, e.name)) : path.join(dir, e.name),
    ),
  );
  return nested.flat();
}
const paths = (await files("out")).filter(
  (p) => /\.(html|js|css|svg|png|webmanifest)$/.test(p) && !p.endsWith("sw.js"),
);
const hash = createHash("sha256");
for (const file of paths.sort()) hash.update(await readFile(file));
const version = hash.digest("hex").slice(0, 16);
const urls = [
  "/",
  ...paths.map((p) => "/" + path.relative("out", p).split(path.sep).join("/")),
];
const worker = `const CACHE = 'resident-demo-${version}';
const ASSETS = ${JSON.stringify(urls)};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('resident-demo-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if(event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if(event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match('/').then(response => response || Response.error())));
  } else if(ASSETS.includes(url.pathname)) {
    event.respondWith(caches.match(url.pathname).then(hit => hit || fetch(event.request)));
  }
});
`;
await writeFile("out/sw.js", worker);
console.log(`Mode hors ligne : ${urls.length} ressources, version ${version}.`);
