const prefix = 'mmxguide-offline-';
const version = prefix + '32';
const assets = [
  "./secret-ryu.png",
  "./secret-ken.png",
  "./secret-light.png",
  "./secret-zero.png",
  "./secret-ultimate.png",
  "./secret-black-zero.png",
  "./secret-glide.png",
  "./secret-white-axl.png",
  "./secret-gold.png",
  "./secret-x.png",
  "./secret-alia.png",
  "./secret-ultimate-x8.png",
  "./secret-pc.png",
  "./secret-colony.png",
  "./secret-saber.png",
  "./secret-metal.png",
  "./mega-man-x.svg",
  "./banner-x1.webp",
  "./banner-x2.webp",
  "./banner-x3.webp",
  "./banner-x4.webp",
  "./banner-x5.webp",
  "./banner-x6.webp",
  "./banner-x7.webp",
  "./banner-x8.webp",
  "./x3-godkarmachine-o-inary.png",
  "./x3-press-disposer.png",
  "./x3-doppler-octopus.png",
  "./x7-bulldozer-mechaniloid.png",
  "./item-heart.png",
  "./item-weapon-tank.png",
  "./item-ex-tank.png",
  "./item-fourth.png",
  "./item-kangaroo.png",
  "./item-hawk.png",
  "./item-frog.png",
  "./item-chimera.png",
  "./item-converter.png",
  "./item-generator.png",
  "./item-shield.png",
  "./item-barrier.png",
  "./item-glaive.png",
  "./item-knuckle.png",
  "./item-fan.png",
  "./item-breaker.png",
  "./item-life-bottle.png",
  "./item-weapon-bottle.png",
  "./item-coins.png",
  "./item-spring.png",
  "./x8-vile-v.png",
  "./x8-sigma.png",
  "./x8-lumine.png",
  "./x7-red.png",
  "./x7-sigma.png",
  "./x6-nightmare-mother.png",
  "./x6-high-max.png",
  "./x6-gate.png",
  "./x6-sigma.png",
  "./x5-dynamo.png",
  "./x5-shadow-devil.png",
  "./x5-rangda-bangda-w.png",
  "./x5-zero-x.png",
  "./x5-sigma.png",
  "./x4-colonel.png",
  "./x4-double.png",
  "./x4-iris.png",
  "./x4-general.png",
  "./x4-sigma.png",
  "./x3-bit.png",
  "./x3-byte.png",
  "./x3-vile-mk-2.png",
  "./x3-dr-doppler.png",
  "./x3-sigma.png",
  "./x3-kaiser-sigma.png",
  "./x2-violen.png",
  "./x2-serges.png",
  "./x2-agile.png",
  "./x2-zero.png",
  "./x2-sigma.png",
  "./x2-sigma-virus.png",
  "./x1-vile.png",
  "./x1-bospider.png",
  "./x1-rangda-bangda.png",
  "./x1-d-rex.png",
  "./x1-velguarder.png",
  "./x1-sigma-phase-1.png",
  "./x1-wolf-sigma.png",
  "./x8-optic-sunflower.png",
  "./x8-dark-mantis.png",
  "./x8-bamboo-pandamonium.png",
  "./x8-gravity-antonion.png",
  "./x8-earthrock-trilobyte.png",
  "./x8-gigabolt-man-o-war.png",
  "./x8-avalanche-yeti.png",
  "./x8-burn-rooster.png",
  "./x7-soldier-stonekong.png",
  "./x7-tornado-tonion.png",
  "./x7-splash-warfly.png",
  "./x7-flame-hyenard.png",
  "./x7-ride-boarski.png",
  "./x7-snipe-anteator.png",
  "./x7-wind-crowrang.png",
  "./x7-vanishing-gungaroo.png",

  "./x6-commander-yammark.png",
  "./x6-ground-scaravich.png",
  "./x6-blaze-heatnix.png",
  "./x6-blizzard-wolfang.png",
  "./x6-rainy-turtloid.png",
  "./x6-metal-shark-player.png",
  "./x6-shield-sheldon.png",
  "./x6-infinity-mijinion.png",

  "./x5-grizzly-slash.png",
  "./x5-duff-mcwhalen.png",
  "./x5-squid-adler.png",
  "./x5-izzy-glow.png",
  "./x5-dark-dizzy.png",
  "./x5-the-skiver.png",
  "./x5-mattrex.png",
  "./x5-axle-the-red.png",
  "./x4-web-spider.png",
  "./x4-split-mushroom.png",
  "./x4-cyber-peacock.png",
  "./x4-storm-owl.png",
  "./x4-magma-dragoon.png",
  "./x4-frost-walrus.png",
  "./x4-jet-stingray.png",
  "./x4-slash-beast.png",
  "./x3-blizzard-buffalo.png",
  "./x3-toxic-seahorse.png",
  "./x3-tunnel-rhino.png",
  "./x3-volt-catfish.png",
  "./x3-crush-crawfish.png",
  "./x3-neon-tiger.png",
  "./x3-gravity-beetle.png",
  "./x3-blast-hornet.png",
  "./x2-wire-sponge.png",
  "./x2-wheel-gator.png",
  "./x2-bubble-crab.png",
  "./x2-flame-stag.png",
  "./x2-morph-moth.png",
  "./x2-magna-centipede.png",
  "./x2-crystal-snail.png",
  "./x2-overdrive-ostrich.png",
  "./index.html",
  "./manifest.webmanifest",
  "./guide-180.png",
  "./guide-192.png",
  "./guide-512.png",
  "./chill-penguin.png",
  "./legs.png",
  "./spark-mandrill.png",
  "./sub-tank.png",
  "./armored-armadillo.png",
  "./launch-octopus.png",
  "./boomer-kuwanger.png",
  "./sting-chameleon.png",
  "./body.png",
  "./storm-eagle.png",
  "./helmet.png",
  "./flame-mammoth.png",
  "./arms.png",
  "./extra-life.png"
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
