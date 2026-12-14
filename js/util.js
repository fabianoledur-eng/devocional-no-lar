/* ==========================================================================
   util.js — atalhos usados por todos os outros arquivos
   $ / $$ (buscar elementos), esc (texto seguro em HTML), LS (localStorage),
   toast (aviso rápido no canto da tela) e as funções de core.js/biblioteca.js.
   ========================================================================== */

/* ============ utilidades ============ */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const LS = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  }
};
const clone = (o) => JSON.parse(JSON.stringify(o));
let toastT;
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("on"), 2600);
}

/* ============ núcleo reaproveitado (core.js, biblioteca.js, hinario.js, devocionais.js) ============ */
const {
  BOOKS,
  norm,
  parseRef,
  refLabel,
  parseCP,
  nomeSecao,
  detectKey,
  normKey,
  keyOpts,
  setSongKey,
  shiftSong,
  convertCifra,
  keyParts,
  paginateSong,
  buildSongPages
} = window.DL;
const { SAMPLE, CATS, HINARIO, DEVOCIONAIS, BENCAOS } = window.DL;
const BUILTIN = [...window.DL.BUILTIN, ...HINARIO];
