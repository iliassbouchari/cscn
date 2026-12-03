'use strict';
// Service worker: caches the static files so the site works offline with the last data.
// Bump VERSION (same value as window.BUILD in data.js) on every release: that is what triggers the "new version" prompt.
var VERSION = '20261203-calendar-fix';
var CACHE = 'cscn-' + VERSION;
var FILES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'events.js', 'manifest.webmanifest', 'favicon.png',
  'fonts/inter-latin.woff2', 'fonts/sora-latin.woff2', 'img/logo-cscn.webp', 'img/logo-fpsb.webp', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }));
});
self.addEventListener('message', function(e){ if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('cscn-') === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function(hit){
    return hit || fetch(r).then(function(res){
      if (res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(r, copy); }); }
      return res;
    }).catch(function(){ return caches.match('index.html'); });
  }));
});
