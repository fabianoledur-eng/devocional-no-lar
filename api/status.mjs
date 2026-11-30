/* api/status.mjs — o app pergunta aqui se a IA está ligada. */
import { chave, MODEL } from "./_groq.mjs";

export default function handler(req, res) {
  res.status(200).json({ ok: !!chave(), model: MODEL, servidor: "vercel" });
}
