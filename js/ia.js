/* ==========================================================================
   ia.js — ASSISTENTE DE IA (aba "Assistente")
   Você dá a direção (ex.: "Estudo em Romanos 8, 2 cânticos"); a IA devolve um
   culto em JSON; o app valida as referências, resolve os cânticos da biblioteca
   e monta o roteiro com devocionalCulto/normalizeCulto (mesmo caminho dos 52
   devocionais). Requer o proxy local: npm run ia (porta 8787).
   ========================================================================== */

/* Onde está a IA:
   • no atalho "Devocional no Lar" (npm run app) e na Vercel: no mesmo endereço do app (/api/...)
   • no Live Preview do VS Code: no programa à parte "npm run ia" (porta 8787) */
let IA_URL = "";
const iaPronta = fetch("api/status", { cache: "no-store" })
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then((j) => {
    if (!j || j.servidor === undefined) throw new Error();
  })
  .catch(async () => {
    /* aberto por outro endereço (Live Server do VS Code): usa o servidor do atalho, se estiver ligado */
    try {
      const r = await fetch("http://127.0.0.1:3000/api/status", { cache: "no-store" });
      const j = await r.json();
      if (j && j.servidor === "local") {
        IA_URL = "http://127.0.0.1:3000";
        return;
      }
    } catch {
      /* não está ligado */
    }
    IA_URL = "http://127.0.0.1:8787";
  });
/* chama a IA. No app da internet a dona da chave pode exigir uma senha (DL_SENHA na Vercel):
   o app pede uma vez e guarda neste navegador. */
async function iaPost(body) {
  await iaPronta;
  for (let tent = 0; tent < 2; tent++) {
    const r = await fetch((IA_URL || ".") + "/api/gerar", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-DL-Senha": LS.get("dl_senha", "") },
      body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && tent === 0) {
      const s = prompt("Senha da IA do Devocional no Lar:");
      if (!s) throw new Error("A IA precisa da senha.");
      LS.set("dl_senha", s.trim());
      continue;
    }
    if (!r.ok || j.error) throw new Error(j.error || `http ${r.status}`);
    return String(j.content || "");
  }
  throw new Error("Senha da IA incorreta.");
}
/* mensagem clara quando a IA não responde */
function iaErro(e) {
  if (/failed to fetch|networkerror|load failed/i.test(e.message))
    return location.hostname === "127.0.0.1" || location.hostname === "localhost"
      ? "A IA está desligada. Abra o app pelo atalho “Devocional no Lar” da área de trabalho (ou rode npm run ia no VS Code)."
      : "Sem conexão com a internet.";
  return e.message;
}

/* cânticos que a IA pode escolher: os hinos com cifra + as músicas com cifra guardadas no app
   (Cifras Gospel e Minhas). O Cantor Cristão fica de fora: só tem letra, sem acordes. */
function iaCanticosDisponiveis() {
  const vistos = new Set();
  return (MOSTRAR_HINARIOS ? HINARIO.filter((s) => s.cp) : [])
    .map((s) => ({ ...s, tipo: "hino" }))
    .concat(LIB.filter((s) => s.cp && !HINARIO.includes(s)).map((s) => ({ ...s, tipo: "gospel" })))
    .filter((s) => {
      if (vistos.has(s.id) || (typeof NAO_PT !== "undefined" && NAO_PT.has(s.id))) return false;
      vistos.add(s.id);
      return true;
    });
}
/* A IA gratuita aceita pedidos pequenos (≈8 mil "pedaços" por minuto). Por isso ela recebe uma
   seleção sorteada a cada pedido (40 hinos + 50 gospel), numerada: número gasta bem menos que o código. */
let IA_CANT_NUM = [];
function iaListaCanticos() {
  const sorteia = (L, n) => {
    const a = L.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, n);
  };
  const todos = iaCanticosDisponiveis();
  const hinos = sorteia(
    todos.filter((s) => s.tipo === "hino"),
    40
  );
  const gospel = sorteia(
    todos.filter((s) => s.tipo === "gospel"),
    hinos.length ? 50 : 90
  );
  IA_CANT_NUM = hinos.concat(gospel).map((s) => s.id);
  const linha = (L, ini) => L.map((s, i) => ini + i + 1 + " " + s.titulo).join("; ");
  return (hinos.length ? "Hinos: " + linha(hinos, 0) + "\n" : "") + "Gospel (contemporâneos): " + linha(gospel, hinos.length);
}
/* número (ou código) que a IA devolveu → cântico */
function iaAcharEscolhido(v, disponiveis) {
  const n = Number(String(v).trim());
  const id = Number.isInteger(n) && n >= 1 && n <= IA_CANT_NUM.length ? IA_CANT_NUM[n - 1] : String(v);
  return disponiveis.find((x) => x.id === id);
}
/* Contrato de saída explicado para o modelo (mantido em JSON para o app validar). */
function iaSystemPrompt() {
  return [
    "Você é um assistente litúrgico reformado que monta o roteiro de um culto em família.",
    "O culto segue o molde reformado (sola Scriptura, solus Christus): a Palavra é o centro, a exposição é o ponto principal e tudo se submete à Escritura.",
    "O usuário informa SOMENTE o texto bíblico. Inferia você mesmo o título, o tema, o público, a duração e os cânticos, de forma coerente com o texto.",
    "A exposição deve ser reformada e exegetética: contexto histórico-literário, sentido original do texto, unidade da Escritura, Cristo no centro e aplicação piedosa. Explique o texto (versículo a versículo quando couber), não apenas resuma.",
    "Responda SOMENTE com um objeto JSON válido, sem markdown, sem comentários.",
    "Formato exato:",
    '{"titulo":string,"tema":string,"canticos":[numero,numero,numero],"secoes":[{"titulo":string,"desc":string,"itens":[item]}]}',
    "Item é um destes: ",
    '{"tipo":"biblia","ref":string,"ver"?:string} (ver opcional; padrão "livre");',
    '{"tipo":"cancao","libId":string} (libId TEM de ser um id da lista de cânticos abaixo);',
    '{"tipo":"expo","titulo":string,"topicos":[string],"refs":[{"ref":string,"j"?:boolean}],"img":string};',
    '{"tipo":"texto","titulo":string,"corpo":string};',
    '{"tipo":"mapa","ref":string,"ramos":[{"titulo":string,"explicacao":string,"refs":[{"ref":string,"ligacao":string}]}]}.',
    "Use referências bíblicas válidas (ex.: 'Romanos 8:1-11', 'Sl 23'). 'j:true' marca falas de Jesus.",
    "Nas ligações bíblicas use sempre trechos curtos com versículos (ex.: 'Salmos 119:105', 'João 15:1-5'), nunca um capítulo inteiro.",
    "Em cada item expo, 'img' é a ilustração animada que mais ajuda a entender aquele slide. Use um destes ids: " +
      Object.entries(ILUS)
        .filter(([id]) => !(S.theme !== "criancas" && ILU_INFANTIL.has(id)))
        .map(([id, il]) => `${id} (${il.nome})`)
        .join(", ") +
      ".",
    "Monte a liturgia no molde reformado, nesta ordem EXATA de seções (cada seção com seus itens):",
    "1. 'Chamada à adoração' — comece SEMPRE com um SALMO DE GRATIDÃO E ADORAÇÃO (item biblia, trecho de 4 a 8 versículos de Salmos, ex.: Salmos 100:1-5, Salmos 103:1-5, Salmos 95:1-7, Salmos 107:1-9, Salmos 118:1-6, Salmos 136:1-4, Salmos 145:1-9, Salmos 92:1-5), escolhido de acordo com o princípio da GRATIDÃO e ligado ao tema principal.",
    "2. 'Oração de gratidão' — item texto, curto.",
    "3. 'Leitura de convocação' — use SEMPRE um SALMO DE CONFISSÃO DE PECADOS / ARREPENDIMENTO (item biblia, trecho de 4 a 8 versículos de Salmos, ex.: Salmos 51:1-12, Salmos 32:1-5, Salmos 130:1-8, Salmos 25:4-11, Salmos 86:1-7, Salmos 139:23-24, Salmos 143:1-8), escolhido de acordo com o princípio da CONFISSÃO DE PECADOS e ligado ao tema principal.",
    "4. 'Oração de confissão de pecados' — item texto.",
    "5. 'Cânticos' — inclua a seção 'Cânticos' (pode ficar sem itens); os 3 cânticos vêm do campo 'canticos'.",
    "6. 'Leitura da Palavra' — o texto principal (item biblia).",
    "7. 'Oração' — item texto.",
    "8. 'Exposição do tema' — a explicação do tema principal (itens expo) com exegese.",
    "9. 'Ligações bíblicas' — outros versículos anexados ao texto principal (item expo com refs).",
    "10. 'Aplicação para a vida' — item texto.",
    "11. 'Tópicos sobre o tema' — 5 tópicos (um item expo com 5 tópicos).",
    "12. 'Aprofundamento' (OBRIGATÓRIA) — inclua SEMPRE esta seção: algo a mais sobre o tema e uma CITAÇÃO literal de um reformador (ex.: João Calvino, Martinho Lutero, Agostinho, Jonathan Edwards) com o nome do autor, ligada ao tema.",
    "13. 'Mapa do versículo' (OBRIGATÓRIA) — UM item mapa: 'ref' é UM versículo-chave do texto (no máximo 2 versículos, nunca o trecho inteiro); 4 a 6 'ramos', cada um com um 'titulo' curto (2 a 5 palavras, uma parte do versículo ou da doutrina), uma 'explicacao' curta (até 14 palavras) e 1 ou 2 'refs' de OUTROS textos bíblicos curtos, cada um com 'ligacao' (até 12 palavras) dizendo como aquele texto explica ou confirma o versículo principal.",
    "14. 'Oração pelos familiares' — item texto.",
    "15. 'Oração final' — item texto.",
    "NÃO omita nenhuma das 15 seções; a seção 'Aprofundamento' com a citação do reformador e o 'Mapa do versículo' são obrigatórios.",
    "Gere as 15 seções COMPLETAS, do começo ao fim, sem parar na exposição.",
    "TODOS os textos bíblicos e cânticos devem ser escolhidos com base no TEMA PRINCIPAL.",
    "No campo 'canticos' coloque exatamente 3 NÚMEROS da lista abaixo (cânticos em português, com cifra) ligados ao tema.",
    MOSTRAR_HINARIOS ? "Misture: quando combinarem com o tema, escolha pelo menos 1 hino e pelo menos 1 cântico gospel contemporâneo." : "",
    "Lista de cânticos (número e título):",
    iaListaCanticos()
  ].join("\n");
}

/* A IA às vezes muda o nome dos campos (sections, items, type, tópicos…).
   Aqui tudo é trazido para o formato esperado antes de montar o roteiro. */
function iaNormaliza(o) {
  if (Array.isArray(o)) return o.map(iaNormaliza);
  if (!o || typeof o !== "object") return o;
  const ALIAS = {
    secoes: ["secoes", "seções", "sections", "momentos", "liturgia", "roteiro"],
    itens: ["itens", "items", "elementos", "conteudo", "conteúdo"],
    tipo: ["tipo", "type", "kind"],
    topicos: ["topicos", "tópicos", "topics", "pontos"],
    refs: ["refs", "referencias", "referências", "ligacoes", "ligações", "references"],
    titulo: ["titulo", "título", "title", "nome"],
    corpo: ["corpo", "texto", "body", "content", "conteudo_texto"],
    ref: ["ref", "referencia", "referência", "reference", "passagem"],
    canticos: ["canticos", "cânticos", "hinos", "songs"],
    desc: ["desc", "descricao", "descrição", "description"],
    tema: ["tema", "theme"]
  };
  const out = {};
  for (const [k, v] of Object.entries(o)) {
    const alvo = Object.keys(ALIAS).find((a) => ALIAS[a].includes(k.toLowerCase())) || k;
    if (out[alvo] === undefined) out[alvo] = iaNormaliza(v);
  }
  if (typeof out.tipo === "string") {
    const t = semAcento(out.tipo);
    out.tipo = /bibl|leitura|scripture|bible/.test(t)
      ? "biblia"
      : /expo|topic|estudo/.test(t)
        ? "expo"
        : /canc|cant|hino|song/.test(t)
          ? "cancao"
          : t === "texto" || /text|orac|prayer/.test(t)
            ? "texto"
            : out.tipo;
  }
  return out;
}
const iaSecoesUteis = (culto) => culto.secoes.filter((s) => s.itens.some((it) => it.tipo !== "cancao")).length;

/* Converte o JSON cru da IA no formato de itens do roteiro, resolvendo cânticos. */
function iaMaterialize(study) {
  study = iaNormaliza(study || {});
  const img = (v) => {
    const id = String(v || "")
      .replace(/^ilu:/, "")
      .trim();
    return ILUS[id] ? "ilu:" + id : "";
  };
  const ver = ($("#iaVer") && $("#iaVer").value) || C.versao;
  const criancas = /crian/i.test(($("#iaPublico") && $("#iaPublico").value) || "");
  const out = {
    titulo: String(study.titulo || "Estudo").trim() || "Estudo",
    tema: String(study.tema || "").trim(),
    data: today(),
    versao: ver,
    secoes: []
  };
  const asLines = (v) => (Array.isArray(v) ? v.join("\n") : String(v || ""));
  /* 3 cânticos do hinário (português, com cifra), uma seção por cântico */
  const ids = Array.isArray(study.canticos) ? study.canticos : [];
  const escolhidos = [];
  const disponiveis = iaCanticosDisponiveis();
  for (const id of ids) {
    const s = iaAcharEscolhido(id, disponiveis);
    if (s && !escolhidos.some((y) => y.id === s.id)) escolhidos.push(s);
    if (escolhidos.length === 3) break;
  }
  for (const s of disponiveis) {
    if (escolhidos.length >= 3) break;
    if (s.cp && !escolhidos.some((y) => y.id === s.id)) escolhidos.push(s);
  }
  const cancSecs = escolhidos.map((s) => ({ titulo: s.titulo, desc: "", itens: [songItem(s)] }));

  let inserido = false;
  for (const sec of Array.isArray(study.secoes) ? study.secoes : []) {
    const titulo = String(sec.titulo || "Momento");
    if (!inserido && /cântic/i.test(titulo)) {
      cancSecs.forEach((c) => out.secoes.push(c));
      inserido = true;
      continue;
    }
    const itens = [];
    for (const it of Array.isArray(sec.itens) ? sec.itens : []) {
      if (it.tipo === "biblia" && it.ref) {
        itens.push({ tipo: "biblia", ref: String(it.ref), ver: it.ver || ver });
      } else if (it.tipo === "expo") {
        itens.push({
          tipo: "expo",
          titulo: String(it.titulo || "Slide"),
          topicos: asLines(it.topicos),
          refs: (Array.isArray(it.refs) ? it.refs : []).map((r) =>
            typeof r === "string" ? { ref: r } : { ref: String(r.ref || ""), j: !!r.j }
          ),
          ...(img(it.img) ? { img: img(it.img) } : {}),
          ...(criancas ? { anim: "pop" } : {})
        });
      } else if (it.tipo === "texto") {
        itens.push({ tipo: "texto", titulo: String(it.titulo || ""), corpo: asLines(it.corpo) });
      } else if (it.tipo === "mapa" && it.ref) {
        const ramos = (Array.isArray(it.ramos) ? it.ramos : []).slice(0, 6).map((r) => ({
          titulo: String(r.titulo || ""),
          explicacao: String(r.explicacao || r.corpo || ""),
          refs: (Array.isArray(r.refs) ? r.refs : [])
            .slice(0, 2)
            .map((x) => (typeof x === "string" ? { ref: x, ligacao: "" } : { ref: String(x.ref || ""), ligacao: String(x.ligacao || "") }))
        }));
        if (ramos.length) itens.push({ tipo: "mapa", ref: String(it.ref), ver: it.ver || ver, ramos });
      }
      /* itens de cântico vindos da IA são ignorados: usamos study.canticos */
    }
    out.secoes.push({ titulo, desc: String(sec.desc || ""), itens });
  }
  /* a pergunta do catecismo achada no seu acervo vira um slide no Aprofundamento */
  const q = IA_ACERVO && IA_ACERVO.cat[0];
  if (q) {
    const alvo = out.secoes.find((s) => /aprofund/i.test(s.titulo)) || out.secoes.find((s) => /exposi/i.test(s.titulo));
    if (alvo) alvo.itens.push({ tipo: "texto", titulo: q.fonte + " · " + q.t, corpo: q.p + "\n\n" + q.r });
  }
  /* todo estudo termina com o mapa do versículo: se a IA não mandou, o app monta com os slides da exposição */
  if (!out.secoes.some((s) => s.itens.some((it) => it.tipo === "mapa"))) {
    const leitura = out.secoes.find(
      (s) => /leitura da palavra|texto principal|leitura/i.test(s.titulo) && s.itens.some((it) => it.tipo === "biblia")
    );
    const primeira = (leitura || out.secoes.find((s) => s.itens.some((it) => it.tipo === "biblia")) || { itens: [] }).itens.find(
      (it) => it.tipo === "biblia"
    );
    const m = mapaAutomatico(
      primeira && primeira.ref,
      out.secoes.flatMap((s) => s.itens)
    );
    if (m) {
      const fim = out.secoes.findIndex((s) => /ora[cç][aã]o (pelos|final)/i.test(s.titulo));
      out.secoes.splice(fim < 0 ? out.secoes.length : fim, 0, { titulo: "Mapa do versículo", desc: "", itens: [m] });
    }
  }
  if (!inserido && cancSecs.length) {
    /* sem seção "Cânticos": coloca antes da "Leitura da Palavra" (ou no começo) */
    let idx = out.secoes.findIndex((s) => /leitura/i.test(s.titulo));
    if (idx < 0) idx = 0;
    out.secoes.splice(idx, 0, ...cancSecs);
  }
  return out;
}

/* Confere referências bíblicas e devolve a lista de problemas encontrados. */
function iaValidate(culto) {
  const problemas = [];
  const checar = (ref, onde) => {
    if (!ref) return;
    const p = parseRef(ref);
    if (!p || p.c < 1) problemas.push(`${onde}: “${ref}”`);
  };
  culto.secoes.forEach((s) =>
    s.itens.forEach((it) => {
      if (it.tipo === "biblia") checar(it.ref, s.titulo);
      if (it.tipo === "expo") (it.refs || []).forEach((r) => checar(r.ref, s.titulo));
      if (it.tipo === "mapa") {
        checar(it.ref, s.titulo);
        (it.ramos || []).forEach((r) => (r.refs || []).forEach((x) => checar(x.ref, s.titulo)));
      }
    })
  );
  return problemas;
}

/* ============ acervo local (pasta livros/): catecismos e livros reformados ============
   Antes de chamar a IA, o app procura no seu acervo os trechos que falam do texto bíblico
   (pelas referências) ou do tema (pelas palavras) e manda junto, para fundamentar a explicação. */
let ACERVO = null,
  IA_ACERVO = { cat: [], cmt: [], par: [] };
async function acervoCarregar() {
  if (ACERVO) return ACERVO;
  const A = { cat: [], cmt: [], par: [] };
  try {
    const ind = await (await fetch("livros/indice.json")).json();
    for (const l of ind) {
      if (/cantor|historia/.test(l.id)) continue;
      try {
        const j = await (await fetch("livros/" + l.id + ".json")).json();
        const fonte = l.titulo + (l.autor ? " (" + l.autor + ")" : "");
        (j.itens || []).forEach((it) => A.cat.push({ fonte: l.titulo, t: it.t || "", p: it.p || "", r: it.r || "", ref: it.ref || "" }));
        (j.notas || []).forEach((nt) => {
          if (nt && typeof nt.tx === "string" && nt.tx.length > 40)
            A.cmt.push({ fonte: l.titulo, b: nt.b, c: nt.c, v1: nt.v1 || 0, v2: nt.v2 || nt.v1 || 0, tx: nt.tx });
        });
        (j.capitulos || []).forEach((c) =>
          [].concat(c.paragrafos || []).forEach((p) => {
            if (typeof p === "string" && p.length > 120) A.par.push({ fonte, cap: c.titulo || "", tx: p, n: semAcento(p) });
          })
        );
      } catch {
        /* livro que não abriu: segue com os outros */
      }
    }
  } catch {
    /* sem a pasta livros (ex.: app na internet): segue sem acervo */
  }
  A.cat.forEach((x) => (x.n = semAcento(x.p + " " + x.r)));
  ACERVO = A;
  return A;
}
async function iaAcervo(texto, tema) {
  const A = await acervoCarregar();
  if (!A.cat.length && !A.cmt.length && !A.par.length) return { cat: [], cmt: [], par: [] };
  const r = parseRef(texto);
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let refRe = null;
  if (r) {
    const [nome, abr] = BOOKS[r.b];
    /* nome inteiro, a sigla (Gl) e as abreviações comuns nos livros (Gál., Rom., 1 Cor.) */
    const n = semAcento(nome).replace(/^(\d) /, "$1 ?");
    const nomes = [
      n,
      escRe(semAcento(abr)),
      n.slice(0, n.startsWith("1") || n.startsWith("2") || n.startsWith("3") ? 7 : 3),
      n.slice(0, n.match(/^\d/) ? 8 : 4)
    ];
    refRe = new RegExp(`(^|[^a-z0-9])(${[...new Set(nomes)].join("|")})[a-z]*\\.?\\s*${r.c}(?:\\s*[:.,]\\s*(\\d+))?(?![0-9])`, "g");
  }
  const palavras = [...new Set(semAcento((tema || "") + " " + (r ? "" : texto)).split(/[^a-z]+/))].filter((w) => w.length > 5);
  /* versículo dentro do trecho pedido vale mais que só o capítulo */
  const naRef = (t) => {
    if (!refRe) return 0;
    let n = 0;
    for (const m of t.matchAll(refRe)) {
      const v = m[3] ? +m[3] : null;
      n += v == null || r.v1 == null ? 2 : v >= r.v1 - 1 && v <= r.v2 + 1 ? 8 : 1;
    }
    return n;
  };
  const pontos = (n, refs) => naRef(refs || n) + palavras.reduce((s, w) => s + (n.includes(w) ? 1 : 0), 0);
  const top = (L, k, f) =>
    L.map((x) => ({ x, n: f(x) }))
      .filter((o) => o.n > 0)
      .sort((a, b) => b.n - a.n)
      .slice(0, k)
      .map((o) => o.x);
  /* notas de comentário bíblico reformado (ex.: Bíblia de Estudo de Genebra) para o livro/capítulo/versículo */
  let cmt = [];
  if (r && A.cmt.length) {
    cmt = top(
      A.cmt.filter((x) => x.b === r.b && (x.c === r.c || x.c === 0)),
      3,
      (x) => {
        if (x.c === 0) return 1;
        if (r.v1 == null) return 6;
        if (x.v1 === 0) return 5;
        const sobrepoe = x.v1 <= r.v2 && x.v2 >= r.v1;
        return sobrepoe ? 12 : x.v1 >= r.v1 - 2 && x.v2 <= r.v2 + 2 ? 7 : 2;
      }
    );
  }
  /* nos livros reformados: prioriza citações do texto bíblico; se não houver, usa os mais relevantes pelo tema */
  const parPorRef = top(A.par, 3, (x) => pontos(x.n)).filter((x) => !refRe || naRef(x.n) >= 2);
  const par =
    parPorRef.length >= 2 || !palavras.length
      ? parPorRef
      : [
          ...parPorRef,
          ...top(
            A.par.filter((x) => !parPorRef.includes(x)),
            3 - parPorRef.length,
            (x) => palavras.reduce((s, w) => s + (x.n.includes(w) ? 1 : 0), 0)
          )
        ];
  return {
    cat: top(A.cat, 3, (x) => pontos(x.n, semAcento(x.ref))).filter((x) => !refRe || naRef(semAcento(x.ref)) >= 2),
    cmt,
    par
  };
}
function acervoTexto(ac) {
  const c = (ac.cat || []).map((x) => `${x.fonte}, ${x.t}: ${x.p} — ${x.r}`).join("\n");
  const m = (ac.cmt || [])
    .map((x) => {
      const ref = BOOKS[x.b] ? `${BOOKS[x.b][0]}${x.c ? " " + x.c + (x.v1 ? ":" + x.v1 + (x.v2 > x.v1 ? "-" + x.v2 : "") : "") : " (Introdução)"}` : "";
      return `${x.fonte}${ref ? " — " + ref : ""}: ${curto(x.tx, 520)}`;
    })
    .join("\n");
  const p = (ac.par || []).map((x) => `${x.fonte}${x.cap ? " — " + x.cap : ""}: ${curto(x.tx, 420)}`).join("\n");
  return (
    (m ? "Comentário Bíblico Reformado:\n" + m + "\n" : "") +
    (c ? "Catecismos:\n" + c + "\n" : "") +
    (p ? "Livros Reformados:\n" + p : "")
  ).slice(0, 3600);
}
async function iaGerar() {
  const texto = $("#iaTexto").value.trim();
  const info = $("#iaInfo");
  if (!texto) {
    info.textContent = "Informe o texto principal.";
    $("#iaTexto").focus();
    return;
  }
  const tema = $("#iaTema").value.trim();
  const publico = $("#iaPublico").value;
  const tamanho = $("#iaTamanho").value;
  const canticos = $("#iaCanticos").value.trim();
  const obs = $("#iaObs").value.trim();
  const user = [
    "Monte o devocional do dia com estes dados.",
    "Texto principal: " + texto,
    tema ? "Tema: " + tema : "",
    "Público: " + publico,
    /crian/i.test(publico)
      ? "Há crianças de 7 e 11 anos: use linguagem simples e concreta, exemplos do dia a dia delas, frases curtas, e comece CADA tópico dos itens expo com um emoji que ajude a entender (ex.: '🐑 Jesus cuida de nós como o pastor cuida das ovelhas'). Inclua uma pergunta para as crianças responderem."
      : "",
    "Tamanho: " + tamanho,
    canticos ? "Cânticos pedidos: " + canticos : "",
    obs ? "Observações: " + obs : ""
  ]
    .filter(Boolean)
    .join("\n");

  const btn = $("#iaGerar");
  btn.disabled = true;
  info.textContent = "Consultando o seu acervo (catecismos e livros)…";
  try {
    await iaPronta;
    IA_ACERVO = await iaAcervo(texto, tema);
    const fontes = acervoTexto(IA_ACERVO);
    const userComFontes = fontes
      ? user +
        "\n\nTrechos do acervo do usuário (catecismos e livros reformados). Use-os para fundamentar a exposição e o 'Aprofundamento', citando o nome do livro quando usar uma ideia deles:\n" +
        fontes
      : user;
    info.textContent = "Gerando…";
    let culto = null,
      motivo = "";
    /* até 3 tentativas: às vezes a IA devolve a resposta cortada ou sem as seções */
    for (let tent = 1; tent <= 3 && !culto; tent++) {
      if (tent > 1) info.textContent = `A resposta veio incompleta, tentando de novo (${tent}/3)…`;
      const conteudo = await iaPost({ system: iaSystemPrompt(), user: userComFontes });
      LS.set("dl_ia_ultima", conteudo.slice(0, 20000));
      let study;
      try {
        study = JSON.parse(
          conteudo
            .replace(/^```(?:json)?/i, "")
            .replace(/```$/, "")
            .trim()
        );
      } catch {
        motivo = "resposta cortada";
        continue;
      }
      const c = iaMaterialize(study);
      if (iaSecoesUteis(c) >= 5) culto = c;
      else motivo = "veio só com os cânticos";
    }
    if (!culto) throw new Error("A IA não montou o culto completo (" + motivo + "). Clique em “Montar devocional do dia” de novo.");
    const problemas = iaValidate(culto);
    info.textContent = problemas.length ? `${problemas.length} referência(s) a revisar` : "Estudo pronto para revisar";
    iaPreview(culto, problemas);
  } catch (e) {
    info.textContent = "Falha: " + iaErro(e);
    toast(iaErro(e));
  } finally {
    btn.disabled = false;
  }
}

/* Cânticos que dá para escolher: só os que têm letra com cifra (todos em português). */
function cantOpts(sel) {
  const vistos = new Set();
  const L = LIB.concat(HINARIO.filter((s) => MOSTRAR_HINARIOS || s.id === sel)).filter((s) => {
    if (!s.cp || vistos.has(s.id) || (typeof NAO_PT !== "undefined" && NAO_PT.has(s.id))) return false;
    vistos.add(s.id);
    return true;
  });
  /* organizado por cantor (hinos e músicas sem artista ficam no fim) */
  const g = {};
  const grupo = (s) => (s.cat === "Cantor Cristão" ? "Cantor Cristão" : String(s.artista || "").trim() || "Outros");
  L.forEach((s) => (g[grupo(s)] = g[grupo(s)] || []).push(s));
  const peso = (c) => (c === "Cantor Cristão" ? 2 : c === "Outros" ? 1 : 0);
  return Object.keys(g)
    .sort((a, b) => peso(a) - peso(b) || a.localeCompare(b, "pt"))
    .map(
      (cat) =>
        `<optgroup label="${esc(cat)}">${g[cat]
          .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt"))
          .map(
            (s) =>
              `<option value="${esc(s.id)}" ${s.id === sel ? "selected" : ""}>${esc(s.titulo)}${s.artista ? " — " + esc(s.artista) : ""}</option>`
          )
          .join("")}</optgroup>`
    )
    .join("");
}
const acharCantico = (id) => LIB.find((s) => s.id === id && s.cp) || HINARIO.find((s) => s.id === id && s.cp);

function iaPreview(culto, problemas) {
  const secoes = culto.secoes
    .map(
      (s, i) =>
        `<label class="f">${i + 1}. ${esc(s.titulo)}</label><div class="note" style="margin-top:0">${s.itens
          .map((it, k) => {
            if (it.tipo === "biblia") return "📖 " + esc(it.ref);
            if (it.tipo === "cancao")
              return `<div class="row" style="margin:2px 0;align-items:center">🎵 <select class="iaCant" data-s="${i}" data-k="${k}" style="flex:1">${cantOpts(it.libId)}</select><button class="btn sm iaCantX" type="button" data-s="${i}" data-k="${k}" title="Tirar este cântico">✕</button></div>`;
            if (it.tipo === "expo") return "🧩 " + esc(it.titulo);
            if (it.tipo === "mapa") return "🗺️ Mapa de " + esc(it.ref) + " · " + it.ramos.length + " ramos";
            return "📝 " + esc(it.titulo || "Texto");
          })
          .join("<br>")}</div>`
    )
    .join("");
  modal(
    `<h2>${esc(culto.titulo)}</h2>
<div class="hint">${esc(culto.tema)}</div>
${problemas.length ? `<div class="note" style="margin-top:0"><b>Revisar referências:</b> ${esc(problemas.join("; "))}</div>` : ""}
<div class="note" style="margin-top:6px">Não gostou de algum cântico? Troque na lista 🎵 abaixo antes de usar no culto.</div>
<div class="row" style="margin-top:4px"><button class="btn sm" type="button" id="iaCantAdd">+ Adicionar cântico</button><button class="btn sm" type="button" id="iaCantCC">+ Música do Cifra Club</button></div>
${secoes}
<div class="mact"><button class="btn" data-m="cancel">Cancelar</button><button class="btn pri" data-m="save">Usar no culto</button></div>`,
    () => {
      /* tira as seções de cântico que ficaram vazias */
      culto.secoes = culto.secoes.filter((s) => s.itens.length || !s.cantico);
      C = normalizeCulto(culto);
      resetAll();
      if (/crian/i.test($("#iaPublico").value) && S.modo !== "criancas") setModo("criancas");
      toast("Estudo montado no roteiro");
    }
  );
  culto.secoes.forEach((s) => {
    if (s.itens.length === 1 && s.itens[0].tipo === "cancao" && s.titulo === s.itens[0].titulo) s.cantico = true;
  });
  $("#mbox")
    .querySelectorAll(".iaCant")
    .forEach((sel) => {
      sel.onchange = () => {
        const sec = culto.secoes[+sel.dataset.s],
          s = acharCantico(sel.value);
        if (!sec || !s) return;
        sec.itens[+sel.dataset.k] = songItem(s);
        /* a seção do cântico tem o nome dele: acompanha a troca */
        if (sec.cantico) sec.titulo = s.titulo;
        iaPreview(culto, problemas);
      };
    });
  $("#mbox")
    .querySelectorAll(".iaCantX")
    .forEach((b) => {
      b.onclick = () => {
        const sec = culto.secoes[+b.dataset.s];
        sec.itens.splice(+b.dataset.k, 1);
        if (sec.cantico && !sec.itens.length) culto.secoes.splice(+b.dataset.s, 1);
        iaPreview(culto, problemas);
      };
    });
  /* põe um cântico depois dos outros cânticos (ou antes da leitura) */
  const poeCantico = (s) => {
    let idx = culto.secoes.map((x) => !!x.cantico).lastIndexOf(true) + 1;
    if (idx <= 0) {
      idx = culto.secoes.findIndex((x) => /leitura da palavra/i.test(x.titulo));
      if (idx < 0) idx = 0;
    }
    culto.secoes.splice(idx, 0, { titulo: s.titulo, desc: "", itens: [songItem(s)], cantico: true });
  };
  $("#iaCantAdd").onclick = () => {
    const usados = new Set(culto.secoes.flatMap((s) => s.itens.filter((it) => it.tipo === "cancao").map((it) => it.libId)));
    const pool = iaCanticosDisponiveis();
    poeCantico(pool.find((x) => !usados.has(x.id)) || pool[0] || HINARIO[0]);
    iaPreview(culto, problemas);
  };
  /* música que não está no repertório: traz do Cifra Club e volta para esta lista com ela incluída */
  $("#iaCantCC").onclick = () =>
    editSong(null, (s) => {
      if (s && s.cp) {
        poeCantico(acharCantico(s.id) || s);
        toast("“" + s.titulo + "” incluída no culto");
      }
      iaPreview(culto, problemas);
    });
}

$("#iaGerar").onclick = iaGerar;
$("#iaCifra").onclick = () => editSong(null);
$("#iaTexto").addEventListener("keydown", (e) => {
  if (e.key === "Enter") iaGerar();
});

/* ============ ferramentas de apoio ============ */
function iaAsk(system, user, json) {
  return iaPost({ system, user, json });
}
function iaJSON(txt) {
  try {
    return JSON.parse(
      txt
        .replace(/^```(?:json)?/i, "")
        .replace(/```$/, "")
        .trim()
    );
  } catch {
    return null;
  }
}
function iaPassagem() {
  const t = $("#iaTexto").value.trim();
  if (!t) {
    toast("Informe o texto bíblico primeiro.");
    $("#iaTexto").focus();
    return null;
  }
  return t;
}
const iaLista = (L) => "<ul>" + (L || []).map((x) => `<li>${esc(x)}</li>`).join("") + "</ul>";

async function iaEntender() {
  const texto = iaPassagem();
  if (!texto) return;
  const info = $("#iaInfo");
  info.textContent = "Lendo o texto…";
  try {
    const out = await iaAsk(
      "Você é um pastor reformado. Explique o texto bíblico para o preparo de um estudo: contexto histórico, autor e destinatários, significado de palavras difíceis, ligações com outros versículos e o sentido em Cristo. Escreva em português, claro e em parágrafos curtos.",
      "Texto bíblico: " + texto + (await iaFontesDe(texto)),
      false
    );
    info.textContent = "";
    modal(
      `<h2>Entender este texto</h2><div class="hint">${esc(texto)}</div><div class="note" style="margin-top:0;white-space:pre-wrap">${esc(out)}</div><div class="mact"><button class="btn" data-m="cancel">Fechar</button></div>`
    );
  } catch (e) {
    info.textContent = "Falha: " + iaErro(e);
  }
}

async function iaPerguntas() {
  const texto = iaPassagem();
  if (!texto) return;
  const info = $("#iaInfo");
  info.textContent = "Criando perguntas…";
  try {
    const out = await iaAsk(
      "Crie perguntas de revisão a partir do texto bíblico, em dois níveis. Responda SOMENTE JSON: {\"simples\":[string],\"reflexivas\":[string],\"quiz\":[string]}. 'simples' para crianças, 'reflexivas' para adultos, 'quiz' de revisão.",
      "Texto bíblico: " + texto,
      true
    );
    const j = iaJSON(out) || {};
    info.textContent = "";
    modal(
      `<h2>Perguntas</h2><div class="hint">${esc(texto)}</div><label class="f">Para as crianças</label>${iaLista(j.simples)}<label class="f">Para refletir</label>${iaLista(j.reflexivas)}<label class="f">Quiz da semana</label>${iaLista(j.quiz)}<div class="mact"><button class="btn" data-m="cancel">Fechar</button></div>`
    );
  } catch (e) {
    info.textContent = "Falha: " + iaErro(e);
  }
}

/* trechos do acervo para juntar a um pedido curto à IA */
async function iaFontesDe(texto) {
  const f = acervoTexto(await iaAcervo(texto, ""));
  return f ? "\n\nUse também estes trechos do acervo do usuário, citando o livro quando usar:\n" + f : "";
}
async function iaCatecismo() {
  const texto = iaPassagem();
  if (!texto) return;
  const info = $("#iaInfo");
  info.textContent = "Buscando no catecismo…";
  try {
    /* primeiro, as perguntas de verdade do seu acervo que citam este texto */
    const ac = await iaAcervo(texto, "");
    const achadas = ac.cat
      .map(
        (x) => `<div class="note" style="margin-top:6px"><b>${esc(x.fonte)} · ${esc(x.t)}</b><br>${esc(x.p)}<br><i>${esc(x.r)}</i></div>`
      )
      .join("");
    let ligacao = "";
    try {
      ligacao = await iaAsk(
        "Você é um pastor reformado. Em até 5 frases, explique como o texto bíblico conversa com as perguntas do catecismo indicadas (ou, se não houver, com a pergunta do Breve Catecismo de Westminster que mais se liga a ele). Português simples.",
        "Texto bíblico: " +
          texto +
          (ac.cat.length ? "\nPerguntas:\n" + ac.cat.map((x) => `${x.fonte}, ${x.t}: ${x.p} — ${x.r}`).join("\n") : ""),
        false
      );
    } catch (e) {
      ligacao = ac.cat.length ? "" : "Falha: " + iaErro(e);
    }
    info.textContent = "";
    modal(
      `<h2>Ligação com o catecismo</h2><div class="hint">${esc(texto)}</div>${achadas ? `<label class="f">No seu acervo (citam este texto)</label>${achadas}` : '<div class="hint">Nenhuma pergunta do seu acervo cita este texto diretamente.</div>'}${ligacao ? `<label class="f">Como se ligam</label><div class="note" style="margin-top:0;white-space:pre-wrap">${esc(ligacao)}</div>` : ""}<div class="mact"><button class="btn" data-m="cancel">Fechar</button></div>`
    );
  } catch (e) {
    info.textContent = "Falha: " + iaErro(e);
  }
}

async function iaDuvida() {
  const q = $("#iaDuvida").value.trim();
  if (!q) {
    toast("Escreva a dúvida.");
    $("#iaDuvida").focus();
    return;
  }
  const info = $("#iaInfo");
  info.textContent = "Respondendo…";
  try {
    const out = await iaAsk(
      "Responda à dúvida bíblica de forma curta e simples, em uma ou duas frases, em português.",
      "Dúvida: " + q,
      false
    );
    info.textContent = "";
    modal(
      `<h2>Dúvida</h2><div class="hint">${esc(q)}</div><div class="note" style="margin-top:0;white-space:pre-wrap">${esc(out)}</div><div class="mact"><button class="btn" data-m="cancel">Fechar</button><button class="btn pri" type="button" id="iaEnviarTV">Enviar para a TV</button></div>`,
      null
    );
    $("#iaEnviarTV").onclick = () => {
      closeModal();
      showOverlay("Dúvida", [{ n: 1, t: out }], false);
      toast("Enviado para a TV");
    };
  } catch (e) {
    info.textContent = "Falha: " + iaErro(e);
  }
}

async function iaReformado() {
  await abrirLivros();
  if (!LIVROS.length) {
    toast("Nenhum material reformado encontrado na pasta livros.");
    return;
  }
  const inicial = ($("#iaTema").value || $("#iaTexto").value || "").trim();
  const opts =
    '<option value="">Todo o acervo reformado</option>' +
    LIVROS.map((l) => `<option value="${esc(l.id)}">${esc(l.titulo)}${l.autor ? " — " + esc(l.autor) : ""}</option>`).join("");
  const secOpts = (C.secoes || []).map((s, i) => `<option value="${i}">${esc(s.titulo)}</option>`).join("");
  modal(
    `<h2>Material Reformado</h2>
    <div class="hint" style="margin-bottom:8px">Bíblia de Estudo de Genebra, Catecismos de Westminster, Calvino, Kuyper, Boice e Doutrinas da Teologia Reformada. Busque e adicione ao estudo quando quiser.</div>
    <div class="row"><select id="mrLivro">${opts}</select></div>
    <div class="row" style="margin-top:6px"><input type="text" id="mrBusca" value="${esc(inicial)}" placeholder="Buscar assunto ou texto bíblico (ex.: graça, soberania, Romanos 8)" /></div>
    <div class="row" style="margin-top:6px;align-items:center"><span class="hint">Adicionar em:</span><select id="mrDest">${secOpts}</select></div>
    <div class="list" id="mrOut" style="max-height:46vh;overflow:auto;margin-top:10px"></div>
    <div class="mact"><button class="btn" data-m="cancel">Fechar</button></div>`,
    null
  );
  /* seleciona "Aprofundamento" ou "Exposição" como destino padrão, se existir */
  const padrao = (C.secoes || []).findIndex((s) => /aprofund|exposi|estudo|palavra/i.test(s.titulo));
  if (padrao >= 0 && $("#mrDest")) $("#mrDest").value = String(padrao);

  let itens = [];
  async function buscar() {
    const id = $("#mrLivro").value;
    const rawQ = ($("#mrBusca").value || "").trim();
    const q = norm(rawQ);
    const ids = id ? [id] : LIVROS.map((l) => l.id);
    if (!q && !id) {
      $("#mrOut").innerHTML = '<p class="hint">Escolha uma obra acima ou digite um assunto / referência bíblica para consultar.</p>';
      return;
    }
    $("#mrOut").innerHTML = '<p class="hint">Buscando no acervo reformado…</p>';
    const termos = q.split(/\s+/).filter(Boolean);
    const ref = parseRef(rawQ);
    itens = [];
    for (const i of ids) {
      const d = await livro(i);
      for (const t of d.trechos) {
        let ok = false;
        if (ref && d.tipo === "comentario" && t.ref) {
          const bk = norm(BOOKS[ref.b][0]);
          const tr = norm(t.ref);
          ok = tr.includes(bk) && (tr.includes(bk + " " + ref.c) || tr.includes("introducao"));
        }
        if (!ok && (!termos.length || termos.every((w) => norm(t.rotulo + " " + t.texto).includes(w)))) ok = true;
        if (!ok) continue;
        itens.push(t);
        if (itens.length >= 60) break;
      }
      if (itens.length >= 60) break;
    }
    $("#mrOut").innerHTML = itens.length
      ? `<div class="hint" style="margin-bottom:6px">${itens.length >= 60 ? "Mostrando os 60 primeiros" : itens.length + " trecho(s) encontrado(s)"}</div>` +
        itens
          .map(
            (t, i) =>
              `<div class="li" data-i="${i}"><span class="hint">${esc(t.rotulo)}</span><div style="white-space:pre-wrap;margin:4px 0">${esc(t.texto.length > 520 ? t.texto.slice(0, 520) + "…" : t.texto)}</div>${t.ref ? `<span class="hint">${esc(t.ref)}</span>` : ""}<div class="bt"><button class="btn sm" type="button" data-a="live">Projetar</button><button class="btn sm pri" type="button" data-a="add">+ Adicionar ao culto</button></div></div>`
          )
          .join("")
      : '<p class="hint">Nenhum trecho encontrado para essa busca.</p>';
  }
  let tm = null;
  $("#mrBusca").oninput = () => {
    clearTimeout(tm);
    tm = setTimeout(buscar, 260);
  };
  $("#mrLivro").onchange = buscar;
  $("#mrOut").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const t = itens[+b.closest(".li").dataset.i];
    if (!t) return;
    const it = trechoItem(t);
    if (b.dataset.a === "live") {
      closeModal();
      projectLive(itemSlides(it, "Material Reformado"));
    }
    if (b.dataset.a === "add") {
      const si = +($("#mrDest").value || 0);
      if (C.secoes[si]) {
        C.secoes[si].itens.push(it);
        save();
        rebuild();
        toast("Adicionado em " + C.secoes[si].titulo);
      }
    }
  });
  buscar();
}

$("#iaEntender").onclick = iaEntender;
$("#iaPerguntas").onclick = iaPerguntas;
$("#iaCatecismo").onclick = iaCatecismo;
$("#iaReformado").onclick = iaReformado;
$("#iaDuvidaBtn").onclick = iaDuvida;
$("#iaDuvida").addEventListener("keydown", (e) => {
  if (e.key === "Enter") iaDuvida();
});
