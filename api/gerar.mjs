/* api/gerar.mjs — rota /api/gerar na Vercel (o app na internet). */
import { gerar, senhaOk } from "./_groq.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "use POST" });
  /* só o próprio app (mesmo endereço) pode chamar */
  const origem = req.headers.origin;
  let host = "";
  try {
    host = origem ? new URL(origem).host : "";
  } catch {
    host = "?";
  }
  if (origem && host !== req.headers.host) return res.status(403).json({ error: "origem não permitida" });
  if (!senhaOk(req.headers["x-dl-senha"])) return res.status(401).json({ error: "Senha da IA incorreta." });
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "JSON inválido" });
    }
  }
  const { status, obj } = await gerar(body || {});
  res.status(status).json(obj);
}
