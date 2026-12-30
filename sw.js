/* Mechanics 37 site worker.
   One worker for the whole site: after the first visit every page, course, quiz and image is
   served from the device with no connection. The shell is stored at install; the rest of the
   content is filled in quietly in the background and, for anything the student opens first,
   the moment it is fetched. The six Vibrations recordings keep their own on-demand cache
   (saved on first full play) so the site cache never carries 60 MB of audio. */
'use strict';
const VERSION = new URL(self.location.href).searchParams.get('v') || '0';
const scope = self.registration.scope;
const SITE = 'm37:site:' + VERSION;
const SITE_PREFIX = 'm37:site:';
const AUDIO = 'm37:vibrations:offline:' + scope + ':recordings:1';
const LEGACY_SHELL_PREFIX = 'm37:vibrations:offline:' + scope + ':shell:';
const NAV_TIMEOUT = 4000;
const WARM_FREE_BYTES = 24 * 1024 * 1024;

/* The app shell: without these the site cannot even start. Everything else is warmed later. */
const SHELL = [
  'index.html', '404.html', 'manifest.json', 'css/main.css',
  'assets/css/style.css', 'js/update.js', 'js/offline.js', 'js/assets.js', 'js/state.js',
  'data/registry.js', 'js/renderers/explanations.js', 'js/course-loader.js',
  'js/renderers/home.js', 'js/app.js', 'icon.svg', 'icon-32.png', 'icon-192.png',
  'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'
];
/* Every public file except this worker, the live version probe and the recordings.
   The publisher fills this list from the publication map, so it can never drift. */
const CONTENT = ["404.html","README.md","apple-touch-icon.png","assets/css/style.css","boil-air.webp","boil-bank.webp","boil-boil.webp","boil-burnout.webp","boil-chf.webp","boil-curve-reading.webp","boil-curve.webp","boil-drop-photo.webp","boil-enhance.webp","boil-evap.webp","boil-example-plate.webp","boil-example-tilt.webp","boil-external.webp","boil-film-drop.webp","boil-flow.webp","boil-h-re-graph.webp","boil-heat-pipe.webp","boil-internal.webp","boil-lead.webp","boil-limits.webp","boil-nusselt.webp","boil-pan.webp","boil-plate.webp","boil-rig.webp","boil-rod.webp","boil-single-tube.webp","boil-subcool.webp","boil-tier.webp","boil-tilt.webp","boil-wave.webp","boil-wetted-geometries.webp","boil-wire.webp","css/main.css","data/registry.js","data/subjects/engineering-design-2.js","data/subjects/engineering-design-2/module1.js","data/subjects/engineering-design-2/module2.js","data/subjects/engineering-design-2/module3.js","data/subjects/engineering-design-2/module4.js","data/subjects/engineering-design-2/module5.js","data/subjects/engineering-design-2/reviewed.js","data/subjects/engineering-economics.js","data/subjects/engineering-economics/lectures.js","data/subjects/heat-mass-transfer/mcq-bank.js","data/subjects/heat-mass-transfer/mcq-view.css","data/subjects/heat-mass-transfer/mcq-view.js","data/subjects/matlab.js","data/subjects/matlab/module1.js","data/subjects/matlab/module2.js","data/subjects/matlab/module3.js","data/subjects/matlab/module4.js","data/subjects/matlab/module5.js","data/subjects/matlab/module6.js","data/subjects/matlab/module7.js","data/subjects/matlab/trainer-data.js","data/subjects/vibrations/catalog.js","data/subjects/vibrations/course.js","data/subjects/vibrations/lesson.css","data/subjects/vibrations/lessons/1-1.js","data/subjects/vibrations/lessons/1-2.js","data/subjects/vibrations/lessons/1-3.js","data/subjects/vibrations/lessons/1-4.js","data/subjects/vibrations/lessons/1-5.js","data/subjects/vibrations/lessons/1-6.js","data/subjects/vibrations/lessons/2-1.js","data/subjects/vibrations/lessons/2-2.js","data/subjects/vibrations/lessons/2-3.js","data/subjects/vibrations/lessons/2-4.js","data/subjects/vibrations/lessons/2-5.js","data/subjects/vibrations/lessons/2-6.js","data/subjects/vibrations/lessons/3-1.js","data/subjects/vibrations/lessons/3-2.js","data/subjects/vibrations/lessons/3-3.js","data/subjects/vibrations/lessons/3-4.js","data/subjects/vibrations/lessons/3-5.js","data/subjects/vibrations/lessons/4-1.js","data/subjects/vibrations/lessons/4-2.js","data/subjects/vibrations/lessons/4-3.js","data/subjects/vibrations/lessons/4-4.js","data/subjects/vibrations/lessons/4-5.js","data/subjects/vibrations/lessons/4-6.js","data/subjects/vibrations/lessons/5-1.js","data/subjects/vibrations/lessons/5-2.js","data/subjects/vibrations/lessons/6-1.js","data/subjects/vibrations/lessons/6-2.js","data/subjects/vibrations/lessons/6-3.js","data/subjects/vibrations/lessons/6-4.js","data/subjects/vibrations/lessons/6-5.js","data/subjects/vibrations/lessons/6-6.js","data/subjects/vibrations/lessons/6-7.js","data/subjects/vibrations/lessons/6-8.js","heat-exam-worked.html","heat-exam.html","hx2-book-cross.webp","hx2-book-fchart.webp","hx2-book-flow.webp","hx2-book-fouling.webp","hx2-book-ntu.webp","hx2-book-phase.webp","hx2-book-plate.webp","hx2-book-resistance.webp","hx2-book-shell.webp","hx2-card-compact.webp","hx2-card-counter.webp","hx2-card-double.webp","hx2-card-parallel.webp","hx2-card-phase.webp","hx2-card-plate.webp","hx2-card-spiral.svg","hx2-full-areas.webp","hx2-full-endpoints.webp","hx2-full-f-cross.webp","hx2-full-ntu-compare.webp","hx2-full-passes.webp","icon-192.png","icon-32.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","js/app.js","js/assets.js","js/course-loader.js","js/offline.js","js/renderers/cheatsheet.js","js/renderers/content.js","js/renderers/custom-tool.js","js/renderers/exam.js","js/renderers/explanations.js","js/renderers/flashcards.js","js/renderers/home.js","js/renderers/timed-exam.js","js/renderers/trainer.js","js/state.js","js/update.js","lecture-1-lesson-1.html","lecture-1-lesson-2.html","lecture-1-lesson-3.html","lecture-1-lesson-4.html","lecture-1-lesson-5.html","lecture-1-questions.html","lecture-1.html","lecture-2-lesson-1.html","lecture-2-lesson-2.html","lecture-2-lesson-3.html","lecture-2-lesson-4.html","lecture-2-lesson-5.html","lecture-2-questions.html","lecture-2.html","manifest.json","matlab.html"];
const audioPaths = new Set(['tacoma', 'spring-pendulum', 'equivalent-spring', 'dampers', 'motorcycle', 'forced-resonance']
  .map(name => 'data/subjects/vibrations/audio/ep-' + name + '.mp4'));
const inFlight = new Map();

function url(path) {
  return new URL(path + '?v=' + encodeURIComponent(VERSION), scope).href;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SITE);
    await cache.addAll(SHELL.map(path => new Request(url(path), {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith(SITE_PREFIX) && key !== SITE) || key.startsWith(LEGACY_SHELL_PREFIX)) await caches.delete(key);
    }
    await self.clients.claim();
    warm();
  })());
});

/* Background fill of the content the visitor has not opened yet. It stops on a weak or
   metered connection and on a nearly full device, and resumes from where it stopped on the
   next visit, because files already stored are skipped. */
let warming = null;
function warm() {
  if (warming) return warming;
  warming = (async () => {
    const connection = self.navigator.connection || {};
    if (self.navigator.onLine === false || connection.saveData) return;
    if (/^(slow-2g|2g|3g)$/.test(connection.effectiveType || '')) return;
    const estimate = self.navigator.storage && self.navigator.storage.estimate
      ? await self.navigator.storage.estimate().catch(() => null) : null;
    if (estimate && estimate.quota && estimate.quota - estimate.usage < WARM_FREE_BYTES) return;
    const cache = await caches.open(SITE);
    const queue = CONTENT.slice();
    let failures = 0;
    async function fill() {
      while (queue.length && failures < 3) {
        const target = url(queue.shift());
        try {
          if (await cache.match(target)) continue;
          const response = await fetch(new Request(target, {cache: 'no-cache', credentials: 'same-origin'}));
          if (response && response.status === 200 && response.type === 'basic') await cache.put(target, response.clone());
          failures = 0;
        } catch (_) { failures++; }
      }
    }
    await Promise.all([fill(), fill(), fill()]);
  })().catch(() => {}).finally(() => { warming = null; });
  return warming;
}

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'm37:warm') event.waitUntil(warm());
});

async function recording(target) {
  const cache = await caches.open(AUDIO);
  const hit = await cache.match(target);
  if (hit) return hit;
  if (!inFlight.has(target)) {
    const ongoing = (async () => {
      // Do one complete transfer at the listener's first play, never on page entry.
      const response = await fetch(target);
      if (response.status !== 200 || !/^(audio|video)\/mp4\b/i.test(response.headers.get('Content-Type') || '')) throw new Error('Recording unavailable');
      const data = await response.blob();
      if (!data.size || data.size > 25 * 1024 * 1024) throw new Error('Invalid recording size');
      try { await cache.put(target, new Response(data, {headers: {'Content-Type': 'audio/mp4'}})); } catch (_) {}
      return data;
    })().finally(() => inFlight.delete(target));
    inFlight.set(target, ongoing);
  }
  return new Response(await inFlight.get(target), {headers: {'Content-Type': 'audio/mp4'}});
}

async function play(request, target) {
  try {
    const full = await recording(target);
    const data = await full.blob();
    const headers = new Headers({'Content-Type': 'audio/mp4', 'Accept-Ranges': 'bytes'});
    const range = request.headers.get('Range');
    if (!range) { headers.set('Content-Length', String(data.size)); return new Response(data, {headers}); }
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    let start = match && match[1] ? Number(match[1]) : Math.max(0, data.size - Number(match?.[2]));
    const end = match && match[1] && match[2] ? Math.min(data.size - 1, Number(match[2])) : data.size - 1;
    if (!match || (!match[1] && !match[2]) || !Number.isSafeInteger(start) || start > end) {
      return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + data.size}});
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${data.size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(data.slice(start, end + 1, 'audio/mp4'), {status: 206, headers});
  } catch (_) { return fetch(request); }
}

/* Pages: the network decides first so a new publish is seen at once; the stored copy answers
   when there is no connection. On a slow line a stored copy is shown quickly, but a page that
   has never been stored waits for the network instead of giving up on it. */
async function page(request, path) {
  const cache = await caches.open(SITE);
  const stored = (await cache.match(request, {ignoreSearch: true}))
    || (await cache.match(url(path || 'index.html')))
    || (await cache.match(url('index.html')));
  const network = fetch(request).then(response => {
    if (response && response.status === 200 && response.type === 'basic') {
      cache.put(url(path || 'index.html'), response.clone()).catch(() => {});
    }
    return response;
  }, () => null);
  if (!stored) return (await network) || Response.error();
  const fresh = await Promise.race([
    network,
    new Promise(resolve => setTimeout(() => resolve(null), NAV_TIMEOUT))
  ]);
  return fresh || stored;
}

/* Files: stored copy first, network otherwise, and whatever comes back is kept for next time. */
async function asset(request, path) {
  const cache = await caches.open(SITE);
  const hit = await cache.match(request);
  if (hit) return hit;
  try {
    const response = await fetch(request);
    if (response && response.status === 200 && response.type === 'basic') await cache.put(request, response.clone()).catch(() => {});
    return response;
  } catch (_) {
    const stored = (await cache.match(url(path))) || (await cache.match(request, {ignoreSearch: true}));
    return stored || Response.error();
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const target = request.url;
  if (!target.startsWith(scope)) return;
  const path = new URL(target).pathname.slice(new URL(scope).pathname.length);
  if (path === 'version.json' || path === 'sw.js') return; /* live probes always go to the network */
  // A separate, stable media key keeps recordings across unrelated releases.
  if (audioPaths.has(path) && new URL(target).search === '?recording=1') {
    event.respondWith(play(request, target)); return;
  }
  if (request.mode === 'navigate') { event.respondWith(page(request, path)); return; }
  event.respondWith(asset(request, path));
});
