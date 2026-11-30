/* ==========================================================================
   api/_groq.mjs — CONVERSA COM A IA (Groq)
   Usado em dois lugares:
     • scripts/servidor.mjs  (no notebook: atalho "Devocional no Lar")
     • api/gerar.mjs         (na Vercel: o app na internet)
   A chave vem da variável GROQ_API_KEY ou, no notebook, de scripts/.groq-key.
   ========================================================================== */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

export function chave() {
  if (process.env.GROQ_API_KEY) return process.env.GROQ_API_KEY.trim();
  try {
    return readFileSync(join(__dirname, "..", "scripts", ".groq-key"), "utf8").trim();
  } catch {
    return "";
  }
}

/* senha opcional do app na internet (variável DL_SENHA na Vercel). Sem DL_SENHA, não pede. */
export function senhaOk(recebida) {
  const certa = (process.env.DL_SENHA || "").trim();
  return !certa || String(recebida || "").trim() === certa;
}

/* body = { system, user, json?, temperature?, max_tokens? } → { status, obj } */
export async function gerar(body) {
  const KEY = chave();
  if (!KEY) return { status: 500, obj: { error: "Chave da IA ausente. Configure GROQ_API_KEY (ou scripts/.groq-key no notebook)." } };
  /* limites: textos do app cabem com folga; impede uso abusivo da chave */
  const system = String(body.system || "").slice(0, 60000),
    user = String(body.user || "").slice(0, 20000);
  if (!user.trim()) return { status: 400, obj: { error: "Pedido vazio." } };
  const num = (v, pad, min, max) => {
    const n = Number(v ?? pad);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : pad;
  };
  const payload = {
    model: MODEL,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user }
    ],
    temperature: num(body.temperature, 0.4, 0, 1),
    max_tokens: Math.round(num(body.max_tokens, 8192, 256, 8192))
  };
  /* respostas livres (ex.: "entender o texto") não usam modo JSON */
  if (body.json !== false) payload.response_format = { type: "json_object" };
  /* tenta até 4 vezes em erros passageiros (429/5xx/rede) */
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
        if (content) return { status: 200, obj: { content } };
        lastErr = "resposta vazia";
      } else {
        lastErr = j.error?.message || `http ${r.status}`;
        if (r.status !== 429 && r.status < 500) break;
      }
    } catch (e) {
      lastErr = e.message;
    }
    if (attempt < 4) {
      const m = /try again in ([\d.]+)s/i.exec(lastErr);
      const wait = m ? Math.min(15000, Math.ceil(parseFloat(m[1]) * 1000) + 500) : 1500 * attempt;
      await new Promise((r) => setTimeout(r, wait));
    }
  }
  return { status: 502, obj: { error: "IA: " + lastErr } };
}
