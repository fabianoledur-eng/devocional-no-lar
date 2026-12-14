/* ==========================================================================
   servidor.mjs — O APP INTEIRO NUM PROGRAMA SÓ (sem VS Code)
   Mostra o app em http://127.0.0.1:3000 e responde a IA em /api/... no mesmo
   endereço. É o que o atalho "Devocional no Lar" da área de trabalho liga.

   Usa a porta 3000 de propósito: é a mesma do Live Preview do VS Code, então
   o culto, os cânticos e as Bíblias guardados no navegador continuam os mesmos.

   Uso manual: npm run app
   ========================================================================== */
import { createServer } from "node:http";
import { readFile, stat, writeFile, mkdir } from "node:fs/promises";
import { statSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, normalize, extname, sep } from "node:path";
import { exec } from "node:child_process";
import { gerar, chave, MODEL } from "../api/_groq.mjs";
import { baixarCifra } from "../api/_cifra.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.APP_PORT || 3000);
const HOST = "127.0.0.1";
const URL_APP = `http://${HOST}:${PORT}/index.html`;
const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};
/* versão = data da última alteração do servidor e da pasta api/ (muda a cada atualização) */
const VERSAO = String(
  Math.max(
    ...[join(RAIZ, "scripts", "servidor.mjs"), ...readdirSync(join(RAIZ, "api")).map((f) => join(RAIZ, "api", f))].map((f) => {
      try {
        return Math.round(statSync(f).mtimeMs);
      } catch {
        return 0;
      }
    })
  )
);
/* nunca entrega estes arquivos (chave da IA, dependências, configurações) */
const BLOQUEADOS = /(^|[\\/])(\.groq-key|\.git|\.env|node_modules|\.vscode|dados-locais)([\\/]|$)/i;
/* músicas do app guardadas num arquivo deste computador: todo navegador vê o mesmo repertório */
const ARQ_CANCOES = join(RAIZ, "dados-locais", "cancoes.json");

function abrirNavegador() {
  const cmd =
    process.platform === "win32" ? `start "" "${URL_APP}"` : process.platform === "darwin" ? `open "${URL_APP}"` : `xdg-open "${URL_APP}"`;
  exec(cmd);
}
/* o app aberto pelo Live Server do VS Code (outra porta deste computador) também pode usar a IA */
function json(res, status, obj) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    ...(res.corsOrigem ? { "Access-Control-Allow-Origin": res.corsOrigem, Vary: "Origin" } : {})
  });
  res.end(JSON.stringify(obj));
}
function lerCorpo(req, max = 1e6) {
  return new Promise((resolve, reject) => {
    let d = "";
    req.on("data", (c) => {
      d += c;
      if (d.length > max) reject(new Error("corpo muito grande"));
    });
    req.on("end", () => resolve(d));
    req.on("error", reject);
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  /* ---- IA ---- */
  const origem = req.headers.origin || "";
  const corsOrigem = (res.corsOrigem = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origem) ? origem : "");
  if (req.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
    res.writeHead(corsOrigem ? 204 : 403, {
      ...(corsOrigem
        ? {
            "Access-Control-Allow-Origin": corsOrigem,
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type, X-DL-Senha"
          }
        : {})
    });
    return res.end();
  }
  if (url.pathname === "/api/status") return json(res, 200, { ok: !!chave(), model: MODEL, servidor: "local", versao: VERSAO });
  /* o atalho, ao abrir uma versão nova, pede para a antiga sair (só do próprio computador, com o cabeçalho X-DL) */
  if (url.pathname === "/api/sair") {
    if (req.method !== "POST" || req.headers["x-dl"] !== "sair") return json(res, 403, { error: "proibido" });
    json(res, 200, { ok: true });
    setTimeout(() => process.exit(0), 200);
    return;
  }
  if (url.pathname === "/api/cancoes") {
    if (req.method === "GET") {
      try {
        return json(res, 200, JSON.parse(await readFile(ARQ_CANCOES, "utf8")));
      } catch {
        return json(res, 200, []);
      }
    }
    /* só o próprio app (mesmo endereço) grava; páginas de outros endereços só leem */
    const mesmo = !req.headers.origin || req.headers.origin === `http://${req.headers.host}`;
    if (req.method === "POST" && mesmo) {
      try {
        const lista = JSON.parse(await lerCorpo(req, 30e6));
        if (!Array.isArray(lista)) return json(res, 400, { error: "lista inválida" });
        await mkdir(dirname(ARQ_CANCOES), { recursive: true });
        await writeFile(ARQ_CANCOES, JSON.stringify(lista));
        return json(res, 200, { ok: true, n: lista.length });
      } catch (e) {
        return json(res, 400, { error: e.message });
      }
    }
    return json(res, 405, { error: "método não permitido" });
  }
  if (url.pathname === "/api/cifra") {
    const { status, obj } = await baixarCifra(url.searchParams.get("url"));
    return json(res, status, obj);
  }
  if (url.pathname === "/api/gerar") {
    if (req.method !== "POST") return json(res, 405, { error: "use POST" });
    let body;
    try {
      body = JSON.parse(await lerCorpo(req));
    } catch {
      return json(res, 400, { error: "JSON inválido" });
    }
    const { status, obj } = await gerar(body || {}).catch((e) => ({ status: 500, obj: { error: e.message } }));
    return json(res, status, obj);
  }
  /* ---- arquivos do app ---- */
  let caminho;
  try {
    caminho = decodeURIComponent(url.pathname);
  } catch {
    return json(res, 400, { error: "endereço inválido" });
  }
  if (caminho.endsWith("/")) caminho += "index.html";
  const arq = normalize(join(RAIZ, caminho));
  if (!arq.startsWith(RAIZ + sep) || BLOQUEADOS.test(caminho)) return json(res, 403, { error: "proibido" });
  try {
    const st = await stat(arq);
    if (!st.isFile()) throw new Error("não é arquivo");
    const dados = await readFile(arq);
    res.writeHead(200, { "Content-Type": TIPOS[extname(arq).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(dados);
  } catch {
    json(res, 404, { error: "não encontrado" });
  }
});

let tentouTrocar = false;
server.on("error", async (e) => {
  if (e.code === "EADDRINUSE") {
    /* já tem um ligado: se for de uma versão antiga deste app, troca por esta */
    if (!tentouTrocar) {
      tentouTrocar = true;
      try {
        const st = await (await fetch(`http://${HOST}:${PORT}/api/status`)).json().catch(() => ({}));
        if (st.servidor === "local" && st.versao !== VERSAO) {
          console.log("Atualizando o servidor que já estava ligado…");
          await fetch(`http://${HOST}:${PORT}/api/sair`, { method: "POST", headers: { "X-DL": "sair" } }).catch(() => {});
          await new Promise((r) => setTimeout(r, 900));
          return server.listen(PORT, HOST);
        }
      } catch {
        /* não respondeu: segue abaixo */
      }
    }
    /* já está ligado e atualizado (ou o Live Preview do VS Code está usando a porta): só abre o app */
    console.log(`A porta ${PORT} já está em uso — abrindo o app que já está ligado.`);
    abrirNavegador();
    setTimeout(() => process.exit(0), 1500);
  } else {
    console.error(e);
    process.exit(1);
  }
});
server.listen(PORT, HOST, () => {
  console.log(`Devocional no Lar ligado em ${URL_APP}`);
  console.log(chave() ? `IA pronta (modelo ${MODEL}).` : "Aviso: sem chave da IA (scripts/.groq-key).");
  if (!process.argv.includes("--sem-navegador")) abrirNavegador();
});
