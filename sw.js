/* sw.js - service worker do Devocional no Lar.
   Guarda o app em cache para funcionar offline (inclusive as fontes) quando aberto por
   um servidor (Live Server / npm start / hospedagem). Em file:// o app não usa este arquivo.

   Arquivos do app: REDE PRIMEIRO. Com internet/servidor, sempre vem a versão mais nova
   (você edita, salva e o F5 já mostra). Sem conexão, usa a cópia guardada.
   Ao criar um arquivo novo em js/ ou css/, acrescente-o em SHELL abaixo. */
"use strict";

const VERSION = "devocional-v21";
const SHELL = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/core.js",
  "./js/biblioteca.js",
  "./js/hinario.js",
  "./js/devocionais.js",
  "./js/config.js",
  "./js/util.js",
  "./js/palco.js",
  "./js/dados.js",
  "./js/apresentacao.js",
  "./js/tv.js",
  "./js/painel.js",
  "./js/editores.js",
  "./js/ia.js",
  "./js/main.js",
  "./manifest.webmanifest",
  "./icon.svg"
];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const API_HOSTS = ["api.getbible.net"];

function put(req, res) {
  const copy = res.clone();
  caches
    .open(VERSION)
    .then((c) => c.put(req, copy))
    .catch(() => {});
}

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* a IA nunca vem do cache */
  if (url.origin === self.location.origin && url.pathname.startsWith("/api/")) return;
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) put(req, res);
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }

  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then((hit) => {
        const net = fetch(req)
          .then((res) => {
            put(req, res);
            return res;
          })
          .catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  if (API_HOSTS.includes(url.hostname)) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          put(req, res);
          return res;
        })
        .catch(() => caches.match(req))
    );
  }
});
