/* ==========================================================================
   editores.js — JANELAS DE EDIÇÃO
   modal(), editar item do roteiro, editar momento e editar cântico.
   ========================================================================== */

/* ============ janelas de edição ============ */
let mSave = null;
/* onClose: chamado quando a janela fecha (salvando ou não) — usado para voltar à janela anterior */
let mClose = null;
function modal(html, onSave, onClose) {
  $("#mbox").innerHTML = html;
  $("#modal").classList.add("on");
  mSave = onSave;
  mClose = onClose || null;
  const f = $("#mbox").querySelector("input,textarea,select");
  if (f) f.focus();
}
function closeModal() {
  const depois = mClose;
  mClose = null;
  $("#modal").classList.remove("on");
  mSave = null;
  if (depois) depois();
}
$("#modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") closeModal();
  const a = e.target.closest("[data-m]");
  if (!a) return;
  if (a.dataset.m === "cancel") closeModal();
  if (a.dataset.m === "save" && mSave && mSave() !== false) closeModal();
});
const verOpts = (sel) => verOptions(sel);

/* animações de entrada dos tópicos e ligações (estilo Canva) */
const ANIMS = {
  subir: "Subir",
  deslizar: "Deslizar da esquerda",
  pop: "Pop (cresce)",
  desfoque: "Desfoque",
  limpar: "Limpar (revela da esquerda)"
};
function imgOpts(img) {
  const sel = !img ? "" : img === "none" ? "none" : isFoto(img) ? "foto" : img;
  const o = (v, t) => `<option value="${esc(v)}" ${v === sel ? "selected" : ""}>${esc(t)}</option>`;
  return (
    o("", "Automática (escolhe pelo assunto)") +
    `<optgroup label="Ilustrações animadas">${Object.entries(ILUS)
      .filter(([id]) => S.theme === "criancas" || !ILU_INFANTIL.has(id) || "ilu:" + id === sel)
      .map(([id, il]) => o("ilu:" + id, il.nome))
      .join("")}</optgroup>` +
    o("foto", "Minha foto (link ou arquivo)") +
    o("none", "Sem imagem")
  );
}
/* foto do computador: reduz para no máximo 1280 px para caber no armazenamento do navegador */
function lerFoto(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1280 / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = Math.round(im.width * k);
        c.height = Math.round(im.height * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.8));
      };
      im.onerror = () => rej(new Error("imagem inválida"));
      im.src = fr.result;
    };
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(file);
  });
}

function itemForm(it) {
  const t = it.tipo;
  let h = `<label class="f">Tipo</label><select id="iTipo">${Object.entries(TIPOS)
    .map(([k, v]) => `<option value="${k}" ${k === t ? "selected" : ""}>${v}</option>`)
    .join("")}</select>`;
  if (t === "biblia")
    h += `<label class="f">Referência</label><input type="text" id="iRef" value="${esc(it.ref || "")}" placeholder="Ex.: Salmos 23 ou João 3:16-18"><label class="f">Versão</label><select id="iVer">${verOpts(it.ver || C.versao)}</select>`;
  if (t === "cancao")
    h += `<label class="f">Da biblioteca</label><select id="iLib"><option value="">— escolher —</option>${LIB.filter((s) => s.cp)
      .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt"))
      .map((s) => `<option value="${esc(s.id)}">${esc(s.titulo)}${s.artista ? " — " + esc(s.artista) : ""}</option>`)
      .join(
        ""
      )}</select><label class="f">Título</label><input type="text" id="iTit" value="${esc(it.titulo || "")}"><label class="f">Tom ${it.tomOrig ? `<span class="hint">(original: ${esc(it.tomOrig)})</span>` : ""}</label><div class="row"><button class="btn" type="button" id="iTd">−½</button><select id="iTom" style="max-width:120px"><option value="">—</option>${keyOpts(normKey(it.tom) || detectKey(it.cp))}</select><button class="btn" type="button" id="iTu">+½</button></div><label class="f">Letra com cifra</label><textarea id="iCp" style="min-height:220px" placeholder="Cole a cifra (acordes em cima da letra) ou escreva [G]Le[D]tra">${esc(it.cp || "")}</textarea>`;
  if (t === "expo")
    h += `<label class="f">Título do slide</label><input type="text" id="iTit" value="${esc(it.titulo || "")}"><label class="f">Tópicos (um por linha)</label><textarea id="iTop">${esc(it.topicos || "")}</textarea><label class="f">Ligações bíblicas (uma por linha; comece com “J:” para falas de Jesus)</label><textarea id="iRefs" placeholder="J: João 10:11&#10;Isaías 40:11">${esc((it.refs || []).map((r) => (r.j ? "J: " : "") + r.ref).join("\n"))}</textarea><label class="f">Versão</label><select id="iVer">${verOpts(it.ver || C.versao)}</select>
<div class="row" style="flex-wrap:wrap;margin-top:4px"><div style="flex:1 1 220px"><label class="f">Imagem</label><select id="iImg">${imgOpts(it.img)}</select></div><div style="flex:1 1 180px"><label class="f">Animação dos tópicos</label><select id="iAnim">${Object.entries(
      ANIMS
    )
      .map(([k, v]) => `<option value="${k}" ${k === (it.anim || "subir") ? "selected" : ""}>${v}</option>`)
      .join("")}</select></div></div>
<div id="iFotoBox" style="display:none"><label class="f">Foto <span class="hint">(link da internet, arquivo da pasta do projeto, ex.: img/foto.jpg, ou escolha no computador)</span></label><div class="row"><input type="text" id="iImgUrl" placeholder="https://… ou img/minha-foto.jpg" value="${esc(isFoto(it.img) && !String(it.img).startsWith("data:") ? it.img : "")}"><input type="file" id="iImgFile" accept="image/*" style="max-width:230px"></div><div class="hint" id="iImgInfo">${String(it.img || "").startsWith("data:") ? "Foto do computador carregada." : ""}</div></div>
<label class="f" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="iRev" ${it.revelar !== false ? "checked" : ""} style="width:auto"> Mostrar os tópicos e as ligações um por vez, a cada clique</label>
<div class="row" style="align-items:center;margin-top:6px"><div class="frame" id="iPv" style="flex:1;max-width:420px;border-radius:10px"></div><button class="btn" type="button" id="iPlay">▶ Ver animação</button></div>`;
  if (t === "mapa")
    h += `<label class="f">Versículo principal (vai no centro)</label><input type="text" id="iRef" value="${esc(it.ref || "")}" placeholder="Ex.: João 3:16"><label class="f">Versão</label><select id="iVer">${verOpts(it.ver || C.versao)}</select><label class="f">Ramos (até 6, um por linha): título | explicação | referência — ligação ; referência — ligação</label><textarea id="iRamos" style="min-height:200px" placeholder="Deus amou | O amor de Deus é a origem de tudo | Romanos 5:8 — Deus prova o seu amor">${esc(
      (it.ramos || [])
        .map((r) =>
          [r.titulo, r.explicacao, (r.refs || []).map((x) => x.ref + (x.ligacao ? " — " + x.ligacao : "")).join(" ; ")].join(" | ")
        )
        .join("\n")
    )}</textarea><label class="f" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="iRev" ${it.revelar !== false ? "checked" : ""} style="width:auto"> Mostrar um ramo por vez, a cada clique</label>`;
  if (t === "texto")
    h += `<label class="f">Título</label><input type="text" id="iTit" value="${esc(it.titulo || "")}"><label class="f">Texto (uma linha vazia separa os slides)</label><textarea id="iCorpo" style="min-height:160px">${esc(it.corpo || "")}</textarea>`;
  return h;
}
function editItem(si, ii) {
  const it = ii == null ? { tipo: "biblia", ver: C.versao } : clone(C.secoes[si].itens[ii]);
  /* foto escolhida no computador (fica guardada no culto como imagem reduzida) */
  let fotoData = String(it.img || "").startsWith("data:") ? it.img : "";
  let playT = null;
  const draw = () => {
    modal(
      `<h2>${ii == null ? "Novo item" : "Editar item"}</h2><div class="hint">${esc(C.secoes[si].titulo)}</div>${itemForm(it)}<div class="mact"><button class="btn" data-m="cancel">Cancelar</button><button class="btn pri" data-m="save">Salvar</button></div>`,
      saveIt
    );
    $("#iTipo").onchange = (e) => {
      read();
      it.tipo = e.target.value;
      draw();
    };
    if (it.tipo === "expo") {
      const pvExpo = (rv, nw) => {
        read();
        const s = itemSlides(it, C.secoes[si].titulo)[0];
        renderInto($("#iPv"), { slide: s, play: true, rv, nw });
      };
      const showFoto = () => {
        $("#iFotoBox").style.display = $("#iImg").value === "foto" ? "" : "none";
      };
      showFoto();
      pvExpo();
      $("#iImg").onchange = () => {
        showFoto();
        pvExpo();
      };
      $("#iAnim").onchange = () => $("#iPlay").click();
      $("#iRev").onchange = () => pvExpo();
      ["#iTit", "#iTop", "#iImgUrl"].forEach((id) => $(id).addEventListener("change", () => pvExpo()));
      $("#iImgFile").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        try {
          fotoData = await lerFoto(f);
          $("#iImgUrl").value = "";
          $("#iImgInfo").textContent = `Foto carregada (${Math.round(fotoData.length / 1024)} KB).`;
          pvExpo();
        } catch (err) {
          toast("Não consegui abrir a imagem: " + err.message);
        }
      };
      $("#iPlay").onclick = () => {
        clearInterval(playT);
        read();
        const s = itemSlides(it, C.secoes[si].titulo)[0];
        const tot = revealTotal(s);
        const fr = $("#iPv");
        fr.classList.add("anim");
        setTimeout(() => fr.classList.remove("anim"), 500);
        let n = 0;
        renderInto(fr, { slide: s, play: true, rv: 0 });
        if (!tot) return;
        playT = setInterval(() => {
          if (!document.body.contains(fr) || n >= tot) return clearInterval(playT);
          n++;
          renderInto(fr, { slide: s, play: true, rv: n, nw: true });
        }, 900);
      };
    }
    if (it.tipo === "cancao") {
      const fillTom = (k) => {
        $("#iTom").innerHTML = '<option value="">—</option>' + keyOpts(k);
        $("#iTom").value = k || "";
      };
      $("#iLib").onchange = (e) => {
        const s = LIB.find((x) => x.id === e.target.value);
        if (s) {
          $("#iTit").value = s.titulo;
          it.tomOrig = s.tomOrig || s.tom;
          it.libId = s.id;
          $("#iCp").value = s.cp;
          fillTom(normKey(s.tom) || detectKey(s.cp));
        }
      };
      const tr = (n) => {
        const o = { tom: $("#iTom").value, cp: $("#iCp").value };
        shiftSong(o, n);
        $("#iCp").value = o.cp;
        fillTom(o.tom);
      };
      $("#iTd").onclick = () => tr(-1);
      $("#iTu").onclick = () => tr(1);
      let prevTom = $("#iTom").value;
      $("#iTom").onchange = (e) => {
        const o = { tom: prevTom, cp: $("#iCp").value };
        setSongKey(o, e.target.value);
        $("#iCp").value = o.cp;
        fillTom(o.tom);
        prevTom = o.tom;
      };
      $("#iCp").addEventListener("paste", () =>
        setTimeout(() => {
          const r = convertCifra($("#iCp").value);
          if (r.converted) {
            $("#iCp").value = r.cp;
            const k = r.tom || detectKey(r.cp);
            if (k) {
              fillTom(k);
              prevTom = k;
              if (!it.tomOrig) it.tomOrig = k;
            }
            toast("Cifra convertida" + (k ? " · tom " + k : ""));
          }
        }, 0)
      );
    }
  };
  const v = (id) => {
    const el = $(id);
    return el ? el.value : undefined;
  };
  function read() {
    if (it.tipo === "biblia") {
      const r = v("#iRef"),
        ve = v("#iVer");
      if (r !== undefined) {
        if (r !== it.ref || ve !== it.ver) {
          delete it.verses;
          delete it.err;
          delete it.label;
        }
        it.ref = r;
        it.ver = ve;
      }
    }
    if (it.tipo === "cancao" && v("#iCp") !== undefined) {
      it.titulo = v("#iTit");
      it.cp = v("#iCp");
      it.tom = v("#iTom") || detectKey(it.cp);
      if (!it.tomOrig) it.tomOrig = it.tom;
    }
    if (it.tipo === "expo" && v("#iTop") !== undefined) {
      it.titulo = v("#iTit");
      it.topicos = v("#iTop");
      const ve = v("#iVer");
      const old = it.refs || [];
      it.refs = v("#iRefs")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
          const j = /^j\s*:/i.test(l);
          const ref = l.replace(/^j\s*:\s*/i, "");
          const o = old.find((x) => x.ref === ref && ve === it.ver);
          return o ? { ...o, j } : { ref, j };
        });
      if (ve !== it.ver)
        it.refs.forEach((r) => {
          delete r.verses;
          delete r.err;
        });
      it.ver = ve;
      const im = v("#iImg");
      if (im !== undefined) {
        const url = (v("#iImgUrl") || "").trim();
        it.img = im === "foto" ? url || fotoData || "" : im;
        it.anim = v("#iAnim") || "subir";
        it.revelar = $("#iRev").checked;
      }
    }
    if (it.tipo === "mapa" && v("#iRamos") !== undefined) {
      const r = v("#iRef"),
        ve = v("#iVer");
      if (r !== it.ref || ve !== it.ver) {
        delete it.verses;
        delete it.err;
        delete it.label;
      }
      it.ref = r;
      it.ver = ve;
      it.revelar = $("#iRev").checked;
      it.ramos = v("#iRamos")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 6)
        .map((l) => {
          const [titulo, explicacao, refs] = l.split("|").map((x) => (x || "").trim());
          return {
            titulo,
            explicacao,
            refs: (refs || "")
              .split(";")
              .map((x) => x.trim())
              .filter(Boolean)
              .map((x) => {
                const [ref, ...lig] = x.split(/\s+[—–-]\s+/);
                return { ref: ref.trim(), ligacao: lig.join(" — ").trim() };
              })
          };
        });
    }
    if (it.tipo === "texto" && v("#iCorpo") !== undefined) {
      it.titulo = v("#iTit");
      it.corpo = v("#iCorpo");
    }
  }
  function saveIt() {
    read();
    clearInterval(playT);
    if ((it.tipo === "biblia" || it.tipo === "mapa") && !parseRef(it.ref || "")) {
      toast("Referência não reconhecida");
      return false;
    }
    if (ii == null) C.secoes[si].itens.push(it);
    else C.secoes[si].itens[ii] = it;
    save();
    rebuild();
    ensureTexts();
    if (String(it.img || "").startsWith("data:") && localStorage.getItem("dl_culto") !== JSON.stringify(C))
      toast("A foto é grande demais para guardar no navegador. Use uma foto menor ou coloque-a na pasta img do projeto.");
  }
  draw();
}
function editSec(si) {
  const s = C.secoes[si];
  modal(
    `<h2>Momento ${si + 1}</h2><label class="f">Nome</label><input type="text" id="sTit" value="${esc(s.titulo)}"><label class="f">Subtítulo (aparece na capa do momento)</label><input type="text" id="sDesc" value="${esc(s.desc || "")}"><div class="row" style="margin-top:12px"><button class="btn" id="sUp" type="button">Mover para cima</button><button class="btn" id="sDel" type="button">Excluir momento</button></div><div class="mact"><button class="btn" data-m="cancel">Cancelar</button><button class="btn pri" data-m="save">Salvar</button></div>`,
    () => {
      s.titulo = $("#sTit").value || "Momento";
      s.desc = $("#sDesc").value;
      save();
      rebuild();
    }
  );
  $("#sDel").onclick = () => {
    if (confirm("Excluir este momento e seus itens?")) {
      C.secoes.splice(si, 1);
      save();
      rebuild();
      closeModal();
    }
  };
  $("#sUp").onclick = () => {
    if (si > 0) {
      [C.secoes[si - 1], C.secoes[si]] = [C.secoes[si], C.secoes[si - 1]];
      save();
      rebuild();
      closeModal();
    }
  };
}
/* volta(s): opcional, chamado ao fechar (s = a música salva, ou null se cancelou) */
function editSong(id, volta, pre) {
  let salvo = null;
  const base = id ? LIB.find((x) => x.id === id) : null;
  const s = base ? { ...base } : { id: "u" + Date.now(), titulo: "", artista: "", cat: "Minhas", tom: "", tomOrig: "", cp: "" };
  const k0 = normKey(s.tom) || detectKey(s.cp);
  modal(
    `<h2>${!id ? "Novo cântico" : s.cp ? "Editar cântico" : "Colar a cifra"}</h2>
${base && base.pd ? `<div class="hint">${esc(base.fonte || "Domínio público")}</div>` : ""}
<div class="row" style="margin-top:6px"><div style="flex:2"><label class="f">Título</label><input type="text" id="sgT" value="${esc(s.titulo)}"></div><div style="flex:1.4"><label class="f">Artista / autor</label><input type="text" id="sgA" value="${esc(s.artista || "")}"></div></div>
<div class="row" style="flex-wrap:wrap"><div style="flex:1 1 160px"><label class="f">Categoria</label><select id="sgCat">${CATS.map((c) => `<option ${c === s.cat ? "selected" : ""}>${c}</option>`).join("")}</select></div>
<div style="flex:1.6 1 300px"><label class="f">Tom ${s.tomOrig ? `<span class="hint">(original: ${esc(s.tomOrig)})</span>` : ""}</label><div class="row" style="margin:0"><button class="btn" type="button" id="sgD" title="Meio tom abaixo">−½</button><select id="sgK" style="width:auto;min-width:76px;flex:1"><option value="">—</option>${keyOpts(k0)}</select><button class="btn" type="button" id="sgU" title="Meio tom acima">+½</button><button class="btn sm" type="button" id="sgM" title="Alternar entre tom maior e menor">maior ⇄ menor</button></div></div></div>
<label class="f">Letra com cifra</label>
${!s.cp && !(base && base.pd) ? `<div class="note" style="margin-top:0"><b>${id ? "Esta música vem sem a letra (direitos autorais)." : "Não está no repertório? Traga do Cifra Club:"}</b><br>1. <button class="btn sm" type="button" id="sgBusca">Procurar no Cifra Club</button> abre a busca numa aba nova (usa o título e o artista acima).<br>2. Abra a música lá, copie o endereço da página e cole aqui:<div class="row" style="margin:6px 0 0"><input type="text" id="sgLink" placeholder="https://www.cifraclub.com.br/artista/musica/" value="${esc(s.cc || "")}"><button class="btn pri" type="button" id="sgImp">Importar</button></div><span class="hint">Se não der para importar, copie a cifra inteira lá e cole na caixa abaixo: o app converte e acha o tom.</span><br><span class="hint">Mais fácil: arraste este botão para a barra de favoritos → <a class="btn sm" id="sgFav" href="#" title="Arraste para a barra de favoritos">⭐ Salvar no Devocional</a> e, na página da música no Cifra Club, clique nele.</span></div>` : ""}
<textarea id="sgC" style="min-height:280px" placeholder="Cole aqui a cifra (acordes em cima da letra) ou escreva no formato [G]Le[D]tra">${esc(s.cp)}</textarea>
<div class="hint" id="sgInfo"></div>
<div class="mact">${id && SAVED.some((x) => x.id === id) ? `<button class="btn l" type="button" id="sgX">${base && base.builtin ? "Restaurar original" : "Excluir"}</button>` : ""}<button class="btn" data-m="cancel">Cancelar</button><button class="btn pri" data-m="save">Salvar</button></div>`,
    () => {
      s.titulo = $("#sgT").value.trim() || "Sem título";
      s.artista = $("#sgA").value.trim();
      s.cat = $("#sgCat").value;
      s.cp = $("#sgC").value.trim();
      s.tom = $("#sgK").value || detectKey(s.cp);
      if ($("#sgLink") && /cifraclub\.com\.br\/[^/?#]+\/[^/?#]+/.test($("#sgLink").value)) s.cc = $("#sgLink").value.trim();
      if (!s.tomOrig) s.tomOrig = s.tom;
      /* música nova que já existia no repertório sem cifra: completa a que existe em vez de duplicar */
      if (!id) {
        const igual = LIB.find(
          (x) => !x.cp && norm(x.titulo) === norm(s.titulo) && (!x.artista || !s.artista || norm(x.artista) === norm(s.artista))
        );
        if (igual) {
          s.id = igual.id;
          if (s.cat === "Minhas" && igual.cat) s.cat = igual.cat;
        }
      }
      storeSong(s);
      renderLib();
      toast("Cântico salvo");
      salvo = s;
    },
    volta ? () => volta(salvo) : null
  );
  const ta = $("#sgC"),
    sel = $("#sgK");
  let cur = k0;
  const fill = (k) => {
    sel.innerHTML = '<option value="">—</option>' + keyOpts(k);
    sel.value = k || "";
    cur = k;
  };
  const conv = () => {
    const r = convertCifra(ta.value);
    if (!r.converted && !r.tom) return;
    ta.value = r.cp;
    const k = r.tom || detectKey(r.cp);
    if (k) {
      fill(k);
      if (!s.tomOrig) s.tomOrig = k;
    }
    $("#sgInfo").textContent = (r.converted ? "Cifra convertida" : "Cifra colada") + (k ? " · tom " + k : "");
  };
  ta.addEventListener("paste", () => setTimeout(conv, 0));
  if ($("#sgFav")) {
    $("#sgFav").href = favoritoCifra();
    $("#sgFav").onclick = (e) => {
      e.preventDefault();
      toast("Arraste o botão para a barra de favoritos (Ctrl + Shift + B mostra a barra).");
    };
  }
  /* veio pronta do botão de favoritos */
  if (pre) {
    if (pre.titulo) $("#sgT").value = pre.titulo;
    if (pre.artista) $("#sgA").value = pre.artista;
    if (pre.cc && $("#sgLink")) $("#sgLink").value = pre.cc;
    ta.value = pre.cifra;
    conv();
    if (pre.cc) s.cc = pre.cc;
    $("#sgInfo").textContent = "Cifra trazida do Cifra Club" + (cur ? " · tom " + cur : "") + ". Confira e clique em Salvar.";
  }
  /* Cifra Club: procurar e importar pelo link */
  const linkCC = /^https?:\/\/(www\.|m\.)?cifraclub\.com\.br\/[^/?#]+\/[^/?#]+/i;
  if ($("#sgBusca"))
    $("#sgBusca").onclick = () => {
      const q = ($("#sgT").value + " " + $("#sgA").value).trim();
      window.open("https://www.cifraclub.com.br/" + (q ? "?q=" + encodeURIComponent(q) : ""), "_blank", "noopener");
    };
  const importar = async () => {
    const link = $("#sgLink").value.trim();
    if (!linkCC.test(link)) {
      $("#sgInfo").textContent = "Cole o endereço da página da música, ex.: https://www.cifraclub.com.br/artista/musica/";
      return;
    }
    const bt = $("#sgImp");
    bt.disabled = true;
    $("#sgInfo").textContent = "Buscando a cifra no Cifra Club…";
    try {
      const c = await fetchCifra(link);
      if (!$("#sgT").value.trim() && c.titulo) $("#sgT").value = c.titulo;
      if (!$("#sgA").value.trim() && c.artista) $("#sgA").value = c.artista;
      ta.value = c.cifra;
      conv();
      s.cc = link;
      $("#sgInfo").textContent = "Cifra importada" + (cur ? " · tom " + cur : "") + ". Confira e clique em Salvar.";
    } catch (e) {
      $("#sgInfo").textContent = "Não consegui importar (" + e.message + "). Copie a cifra no Cifra Club e cole abaixo.";
      window.open(link, "_blank", "noopener");
    } finally {
      bt.disabled = false;
    }
  };
  if ($("#sgImp")) {
    $("#sgImp").onclick = importar;
    $("#sgLink").addEventListener("paste", () => setTimeout(importar, 0));
  }
  const tr = (n) => {
    const o = { tom: cur, cp: ta.value };
    shiftSong(o, n);
    ta.value = o.cp;
    fill(o.tom);
  };
  $("#sgD").onclick = () => tr(-1);
  $("#sgU").onclick = () => tr(1);
  $("#sgM").onclick = () => {
    const p = keyParts(cur || detectKey(ta.value) || "C");
    fill(normKey(p.r + (p.m ? "" : "m")));
  };
  sel.onchange = (e) => {
    const o = { tom: cur, cp: ta.value };
    setSongKey(o, e.target.value);
    ta.value = o.cp;
    fill(o.tom);
  };
  const x = $("#sgX");
  if (x)
    x.onclick = () => {
      if (confirm(base && base.builtin ? "Voltar este cântico à versão original da biblioteca?" : "Excluir este cântico da biblioteca?")) {
        removeSong(id);
        renderLib();
        closeModal();
      }
    };
}
