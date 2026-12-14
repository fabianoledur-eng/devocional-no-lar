/* ==========================================================================
   apresentacao.js — CONDUZIR O CULTO
   Estado da apresentação (S), montagem dos slides a partir do roteiro,
   navegação, destaques, apontador, botões da barra e teclado.
   ========================================================================== */

/* ============ estado da apresentação ============ */
const S = {
  deck: [],
  i: 0,
  live: null,
  li: 0,
  black: false,
  dim: false,
  /* cifras: lembradas neste navegador; na TV vêm ligadas por padrão */
  chTV: LS.get("dl_chTV", true),
  chPC: LS.get("dl_chPC", true),
  user: 1,
  overlay: null,
  ptr: false,
  hl: {},
  /* exposição: quantos tópicos/ligações já apareceram em cada slide */
  rv: {},
  theme: TEMAS[LS.get("dl_theme", TEMA_PADRAO)] ? LS.get("dl_theme", TEMA_PADRAO) : TEMA_PADRAO
};
// eslint-disable-next-line prefer-const -- reatribuída em tv.js (openTV)
let tv = null;
const cur = () => (S.live ? S.live[S.li] : S.deck[S.i]);
const nextSlide = () => (S.live ? S.live[S.li + 1] || S.deck[S.i] : S.deck[S.i + 1]);
const key = () => (S.live ? "live" + S.li : "d" + S.i);
const hl = () => S.hl[key()] || (S.hl[key()] = { k: [], ph: [] });
/* quantos itens do slide atual já estão na tela (slide sem revelação = undefined) */
const rvNow = () => {
  const tot = revealTotal(cur());
  if (!tot) return undefined;
  const r = S.rv[key()];
  return typeof r === "number" ? Math.min(r, tot) : 0;
};

function chunkVerses(vs, max = TEXTO_MAX_POR_SLIDE) {
  const out = [];
  let c = [],
    len = 0;
  vs.forEach((v) => {
    if (c.length && len + v.t.length > max) {
      out.push(c);
      c = [];
      len = 0;
    }
    c.push(v);
    len += v.t.length;
  });
  if (c.length) out.push(c);
  return out;
}
function bibleSlides(label, ver, verses, err) {
  if (!verses) return [{ kind: "biblia", label, ver: verName(ver), pending: true, err }];
  const ch = chunkVerses(verses);
  return ch.map((v, k) => ({ kind: "biblia", label, ver: verName(ver) + (ch.length > 1 ? ` · ${k + 1}/${ch.length}` : ""), verses: v }));
}
function itemSlides(it, sec) {
  const ver = it.ver || C.versao;
  if (it.tipo === "biblia") return bibleSlides(it.label || it.ref, ver, it.verses, it.err);
  if (it.tipo === "cancao") {
    /* Opção 1: 1 seção única por tela (Intro, Verso 1, Refrão, Ponte...) + botões rápidos para pular/repetir */
    const secoes = buildSongPages(parseCP(it.cp), 10);
    return secoes.map((p) => ({
      kind: "cancao",
      titulo: it.titulo,
      tom: it.tom,
      label: p.label,
      pagina: p.pagina,
      paginas: p.paginas,
      stanzas: p.stanzas,
      lines: p.stanzas.flatMap((x) => x.lines)
    }));
  }
  if (it.tipo === "expo") {
    const base = {
      kind: "expo",
      sec,
      titulo: it.titulo,
      img: it.img || "",
      anim: it.anim || "subir",
      revelar: it.revelar !== false
    };
    const topicos = String(it.topicos || "")
      .split("\n")
      .filter((t) => t.trim());
    /* ligações com texto longo não cabem todas num slide com letra legível:
       vão para slides seguintes, no máximo ~LIGACOES_MAX letras de versículo por slide */
    const LIGACOES_MAX = 380;
    const tam = (r) => (r.verses ? r.verses.map((v) => v.t).join(" ").length : 60);
    /* uma ligação comprida (ex.: um capítulo inteiro) vira pedaços com a faixa de versículos
       no rótulo; no máximo 3 pedaços — o resto fica para ler na Bíblia */
    const refs = [];
    (it.refs || []).forEach((r) => {
      if (!r.verses || tam(r) <= LIGACOES_MAX) return refs.push(r);
      const partes = chunkVerses(r.verses, LIGACOES_MAX);
      const base = String(r.label || r.ref).replace(/[:.]\s*\d.*$/, "");
      partes.slice(0, 3).forEach((vs, k, arr) => {
        const a = vs[0].n,
          b = vs[vs.length - 1].n;
        const corta = k === arr.length - 1 && partes.length > 3;
        refs.push({ ...r, label: `${base}:${a}${b !== a ? "-" + b : ""}${corta ? " (continua na Bíblia)" : ""}`, verses: vs });
      });
    });
    const grupos = [];
    let g = [],
      soma = topicos.join(" ").length * 0.8;
    refs.forEach((r) => {
      if (g.length && soma + tam(r) > LIGACOES_MAX) {
        grupos.push(g);
        g = [];
        soma = 0;
      }
      g.push(r);
      soma += tam(r);
    });
    if (g.length || !grupos.length) grupos.push(g);
    return grupos.map((refs, k) => ({
      ...base,
      titulo: it.titulo + (grupos.length > 1 && k > 0 ? ` (${k + 1}/${grupos.length})` : ""),
      topicos: k === 0 ? topicos : [],
      refs
    }));
  }
  if (it.tipo === "mapa")
    return [
      {
        kind: "mapa",
        sec,
        label: it.label || it.ref || "",
        texto: it.verses ? it.verses.map((v) => v.t).join(" ") : "",
        revelar: it.revelar !== false,
        ramos: (it.ramos || []).slice(0, 6).map((r) => ({
          titulo: String(r.titulo || ""),
          explicacao: String(r.explicacao || ""),
          refs: (r.refs || []).slice(0, 2).map((x) => ({ ref: String(x.ref || ""), ligacao: String(x.ligacao || "") }))
        }))
      }
    ];
  const rawBlocks = String(it.corpo || "")
    .split(/\n\s*\n/)
    .map((b) => b.split("\n").filter((l) => l.trim()))
    .filter((b) => b.length);
  /* divide blocos de texto muito longos (> ~420 letras) em slides seguintes para manter a fonte padronizada */
  const blocks = [];
  rawBlocks.forEach((b) => {
    const joined = b.join("\n");
    if (joined.length <= 420) {
      blocks.push(b);
      return;
    }
    const frases = b.flatMap((l) => l.match(/[^.!?;]+[.!?;]*["”]?\s*/g) || [l]);
    let cur = "";
    frases.forEach((f) => {
      if (cur && (cur + f).length > 420) {
        blocks.push([cur.trim()]);
        cur = "";
      }
      cur += f;
    });
    if (cur.trim()) blocks.push([cur.trim()]);
  });
  return (blocks.length ? blocks : [[]]).map((b, k, arr) => ({
    kind: "texto",
    sec,
    titulo: it.titulo + (arr.length > 1 ? ` (${k + 1}/${arr.length})` : ""),
    linhas: b
  }));
}
function buildDeck() {
  const d = [
    {
      kind: "capa",
      kick: new Date(C.data + "T12:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }),
      titulo: C.titulo,
      sub: C.tema,
      at: { si: -1, ii: -1 },
      brand: true
    }
  ];
  C.secoes.forEach((sec, si) => {
    d.push({ kind: "capa", kick: `${si + 1}. Momento`, titulo: sec.titulo, sub: sec.desc, at: { si, ii: -1 } });
    sec.itens.forEach((it, ii) =>
      itemSlides(it, sec.titulo).forEach((s, k) => {
        s.at = { si, ii, k };
        d.push(s);
      })
    );
  });
  return d;
}
function rebuild() {
  S.deck = buildDeck();
  S.i = Math.min(S.i, S.deck.length - 1);
  renderRoteiro();
  renderAll();
}

/* ============ carregamento dos textos bíblicos ============ */
const pending = new Set();
async function loadVerses(obj, ref, ver) {
  if (pending.has(obj)) return;
  pending.add(obj);
  try {
    const r = await getPassage(ref, ver);
    obj.verses = r.verses;
    obj.label = r.label;
    delete obj.err;
  } catch (e) {
    obj.err = e.message;
  } finally {
    pending.delete(obj);
    save();
    rebuild();
  }
}
function ensureTexts() {
  C.secoes.forEach((s) =>
    s.itens.forEach((it) => {
      const ver = it.ver || C.versao;
      if ((it.tipo === "biblia" || it.tipo === "mapa") && it.ref && !it.verses && !it.err) loadVerses(it, it.ref, ver);
      if (it.tipo === "expo")
        (it.refs || []).forEach((r) => {
          if (!r.verses && !r.err) loadVerses(r, r.ref, ver);
        });
    })
  );
}
const tvFrame = () => (tv && !tv.closed ? tv.document.getElementById("frame") : null);
let animateNext = false;
/* true logo depois de um clique que revelou um tópico/ligação: só esse item anima */
let revealAnim = false;
function renderAll() {
  if (animateNext) {
    animateNext = false;
    const alvo = [$("#pv"), $("#sg"), tvFrame()];
    alvo.forEach((f) => f && f.classList.add("anim"));
    setTimeout(() => alvo.forEach((f) => f && f.classList.remove("anim")), 500);
  }
  const rv = rvNow(),
    nw = revealAnim;
  revealAnim = false;
  renderInto($("#pv"), { live: true, chords: S.chPC, rv, nw, peek: true });
  /* “próximo”: o mesmo slide com mais um item, ou o slide seguinte já com tudo escondido */
  if (rv !== undefined && rv < revealTotal(cur())) renderInto($("#nx"), { slide: cur(), chords: S.chPC, rv: rv + 1, peek: true });
  else renderInto($("#nx"), { slide: nextSlide() || null, chords: S.chPC, rv: 0, peek: true });
  if ($("#single").classList.contains("on")) renderInto($("#sg"), { live: true, chords: S.chTV, rv, nw });
  const tf = tvFrame();
  if (tf) renderInto(tf, { live: true, chords: S.chTV, rv, nw });
  $("#tvState").textContent = tf ? "TV: conectada" : "TV: não conectada";
  $("#tvState").dataset.on = !!tf;
  if (document.body.classList.contains("v-home")) renderInto($("#heroPv"), { live: true, chords: S.chTV, rv, nw });
  $("#liveTag").classList.toggle("show", !!S.live);
  $("#bBlack").classList.toggle("on", S.black);
  $("#bDim").classList.toggle("on", S.dim);
  $("#bPtr").classList.toggle("on", S.ptr);
  $("#bChTV").classList.toggle("on", S.chTV);
  $("#bChPC").classList.toggle("on", S.chPC);
  $("#pv").classList.toggle("pointer", S.ptr);
  $("#hTema").textContent = C.tema || "";
  const sg = curSong();
  $("#tomGrp").style.display = sg ? "flex" : "none";
  if (sg) {
    const k = normKey(sg.tom) || detectKey(sg.cp);
    if ($("#tSel").dataset.k !== k) {
      $("#tSel").innerHTML = keyOpts(k);
      $("#tSel").dataset.k = k;
    }
    $("#tOrig").textContent = sg.tomOrig && sg.tomOrig !== k ? "original: " + sg.tomOrig : "";
  }
  renderStrip();
  renderSongNav();
  markRoteiro();
  renderJesusRefs();
  renderViolao();
}

/* ============ barra rápida de seções do cântico (1-9 e clique) ============ */
function songSectionSlides() {
  const s = cur();
  if (!s || s.kind !== "cancao") return [];
  if (S.live) {
    return S.live.map((x, idx) => ({ idx, label: x.label || `Parte ${idx + 1}`, active: idx === S.li, live: true }));
  }
  if (!s.at) return [];
  const out = [];
  S.deck.forEach((x, idx) => {
    if (x.kind === "cancao" && x.at && x.at.si === s.at.si && x.at.ii === s.at.ii) {
      out.push({ idx, label: x.label || `Parte ${out.length + 1}`, active: idx === S.i, live: false });
    }
  });
  return out;
}
function jumpSongSection(item) {
  if (!item) return;
  animateNext = true;
  if (item.live) {
    S.li = item.idx;
    renderAll();
  } else {
    go(item.idx);
  }
}
function renderSongNav() {
  const secs = songSectionSlides();
  const show = secs.length > 1;
  const html = show
    ? secs
        .map(
          (x, n) =>
            `<button type="button" class="${x.active ? "on" : ""}" data-sidx="${x.idx}" data-live="${x.live ? 1 : 0}" title="Tecla ${n < 9 ? n + 1 : ""}">${n < 9 ? `<kbd>${n + 1}</kbd>` : ""}${esc(x.label)}</button>`
        )
        .join("")
    : "";
  ["#pvNav", "#sgNav"].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    el.classList.toggle("on", show);
    el.innerHTML = html;
  });
}
["#pvNav", "#sgNav"].forEach((sel) => {
  const el = $(sel);
  if (!el) return;
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-sidx]");
    if (!b) return;
    e.stopPropagation();
    jumpSongSection({ idx: +b.dataset.sidx, live: b.dataset.live === "1" });
  });
});

/* ============ acordes no violão (só no notebook, ao lado da prévia) ============ */
/* casas da corda grave (Mi) até a aguda (mi); -1 = não tocar */
const VIOLAO_ABERTOS = {
  C: [-1, 3, 2, 0, 1, 0],
  C7: [-1, 3, 2, 3, 1, 0],
  Cmaj7: [-1, 3, 2, 0, 0, 0],
  Cadd9: [-1, 3, 2, 0, 3, 0],
  Csus4: [-1, 3, 3, 0, 1, 1],
  D: [-1, -1, 0, 2, 3, 2],
  Dm: [-1, -1, 0, 2, 3, 1],
  D7: [-1, -1, 0, 2, 1, 2],
  Dm7: [-1, -1, 0, 2, 1, 1],
  Dmaj7: [-1, -1, 0, 2, 2, 2],
  Dsus4: [-1, -1, 0, 2, 3, 3],
  Dadd9: [-1, -1, 0, 2, 3, 0],
  E: [0, 2, 2, 1, 0, 0],
  Em: [0, 2, 2, 0, 0, 0],
  E7: [0, 2, 0, 1, 0, 0],
  Em7: [0, 2, 0, 0, 0, 0],
  Esus4: [0, 2, 2, 2, 0, 0],
  Emaj7: [0, 2, 1, 1, 0, 0],
  F: [1, 3, 3, 2, 1, 1],
  Fmaj7: [-1, -1, 3, 2, 1, 0],
  G: [3, 2, 0, 0, 0, 3],
  G7: [3, 2, 0, 0, 0, 1],
  Gsus4: [3, 3, 0, 0, 1, 3],
  Gadd9: [3, 0, 0, 2, 0, 3],
  Gmaj7: [3, 2, 0, 0, 0, 2],
  A: [-1, 0, 2, 2, 2, 0],
  Am: [-1, 0, 2, 2, 1, 0],
  A7: [-1, 0, 2, 0, 2, 0],
  Am7: [-1, 0, 2, 0, 1, 0],
  Amaj7: [-1, 0, 2, 1, 2, 0],
  Asus4: [-1, 0, 2, 2, 3, 0],
  Aadd9: [-1, 0, 2, 2, 0, 0],
  B7: [-1, 2, 1, 2, 0, 2]
};
const FORMA_E = {
  "": [0, 2, 2, 1, 0, 0],
  m: [0, 2, 2, 0, 0, 0],
  7: [0, 2, 0, 1, 0, 0],
  m7: [0, 2, 0, 0, 0, 0],
  maj7: [0, 2, 1, 1, 0, 0],
  sus4: [0, 2, 2, 2, 0, 0]
};
const FORMA_A = {
  "": [-1, 0, 2, 2, 2, 0],
  m: [-1, 0, 2, 2, 1, 0],
  7: [-1, 0, 2, 0, 2, 0],
  m7: [-1, 0, 2, 0, 1, 0],
  maj7: [-1, 0, 2, 1, 2, 0],
  sus4: [-1, 0, 2, 2, 3, 0],
  add9: [-1, 0, 2, 2, 0, 0],
  6: [-1, 0, 2, 2, 2, 2],
  dim: [-1, 0, 1, 2, 1, -1],
  m7b5: [-1, 0, 1, 0, 1, -1]
};
const NOTAS_VIOLAO = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11
};
/* "C4" (como se escreve no Brasil) = Csus4; "C9" = Cadd9; "C7M" = Cmaj7 */
function qualidadeAcorde(q) {
  q = String(q || "").replace(/[()]/g, "");
  if (/^(m7b5|m7\(b5\)|ø)/.test(q)) return "m7b5";
  if (/^(°|º|dim)/.test(q)) return "dim";
  const menor = /^m(?!aj)/.test(q);
  const r = menor ? q.slice(1) : q;
  if (/^(7M|maj7|7\+|Δ)/.test(r)) return menor ? "m7" : "maj7";
  if (/^7/.test(r)) return menor ? "m7" : "7";
  if (menor) return "m";
  if (/^(4|sus4|sus)/.test(r)) return "sus4";
  if (/^(9|add9|2|sus2)/.test(r)) return "add9";
  if (/^6/.test(r)) return "6";
  return "";
}
function formaViolao(nome) {
  const m = String(nome || "").match(/^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/);
  if (!m || NOTAS_VIOLAO[m[1]] === undefined) return null;
  const q = qualidadeAcorde(m[2]);
  const aberto = VIOLAO_ABERTOS[m[1] + (q === "add9" ? "add9" : q)];
  if (aberto) return aberto;
  const raiz = NOTAS_VIOLAO[m[1]];
  const opc = [];
  if (FORMA_E[q]) opc.push({ casa: (raiz - 4 + 12) % 12 || 12, f: FORMA_E[q] });
  if (FORMA_A[q]) opc.push({ casa: (raiz - 9 + 12) % 12 || 12, f: FORMA_A[q] });
  if (!opc.length) opc.push({ casa: (raiz - 9 + 12) % 12 || 12, f: FORMA_A[""] });
  const o = opc.sort((a, b) => a.casa - b.casa)[0];
  return o.f.map((x) => (x < 0 ? -1 : x + o.casa));
}
function diagramaViolao(nome) {
  const f = formaViolao(nome);
  if (!f) return "";
  const tocadas = f.filter((x) => x > 0),
    min = tocadas.length ? Math.min(...tocadas) : 1,
    base = Math.max(...f) > 4 ? min : 1;
  const X = (i) => 10 + i * 11,
    Y = (c) => 22 + (c - base + 0.5) * 13;
  let svg = `<svg viewBox="0 0 76 96" aria-label="${esc(nome)}"><text x="38" y="11" text-anchor="middle" class="vn">${esc(nome)}</text>`;
  for (let i = 0; i < 6; i++) svg += `<line x1="${X(i)}" y1="22" x2="${X(i)}" y2="87" class="vc"/>`;
  for (let c = 0; c <= 5; c++)
    svg += `<line x1="10" y1="${22 + c * 13}" x2="65" y2="${22 + c * 13}" class="vc${c === 0 && base === 1 ? " pe" : ""}"/>`;
  if (base > 1) svg += `<text x="3" y="${Y(base) + 4}" class="vb" text-anchor="middle">${base}</text>`;
  /* pestana: a casa mais baixa presa da primeira corda tocada até a última */
  const prim = f.findIndex((x) => x >= 0);
  if (min > 0 && f[prim] === min && f[5] === min)
    svg += `<rect x="${X(prim) - 4}" y="${Y(min) - 4}" width="${X(5) - X(prim) + 8}" height="8" rx="4" class="vd"/>`;
  f.forEach((x, i) => {
    if (x < 0) svg += `<text x="${X(i)}" y="20" text-anchor="middle" class="vx">×</text>`;
    else if (x === 0) svg += `<circle cx="${X(i)}" cy="16" r="3" class="vo"/>`;
    else svg += `<circle cx="${X(i)}" cy="${Y(x)}" r="4.2" class="vd"/>`;
  });
  return svg + "</svg>";
}
function renderViolao() {
  const el = $("#violao");
  if (!el) return;
  const s = cur();
  if (!S.chPC || !s || s.kind !== "cancao") {
    el.innerHTML = "";
    return;
  }
  const acordes = [];
  (s.lines || []).forEach((l) => l.forEach((seg) => seg.ch && !acordes.includes(seg.ch) && acordes.push(seg.ch)));
  el.innerHTML = acordes.length
    ? `<div class="lbl" style="margin-bottom:4px">Acordes no violão</div><div class="vgr">${acordes.map(diagramaViolao).join("")}</div>`
    : "";
}
/* ============ navegação ============ */
/* ao chegar num slide de exposição: andando para a frente começa só com o título;
   voltando, já aparece tudo */
function entrou(frente) {
  const tot = revealTotal(cur());
  if (tot) S.rv[key()] = frente ? 0 : tot;
}
function go(i) {
  if (i < 0 || i >= S.deck.length) return;
  S.live = null;
  S.i = i;
  S.overlay = null;
  entrou(true);
  animateNext = true;
  renderAll();
}
/* revela o próximo tópico/ligação; devolve false quando já está tudo na tela */
function revealStep(n) {
  const tot = revealTotal(cur());
  if (!tot) return false;
  const r = rvNow(),
    alvo = r + n;
  if (alvo < 0 || alvo > tot) return false;
  S.rv[key()] = alvo;
  S.overlay = null;
  revealAnim = n > 0;
  renderAll();
  return true;
}
function next() {
  if (revealStep(1)) return;
  S.overlay = null;
  if (S.live) {
    if (S.li < S.live.length - 1) S.li++;
    else S.live = null;
  } else if (S.i < S.deck.length - 1) S.i++;
  entrou(true);
  animateNext = true;
  renderAll();
}
function prev() {
  if (revealStep(-1)) return;
  S.overlay = null;
  if (S.live) {
    if (S.li > 0) S.li--;
    else S.live = null;
  } else if (S.i > 0) S.i--;
  entrou(false);
  animateNext = true;
  renderAll();
}
function projectLive(slides, src) {
  if (!slides || !slides.length) return;
  S.live = slides;
  S.li = 0;
  S.liveItem = src || null;
  S.overlay = null;
  entrou(true);
  animateNext = true;
  renderAll();
}
function curSong() {
  if (S.live) return S.liveItem || null;
  const s = S.deck[S.i];
  if (s && s.kind === "cancao" && s.at) {
    const sec = C.secoes[s.at.si];
    return (sec && sec.itens[s.at.ii]) || null;
  }
  return null;
}
function applySongKey(fn) {
  const it = curSong();
  if (!it) return;
  fn(it);
  if (S.live) {
    S.live = itemSlides(it);
    S.li = Math.min(S.li, S.live.length - 1);
    renderAll();
  } else {
    const i = S.i;
    save();
    rebuild();
    S.i = i;
    renderAll();
  }
  toast("Tom: " + it.tom);
}
function showOverlay(label, verses, j) {
  S.overlay = { label, text: verses.map((v) => v.t).join(" "), j };
  renderAll();
}
/* ============ destaques e apontador na prévia ============ */
let suppress = false;
const pv = $("#pv");
pv.addEventListener("mouseup", (e) => {
  if (S.ptr || e.detail > 1) return;
  const sel = getSelection(),
    t = sel.toString().replace(/\s+/g, " ").trim();
  if (t.length >= 2 && pv.contains(sel.anchorNode)) {
    hl().ph.push(t);
    sel.removeAllRanges();
    suppress = true;
    renderAll();
  }
});
pv.addEventListener("click", (e) => {
  if (suppress) {
    suppress = false;
    return;
  }
  if (S.ptr || e.detail > 1) return;
  /* clicar num item ainda escondido (apagado na prévia) faz ele aparecer na TV */
  const oc = e.target.closest("[data-st].oc");
  if (oc) {
    S.rv[key()] = +oc.dataset.st + 1;
    revealAnim = true;
    renderAll();
    return;
  }
  const el = e.target.closest("[data-k]");
  if (!el) return;
  const h = hl(),
    k = el.dataset.k,
    i = h.k.indexOf(k);
  i < 0 ? h.k.push(k) : h.k.splice(i, 1);
  renderAll();
});
pv.addEventListener("dblclick", (e) => {
  const rc = e.target.closest(".rc");
  const s = cur();
  if (!rc || rc.classList.contains("oc") || !s || s.kind !== "expo") return;
  getSelection().removeAllRanges();
  const h = hl(),
    i = h.k.indexOf(rc.dataset.k);
  if (i >= 0) h.k.splice(i, 1);
  const r = s.refs[+rc.dataset.r];
  if (r && r.verses) showOverlay(r.label || r.ref, r.verses, r.j);
  else renderAll();
});
function setDot(x, y) {
  [pv, $("#sg"), tvFrame()].forEach((f) => {
    if (!f) return;
    const d = f.querySelector(".dot");
    if (!d) return;
    if (x == null) {
      d.style.display = "none";
      return;
    }
    d.style.display = "block";
    d.style.left = x * 100 + "%";
    d.style.top = y * 100 + "%";
  });
}
pv.addEventListener("mousemove", (e) => {
  if (!S.ptr) return;
  const r = pv.getBoundingClientRect();
  setDot((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
});
pv.addEventListener("mouseleave", () => setDot(null));
/* ============ botões e teclado ============ */
$("#bNext").onclick = next;
$("#bPrev").onclick = prev;
$("#tDn").onclick = () => applySongKey((it) => shiftSong(it, -1));
$("#tUp").onclick = () => applySongKey((it) => shiftSong(it, 1));
$("#tSel").onchange = (e) => applySongKey((it) => setSongKey(it, e.target.value));
const tg = (k) => {
  S[k] = !S[k];
  if (k === "chTV" || k === "chPC") LS.set("dl_" + k, S[k]);
  renderAll();
};
$("#bBlack").onclick = () => tg("black");
$("#bDim").onclick = () => tg("dim");
$("#bClear").onclick = () => {
  delete S.hl[key()];
  S.dim = false;
  renderAll();
};
$("#bPtr").onclick = () => {
  tg("ptr");
  if (!S.ptr) setDot(null);
};
$("#bChTV").onclick = () => tg("chTV");
$("#bChPC").onclick = () => tg("chPC");
$("#bFp").onclick = () => {
  S.user = Math.min(1.8, +(S.user + 0.1).toFixed(2));
  renderAll();
};
$("#bFm").onclick = () => {
  S.user = Math.max(0.6, +(S.user - 0.1).toFixed(2));
  renderAll();
};
$("#theme").innerHTML = Object.entries(TEMAS)
  .map(([id, nome]) => `<option value="${esc(id)}">Fundo: ${esc(nome)}</option>`)
  .join("");
$("#theme").value = S.theme;
$("#theme").onchange = (e) => {
  S.theme = e.target.value;
  LS.set("dl_theme", S.theme);
  /* escolher o fundo Crianças liga o modo Crianças; qualquer outro, o modo Adultos */
  if (S.theme !== "criancas") LS.set("dl_tema_adulto", S.theme);
  marcarModo(S.theme === "criancas" ? "criancas" : "adultos");
  renderAll();
};

/* ============ modo Adultos / Crianças ============
   Crianças: fundo colorido, bichinhos, emojis nos tópicos e IA com linguagem para 7 e 11 anos.
   Adultos: volta ao fundo que estava antes, sem bichinhos nem emojis. */
function marcarModo(m) {
  S.modo = m;
  LS.set("dl_modo", m);
  $$("#modoSeg button").forEach((b) => b.classList.toggle("on", b.dataset.modo === m));
  const pub = $("#iaPublico");
  if (pub) pub.value = m === "criancas" ? "Família com crianças" : "Adultos";
}
function setModo(m) {
  if (m === "criancas") {
    if (S.theme !== "criancas") LS.set("dl_tema_adulto", S.theme);
    S.theme = "criancas";
  } else {
    S.theme = LS.get("dl_tema_adulto", TEMA_PADRAO);
    if (S.theme === "criancas" || !TEMAS[S.theme]) S.theme = TEMA_PADRAO;
  }
  LS.set("dl_theme", S.theme);
  $("#theme").value = S.theme;
  marcarModo(m);
  renderAll();
  toast(m === "criancas" ? "Modo Crianças: fundo colorido, bichinhos e linguagem simples" : "Modo Adultos");
}
$$("#modoSeg button").forEach((b) => (b.onclick = () => setModo(b.dataset.modo)));
marcarModo(S.theme === "criancas" ? "criancas" : "adultos");

/* O que cada ação de ATALHOS (js/config.js) faz. */
const ACOES = {
  proximo: next,
  anterior: prev,
  primeiro: () => go(0),
  telaPreta: () => $("#bBlack").click(),
  esmaecer: () => $("#bDim").click(),
  limparDestaques: () => $("#bClear").click(),
  apontador: () => $("#bPtr").click(),
  cifrasNaTV: () => $("#bChTV").click(),
  letraMaior: () => $("#bFp").click(),
  letraMenor: () => $("#bFm").click(),
  telaUnica: () => toggleSingle()
};
function onKey(e) {
  const t = e.target;
  if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  if ($("#modal").classList.contains("on")) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape") {
    if (S.overlay) {
      S.overlay = null;
      renderAll();
    } else if ($("#single").classList.contains("on")) toggleSingle();
    return;
  }
  /* teclas 1..9 pulam direto para a seção do cântico (Intro, Verso 1, Refrão, Ponte...) */
  if (/^[1-9]$/.test(e.key)) {
    const secs = songSectionSlides();
    const alvo = secs[+e.key - 1];
    if (alvo) {
      e.preventDefault();
      jumpSongSection(alvo);
      return;
    }
  }
  const acao = Object.keys(ATALHOS).find((a) => ATALHOS[a].includes(e.key));
  if (acao && ACOES[acao]) {
    e.preventDefault();
    ACOES[acao]();
  }
}
document.addEventListener("keydown", onKey);

/* bichinhos do fundo Crianças: de vez em quando (a cada 12–25 s) um passa pela borda da tela */
(function agendarBicho() {
  setTimeout(
    () => {
      if (S.theme === "criancas" && !S.black && !S.overlay)
        /* se o slide fala de um personagem (Noé, Davi, Jonas...), é ele que passa mais vezes */
        soltarBicho([$("#pv"), $("#sg"), tvFrame(), $("#heroPv")], personagemDe(cur()));
      agendarBicho();
    },
    10000 + Math.random() * 12000
  );
})();
