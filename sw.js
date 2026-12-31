const prefix = 'mmxguide-offline-';
const version = prefix + '33';
const assets = [
  "./assets/banners/x1.webp",
  "./assets/banners/x2.webp",
  "./assets/banners/x3.webp",
  "./assets/banners/x4.webp",
  "./assets/banners/x5.webp",
  "./assets/banners/x6.webp",
  "./assets/banners/x7.webp",
  "./assets/banners/x8.webp",
  "./assets/branding/mega-man-x.svg",
  "./assets/css/guide.css",
  "./assets/icons/icon-180.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/items/arms.png",
  "./assets/items/barrier.png",
  "./assets/items/body.png",
  "./assets/items/breaker.png",
  "./assets/items/chimera.png",
  "./assets/items/coins.png",
  "./assets/items/converter.png",
  "./assets/items/ex-tank.png",
  "./assets/items/extra-life.png",
  "./assets/items/fan.png",
  "./assets/items/fourth-armor.png",
  "./assets/items/frog.png",
  "./assets/items/generator.png",
  "./assets/items/glaive.png",
  "./assets/items/hawk.png",
  "./assets/items/heart-tank.png",
  "./assets/items/helmet.png",
  "./assets/items/kangaroo.png",
  "./assets/items/knuckle.png",
  "./assets/items/legs.png",
  "./assets/items/life-bottle.png",
  "./assets/items/shield.png",
  "./assets/items/spring.png",
  "./assets/items/sub-tank.png",
  "./assets/items/weapon-bottle.png",
  "./assets/items/weapon-tank.png",
  "./assets/js/guide.js",
  "./assets/portraits/x1/armored-armadillo.png",
  "./assets/portraits/x1/boomer-kuwanger.png",
  "./assets/portraits/x1/bospider.png",
  "./assets/portraits/x1/chill-penguin.png",
  "./assets/portraits/x1/d-rex.png",
  "./assets/portraits/x1/flame-mammoth.png",
  "./assets/portraits/x1/launch-octopus.png",
  "./assets/portraits/x1/rangda-bangda.png",
  "./assets/portraits/x1/sigma-phase-1.png",
  "./assets/portraits/x1/spark-mandrill.png",
  "./assets/portraits/x1/sting-chameleon.png",
  "./assets/portraits/x1/storm-eagle.png",
  "./assets/portraits/x1/velguarder.png",
  "./assets/portraits/x1/vile.png",
  "./assets/portraits/x1/wolf-sigma.png",
  "./assets/portraits/x2/agile.png",
  "./assets/portraits/x2/bubble-crab.png",
  "./assets/portraits/x2/crystal-snail.png",
  "./assets/portraits/x2/flame-stag.png",
  "./assets/portraits/x2/magna-centipede.png",
  "./assets/portraits/x2/morph-moth.png",
  "./assets/portraits/x2/overdrive-ostrich.png",
  "./assets/portraits/x2/serges.png",
  "./assets/portraits/x2/sigma-virus.png",
  "./assets/portraits/x2/sigma.png",
  "./assets/portraits/x2/violen.png",
  "./assets/portraits/x2/wheel-gator.png",
  "./assets/portraits/x2/wire-sponge.png",
  "./assets/portraits/x2/zero.png",
  "./assets/portraits/x3/bit.png",
  "./assets/portraits/x3/blast-hornet.png",
  "./assets/portraits/x3/blizzard-buffalo.png",
  "./assets/portraits/x3/byte.png",
  "./assets/portraits/x3/crush-crawfish.png",
  "./assets/portraits/x3/doppler-octopus.png",
  "./assets/portraits/x3/dr-doppler.png",
  "./assets/portraits/x3/godkarmachine-o-inary.png",
  "./assets/portraits/x3/gravity-beetle.png",
  "./assets/portraits/x3/kaiser-sigma.png",
  "./assets/portraits/x3/neon-tiger.png",
  "./assets/portraits/x3/press-disposer.png",
  "./assets/portraits/x3/sigma.png",
  "./assets/portraits/x3/toxic-seahorse.png",
  "./assets/portraits/x3/tunnel-rhino.png",
  "./assets/portraits/x3/vile-mk-2.png",
  "./assets/portraits/x3/volt-catfish.png",
  "./assets/portraits/x4/colonel.png",
  "./assets/portraits/x4/cyber-peacock.png",
  "./assets/portraits/x4/double.png",
  "./assets/portraits/x4/frost-walrus.png",
  "./assets/portraits/x4/general.png",
  "./assets/portraits/x4/iris.png",
  "./assets/portraits/x4/jet-stingray.png",
  "./assets/portraits/x4/magma-dragoon.png",
  "./assets/portraits/x4/sigma.png",
  "./assets/portraits/x4/slash-beast.png",
  "./assets/portraits/x4/split-mushroom.png",
  "./assets/portraits/x4/storm-owl.png",
  "./assets/portraits/x4/web-spider.png",
  "./assets/portraits/x5/axle-the-red.png",
  "./assets/portraits/x5/dark-dizzy.png",
  "./assets/portraits/x5/duff-mcwhalen.png",
  "./assets/portraits/x5/dynamo.png",
  "./assets/portraits/x5/grizzly-slash.png",
  "./assets/portraits/x5/izzy-glow.png",
  "./assets/portraits/x5/mattrex.png",
  "./assets/portraits/x5/rangda-bangda-w.png",
  "./assets/portraits/x5/shadow-devil.png",
  "./assets/portraits/x5/sigma.png",
  "./assets/portraits/x5/squid-adler.png",
  "./assets/portraits/x5/the-skiver.png",
  "./assets/portraits/x5/zero-x.png",
  "./assets/portraits/x6/blaze-heatnix.png",
  "./assets/portraits/x6/blizzard-wolfang.png",
  "./assets/portraits/x6/commander-yammark.png",
  "./assets/portraits/x6/gate.png",
  "./assets/portraits/x6/ground-scaravich.png",
  "./assets/portraits/x6/high-max.png",
  "./assets/portraits/x6/infinity-mijinion.png",
  "./assets/portraits/x6/metal-shark-player.png",
  "./assets/portraits/x6/nightmare-mother.png",
  "./assets/portraits/x6/rainy-turtloid.png",
  "./assets/portraits/x6/shield-sheldon.png",
  "./assets/portraits/x6/sigma.png",
  "./assets/portraits/x7/bulldozer-mechaniloid.png",
  "./assets/portraits/x7/flame-hyenard.png",
  "./assets/portraits/x7/red.png",
  "./assets/portraits/x7/ride-boarski.png",
  "./assets/portraits/x7/sigma.png",
  "./assets/portraits/x7/snipe-anteator.png",
  "./assets/portraits/x7/soldier-stonekong.png",
  "./assets/portraits/x7/splash-warfly.png",
  "./assets/portraits/x7/tornado-tonion.png",
  "./assets/portraits/x7/vanishing-gungaroo.png",
  "./assets/portraits/x7/wind-crowrang.png",
  "./assets/portraits/x8/avalanche-yeti.png",
  "./assets/portraits/x8/bamboo-pandamonium.png",
  "./assets/portraits/x8/burn-rooster.png",
  "./assets/portraits/x8/dark-mantis.png",
  "./assets/portraits/x8/earthrock-trilobyte.png",
  "./assets/portraits/x8/gigabolt-man-o-war.png",
  "./assets/portraits/x8/gravity-antonion.png",
  "./assets/portraits/x8/lumine.png",
  "./assets/portraits/x8/optic-sunflower.png",
  "./assets/portraits/x8/sigma.png",
  "./assets/portraits/x8/vile-v.png",
  "./assets/secrets/alia.png",
  "./assets/secrets/black-zero.png",
  "./assets/secrets/dr-light.png",
  "./assets/secrets/eurasia-colony.png",
  "./assets/secrets/glide-armor.png",
  "./assets/secrets/gold-armor.png",
  "./assets/secrets/ken.png",
  "./assets/secrets/mega-man-x.png",
  "./assets/secrets/pc-release.png",
  "./assets/secrets/rare-metal.png",
  "./assets/secrets/ryu.png",
  "./assets/secrets/ultimate-armor-x8.png",
  "./assets/secrets/ultimate-armor.png",
  "./assets/secrets/white-axl.png",
  "./assets/secrets/z-saber.png",
  "./assets/secrets/zero.png",
  "./index.html",
  "./manifest.webmanifest"
];
const absolute = path => new URL(path,self.registration.scope).href;
const paths = new Set(assets.map(absolute));
const home = absolute('./index.html');

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    // Reuse fresh HTTP responses on first install. Refresh every file on upgrades.
    const policy = self.registration.active ? 'reload' : 'default';
    await cache.addAll(assets.map(path => new Request(absolute(path), {cache:policy})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function loadGuide(request, key) {
  const cache = await caches.open(version);
  // Each release installs a full set before activation. Explicit refreshes
  // and versioned links still check the server, with the saved copy as fallback.
  if (request.cache !== 'reload' && request.cache !== 'no-cache' && !new URL(request.url).searchParams.has('v')) {
    const hit = await cache.match(key);
    if (hit) return hit;
  }
  try {
    const response = await fetch(request);
    if (response.ok && !response.redirected) {
      try { await cache.put(key, response.clone()); } catch (_) {}
      return response;
    }
    return await cache.match(key) || response;
  } catch (error) {
    const saved = await cache.match(key);
    if (saved) return saved;
    throw error;
  }
}
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  url.search = '';
  url.hash = '';
  const key = url.href === absolute('./') ? home : url.href;
  if (paths.has(key)) event.respondWith(loadGuide(req, key));
});
