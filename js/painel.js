/* ==========================================================================
   painel.js — AS COLUNAS DO PAINEL
   Roteiro (coluna da esquerda), tira de slides e as abas da direita:
   Bíblia, Cânticos, Jesus e Culto (salvar/abrir arquivo, importar Bíblia).
   ========================================================================== */

/* ============ roteiro ============ */
const itemName = (it) => (it.tipo === "biblia" ? it.label || it.ref : it.titulo || TIPOS[it.tipo]);
const deckIdx = (si, ii) => S.deck.findIndex((d) => d.at && d.at.si === si && d.at.ii === ii && !(d.at.k > 0));
function renderRoteiro() {
  $("#rot").innerHTML =
    C.secoes
      .map(
        (s, si) =>
          `<section class="sec"><div class="sh" data-si="${si}" data-ii="-1"><b>${si + 1}</b><span>${esc(s.titulo)}</span><button data-act="secedit" data-si="${si}" title="Editar momento">✎</button></div><ol>${s.itens.map((it, ii) => `<li class="it" data-si="${si}" data-ii="${ii}"><span class="ty ${it.tipo}">${TIPOS[it.tipo]}</span><span class="nm">${esc(itemName(it))}${it.err ? " ⚠" : ""}</span><span class="ia"><button data-act="up" title="Subir">↑</button><button data-act="edit" title="Editar">✎</button><button data-act="del" title="Remover">✕</button></span></li>`).join("")}</ol><button class="add" data-act="add" data-si="${si}">+ adicionar item</button></section>`
      )
      .join("") + `<button class="add big" data-act="addsec">+ novo momento</button>`;
  $("#dest").innerHTML = C.secoes.map((s, i) => `<option value="${i}">${i + 1}. ${esc(s.titulo)}</option>`).join("");
}
function markRoteiro() {
  const at = !S.live && S.deck[S.i] && S.deck[S.i].at;
  $$("#rot [data-si][data-ii]").forEach((el) => el.classList.toggle("on", !!at && +el.dataset.si === at.si && +el.dataset.ii === at.ii));
}
$("#rot").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (b) {
    const a = b.dataset.act;
    if (a === "addsec") {
      C.secoes.push({ titulo: "Novo momento", desc: "", itens: [] });
      save();
      rebuild();
      return editSec(C.secoes.length - 1);
    }
    const row = b.closest("[data-si]");
    if (!row && b.dataset.si == null) return;
    const si = +(b.dataset.si ?? row.dataset.si),
      ii = row && row.dataset.ii != null ? +row.dataset.ii : null;
    if (a === "add") return editItem(si, null);
    if (a === "secedit") return editSec(si);
    if (a === "edit") return editItem(si, ii);
    if (a === "del") {
      if (confirm("Remover este item do roteiro?")) {
        C.secoes[si].itens.splice(ii, 1);
        save();
        rebuild();
      }
      return;
    }
    if (a === "up" && ii > 0) {
      const L = C.secoes[si].itens;
      [L[ii - 1], L[ii]] = [L[ii], L[ii - 1]];
      save();
      rebuild();
    }
    return;
  }
  const r = e.target.closest("[data-si][data-ii]");
  if (r) go(deckIdx(+r.dataset.si, +r.dataset.ii));
});

/* ============ tira de slides ============ */
function thumbText(d) {
  if (d.kind === "capa") return d.titulo;
  if (d.kind === "biblia") return d.label + (d.verses ? " — " + d.verses[0].t : "");
  if (d.kind === "cancao")
    return (
      (d.paginas > 1 ? `Pág. ${d.pagina}/${d.paginas} · ` : "") +
      (d.label ? d.label + ": " : "") +
      (d.lines[0] || []).map((g) => g.tx).join("")
    );
  return d.titulo + (d.linhas && d.linhas[0] ? " — " + d.linhas[0] : "");
}
const KL = { capa: "Capa", biblia: "Bíblia", cancao: "Cântico", expo: "Slide", texto: "Texto" };
function renderStrip() {
  $("#strip").innerHTML = S.deck
    .map(
      (d, i) =>
        `<button class="th ${d.kind === "capa" ? "cap" : ""} ${!S.live && i === S.i ? "on" : ""}" data-i="${i}"><small>${i + 1} · ${KL[d.kind]}</small>${esc(thumbText(d).slice(0, 90))}</button>`
    )
    .join("");
  const on = $("#strip .th.on");
  if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
}
$("#strip").addEventListener("click", (e) => {
  const t = e.target.closest(".th");
  if (t) go(+t.dataset.i);
});
/* ============ abas ============ */
$$(".tabs button").forEach(
  (b) =>
    (b.onclick = () => {
      $$(".tabs button").forEach((x) => x.classList.toggle("on", x === b));
      $$(".pane").forEach((p) => p.classList.toggle("on", p.id === "p-" + b.dataset.t));
    })
);
function fillVers() {
  ["#bVer", "#cVer", "#iaVer", "#pVer"].forEach((s) => {
    const el = $(s);
    if (!el) return;
    const old = el.value || (s === "#iaVer" ? LS.get("dl_iaVer", C.versao) : C.versao);
    el.innerHTML = verOptions(old);
    if (el.value !== old) el.value = C.versao;
  });
  const ov = onlineVers().filter((v) => v.lang === "Portuguese");
  $("#vInfo").textContent = `${ov.length} versões em português (getbible.net)` + (IMPV.length ? ` + ${IMPV.length} importada(s)` : "");
  $("#impList").innerHTML = IMPV.length
    ? '<label class="f">Versões importadas</label>' + IMPV.map((v) => `<div class="note">${esc(v.nome)}</div>`).join("")
    : "";
}

/* Bíblia */
let BR = null;
async function buscar() {
  const ref = $("#bRef").value.trim(),
    ver = $("#bVer").value;
  if (!ref) return;
  $("#bOut").innerHTML = "Buscando…";
  try {
    const r = await getPassage(ref, ver);
    BR = { ...r, ver };
    $("#bOut").innerHTML =
      `<div class="rh">${esc(r.label)} · ${esc(verName(ver))}</div>` +
      r.verses.map((v, i) => `<p data-i="${i}"><sup>${v.n}</sup>${esc(v.t)}</p>`).join("");
  } catch (e) {
    BR = null;
    $("#bOut").innerHTML = `<p class="err">${esc(e.message)}</p>`;
  }
}
$("#bBuscar").onclick = buscar;
$("#bRef").addEventListener("keydown", (e) => {
  if (e.key === "Enter") buscar();
});
$("#bOut").addEventListener("click", (e) => {
  const p = e.target.closest("p[data-i]");
  if (!p || !BR) return;
  const v = BR.verses[+p.dataset.i];
  const r = parseRef(BR.label);
  showOverlay(`${BOOKS[r.b][0]} ${r.c}:${v.n}`, [v], false);
});
$("#bLive").onclick = async () => {
  if (!BR) await buscar();
  if (BR) projectLive(bibleSlides(BR.label, BR.ver, BR.verses));
};
$("#bAdd").onclick = async () => {
  if (!BR) await buscar();
  if (!BR) return;
  const si = +$("#dest").value;
  C.secoes[si].itens.push({ tipo: "biblia", ref: BR.label, label: BR.label, ver: BR.ver, verses: BR.verses });
  save();
  rebuild();
  toast("Adicionado em " + C.secoes[si].titulo);
};

/* Cânticos */
const countComCifra = () => LIB.filter((s) => temAcordes(s.cp)).length;
/* nome do cantor para organizar (sem artista = "Outros") */
const cantorDe = (s) => String(s.artista || "").trim() || "Outros";
function preencherCantores() {
  const sel = $("#cArt"),
    atual = sel.value,
    n = {};
  LIB.forEach((s) => (n[cantorDe(s)] = (n[cantorDe(s)] || 0) + 1));
  sel.innerHTML =
    '<option value="">Todos os cantores</option>' +
    Object.keys(n)
      .sort((a, b) => a.localeCompare(b, "pt"))
      .map((a) => `<option value="${esc(a)}">${esc(a)} (${n[a]})</option>`)
      .join("");
  sel.value = n[atual] ? atual : "";
}
function renderLib() {
  preencherCantores();
  const q = norm($("#cBusca").value || ""),
    cat = $("#cCat").value,
    fo = $("#cFonte").value,
    art = $("#cArt").value,
    porCantor = $("#cOrdem").value !== "nome";
  const L = LIB.filter(
    (s) =>
      (!q || norm(s.titulo + " " + (s.artista || "")).includes(q)) &&
      (!cat || s.cat === cat) &&
      (!art || cantorDe(s) === art) &&
      (!fo || (fo === "ok" ? !!s.cp : fo === "pd" ? s.pd : !s.cp))
  ).sort((a, b) => (porCantor ? cantorDe(a).localeCompare(cantorDe(b), "pt") : 0) || a.titulo.localeCompare(b.titulo, "pt"));
  $("#cCount").textContent = `${L.length} de ${LIB.length} cânticos · ${countComCifra()} com cifra`;
  let ultimo = null;
  $("#cList").innerHTML =
    L.map(
      (s) =>
        (porCantor && cantorDe(s) !== ultimo
          ? `<div class="hint" style="margin:12px 2px 4px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;color:var(--ac,#e8a33d)">🎤 ${esc((ultimo = cantorDe(s)))} · ${L.filter((x) => cantorDe(x) === ultimo).length}</div>`
          : "") +
        `<div class="li" data-id="${esc(s.id)}"><div class="lt"><b>${esc(s.titulo)}</b>${s.tom ? `<span class="tomb" title="Tom">${esc(s.tom)}</span>` : ""}</div><span class="hint">${esc(s.artista || "")}${s.cat ? " · " + esc(s.cat) : ""}${s.pd ? ' · <em class="pd">domínio público</em>' : ""}${!s.cp ? ' · <em class="miss">falta colar a cifra</em>' : !temAcordes(s.cp) ? ' · <em class="pd">só letra</em>' : ""}</span><div class="bt">${s.cp ? `<button class="btn sm" data-a="live">Projetar</button><button class="btn sm" data-a="add">+ Roteiro</button><button class="btn sm" data-a="edit">Editar / tom</button>` : `<button class="btn sm pri" data-a="edit">Colar cifra</button>`}</div></div>`
    ).join("") || '<p class="hint">Nenhum cântico encontrado.</p>';
  renderCifras();
}
$("#cCat").innerHTML += CATS.map((c) => `<option>${c}</option>`).join("");
$("#cBusca").oninput = renderLib;
$("#cCat").onchange = renderLib;
$("#cFonte").onchange = renderLib;
$("#cArt").onchange = renderLib;
$("#cOrdem").onchange = () => {
  LS.set("dl_cOrdem", $("#cOrdem").value);
  renderLib();
};
$("#cOrdem").value = LS.get("dl_cOrdem", "cantor");
$("#cNova").onclick = () => editSong(null);
$("#cList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const s = LIB.find((x) => x.id === b.closest(".li").dataset.id);
  if (!s) return;
  if (b.dataset.a === "live") {
    const it = songItem(s);
    projectLive(itemSlides(it), it);
  }
  if (b.dataset.a === "add") {
    const si = +$("#dest").value;
    C.secoes[si].itens.push(songItem(s));
    save();
    rebuild();
    toast("Adicionado em " + C.secoes[si].titulo);
  }
  if (b.dataset.a === "edit") editSong(s.id);
});

/* Cifras: lista de músicas sem cifra e abertura/importação do Cifra Club */
const slugCC = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const cifraUrl = (s) => {
  if (s.cc) return s.cc;
  const a = slugCC(s.artista),
    t = slugCC(s.titulo);
  if (a && t) return "https://www.cifraclub.com.br/" + a + "/" + t + "/";
  return "https://www.cifraclub.com.br/?q=" + encodeURIComponent((s.titulo + " " + (s.artista || "")).trim());
};
function renderCifras() {
  const q = norm($("#cifBusca").value || "");
  const L = LIB.filter((s) => !s.cp && (!q || norm(s.titulo + " " + (s.artista || "")).includes(q))).sort((a, b) =>
    a.titulo.localeCompare(b.titulo, "pt")
  );
  $("#cifCount").textContent = `${L.length} música(s) sem cifra · ${countComCifra()} já com cifra`;
  $("#cifList").innerHTML =
    L.map(
      (s) =>
        `<div class="li" data-id="${esc(s.id)}"><div class="lt"><b>${esc(s.titulo)}</b>${s.tom ? `<span class="tomb" title="Tom">${esc(s.tom)}</span>` : ""}</div><span class="hint">${esc(s.artista || "")}${s.cat ? " · " + esc(s.cat) : ""}${s.pd ? ' · <em class="pd">domínio público</em>' : ""}</span><div class="bt"><button class="btn sm pri" data-a="cifra">Abrir cifra</button></div></div>`
    ).join("") || '<p class="hint">Nenhuma música sem cifra — todas já têm cifra colada.</p>';
}
/* página do Cifra Club: pelo servidor do app; se ele não estiver ligado, por um intermediário público */
async function paginaCifraClub(url) {
  const get = async (u) => {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 12000);
    try {
      return await fetch(u, { signal: c.signal });
    } finally {
      clearTimeout(t);
    }
  };
  try {
    if (typeof iaPronta !== "undefined") await iaPronta;
    const base = typeof IA_URL !== "undefined" && IA_URL ? IA_URL : ".";
    const r = await get(base + "/api/cifra?url=" + encodeURIComponent(url));
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.html) return j.html;
    /* servidor antigo (sem a busca de cifra) */
    if (r.status === 404 && j.error === "não encontrado")
      throw new Error(
        "o servidor do app está desatualizado. Feche o Node.js no Gerenciador de Tarefas e abra de novo pelo atalho Devocional no Lar"
      );
    if (j.error && r.status !== 404 && r.status < 500) throw new Error(j.error);
    if (j.error && r.status === 404 && /cifra/i.test(j.error)) throw new Error(j.error);
  } catch (e) {
    if (!/failed to fetch|abort|networkerror|load failed|json/i.test(e.message)) throw e;
  }
  let r;
  try {
    r = await get("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
  } catch {
    throw new Error("abra o app pelo atalho Devocional no Lar para buscar cifras");
  }
  if (!r.ok) throw new Error("O Cifra Club não respondeu.");
  return r.text();
}
/* tira da página: título, artista e a cifra em texto (sem as tablaturas) */
/* tira espaços invisíveis e as tablaturas (E|---), que não servem na TV */
function limparCifra(t) {
  return String(t || "")
    .replace(/\u200b/g, "")
    .replace(/\u00a0/g, " ")
    .split("\n")
    .filter((l) => !/^\s*[EBGDAe]\|/.test(l) && !/^\s*\[Tab\b/i.test(l) && !/^\s*Parte \d+ de \d+\s*$/i.test(l))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
/* botão de favoritos "Salvar no Devocional": na página da música no Cifra Club, manda a cifra para o app */
function favoritoCifra() {
  const app = location.origin + location.pathname;
  const js = `(()=>{const x=(e)=>e.innerText.trim()?e.innerText:e.textContent;const p=[...document.querySelectorAll('pre')].sort((a,b)=>x(b).length-x(a).length)[0];if(!p||!/cifraclub/.test(location.host)){alert('Abra a página de uma música no Cifra Club e clique de novo.');return}const t=document.title.split(' - ');location.href='${app}#cc='+encodeURIComponent(JSON.stringify({titulo:t.length>2?t[0]:'',artista:t.length>2?t[1]:'',cifra:x(p),cc:location.origin+location.pathname}))})()`;
  return "javascript:" + encodeURIComponent(js);
}
/* chegou uma cifra pelo botão de favoritos: abre o editor já preenchido */
function receberCifraDoFavorito() {
  if (!location.hash.startsWith("#cc=")) return;
  let d;
  try {
    d = JSON.parse(decodeURIComponent(location.hash.slice(4)));
  } catch {
    d = null;
  }
  history.replaceState(null, "", location.pathname);
  if (d && Array.isArray(d.lista)) return receberVarias(d.lista);
  if (!d || !d.cifra) return;
  editSong(null, null, {
    titulo: d.titulo,
    artista: d.artista,
    cifra: limparCifra(d.cifra),
    cc: /^https:\/\/(www\.)?cifraclub\.com\.br\//.test(d.cc || "") ? d.cc : ""
  });
}
/* várias músicas de uma vez: salva direto (completa as que já existem sem cifra; pula as que já têm) */
function receberVarias(lista) {
  let novas = 0,
    completas = 0,
    puladas = 0;
  for (const d of lista) {
    if (!d || !d.titulo || !d.cifra) continue;
    const r = convertCifra(limparCifra(d.cifra));
    if (!r.cp) continue;
    const mesma = (x) => norm(x.titulo) === norm(d.titulo) && (!x.artista || !d.artista || norm(x.artista) === norm(d.artista));
    const existe = LIB.find(mesma);
    if (existe && existe.cp) {
      puladas++;
      continue;
    }
    const tom = r.tom || detectKey(r.cp) || "";
    storeSong({
      id: existe ? existe.id : "u" + Date.now() + Math.random().toString(36).slice(2, 6),
      titulo: d.titulo,
      artista: d.artista || "",
      cat: existe ? existe.cat : d.cat || "Adoração",
      tom,
      tomOrig: tom,
      cp: r.cp,
      cc: /^https:\/\/(www\.)?cifraclub\.com\.br\//.test(d.cc || "") ? d.cc : ""
    });
    existe ? completas++ : novas++;
  }
  renderLib();
  modal(
    `<h2>Músicas trazidas do Cifra Club</h2><p><b>${novas}</b> novas no repertório${completas ? `, <b>${completas}</b> que estavam sem cifra foram completadas` : ""}${puladas ? ` e <b>${puladas}</b> já estavam no app` : ""}.</p><p class="hint">Elas já aparecem na escolha de cânticos do culto e na aba Cânticos.</p><div class="mact"><button class="btn pri" data-m="cancel">OK</button></div>`,
    null
  );
}
function lerCifraClub(html) {
  const dec = (t) => {
    const d = document.createElement("textarea");
    d.innerHTML = t;
    return d.value;
  };
  const tt = dec(((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "").trim()).split(" - ");
  const pre = [...html.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/gi)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0] || "";
  const txt = limparCifra(dec(pre.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")));
  if (!txt) throw new Error("Não achei a cifra nessa página.");
  return { titulo: tt.length >= 3 ? tt[0].trim() : "", artista: tt.length >= 3 ? tt[1].trim() : "", cifra: txt };
}
async function fetchCifra(url) {
  if (/[?&]q=/.test(url)) throw new Error("busca");
  return lerCifraClub(await paginaCifraClub(url));
}
async function abrirCifra(s) {
  const url = cifraUrl(s);
  toast("Buscando cifra no Cifra Club…");
  try {
    const r = convertCifra((await fetchCifra(url)).cifra);
    if (!r.cp) throw new Error("vazia");
    s.cc = url;
    const k = r.tom || detectKey(r.cp);
    s.cp = r.cp;
    s.tom = s.tom || k || "";
    if (k && !s.tomOrig) s.tomOrig = k;
    storeSong(s);
    renderLib();
    editSong(s.id);
    toast("Cifra importada" + (s.tom ? " · tom " + s.tom : ""));
  } catch {
    window.open(url, "_blank", "noopener");
    toast("Cifra Club aberto em nova aba — copie e cole no editor");
  }
}
$("#cifBusca").oninput = renderCifras;
$("#cifNova").onclick = () => editSong(null);
$("#cifList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const s = LIB.find((x) => x.id === b.closest(".li").dataset.id);
  if (s) abrirCifra(s);
});

/* Livros: catecismos e livros de teologia (pasta livros/) para buscar e usar trechos */
let LIVROS = [];
const LIVCACHE = {};
async function abrirLivros() {
  if (LIVROS.length) return;
  try {
    LIVROS = await (await fetch("livros/indice.json")).json();
  } catch {
    $("#lOut").innerHTML = '<p class="hint">Nenhum livro na pasta <b>livros</b> do projeto.</p>';
    return;
  }
  $("#lLivro").innerHTML =
    '<option value="">Todos os livros</option>' +
    LIVROS.map((l) => `<option value="${esc(l.id)}">${esc(l.titulo)}${l.autor ? " — " + esc(l.autor) : ""}</option>`).join("");
  renderLivros();
}
async function livro(id) {
  if (!LIVCACHE[id]) {
    const d = await (await fetch("livros/" + id + ".json")).json();
    const meta = LIVROS.find((l) => l.id === id) || {};
    /* cada trecho: { rotulo, texto } — catecismo, comentário bíblico ou livro */
    if (d.tipo === "catecismo") {
      d.trechos = (d.itens || []).map((x) => ({ rotulo: `${d.titulo} · ${x.t}`, texto: `${x.t}. ${x.p}\nR. ${x.r}`, ref: x.ref }));
    } else if (d.tipo === "comentario") {
      d.trechos = (d.notas || []).map((nt) => {
        const bk = BOOKS[nt.b] ? BOOKS[nt.b][0] : "";
        const ref = bk
          ? `${bk}${nt.c ? " " + nt.c + (nt.v1 ? ":" + nt.v1 + (nt.v2 > nt.v1 ? "-" + nt.v2 : "") : "") : " (Introdução)"}`
          : "";
        return { rotulo: `${d.titulo}${ref ? " · " + ref : ""}`, texto: nt.tx, ref };
      });
    } else {
      d.trechos = (d.capitulos || []).flatMap((c) =>
        (c.paragrafos || []).map((p) => ({
          rotulo: `${meta.autor ? meta.autor + ", " : ""}${d.titulo}${c.titulo ? " · " + c.titulo : ""}`,
          texto: p
        }))
      );
    }
    LIVCACHE[id] = d;
  }
  return LIVCACHE[id];
}
let LIVRES = [];
async function renderLivros() {
  const id = $("#lLivro").value,
    q = norm($("#lBusca").value || "");
  const ids = id ? [id] : LIVROS.map((l) => l.id);
  if (!q && !id) {
    $("#lOut").innerHTML =
      '<p class="hint">Escolha uma obra reformada ou digite um assunto / texto bíblico (ex.: graça, soberania, Romanos 8).</p>';
    return;
  }
  $("#lOut").innerHTML = '<p class="hint">Buscando…</p>';
  const termos = q.split(/\s+/).filter(Boolean);
  LIVRES = [];
  for (const i of ids) {
    const d = await livro(i);
    for (const t of d.trechos) {
      if (termos.length && !termos.every((w) => norm(t.rotulo + " " + t.texto).includes(w))) continue;
      LIVRES.push(t);
      if (LIVRES.length >= 80) break;
    }
    if (LIVRES.length >= 80) break;
  }
  $("#lOut").innerHTML = LIVRES.length
    ? `<div class="hint" style="margin-bottom:6px">${LIVRES.length >= 80 ? "Mostrando os 80 primeiros" : LIVRES.length + " trecho(s)"}</div>` +
      LIVRES.map(
        (t, i) =>
          `<div class="li" data-i="${i}"><span class="hint">${esc(t.rotulo)}</span><div style="white-space:pre-wrap;margin:4px 0">${esc(t.texto.length > 600 ? t.texto.slice(0, 600) + "…" : t.texto)}</div>${t.ref ? `<span class="hint">${esc(t.ref)}</span>` : ""}<div class="bt"><button class="btn sm" data-a="live">Projetar</button><button class="btn sm" data-a="add">+ Roteiro</button></div></div>`
      ).join("")
    : '<p class="hint">Nenhum trecho encontrado.</p>';
}
/* trecho vira item de texto: frases agrupadas em slides de até ~350 letras */
function trechoItem(t) {
  const frases = t.texto.split("\n").flatMap((l) => l.match(/[^.!?;]+[.!?;]*["”]?\s*/g) || [l]);
  const blocos = [];
  let b = "";
  frases.forEach((f) => {
    if (b && (b + f).length > 350) {
      blocos.push(b.trim());
      b = "";
    }
    b += f;
  });
  if (b.trim()) blocos.push(b.trim());
  return { tipo: "texto", titulo: t.rotulo, corpo: blocos.join("\n\n") + (t.ref ? "\n\n" + t.ref : "") };
}
let lBuscaT = null;
$("#lBusca").oninput = () => {
  clearTimeout(lBuscaT);
  lBuscaT = setTimeout(renderLivros, 300);
};
$("#lLivro").onchange = renderLivros;
$("#lOut").addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const t = LIVRES[+b.closest(".li").dataset.i];
  if (!t) return;
  const it = trechoItem(t);
  if (b.dataset.a === "live") projectLive(itemSlides(it, "Leitura"));
  if (b.dataset.a === "add") {
    const si = +$("#dest").value;
    C.secoes[si].itens.push(it);
    save();
    rebuild();
    toast("Adicionado em " + C.secoes[si].titulo);
  }
});
$$(".tabs button").forEach((b) => b.addEventListener("click", () => b.dataset.t === "liv" && abrirLivros()));

/* Jesus */
$("#jList").innerHTML = JESUS.map((j, i) => `<div class="jl" data-i="${i}"><b>${esc(j[0])}</b><span>${esc(j[1])}</span></div>`).join("");
$("#jList").addEventListener("click", async (e) => {
  const r = e.target.closest(".jl");
  if (!r) return;
  const [, ref] = JESUS[+r.dataset.i];
  try {
    const p = await getPassage(ref, C.versao);
    showOverlay(p.label, p.verses, true);
  } catch (err) {
    toast(err.message);
  }
});
function renderJesusRefs() {
  const s = cur();
  const el = $("#jRefs");
  if (!s || s.kind !== "expo" || !s.refs.length) {
    el.innerHTML =
      '<div class="note">Quando um slide de exposição estiver na tela, as ligações dele aparecem aqui para abrir em destaque.</div>';
    return;
  }
  el.innerHTML =
    '<h3 class="sub">Ligações deste slide</h3>' +
    s.refs
      .map((r, i) => `<div class="jl" data-r="${i}"><b>${r.j ? "Jesus · " : ""}${esc(r.label || r.ref)}</b><span>abrir</span></div>`)
      .join("");
}
$("#jRefs").addEventListener("click", (e) => {
  const r = e.target.closest("[data-r]");
  const s = cur();
  if (!r || !s || !s.refs) return;
  const x = s.refs[+r.dataset.r];
  if (x.verses) showOverlay(x.label || x.ref, x.verses, x.j);
  else toast("Texto ainda não carregado");
});

/* Culto */
function fillCulto() {
  $("#cTit").value = C.titulo;
  $("#cTema").value = C.tema;
  $("#cData").value = C.data;
  $("#cVer").value = C.versao;
  if ($("#pVer")) $("#pVer").value = C.versao;
}
$("#cTit").oninput = (e) => {
  C.titulo = e.target.value;
  save();
  rebuild();
};
$("#cTema").oninput = (e) => {
  C.tema = e.target.value;
  save();
  rebuild();
};
$("#cData").onchange = (e) => {
  C.data = e.target.value || today();
  save();
  rebuild();
};
/* Troca a versão da Bíblia do culto inteiro: textos, exposições e ligações são buscados de novo. */
function aplicarVersao(v) {
  if (!v) return;
  C.versao = v;
  C.secoes.forEach((s) =>
    s.itens.forEach((it) => {
      if (it.tipo !== "biblia" && it.tipo !== "expo") return;
      it.ver = v;
      delete it.verses;
      delete it.label;
      delete it.err;
      (it.refs || []).forEach((r) => {
        delete r.verses;
        delete r.label;
        delete r.err;
      });
    })
  );
  ["#cVer", "#iaVer", "#pVer"].forEach((s) => {
    if ($(s)) $(s).value = v;
  });
  save();
  rebuild();
  ensureTexts();
  toast("Versão da Bíblia: " + verName(v));
}
$("#cVer").onchange = (e) => aplicarVersao(e.target.value);
$("#pVer").onchange = (e) => aplicarVersao(e.target.value);
$("#iaVer").onchange = (e) => {
  /* vale para o próximo devocional montado pela IA */
  LS.set("dl_iaVer", e.target.value);
};
function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}
$("#fSave").onclick = () => {
  download(
    `devocional-${C.data}.json`,
    JSON.stringify({ app: "devocional-no-lar", schema: SCHEMA, salvoEm: new Date().toISOString(), culto: C, cancoes: SAVED }, null, 1)
  );
  LS.set("dl_backup", Date.now());
  renderSaveInfo();
  toast("Arquivo de backup salvo");
};
$("#fOpen").onclick = () => $("#fileCulto").click();
$("#fileCulto").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const j = JSON.parse((await f.text()).replace(/^\uFEFF/, ""));
    const c = j && j.culto ? j.culto : j;
    C = normalizeCulto(c);
    if (j && Array.isArray(j.cancoes))
      j.cancoes.forEach((s) => {
        if (s && s.id && !SAVED.some((x) => x.id === s.id)) SAVED.push({ ...s, artista: s.artista ?? s.autor ?? "" });
      });
    LS.set("dl_cancoes", SAVED);
    LIB = buildLib();
    renderLib();
    resetAll();
    toast("Culto aberto");
  } catch {
    toast("Arquivo inválido ou de versão incompatível");
  }
  e.target.value = "";
};
$("#fNew").onclick = () => {
  if (confirm("Começar um culto novo, em branco? (Salve o atual antes, se quiser guardar.)")) {
    C = blankCulto();
    resetAll();
  }
};
$("#fSample").onclick = () => {
  if (confirm("Carregar o culto de exemplo “O Senhor é o meu pastor”?")) {
    C = sampleCulto();
    resetAll();
  }
};
$("#fReload").onclick = () => {
  C.secoes.forEach((s) =>
    s.itens.forEach((it) => {
      delete it.err;
      (it.refs || []).forEach((r) => delete r.err);
    })
  );
  ensureTexts();
  toast("Recarregando textos…");
};
$("#fBib").onclick = () => $("#fileBib").click();
$("#fileBib").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  e.target.value = "";
  try {
    let d = JSON.parse((await f.text()).replace(/^﻿/, ""));
    if (!Array.isArray(d)) d = d.books || d.livros || Object.values(d);
    const books = d.map((b) =>
      (b.chapters || b.capitulos || b).map((ch) => ch.map((v) => (typeof v === "string" ? v : v.text || v.texto || "")))
    );
    if (books.length < 27) throw new Error("poucos livros");
    const id = "imp:" + Date.now(),
      nome = f.name.replace(/\.json$/i, "").toUpperCase();
    await idbPut(id, books);
    IMPV.push({ id, nome });
    LS.set("dl_versoes", IMPV);
    fillVers();
    toast("Versão " + nome + " importada");
  } catch {
    toast("Não reconheci o formato desse arquivo de Bíblia");
  }
};
function resetAll() {
  S.i = 0;
  S.live = null;
  S.hl = {};
  S.overlay = null;
  save();
  fillCulto();
  rebuild();
  ensureTexts();
  renderDev();
}

/* ============ Semanas: devocionais (js/devocionais.js) ============ */
let FEITOS = LS.get("dl_dev_feitos", []);
const proximoDev = () => (DEVOCIONAIS.find((d) => !FEITOS.includes(d.n)) || DEVOCIONAIS[0]).n;
function renderDev() {
  const q = norm($("#dBusca").value || "");
  const prox = proximoDev();
  const L = DEVOCIONAIS.filter((d) => !q || norm([d.titulo, d.pergunta, d.leitura, d.q].join(" ")).includes(q));
  $("#dInfo").textContent = `${FEITOS.length} de ${DEVOCIONAIS.length} semanas feitas · próxima: semana ${prox}`;
  $("#dList").innerHTML =
    L.map((d) => {
      const feito = FEITOS.includes(d.n);
      const tags = [
        d.n === prox ? '<em class="pd">próxima</em>' : "",
        C.devocional === d.n ? '<em class="pd">no roteiro</em>' : "",
        feito ? '<em class="pd">✓ feito</em>' : ""
      ]
        .filter(Boolean)
        .join(" · ");
      return `<div class="li ${d.n === prox ? "prox" : ""}" data-n="${d.n}"><div class="lt"><b>${d.n}. ${esc(d.titulo)}</b><span class="tomb" title="Pergunta do catecismo">P. ${esc(d.q)}</span></div><span class="hint">${esc(d.leitura)}${tags ? " · " + tags : ""}</span><div class="bt"><button class="btn sm pri" data-a="usar">Usar no culto</button><button class="btn sm" data-a="ver">Ver</button><button class="btn sm" data-a="feito">${feito ? "Desmarcar" : "✓ Feito"}</button></div></div>`;
    }).join("") || '<p class="hint">Nenhum devocional encontrado.</p>';
}
function usarDevocional(n) {
  const d = DEVOCIONAIS.find((x) => x.n === n);
  if (!d) return;
  if (
    !confirm(
      `Montar o culto da semana ${n} — “${d.titulo}”?\nO roteiro atual será substituído (use Culto → Salvar arquivo antes, se quiser guardá-lo).`
    )
  )
    return;
  C = devocionalCulto(d);
  resetAll();
  renderDev();
  toast(`Semana ${n} pronta no roteiro`);
}
function verDevocional(n) {
  const d = DEVOCIONAIS.find((x) => x.n === n);
  if (!d) return;
  const nomeCantico = (id) => (LIB.find((s) => s.id === id) || { titulo: id }).titulo;
  const lista = (L) => "<ul>" + L.map((x) => `<li>${esc(x)}</li>`).join("") + "</ul>";
  modal(
    `<h2>Semana ${d.n} · ${esc(d.titulo)}</h2>
    <div class="hint">Breve Catecismo, pergunta ${esc(d.q)} · Leitura: ${esc(d.leitura)} · Decorar: ${esc(d.versiculo)}</div>
    <label class="f">Catecismo</label><div class="note" style="margin-top:0"><b>${esc(d.pergunta)}</b><br>${esc(d.resposta)}<br><br><b>Para os pequenos:</b> ${esc(d.simples)}</div>
    ${d.pontos.map(([t, tp, r]) => `<label class="f">${esc(t)}</label>${lista(tp)}<div class="hint">${esc(r.replace(/J:\s*/g, "Jesus: "))}</div>`).join("")}
    <label class="f">Para conversar</label>${lista(d.conversa)}
    <label class="f">Desafio da semana</label><div class="note" style="margin-top:0">${esc(d.desafio)}</div>
    <label class="f">Oração</label>${lista(d.oracao)}
    <div class="hint">Cânticos: ${d.canticos.map((id) => esc(nomeCantico(id))).join(" · ")} · Chamada: ${esc(d.chamada)}</div>
    <div class="mact"><button class="btn" data-m="cancel">Fechar</button><button class="btn pri" type="button" id="dUsar">Usar no culto</button></div>`,
    null
  );
  $("#dUsar").onclick = () => {
    closeModal();
    usarDevocional(n);
  };
}
$("#dBusca").oninput = renderDev;
$("#dList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const n = +b.closest(".li").dataset.n;
  if (b.dataset.a === "usar") usarDevocional(n);
  if (b.dataset.a === "ver") verDevocional(n);
  if (b.dataset.a === "feito") {
    FEITOS = FEITOS.includes(n) ? FEITOS.filter((x) => x !== n) : FEITOS.concat(n);
    LS.set("dl_dev_feitos", FEITOS);
    renderDev();
  }
});
