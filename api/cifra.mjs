/* api/cifra.mjs — rota /api/cifra?url=... na Vercel (o app na internet). */
import { baixarCifra } from "./_cifra.mjs";

export default async function handler(req, res) {
  const { status, obj } = await baixarCifra(req.query?.url);
  res.status(status).json(obj);
}
