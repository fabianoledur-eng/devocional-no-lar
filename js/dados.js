/* ==========================================================================
   dados.js — TUDO QUE É GUARDADO OU BUSCADO
   Versões da Bíblia e busca de textos (getbible.net + versões importadas),
   biblioteca de cânticos salvos, o culto atual (C), salvar e backup.
   ========================================================================== */

/* ============ versões ============ */
const LANGPT = {
  Portuguese: "Português",
  English: "Inglês",
  Spanish: "Espanhol",
  German: "Alemão",
  French: "Francês",
  Italian: "Italiano",
  Hebrew: "Hebraico",
  Greek: "Grego",
  Latin: "Latim",
  Dutch: "Holandês",
  Russian: "Russo",
  Chinese: "Chinês",
  Korean: "Coreano",
  Japanese: "Japonês",
  Arabic: "Árabe",
  Afrikaans: "Africâner",
  Albanian: "Albanês",
  Czech: "Tcheco",
  Danish: "Dinamarquês",
  Finnish: "Finlandês",
  Hungarian: "Húngaro",
  Norwegian: "Norueguês",
  "Norwegian bokmal": "Norueguês (bokmål)",
  Polish: "Polonês",
  Romanian: "Romeno",
  Swedish: "Sueco",
  Turkish: "Turco",
  Ukrainian: "Ucraniano",
  Vietnamese: "Vietnamita",
  Indonesian: "Indonésio",
  Tagalog: "Tagalo",
  Swahili: "Suaíli",
  Thai: "Tailandês",
  Basque: "Basco",
  Breton: "Bretão",
  Esperanto: "Esperanto",
  Estonian: "Estoniano",
  Icelandic: "Islandês",
  Latvian: "Letão",
  Lithuanian: "Lituano",
  Croatian: "Croata",
  Serbian: "Sérvio",
  Slovak: "Eslovaco",
  Slovenian: "Esloveno",
  Bulgarian: "Búlgaro",
  Armenian: "Armênio",
  Georgian: "Georgiano",
  Persian: "Persa",
  Coptic: "Copta",
  Syriac: "Siríaco",
  Maori: "Maori",
  Welsh: "Galês",
  Irish: "Irlandês",
  Scottish: "Escocês",
  Manx: "Manx",
  Gothic: "Gótico",
  "Greek Modern": "Grego moderno",
  Malagasy: "Malgaxe",
  "Manx Gaelic": "Manx",
  Mongolian: "Mongol",
  "Myanmar Burmse": "Birmanês",
  "Norwegian nynorsk": "Norueguês (nynorsk)",
  "Scottish Gaelic": "Gaélico escocês",
  "Slavonic Elizabeth": "Eslavo eclesiástico",
  Calo: "Caló (romani)",
  Dari: "Dári",
  Pohnpeian: "Pohnpeiano",
  Malayalam: "Malaiala",
  "Tok Pisin": "Tok Pisin",
  Outros: "Outros",
  Importadas: "Mais versões em português"
};
const LANGCODE = { ml: "Malayalam", tpi: "Tok Pisin" };
const fixVer = (v) => ({ ...v, lang: !v.lang || v.lang === "Outros" ? LANGCODE[v.code] || "Outros" : v.lang });
const NAMEFIX = {
  almeida: "Almeida (edição de 1911, ortografia antiga)",
  livre: "Bíblia Livre (português atual)",
  livretr: "Bíblia Livre – Textus Receptus"
};
const PTORDER = ["livre", "almeida", "livretr"];
const FALLBACKVERS = [
  ["livre", "pt", "Portuguese", "Bíblia Livre"],
  ["almeida", "pt", "Portuguese", "Almeida"],
  ["livretr", "pt", "Portuguese", "Bíblia Livre TR"],
  ["kjv", "en", "English", "King James Version"],
  ["asv", "en", "English", "American Standard Version"],
  ["web", "en", "English", "World English Bible"],
  ["ylt", "en", "English", "Young's Literal Translation"],
  ["basicenglish", "en", "English", "Basic English Bible"],
  ["valera", "es", "Spanish", "Reina Valera (1909)"],
  ["rv1858", "es", "Spanish", "Reina Valera NT (1858)"],
  ["sse", "es", "Spanish", "Sagradas Escrituras (1569)"],
  ["luther1545", "de", "German", "Luther (1545)"],
  ["elberfelder", "de", "German", "Elberfelder (1871)"],
  ["ls1910", "fr", "French", "Louis Segond (1910)"],
  ["martin", "fr", "French", "Martin (1744)"],
  ["riveduta", "it", "Italian", "Riveduta Bible (1927)"],
  ["giovanni", "it", "Italian", "Giovanni Diodati Bible (1649)"]
].map(([id, code, lang, nome]) => ({ id, code, lang, nome }));
let GBV = LS.get("dl_gbv", null);
const IMPV = LS.get("dl_versoes", []);
const onlineVers = () => (GBV && GBV.length ? GBV : FALLBACKVERS).filter((v) => !/klingon/i.test(v.nome) && v.id !== "klv").map(fixVer);
const allVers = () => onlineVers().concat(IMPV.map((v) => ({ ...v, lang: "Importadas", code: "imp" })));
const verLabel = (v) => NAMEFIX[v.id] || v.nome;
const verName = (id) => {
  const v = allVers().find((x) => x.id === id);
  if (v && v.sigla) return v.sigla;
  return v ? (v.id === "almeida" ? "Almeida 1911" : verLabel(v).replace(/\s*\(.*\)\s*$/, "")) : id;
};
/* Só versões em português (e as importadas por você) aparecem para escolher. */
const versPT = () => allVers().filter((v) => v.lang === "Portuguese" || v.lang === "Importadas");
function verOptions(sel) {
  const g = {};
  versPT().forEach((v) => {
    (g[v.lang] = g[v.lang] || []).push(v);
  });
  const pri = ["Portuguese", "Importadas", "English", "Spanish"];
  const keys = Object.keys(g).sort((a, b) => {
    const ia = pri.indexOf(a),
      ib = pri.indexOf(b);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return (LANGPT[a] || a).localeCompare(LANGPT[b] || b, "pt");
  });
  return keys
    .map((k) => {
      const L = g[k]
        .slice()
        .sort((a, b) => (k === "Portuguese" ? PTORDER.indexOf(a.id) - PTORDER.indexOf(b.id) : verLabel(a).localeCompare(verLabel(b))));
      return `<optgroup label="${esc(LANGPT[k] || k)}">${L.map((v) => `<option value="${esc(v.id)}" ${v.id === sel ? "selected" : ""}>${esc(verLabel(v))}</option>`).join("")}</optgroup>`;
    })
    .join("");
}
/* Bíblias da pasta biblias/ do projeto (convertidas do MySword): entram sozinhas na
   lista de versões na primeira vez que o app abre. Para acrescentar outra, coloque o
   arquivo .json na pasta e uma linha em biblias/indice.json. */
async function carregarBibliasLocais() {
  let lista;
  try {
    const r = await fetch("biblias/indice.json", { cache: "no-store" });
    if (!r.ok) return;
    lista = await r.json();
  } catch {
    return;
  }
  let novas = 0;
  for (const b of lista) {
    const id = "imp:" + b.id;
    if (IMPV.some((v) => v.id === id)) continue;
    try {
      const livros = await (await fetch("biblias/" + b.id + ".json")).json();
      if (!Array.isArray(livros) || livros.length < 66) continue;
      await idbPut(id, livros);
      IMPV.push({ id, nome: b.nome, sigla: b.sigla });
      novas++;
    } catch {}
  }
  if (novas) {
    LS.set("dl_versoes", IMPV);
    fillVers();
    toast(novas + " versões da Bíblia adicionadas (MySword)");
  }
}
async function loadVersions() {
  carregarBibliasLocais();
  carregarHinosLocais();
  if (GBV && GBV.length && LS.get("dl_gbv_t", 0) > Date.now() - 7 * 864e5) return;
  try {
    const j = await (await fetch("https://api.getbible.net/v2/translations.json")).json();
    const L = Object.values(j)
      .map((t) => ({
        id: t.abbreviation,
        code: t.lang,
        lang: String(t.language || "Outros").trim(),
        nome: String(t.translation || t.abbreviation).trim()
      }))
      .filter((v) => v.id);
    if (L.length) {
      GBV = L;
      LS.set("dl_gbv", GBV);
      LS.set("dl_gbv_t", Date.now());
      fillVers();
    }
  } catch {}
}

function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open("devocional_no_lar", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("biblias");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbPut(k, v) {
  const db = await idb();
  return new Promise((res, rej) => {
    const t = db.transaction("biblias", "readwrite");
    t.objectStore("biblias").put(v, k);
    t.oncomplete = res;
    t.onerror = () => rej(t.error);
  });
}
async function idbGet(k) {
  const db = await idb();
  return new Promise((res, rej) => {
    const q = db.transaction("biblias").objectStore("biblias").get(k);
    q.onsuccess = () => res(q.result);
    q.onerror = () => rej(q.error);
  });
}
const IMPCACHE = {};
async function loadImported(id) {
  if (!IMPCACHE[id]) {
    const d = await idbGet(id);
    if (!d) throw new Error("Versão importada não encontrada");
    IMPCACHE[id] = d;
  }
  return IMPCACHE[id];
}

async function getPassage(ref, ver) {
  const r = parseRef(ref);
  if (!r) throw new Error("Referência não reconhecida: " + ref);
  const label = refLabel(r),
    ck = "dl_c|" + ver + "|" + label;
  const c = LS.get(ck, null);
  if (c) return c;
  let verses = [];
  if (ver.startsWith("imp:")) {
    const bib = await loadImported(ver);
    const ch = bib[r.b] && bib[r.b][r.c - 1];
    if (!ch) throw new Error("Capítulo não existe nesta versão");
    const a = r.v1 || 1,
      b = Math.min(r.v2 || ch.length, ch.length);
    for (let v = a; v <= b; v++) verses.push({ n: v, t: String(ch[v - 1]).trim() });
  } else {
    const id = ver || "livre",
      chk = "dl_ch|" + id + "|" + (r.b + 1) + "|" + r.c;
    let ch = LS.get(chk, null);
    if (!ch) {
      let res;
      try {
        res = await fetch(`https://api.getbible.net/v2/${id}/${r.b + 1}/${r.c}.json`);
      } catch {
        throw new Error("Sem conexão com a internet");
      }
      if (!res.ok) throw new Error(res.status === 404 ? "Este livro ou capítulo não existe nesta versão" : "Capítulo não encontrado");
      const j = await res.json();
      ch = (j.verses || []).map((v) => ({ n: +v.verse, t: String(v.text).replace(/\s+/g, " ").trim() }));
      if (ch.length) LS.set(chk, ch);
    }
    verses = r.v1 ? ch.filter((v) => v.n >= r.v1 && v.n <= r.v2) : ch;
  }
  if (!verses.length) throw new Error("Passagem vazia");
  const out = { label, verses };
  LS.set(ck, out);
  return out;
}

/* Hinos da biblioteca que estão em inglês: ficam fora do app (só cânticos em português). */
const NAO_PT = new Set([
  "h-amazing",
  "h-holy",
  "h-assurance",
  "h-wellsoul",
  "h-friend",
  "h-glory",
  "h-fortress",
  "h-nearer",
  "h-rock",
  "h-survey",
  "h-blood",
  "h-doxology",
  "h-jesusloves",
  "h-silent",
  "h-joy",
  "h-risen",
  "h-fount",
  "h-surrender",
  "h-trust",
  "h-blessings",
  "h-vision",
  "h-leaning"
]);
let SAVED = LS.get("dl_cancoes", [])
  .filter((s) => !NAO_PT.has(s.id))
  .map((s) => ({ ...s, artista: s.artista ?? s.autor ?? "" }));
/* Hinos da pasta livros/ (Cantor Cristão, convertido do MySword): só letra, sem cifra. */
let LOCAIS = [];
if (MOSTRAR_HINARIOS && !CATS.includes("Cantor Cristão")) CATS.push("Cantor Cristão");
/* hinário = hinos clássicos e salmos embutidos, Hinos e Cantor Cristão. Com MOSTRAR_HINARIOS = false
   eles somem do repertório (os cultos antigos que usam algum continuam abrindo). */
const ehHinario = (s) => HINARIO.includes(s) || s.local || (s.pd && s.id !== "s1") || /^(Hinos|Salmos|Cantor Cristão)$/.test(s.cat || "");
if (!MOSTRAR_HINARIOS) for (const c of ["Hinos", "Salmos"]) if (CATS.includes(c)) CATS.splice(CATS.indexOf(c), 1);
/* músicas trazidas do Cifra Club (separadas dos hinos) */
if (!CATS.includes("Cifras Gospel")) CATS.push("Cifras Gospel");
const temAcordes = (cp) => /\[[A-G][^\]]*\]/.test(cp || "");
async function carregarHinosLocais() {
  if (!MOSTRAR_HINARIOS) return;
  try {
    const r = await fetch("livros/cantor-cristao.json");
    if (!r.ok) return;
    LOCAIS = (await r.json()).map((s) => ({ ...s, tom: "", tomOrig: "", local: true }));
    LIB = buildLib();
    if (typeof renderLib === "function") renderLib();
  } catch {}
}
/* uma vez: padroniza as partes (Introdução, Verso 1, Refrão…) e tira tablaturas das músicas salvas */
function arrumarPartesSalvas() {
  if (LS.get("dl_partes_v5", false)) return;
  let mudou = 0;
  SAVED = SAVED.map((s) => {
    if (!s.cp) return s;
    const linhas = [];
    for (const l of s.cp.split("\n")) {
      if (/^\s*[A-Ga-g]?\|[-0-9hpbr\/\\~x|() ]{3,}/.test(l) || /^\s*parte \d+ de \d+\s*$/i.test(l)) continue;
      const m = l.trim().match(/^\{(.+)\}$/);
      if (m) {
        const nome = nomeSecao(m[1]);
        if (nome) linhas.push("{" + nome + "}");
        continue;
      }
      linhas.push(l);
    }
    const cp = linhas
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    if (cp !== s.cp) mudou++;
    return cp === s.cp ? s : { ...s, cp };
  });
  if (mudou) LS.set("dl_cancoes", SAVED);
  LS.set("dl_partes_v5", true);
}
arrumarPartesSalvas();
function buildLib() {
  const savedById = new Map(SAVED.map((s) => [s.id, s]));
  const builtin = BUILTIN.filter((b) => !NAO_PT.has(b.id))
    .concat(LOCAIS)
    .filter((b) => MOSTRAR_HINARIOS || !ehHinario(b));
  const builtinIds = new Set(builtin.map((b) => b.id));
  const out = builtin.map((b) => {
    const saved = savedById.get(b.id);
    return saved ? { ...b, ...saved, builtin: true, pd: b.pd, fonte: b.fonte } : { ...b, builtin: true };
  });
  SAVED.forEach((s) => {
    if (!builtinIds.has(s.id)) out.push({ cat: "Minhas", ...s, builtin: false });
  });
  return out;
}
let LIB = buildLib();
function storeSong(s) {
  const rec = {
    id: s.id,
    titulo: s.titulo,
    artista: s.artista || "",
    cat: s.cat || "Minhas",
    tom: s.tom || "",
    tomOrig: s.tomOrig || "",
    cp: s.cp || "",
    cc: s.cc || ""
  };
  const i = SAVED.findIndex((x) => x.id === s.id);
  i < 0 ? SAVED.push(rec) : (SAVED[i] = rec);
  LS.set("dl_cancoes", SAVED);
  LIB = buildLib();
  enviarCancoes();
}
function removeSong(id) {
  SAVED = SAVED.filter((x) => x.id !== id);
  LS.set("dl_cancoes", SAVED);
  LIB = buildLib();
  enviarCancoes();
}
/* repertório compartilhado: quando o app roda pelo atalho (servidor deste computador), as músicas
   também ficam no arquivo dados-locais/cancoes.json — qualquer navegador do computador vê as mesmas */
let envioCancoes = null;
function enviarCancoes() {
  if (!/^https?:$/.test(location.protocol)) return;
  clearTimeout(envioCancoes);
  envioCancoes = setTimeout(() => {
    fetch("api/cancoes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(SAVED) }).catch(() => {});
  }, 1200);
}
async function sincronizarCancoes() {
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    const r = await fetch("api/cancoes", { cache: "no-store" });
    if (!r.ok) return;
    const srv = await r.json();
    if (!Array.isArray(srv)) return;
    const ids = new Set(SAVED.map((s) => s.id));
    let novas = 0;
    for (const s of srv)
      if (s && s.id && s.cp && !ids.has(s.id)) {
        SAVED.push(s);
        novas++;
      }
    if (novas) {
      LS.set("dl_cancoes", SAVED);
      LIB = buildLib();
      if (typeof renderLib === "function") renderLib();
      toast(novas + " músicas carregadas do repertório deste computador");
    }
    /* o arquivo fica com a soma do que este navegador e o arquivo tinham */
    if (SAVED.length && (novas || srv.length !== SAVED.length)) enviarCancoes();
  } catch {
    /* app aberto sem o servidor (ou na internet): segue só com o navegador */
  }
}
const songItem = (s) => ({
  tipo: "cancao",
  titulo: s.titulo,
  artista: s.artista || "",
  tom: s.tom || detectKey(s.cp),
  tomOrig: s.tomOrig || s.tom || "",
  cp: s.cp,
  libId: s.id
});

/* ============ culto ============ */
const today = () => new Date().toISOString().slice(0, 10);
function blankCulto() {
  return {
    mig2: true,
    titulo: "Devocional no Lar",
    tema: "",
    data: today(),
    versao: VERSAO_PADRAO,
    secoes: MOMENTOS_PADRAO.map(([t, d]) => ({ titulo: t, desc: d, itens: [] }))
  };
}

/* Transforma um devocional (js/devocionais.js) num culto completo, na ordem
   do culto reformado: chamada, cântico, leitura, catecismo, exposição,
   aplicação, oração e bênção. */
/* mapa do versículo montado a partir dos slides de exposição (cada slide vira um ramo):
   título do slide, o 1º tópico como explicação e as ligações bíblicas com os outros tópicos como sentido */
const curto = (t, n = 110) => {
  t = String(t || "").trim();
  return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t;
};
function mapaAutomatico(refCentral, expos, extras = []) {
  const ramos = expos
    .filter((it) => it && it.tipo === "expo")
    .map((it) => {
      const tp = String(it.topicos || "")
        .split("\n")
        .map((x) => x.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "").trim())
        .filter(Boolean);
      return {
        titulo: curto(it.titulo, 40),
        explicacao: curto(tp[0]),
        refs: (it.refs || []).slice(0, 2).map((r, k) => ({ ref: r.ref, ligacao: curto(tp[k + 1] || (r.j ? "palavras de Jesus" : ""), 80) }))
      };
    })
    .concat(extras)
    .filter((r) => r.titulo)
    .slice(0, 6);
  return ramos.length && refCentral ? { tipo: "mapa", ref: refCentral, ver: VERSAO_PADRAO, ramos } : null;
}
function devocionalCulto(d) {
  const ver = VERSAO_PADRAO;
  const biblia = (ref) => ({ tipo: "biblia", ref, ver });
  const texto = (titulo, linhas) => ({ tipo: "texto", titulo, corpo: [].concat(linhas).join("\n") });
  const cantico = (id) => {
    const s = LIB.find((x) => x.id === id && x.cp);
    return s ? songItem(s) : texto("Cântico", ["(cântico “" + id + "” não encontrado na biblioteca)"]);
  };
  const refs = (txt) =>
    String(txt || "")
      .split(";")
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => (/^j\s*:/i.test(r) ? { ref: r.replace(/^j\s*:\s*/i, ""), j: true } : { ref: r }));
  const [c1, c2] = d.canticos || [];
  return {
    mig2: true,
    titulo: d.titulo,
    tema: `Semana ${d.n} · Catecismo ${d.q}`,
    data: today(),
    versao: ver,
    devocional: d.n,
    secoes: [
      {
        titulo: "Chamada à adoração",
        desc: "Adoremos ao Senhor",
        itens: [
          biblia(d.chamada),
          texto("Oração de invocação", [
            "Senhor, estamos aqui em família para te adorar.",
            "Abre os nossos ouvidos e o nosso coração.",
            "Hoje vamos aprender: " + d.titulo + "."
          ])
        ]
      },
      { titulo: "Cântico", desc: "Cantemos juntos", itens: c1 ? [cantico(c1)] : [] },
      { titulo: "Leitura da Palavra", desc: d.leitura, itens: [biblia(d.leitura)] },
      {
        titulo: "Catecismo",
        desc: "Breve Catecismo de Westminster · pergunta " + d.q,
        itens: [texto("Pergunta " + d.q, [d.pergunta, "", d.resposta, "", "Para os pequenos:", d.simples])]
      },
      {
        titulo: "Exposição da Palavra",
        desc: d.titulo,
        itens: (d.pontos || []).map(([titulo, topicos, r]) => ({ tipo: "expo", titulo, topicos: topicos.join("\n"), refs: refs(r), ver }))
      },
      {
        titulo: "Aplicação para a família",
        desc: "Para viver esta semana",
        itens: [texto("Para conversar", d.conversa), texto("Desafio da semana", d.desafio), biblia(d.versiculo)]
      },
      ...(() => {
        const expos = (d.pontos || []).map(([titulo, topicos, r]) => ({
          tipo: "expo",
          titulo,
          topicos: topicos.join("\n"),
          refs: refs(r)
        }));
        const m = mapaAutomatico(d.versiculo || d.leitura, expos, [
          {
            titulo: "Catecismo · P" + d.q,
            explicacao: curto(d.simples || d.resposta),
            refs: [{ ref: d.leitura, ligacao: "o texto que lemos hoje" }]
          },
          {
            titulo: "Para viver",
            explicacao: curto([].concat(d.desafio || [])[0]),
            refs: [{ ref: d.chamada, ligacao: "a chamada à adoração" }]
          }
        ]);
        return m ? [{ titulo: "Mapa do versículo", desc: "Como a Bíblia explica a Bíblia", itens: [m] }] : [];
      })(),
      {
        titulo: "Oração e bênção",
        desc: "Vamos orar juntos",
        itens: [texto("Vamos orar", d.oracao), ...(c2 ? [cantico(c2)] : []), biblia(BENCAOS[(d.n - 1) % BENCAOS.length])]
      }
    ]
  };
}
/* ============ culto ============ */
const SCHEMA = 2;
function normalizeCulto(c) {
  if (!c || !Array.isArray(c.secoes)) throw new Error("formato");
  /* migração: a fonte antiga (bible-api.com) deixou de ter português */
  if (!c.mig2) {
    if (c.versao === "almeida" || c.versao === "web") c.versao = "livre";
    c.secoes.forEach((s) =>
      s.itens.forEach((it) => {
        if (!it.verses && (it.ver === "almeida" || it.ver === "web")) it.ver = "livre";
        (it.refs || []).forEach((r) => {
          if (!r.verses && it.ver === "livre") delete r.err;
        });
      })
    );
    c.mig2 = true;
  }
  c.secoes.forEach((s) =>
    s.itens.forEach((it) => {
      delete it.err;
      (it.refs || []).forEach((r) => delete r.err);
    })
  );
  return c;
}
// eslint-disable-next-line prefer-const -- reatribuída em painel.js (abrir/novo/exemplo)
let C = normalizeCulto(LS.get("dl_culto", null) || sampleCulto());

function saveAgo(ts) {
  if (!ts) return "nunca";
  const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return "agora";
  const m = Math.round(s / 60);
  if (m < 60) return "há " + m + " min";
  const h = Math.round(m / 60);
  if (h < 24) return "há " + h + " h";
  const d = Math.round(h / 24);
  return "há " + d + (d === 1 ? " dia" : " dias");
}
function renderSaveInfo() {
  const el = $("#saveInfo");
  if (!el) return;
  const meta = LS.get("dl_meta", {}) || {};
  const bk = LS.get("dl_backup", 0);
  el.textContent =
    "Salvo neste navegador " + saveAgo(meta.salvoEm) + " · último arquivo de backup " + (bk ? saveAgo(bk) : "nunca (use “Salvar arquivo”)");
}
const save = () => {
  LS.set("dl_culto", C);
  LS.set("dl_meta", { schema: SCHEMA, salvoEm: Date.now() });
  renderSaveInfo();
};
/* Lembrete de backup: uma vez por sessão, se faz tempo que o usuário não salva um arquivo. */
function remindBackup() {
  const bk = LS.get("dl_backup", 0);
  const hasContent = (C.secoes || []).some((s) => (s.itens || []).length);
  if (!hasContent) return;
  let msg = "";
  if (!bk) msg = "Dica: use Culto → Salvar arquivo para guardar um backup do culto.";
  else if (Date.now() - bk > DIAS_LEMBRETE_BACKUP * 864e5)
    msg = "Já faz " + Math.round((Date.now() - bk) / 864e5) + " dias sem salvar um arquivo. Culto → Salvar arquivo.";
  if (!msg) return;
  try {
    if (sessionStorage.getItem("dl_bk_reminded")) return;
    sessionStorage.setItem("dl_bk_reminded", "1");
  } catch {}
  setTimeout(() => toast(msg), 1800);
}
