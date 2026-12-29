/* Guarda a página no aparelho para abrir sem internet. Só cuida dos arquivos do app: seus dados não passam por aqui. */
var CACHE = "extrato-app-9d9d79c2";
var ARQUIVOS = ["./", "./manifest.webmanifest", "./icones/icone-192.png", "./icones/icone-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(
        ARQUIVOS.map(function (u) {
          return new Request(u, { cache: "reload" });
        })
      );
    })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches
      .keys()
      .then(function (ks) {
        /* outros apps do mesmo endereço também têm cache: apaga só os antigos deste */
        return Promise.all(
          ks
            .filter(function (k) {
              return k.indexOf("extrato-app-") === 0 && k !== CACHE;
            })
            .map(function (k) {
              return caches.delete(k);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});
self.addEventListener("message", function (e) {
  if (e.data === "ativar") self.skipWaiting();
});
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  var chave = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(
    caches.open(CACHE).then(function (c) {
      return c.match(chave, { ignoreSearch: true }).then(function (r) {
        return (
          r ||
          fetch(e.request).then(function (n) {
            if (n.ok && e.request.mode === "navigate") c.put("./", n.clone());
            return n;
          })
        );
      });
    })
  );
});
