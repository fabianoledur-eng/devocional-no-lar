/* ==========================================================================
   ia.mjs — PROXY LOCAL DO ASSISTENTE DE IA
   Roda no seu notebook (não vai para o Git). Guarda a chave da Groq e repassa
   os pedidos do painel "Assistente" para a API, resolvendo o CORS do navegador.

   Uso:
     1) npm run ia            (ele lê scripts/.groq-key ou a variável GROQ_API_KEY)
     2) abra o app e use a aba "Assistente"

   Variáveis opcionais:
     GROQ_API_KEY  chave da Groq (se a variável existir, ela tem prioridade)
     GROQ_MODEL    modelo (padrão: llama-3.3-70b-versatile)
     IA_PORT       porta (padrão: 8787)
   ========================================================================== */
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.IA_PORT || 8787);
const HOST = "127.0.0.1";
const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

function loadKey() {
  if (process.env.GROQ_API_KEY) return process.env.GROQ_API_KEY.trim();
  try {
    return readFileSync(join(__dirname, ".groq-key"), "utf8").trim();
  } catch {
    return "";
  }
}
const KEY = loadKey();

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};
function send(res, status, obj) {
  res.writeHead(status, { ...cors, "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => {
      data += c;
      if (data.length > 1e6) reject(new Error("corpo muito grande"));
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

const server = createServer(async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 204, {});
  const url = new URL(req.url, `http://${HOST}:${PORT}`);

  if (req.method === "GET" && url.pathname === "/api/status") {
    return send(res, 200, { ok: !!KEY, model: MODEL, endpoint: ENDPOINT });
  }

  if (req.method === "POST" && url.pathname === "/api/gerar") {
    if (!KEY) return send(res, 500, { error: "Chave da Groq ausente. Configure scripts/.groq-key ou GROQ_API_KEY." });
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      return send(res, 400, { error: "JSON inválido" });
    }
    const messages = [
      { role: "system", content: String(body.system || "") },
      { role: "user", content: String(body.user || "") }
    ];
    try {
      const payload = {
        model: MODEL,
        messages,
        temperature: Number(body.temperature ?? 0.4),
        max_tokens: Number(body.max_tokens ?? 4096)
      };
      /* respostas livres (ex.: "entender o texto") não usam modo JSON */
      if (body.json !== false) payload.response_format = { type: "json_object" };
      /* tenta ate 4 vezes em erros transitórios (429/5xx/rede) */
      let lastErr = "falhou";
      for (let attempt = 1; attempt <= 4; attempt++) {
        try {
          const r = await fetch(ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
            body: JSON.stringify(payload)
          });
          const j = await r.json().catch(() => ({}));
          if (r.ok) {
            const content = j.choices?.[0]?.message?.content || "";
            if (content) return send(res, 200, { content });
            lastErr = "resposta vazia";
          } else {
            lastErr = j.error?.message || `http ${r.status}`;
            /* 4xx (exceto 429) não melhora repetindo */
            if (r.status !== 429 && r.status < 500) break;
          }
        } catch (e) {
          lastErr = e.message;
        }
        if (attempt < 4) {
          /* respeita o "tente em Xs" do rate limit da Groq (até 15s) */
          const m = /try again in ([\d.]+)s/i.exec(lastErr);
          const wait = m ? Math.min(15000, Math.ceil(parseFloat(m[1]) * 1000) + 500) : 1500 * attempt;
          await new Promise((r) => setTimeout(r, wait));
        }
      }
      return send(res, 502, { error: "Groq: " + lastErr });
    } catch (e) {
      return send(res, 502, { error: "Falha ao falar com a Groq: " + e.message });
    }
  }

  send(res, 404, { error: "não encontrado" });
});

server.listen(PORT, HOST, () => {
  console.log(`Assistente de IA ouvindo em http://${HOST}:${PORT}`);
  console.log(KEY ? `Modelo: ${MODEL}` : "Aviso: chave ausente (scripts/.groq-key ou GROQ_API_KEY).");
});
