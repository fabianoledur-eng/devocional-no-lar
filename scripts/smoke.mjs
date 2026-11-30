// Teste de fumaça: abre o app num Chrome/Edge invisível, clica pelas telas principais
// e falha se aparecer qualquer erro de JavaScript. Rode com:  npm run smoke
// Não precisa instalar nada: usa o navegador que já está no computador.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser"
].filter(Boolean);
const browser = CANDIDATES.find((p) => existsSync(p));
if (!browser) {
  console.log("Nenhum Chrome/Edge encontrado; defina CHROME_PATH. Teste pulado.");
  process.exit(0);
}

const PORT = 9333;
const profile = mkdtempSync(join(tmpdir(), "dl-smoke-"));
const proc = spawn(browser, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--disable-gpu",
  "--window-size=1440,900",
  "about:blank"
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getTarget() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page;
    } catch {
      /* navegador ainda abrindo */
    }
    await sleep(200);
  }
  throw new Error("Não consegui conectar ao navegador");
}

const errors = [];
let ws;
let seq = 0;
const waiting = new Map();
function send(method, params = {}) {
  const id = ++seq;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((res, rej) => waiting.set(id, { res, rej }));
}
async function run(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`${expr}\n  → ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
}

const steps = [];
function step(name, fn) {
  steps.push({ name, fn });
}
function check(cond, msg) {
  if (!cond) throw new Error(msg);
}

/* ---------- roteiro de cliques ---------- */
step("abre sem erros e mostra o início", async () => {
  check(await run("document.body.classList.contains('v-home')"), "não abriu na página inicial");
});
step("vai para o painel e monta o roteiro", async () => {
  await run("document.querySelector('.seg [data-v=app]').click()");
  await sleep(300);
  check(await run("document.body.classList.contains('v-app')"), "não trocou para o painel");
  const n = await run("document.querySelectorAll('#strip .th').length");
  check(n > 10, `poucos slides na tira: ${n}`);
});
step("avança e volta slides", async () => {
  await run("document.querySelector('#bNext').click(); document.querySelector('#bNext').click()");
  check((await run("document.querySelector('#strip .th.on').dataset.i")) === "2", "não avançou para o slide 3");
  await run("document.querySelector('#bPrev').click()");
  check((await run("document.querySelector('#strip .th.on').dataset.i")) === "1", "não voltou");
});
step("atalhos de teclado", async () => {
  await run("document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))");
  check((await run("document.querySelector('#strip .th.on').dataset.i")) === "2", "seta → não avançou");
  await run("document.dispatchEvent(new KeyboardEvent('keydown',{key:'b'}))");
  check(await run("document.querySelector('#bBlack').classList.contains('on')"), "B não ligou a tela preta");
  await run("document.dispatchEvent(new KeyboardEvent('keydown',{key:'b'}))");
});
step("carrega o texto bíblico do exemplo (internet)", async () => {
  for (let i = 0; i < 40; i++) {
    const ok = await run("[...document.querySelectorAll('#strip .th')].some(t=>/Salmos 23 — /.test(t.textContent))");
    if (ok) return;
    await sleep(250);
  }
  console.log("    (aviso: o Salmo 23 não carregou — sem internet?)");
});
step("vai até um cântico e mostra o tom", async () => {
  await run("[...document.querySelectorAll('#strip .th')].find(t=>/Cântico/.test(t.textContent)).click()");
  check(await run("getComputedStyle(document.querySelector('#tomGrp')).display !== 'none'"), "controles de tom não apareceram");
  await run("document.querySelector('#tUp').click()");
  check((await run("document.querySelector('#tSel').value")) === "Ab", "tom não subiu de G para Ab");
  await run("document.querySelector('#tDn').click()");
});
step("destaca uma linha na prévia", async () => {
  await run("document.querySelector('#pv [data-k]').click()");
  check(await run("!!document.querySelector('#pv .hl')"), "linha não ficou destacada");
  await run("document.querySelector('#bClear').click()");
});
step("abas da direita", async () => {
  for (const t of ["can", "jes", "cul", "bib"]) {
    await run(`document.querySelector('.tabs [data-t=${t}]').click()`);
    check(await run(`document.querySelector('#p-${t}').classList.contains('on')`), `aba ${t} não abriu`);
  }
});
step("lista de cânticos filtra", async () => {
  const total = await run("document.querySelectorAll('#cList .li').length");
  check(total > 5, "biblioteca vazia");
  await run("{const b=document.querySelector('#cBusca'); b.value='pastor da minha'; b.oninput()}");
  check((await run("document.querySelectorAll('#cList .li').length")) >= 1, "busca não achou Pastor da minha casa");
  await run("{const b=document.querySelector('#cBusca'); b.value=''; b.oninput()}");
});
step("aba Cifras lista músicas sem cifra", async () => {
  await run("document.querySelector('.tabs [data-t=cif]').click()");
  check(await run("document.querySelector('#p-cif').classList.contains('on')"), "aba Cifras não abriu");
  const n = await run("document.querySelectorAll('#cifList .li').length");
  check(n > 0, "lista de cifras vazia");
  check(await run("!!document.querySelector('#cifList [data-a=cifra]')"), "botão Abrir cifra ausente");
  await run("{const b=document.querySelector('#cifBusca'); b.value='zzz-nao-existe'; b.oninput()}");
  check((await run("document.querySelectorAll('#cifList .li').length")) === 0, "busca de cifras não filtrou");
  await run("{const b=document.querySelector('#cifBusca'); b.value=''; b.oninput()}");
});
step("janela de editar item abre e fecha", async () => {
  await run("document.querySelector('#rot [data-act=edit]').click()");
  check(await run("document.querySelector('#modal').classList.contains('on')"), "modal não abriu");
  await run(
    "document.querySelector('#iTipo').value='texto'; document.querySelector('#iTipo').onchange({target:document.querySelector('#iTipo')})"
  );
  check(await run("!!document.querySelector('#iCorpo')"), "trocar o tipo não redesenhou o formulário");
  await run("document.querySelector('[data-m=cancel]').click()");
  check(!(await run("document.querySelector('#modal').classList.contains('on')")), "modal não fechou");
});
step("editor de cântico converte cifra colada", async () => {
  await run("document.querySelector('#cNova').click()");
  await run(`{const t=document.querySelector('#sgC'); t.value='G        D\\nTu és o pastor'; t.dispatchEvent(new Event('paste'))}`);
  await sleep(50);
  check((await run("document.querySelector('#sgC').value")).startsWith("[G]"), "cifra não foi convertida");
  await run("document.querySelector('[data-m=cancel]').click()");
});
step("aba Semanas monta o devocional no roteiro", async () => {
  await run("document.querySelector('.tabs [data-t=dev]').click()");
  check((await run("document.querySelectorAll('#dList .li').length")) === 52, "não listou as 52 semanas");
  await run("document.querySelector('#dList [data-n=\"3\"] [data-a=ver]').click()");
  check(await run("document.querySelector('#modal').classList.contains('on')"), "Ver não abriu o resumo");
  await run("document.querySelector('[data-m=cancel]').click()");
  await run("window.confirm=()=>true; document.querySelector('#dList [data-n=\"1\"] [data-a=usar]').click()");
  await sleep(200);
  const secoes = await run("[...document.querySelectorAll('#rot .sh span')].map(s=>s.textContent)");
  check(secoes[0] === "Chamada à adoração" && secoes.includes("Catecismo"), "roteiro não ficou no modelo do culto: " + secoes.join(", "));
  check(
    await run("[...document.querySelectorAll('#strip .th')].some(t=>/Qual é o fim principal/.test(t.textContent))"),
    "slide do catecismo não apareceu"
  );
  check(await run("[...document.querySelectorAll('#strip .th')].some(t=>/Cântico/.test(t.textContent))"), "cântico da semana não entrou");
  await run("document.querySelector('#dList [data-n=\"1\"] [data-a=feito]').click()");
  check(/1 de 52/.test(await run("document.querySelector('#dInfo').textContent")), "marcar como feito não funcionou");
});
step("tela única abre e fecha", async () => {
  await run("document.querySelector('#bSingle').click()");
  await sleep(100);
  check(await run("document.querySelector('#single').classList.contains('on')"), "tela única não abriu");
  await run("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");
});
step("volta para o início", async () => {
  await run("document.querySelector('#goHome').click()");
  check(await run("document.body.classList.contains('v-home')"), "não voltou ao início");
});

/* ---------- execução ---------- */
let failed = 0;
try {
  const target = await getTarget();
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, j) => {
    ws.onopen = r;
    ws.onerror = j;
  });
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && waiting.has(msg.id)) {
      const w = waiting.get(msg.id);
      waiting.delete(msg.id);
      msg.error ? w.rej(new Error(msg.error.message)) : w.res(msg.result);
    } else if (msg.method === "Runtime.exceptionThrown") {
      errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
    } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      errors.push(msg.params.args.map((a) => a.value ?? a.description).join(" "));
    }
  };
  await send("Runtime.enable");
  await send("Page.enable");
  const url = pathToFileURL(resolve("index.html")).href;
  await send("Page.navigate", { url });
  await sleep(1500);

  for (const s of steps) {
    const before = errors.length;
    try {
      await s.fn();
      if (errors.length > before) throw new Error("erro de JavaScript: " + errors.slice(before).join(" | "));
      console.log("  ✔ " + s.name);
    } catch (e) {
      failed++;
      console.log("  ✖ " + s.name + "\n    " + e.message);
    }
  }
  if (errors.length) console.log("\nErros de JavaScript capturados:\n  " + errors.join("\n  "));
} catch (e) {
  failed++;
  console.error(e);
} finally {
  try {
    ws && ws.close();
  } catch {
    /* ignora */
  }
  proc.kill();
  await sleep(300);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* o Windows às vezes segura a pasta por um instante */
  }
}
console.log(failed ? `\n${failed} passo(s) falharam` : `\nTudo certo: ${steps.length} passos`);
process.exit(failed ? 1 : 0);
