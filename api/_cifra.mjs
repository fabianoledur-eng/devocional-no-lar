/* ==========================================================================
   api/_cifra.mjs — BUSCA UMA CIFRA NO CIFRA CLUB
   O navegador não pode ler o Cifra Club direto (bloqueio de outro site), então
   o servidor do app busca a página e devolve só o título e o bloco da cifra.
   Só aceita links do Cifra Club (não serve para abrir outros sites).
   ========================================================================== */
export async function baixarCifra(link) {
  let u;
  try {
    u = new URL(String(link || ""));
  } catch {
    return { status: 400, obj: { error: "Link inválido." } };
  }
  if (!/^https?:$/.test(u.protocol) || !/(^|\.)cifraclub\.com\.br$/i.test(u.hostname))
    return { status: 400, obj: { error: "Use um link do Cifra Club (cifraclub.com.br)." } };
  try {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 12000);
    const r = await fetch(u.href, {
      signal: c.signal,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36", "Accept-Language": "pt-BR,pt;q=0.9" }
    }).finally(() => clearTimeout(t));
    if (!r.ok) return { status: 502, obj: { error: `O Cifra Club respondeu ${r.status}.` } };
    const html = await r.text();
    const titulo = (html.match(/<title>[\s\S]*?<\/title>/i) || [""])[0];
    const pres = [...html.matchAll(/<pre[^>]*>[\s\S]*?<\/pre>/gi)].map((m) => m[0]).sort((a, b) => b.length - a.length);
    if (!pres.length) return { status: 404, obj: { error: "Não achei a cifra nessa página. Abra a página da música (não a da busca)." } };
    return { status: 200, obj: { html: titulo + pres[0] } };
  } catch (e) {
    return { status: 502, obj: { error: "Não consegui abrir o Cifra Club (" + e.message + ")." } };
  }
}
