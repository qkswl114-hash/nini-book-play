const CACHE = 'kids-reading-v22-public';
/* v22 final2: 표지 1장 풀확대 커버 비율 보정(가로형 표지 자연 비율) 반영 (캐시 갱신용 마커) */
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./covers/child-avatar.jpg",
  "./covers/fr-daily-en.jpg",
  "./covers/fr-docu.jpg",
  "./covers/fr-multi-en.jpg",
  "./covers/fr-think-en.jpg",
  "./covers/egg-dp1.jpg",
  "./covers/egg-dp2.jpg",
  "./covers/egg-s2.jpg",
  "./covers/egg-s3.jpg",
  "./covers/egg-zoo.jpg",
  "./covers/fr-disney.jpg",
  "./covers/fr-folk.jpg",
  "./covers/fr-life.jpg",
  "./covers/fr-multi.jpg",
  "./covers/fr-scimath.jpg",
  "./covers/fr-talk.jpg",
  "./covers/happy-sex.jpg",
  "./covers/hello-mind.jpg",
  "./covers/km-disney.jpg",
  "./covers/km-smath2a.jpg",
  "./covers/km-sread4a.jpg",
  "./covers/mfw.jpg",
  "./covers/open-know.jpg",
  "./covers/trouble-sq.jpg",
  "./covers/up-word6.jpg",
  "./covers/wj-bsj.jpg"
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
