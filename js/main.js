/* ==========================================================================
   main.js — INICIALIZAÇÃO
   Troca entre Início e Painel, animações da página inicial e o arranque do
   app. Este é o último script carregado: aqui tudo já está definido.
   ========================================================================== */

/* ============ vistas, revelação e brilho ============ */
$("#sApresentar").onclick = () => openTV();
$("#sTelaUnica").onclick = () => toggleSingle();
function setView(v) {
  document.body.classList.toggle("v-home", v === "home");
  document.body.classList.toggle("v-app", v === "app");
  $$(".seg button[data-v]").forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  LS.set("dl_view", v);
  scrollTo(0, 0);
  setTimeout(renderAll, 30);
}
$$("[data-v]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.v)));
$("#goHome").onclick = () => setView("home");
$$("[data-tv]").forEach((b) =>
  b.addEventListener("click", () => {
    setView("app");
    openTV();
  })
);
const io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      )
    : null;
$$(".rv").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
$$(".gc").forEach((c) =>
  c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  })
);

/* ============ início ============ */
addEventListener("resize", () => {
  fit($("#pv"));
  fit($("#nx"));
  fit($("#heroPv"));
});
addEventListener("beforeunload", () => {
  if (tv && !tv.closed) tv.close();
});
fillVers();
loadVersions();
fillCulto();
renderLib();
renderDev();
rebuild();
ensureTexts();
/* ?avancado=1 abre o painel completo (modo simples é o padrão) */
if (/[?&]avancado=1/.test(location.search)) document.body.classList.remove("modo-simples");
else document.body.classList.add("modo-simples");
setView(LS.get("dl_view", "home"));
renderSaveInfo();
remindBackup();
receberCifraDoFavorito();
sincronizarCancoes();
/* PWA: só registra o service worker em http(s). Em file:// nao e suportado e o app ja vem dos arquivos locais. */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
