/* core.js - logica pura compartilhada: referencias biblicas, teoria musical, ChordPro e conversor de cifra. */
/* Compativel com navegador (window.DL) e Node (module.exports) para permitir testes automatizados. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.DL = Object.assign(root.DL || {}, api);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const BOOKS = [
    ["Gênesis", "Gn", "Genesis"],
    ["Êxodo", "Êx", "Exodus"],
    ["Levítico", "Lv", "Leviticus"],
    ["Números", "Nm", "Numbers"],
    ["Deuteronômio", "Dt", "Deuteronomy"],
    ["Josué", "Js", "Joshua"],
    ["Juízes", "Jz", "Judges"],
    ["Rute", "Rt", "Ruth"],
    ["1 Samuel", "1Sm", "1 Samuel"],
    ["2 Samuel", "2Sm", "2 Samuel"],
    ["1 Reis", "1Rs", "1 Kings"],
    ["2 Reis", "2Rs", "2 Kings"],
    ["1 Crônicas", "1Cr", "1 Chronicles"],
    ["2 Crônicas", "2Cr", "2 Chronicles"],
    ["Esdras", "Ed", "Ezra"],
    ["Neemias", "Ne", "Nehemiah"],
    ["Ester", "Et", "Esther"],
    ["Jó", "Jó", "Job"],
    ["Salmos", "Sl", "Psalms"],
    ["Provérbios", "Pv", "Proverbs"],
    ["Eclesiastes", "Ec", "Ecclesiastes"],
    ["Cânticos", "Ct", "Song of Solomon"],
    ["Isaías", "Is", "Isaiah"],
    ["Jeremias", "Jr", "Jeremiah"],
    ["Lamentações", "Lm", "Lamentations"],
    ["Ezequiel", "Ez", "Ezekiel"],
    ["Daniel", "Dn", "Daniel"],
    ["Oséias", "Os", "Hosea"],
    ["Joel", "Jl", "Joel"],
    ["Amós", "Am", "Amos"],
    ["Obadias", "Ob", "Obadiah"],
    ["Jonas", "Jn", "Jonah"],
    ["Miquéias", "Mq", "Micah"],
    ["Naum", "Na", "Nahum"],
    ["Habacuque", "Hc", "Habakkuk"],
    ["Sofonias", "Sf", "Zephaniah"],
    ["Ageu", "Ag", "Haggai"],
    ["Zacarias", "Zc", "Zechariah"],
    ["Malaquias", "Ml", "Malachi"],
    ["Mateus", "Mt", "Matthew"],
    ["Marcos", "Mc", "Mark"],
    ["Lucas", "Lc", "Luke"],
    ["João", "Jo", "John"],
    ["Atos", "At", "Acts"],
    ["Romanos", "Rm", "Romans"],
    ["1 Coríntios", "1Co", "1 Corinthians"],
    ["2 Coríntios", "2Co", "2 Corinthians"],
    ["Gálatas", "Gl", "Galatians"],
    ["Efésios", "Ef", "Ephesians"],
    ["Filipenses", "Fp", "Philippians"],
    ["Colossenses", "Cl", "Colossians"],
    ["1 Tessalonicenses", "1Ts", "1 Thessalonians"],
    ["2 Tessalonicenses", "2Ts", "2 Thessalonians"],
    ["1 Timóteo", "1Tm", "1 Timothy"],
    ["2 Timóteo", "2Tm", "2 Timothy"],
    ["Tito", "Tt", "Titus"],
    ["Filemom", "Fm", "Philemon"],
    ["Hebreus", "Hb", "Hebrews"],
    ["Tiago", "Tg", "James"],
    ["1 Pedro", "1Pe", "1 Peter"],
    ["2 Pedro", "2Pe", "2 Peter"],
    ["1 João", "1Jo", "1 John"],
    ["2 João", "2Jo", "2 John"],
    ["3 João", "3Jo", "3 John"],
    ["Judas", "Jd", "Jude"],
    ["Apocalipse", "Ap", "Revelation"]
  ];
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[\s.]/g, "");
  const raw = (s) => s.toLowerCase().replace(/[\s.]/g, "");
  const BMAP = {},
    BMAPA = {};
  BOOKS.forEach((b, i) =>
    [b[0], b[1]].forEach((n) => {
      BMAP[norm(n)] = i;
      BMAPA[raw(n)] = i;
    })
  );
  /* nomes completos já normalizados: evita renormar os 66 livros a cada busca por prefixo */
  const BNORM = BOOKS.map((b) => norm(b[0]));
  [
    ["Salmo", 18],
    ["Cantares", 21],
    ["Apoc", 65],
    ["Mat", 39]
  ].forEach(([n, i]) => {
    BMAP[norm(n)] = i;
  });
  function parseRef(s) {
    const m = String(s)
      .trim()
      .match(/^(.+?)\s*(\d+)(?:\s*[:.,]\s*(\d+)(?:\s*[-–]\s*(\d+))?)?$/);
    if (!m) return null;
    let bi = BMAPA[raw(m[1])];
    if (bi == null) bi = BMAP[norm(m[1])];
    if (bi == null) {
      const k = norm(m[1]);
      if (k.length < 2) return null;
      bi = BNORM.findIndex((n) => n.startsWith(k));
      if (bi < 0) return null;
    }
    const v1 = m[3] ? +m[3] : null;
    return { b: bi, c: +m[2], v1, v2: m[4] ? +m[4] : v1 };
  }
  const refLabel = (r) => `${BOOKS[r.b][0]} ${r.c}${r.v1 ? ":" + r.v1 + (r.v2 && r.v2 !== r.v1 ? "-" + r.v2 : "") : ""}`;

  function segsOf(l) {
    const p = l.split(/\[([^\]]*)\]/);
    const g = [{ ch: "", tx: p[0] }];
    for (let i = 1; i < p.length; i += 2) g.push({ ch: p[i], tx: p[i + 1] || "" });
    return g.filter((x, i) => i > 0 || x.tx);
  }
  /* nomes das partes da música padronizados (Cifra Club usa "Primeira Parte", "Refrão"...):
     Introdução · Verso 1, 2… · Pré-refrão · Refrão · Ponte · Solo · Interlúdio · Final.
     Devolve "" para partes de tablatura (somem). */
  const ORDINAIS = {
    primeira: 1,
    primeiro: 1,
    segunda: 2,
    segundo: 2,
    terceira: 3,
    terceiro: 3,
    quarta: 4,
    quarto: 4,
    quinta: 5,
    quinto: 5,
    sexta: 6,
    sexto: 6,
    setima: 7,
    setimo: 7,
    tercera: 3,
    primera: 1
  };
  function nomeSecao(rot) {
    const r = String(rot || "").trim(),
      n = r
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
    if (!r) return "";
    if (/^tab\b|tablatura|dedilhado|riff/.test(n)) return "";
    if (/^(intro|introducao)\b/.test(n)) return "Introdução";
    if (/pre[- ]?refrao|pre[- ]?coro|pre[- ]?chorus/.test(n)) return "Pré-refrão";
    if (/refrao|rfrao|refrain|coro\b|chorus/.test(n)) return /final|ultimo/.test(n) ? "Refrão final" : "Refrão";
    if (/ponte|bridge/.test(n)) return "Ponte";
    if (/^solo|instrumental|base do solo/.test(n)) return "Solo";
    if (/interludio|passagem|virada|^int\.?$/.test(n)) return "Interlúdio";
    if (/^(final|finalizacao|outro|encerramento|ultima parte)\b/.test(n)) return "Final";
    let m = n.match(
      /^(primeira|primera|primeiro|segunda|segundo|terceira|terceiro|tercera|quarta|quarto|quinta|quinto|sexta|sexto|setima|setimo) (parte|estrofe|verso)/
    );
    if (m) return ORDINAIS[m[1]] ? "Verso " + ORDINAIS[m[1]] : "Verso";
    if (/^verso undefined$/.test(n)) return "Verso";
    m = n.match(/^(parte|estrofe|verso|verse)\s*(\d+)/);
    if (m) return "Verso " + m[2];
    if (/^(parte|estrofe|verso|verse)$/.test(n)) return "Verso";
    return r;
  }
  function parseCP(cp) {
    const st = [];
    let cur = { label: "", lines: [] };
    const push = () => {
      if (cur.lines.length) st.push(cur);
      cur = { label: "", lines: [] };
    };
    String(cp || "")
      .replace(/\r/g, "")
      .split("\n")
      .forEach((l) => {
        if (!l.trim()) {
          push();
          return;
        }
        const m = l.trim().match(/^\{(.+)\}$/);
        if (m) {
          push();
          cur.label = nomeSecao(m[1]);
          return;
        }
        if (isTab(l)) return;
        cur.lines.push(segsOf(l.trimEnd()));
      });
    push();
    return st;
  }

  const SH = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"],
    FL = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
  const KEYS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"],
    KEYSM = ["Cm", "C#m", "Dm", "Ebm", "Em", "Fm", "F#m", "Gm", "G#m", "Am", "Bbm", "Bm"];
  const FLATK = ["F", "Bb", "Eb", "Ab", "Db", "Gb", "Dm", "Gm", "Cm", "Fm", "Bbm", "Ebm"];
  const noteIdx = (n) => {
    const i = SH.indexOf(n);
    return i < 0 ? FL.indexOf(n) : i;
  };
  const CHORD_RE = /^\(?[A-G][#b]?(?:maj|min|dim|aug|sus|add|[mM°º+\-0-9()#b])*(?:\/[A-G][#b]?)?\)?$/;
  const isChordTok = (t) => CHORD_RE.test(String(t).trim());
  function keyParts(k) {
    const m = String(k || "")
      .trim()
      .match(/^([A-G][#b]?)(m?)/);
    return m ? { r: m[1], m: m[2] } : null;
  }
  function keyShift(k, n) {
    const p = keyParts(k);
    if (!p) return k || "";
    const i = noteIdx(p.r);
    if (i < 0) return k;
    const t = (i + n + 120) % 12;
    return p.m ? KEYSM[t] : KEYS[t];
  }
  const normKey = (k) => (k ? keyShift(k, 0) : "");
  function trChord(c, n, flat) {
    return String(c).replace(/(^|\/)([A-G])([#b]?)/g, (m, pre, a, x) => {
      const i = noteIdx(a + x);
      return i < 0 ? m : pre + (flat ? FL : SH)[(i + n + 120) % 12];
    });
  }
  function transposeCP(cp, n, toKey) {
    const flat = FLATK.includes(toKey);
    return String(cp || "").replace(/\[([^\]]+)\]/g, (m, c) => (isChordTok(c) ? "[" + trChord(c.trim(), n, flat) + "]" : m));
  }
  function keyDiff(from, to) {
    const a = keyParts(from),
      b = keyParts(to);
    if (!a || !b) return 0;
    return (noteIdx(b.r) - noteIdx(a.r) + 12) % 12;
  }
  function detectKey(cp) {
    const m = String(cp || "").match(/\[([A-G][#b]?)(m(?!aj))?[^\]]*\]/);
    if (!m) return "";
    const i = noteIdx(m[1]);
    return i < 0 ? "" : (m[2] ? KEYSM : KEYS)[i];
  }
  function setSongKey(s, newKey) {
    newKey = normKey(newKey);
    const from = normKey(s.tom) || detectKey(s.cp);
    if (!newKey) return;
    if (!from || from === newKey) {
      s.tom = newKey;
      return;
    }
    s.cp = transposeCP(s.cp, keyDiff(from, newKey), newKey);
    s.tom = newKey;
    if (!s.tomOrig) s.tomOrig = from;
  }
  function shiftSong(s, n) {
    const from = normKey(s.tom) || detectKey(s.cp) || "C";
    setSongKey(s, keyShift(from, n));
  }
  function keyOpts(sel) {
    const m = /m$/.test(sel || "");
    return (m ? KEYSM : KEYS).map((k) => `<option ${k === sel ? "selected" : ""}>${k}</option>`).join("");
  }
  /* converte cifra no formato "acordes em cima da letra" (Cifra Club) para [G]Le[D]tra */
  const IGN = /^(\|+|x\d+|\d+x|\(\d+x\)|\(x\d+\)|-+|\.+|\/|%)$/i;
  function isChordLine(l) {
    const t = String(l).trim().split(/\s+/).filter(Boolean);
    if (!t.length) return false;
    let n = 0;
    for (const x of t) {
      if (isChordTok(x)) n++;
      else if (!IGN.test(x)) return false;
    }
    return n > 0;
  }
  const isTab = (l) => /^\s*[A-Ga-g]?\|[-0-9hpbr\/\\~x|() ]{3,}/.test(l) || /^\s*parte \d+ de \d+/i.test(l);
  const isJunk = (l) =>
    /^\s*(composição|colaboração|cifra club|afinação|capotraste|vídeo aula|aula de violão|exibir cifra|tom\s*:)/i.test(l);
  function mergeChords(cl, ly) {
    const pos = [];
    const re = /\S+/g;
    let m;
    while ((m = re.exec(cl))) if (isChordTok(m[0])) pos.push([m.index, m[0].replace(/^\((.*)\)$/, "$1")]);
    let s = ly.replace(/\s+$/, "");
    for (let k = pos.length - 1; k >= 0; k--) {
      const [i, c] = pos[k];
      if (s.length < i) s = s.padEnd(i, " ");
      s = s.slice(0, i) + "[" + c + "]" + s.slice(i);
    }
    return s
      .trim()
      .replace(/^((?:\[[^\]]+\])+)\s+/, "$1")
      .replace(/ {2,}/g, " ");
  }
  function convertCifra(txt) {
    txt = String(txt || "")
      .replace(/[\u200b\u200c\u200d\u2060\ufeff]/g, "")
      .replace(/[\u00a0\u2007\u202f]/g, " ")
      .replace(/\r/g, "")
      .replace(/\t/g, "    ");
    const tm = txt.match(/^\s*tom\s*:\s*([A-G][#b]?m?)/im),
      tom = tm ? normKey(tm[1]) : "";
    const lines = txt.split("\n");
    if (!lines.some(isChordLine))
      return {
        cp: txt
          .split("\n")
          .filter((l) => !/^\s*tom\s*:/i.test(l))
          .join("\n")
          .trim(),
        tom,
        converted: false
      };
    const out = [];
    /* o cabeçalho do Cifra Club (título, artista) vem antes do primeiro acorde ou rótulo: pula */
    let start = lines.findIndex((l) => isChordLine(l) || /^\s*\[[^\]]+\]/.test(l));
    if (start < 0) start = 0;
    for (let i = start; i < lines.length; i++) {
      let l = lines[i];
      if (isTab(l) || isJunk(l)) continue;
      const lab = l.match(/^\s*\[([^\]]+)\]\s*(.*)$/);
      if (lab && !isChordTok(lab[1])) {
        const nome = nomeSecao(lab[1]);
        if (!nome) continue;
        if (out.length && out[out.length - 1] !== "") out.push("");
        out.push("{" + nome + "}");
        l = lab[2];
        if (!l.trim()) continue;
      }
      if (isChordLine(l)) {
        const nx = lines[i + 1];
        if (nx !== undefined && nx.trim() && !isChordLine(nx) && !isTab(nx) && !isJunk(nx) && !/^\s*\[[^\]]+\]/.test(nx)) {
          out.push(mergeChords(l, nx));
          i++;
        } else
          out.push(
            l
              .trim()
              .split(/\s+/)
              .filter(isChordTok)
              .map((c) => "[" + c.replace(/^\((.*)\)$/, "$1") + "]")
              .join(" ")
          );
        continue;
      }
      out.push(l.trim());
    }
    return {
      cp: out
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim(),
      tom,
      converted: true
    };
  }

  return {
    BOOKS: BOOKS,
    norm: norm,
    raw: raw,
    parseRef: parseRef,
    refLabel: refLabel,
    segsOf: segsOf,
    parseCP: parseCP,
    nomeSecao: nomeSecao,
    SH: SH,
    FL: FL,
    KEYS: KEYS,
    KEYSM: KEYSM,
    FLATK: FLATK,
    noteIdx: noteIdx,
    isChordTok: isChordTok,
    keyParts: keyParts,
    keyShift: keyShift,
    normKey: normKey,
    trChord: trChord,
    transposeCP: transposeCP,
    keyDiff: keyDiff,
    detectKey: detectKey,
    setSongKey: setSongKey,
    shiftSong: shiftSong,
    keyOpts: keyOpts,
    convertCifra: convertCifra
  };
});
