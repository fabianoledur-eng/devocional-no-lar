/* ==========================================================================
   tv.js — SEGUNDA TELA
   Janela da TV (detecta segunda tela e leva a janela para lá),
   tela única (apresentar no próprio notebook) e cronômetro.
   ========================================================================== */

/* ============ janela da TV ============ */
let tvScreen = null;
const isExt = () => !!(window.screen && screen.isExtended);
function dupHelp() {
  modal(
    `<h2>A TV está duplicando o notebook</h2>
  <p class="hint" style="font-size:14px;margin:6px 0 4px">O Windows está mostrando a <b>mesma imagem</b> nas duas telas. Assim não dá para ter os controles no notebook e o slide na TV, e a imagem perde qualidade porque a TV estica a tela do notebook.</p>
  <label class="f">1. Separe as telas</label>
  <div class="note" style="margin-top:0">Aperte <kbd>Win</kbd> + <kbd>P</kbd> e escolha <b>Estender</b>.<br>Conectou sem fio (<kbd>Win</kbd> + <kbd>K</kbd>)? Na janelinha da conexão clique em <b>Alterar modo de projeção</b> → <b>Estender</b>.</div>
  <label class="f">2. Melhore a qualidade</label>
  <div class="note" style="margin-top:0">Em <b>Configurações → Sistema → Tela</b>, clique na tela <b>2</b> (a TV) e deixe <b>Resolução 1920 × 1080</b> e <b>Escala 100%</b>.<br>O cabo HDMI dá a melhor imagem. Sem fio, deixe o notebook perto do roteador, de preferência no Wi-Fi de 5 GHz.</div>
  <div id="dupState" class="hint" style="margin-top:10px">Situação agora: <b>${isExt() ? "duas telas detectadas ✓" : "uma tela só (duplicando)"}</b></div>
  <div class="mact"><button class="btn l" type="button" id="dupSingle">Usar tela única agora</button><button class="btn" type="button" id="dupAnyway">Abrir janela mesmo assim</button><button class="btn pri" type="button" id="dupCheck">Já estendi, abrir na TV</button></div>`,
    null
  );
  $("#dupSingle").onclick = () => {
    closeModal();
    toggleSingle();
  };
  $("#dupAnyway").onclick = () => {
    closeModal();
    openTV(true);
  };
  $("#dupCheck").onclick = () => {
    if (isExt()) {
      closeModal();
      openTV();
    } else {
      $("#dupState").innerHTML = 'Situação agora: <b class="err">ainda duplicando</b>. Aperte Win + P → Estender e tente de novo.';
    }
  };
}
if (window.screen && "onchange" in screen)
  screen.addEventListener("change", () => {
    const st = $("#dupState");
    if (st) st.innerHTML = "Situação agora: <b>" + (isExt() ? "duas telas detectadas ✓" : "uma tela só (duplicando)") + "</b>";
    if (isExt()) toast("Segunda tela detectada. Clique em “Abrir tela da TV”.");
  });
async function findTVScreen() {
  if (!isExt() || !window.getScreenDetails) return null;
  try {
    const d = await getScreenDetails();
    return d.screens.find((s) => s !== d.currentScreen && !s.isPrimary) || d.screens.find((s) => s !== d.currentScreen) || null;
  } catch {
    return null;
  }
}
function openTV(force) {
  if (!force && !isExt() && !tvFrame()) {
    dupHelp();
    return;
  }
  /* abre a janela na hora (o navegador só deixa abrir logo após o clique) e depois a leva para a TV */
  const feat = tvScreen
    ? `left=${tvScreen.availLeft},top=${tvScreen.availTop},width=${tvScreen.availWidth},height=${tvScreen.availHeight}`
    : "width=1280,height=720";
  tv = window.open("", "devocional_tv", feat);
  if (!tv) {
    toast("O navegador bloqueou a janela. Permita pop-ups para este arquivo.");
    return;
  }
  if (isExt() && !tvScreen) {
    toast("Se o navegador pedir permissão para “gerenciar janelas”, clique em Permitir.");
    findTVScreen().then((s) => {
      if (!s || !tv || tv.closed) return;
      tvScreen = s;
      try {
        tv.moveTo(s.availLeft, s.availTop);
        tv.resizeTo(s.availWidth, s.availHeight);
      } catch {}
      const hn = tv.document.getElementById("hint");
      if (hn) {
        hn.textContent = "Dê dois cliques aqui na TV (ou F11) para tela cheia";
        hn.style.opacity = 1;
        setTimeout(() => {
          hn.style.opacity = 0;
        }, 7000);
      }
      toast("Janela enviada para a TV. Dê dois cliques nela para tela cheia.");
      setTimeout(renderAll, 200);
    });
  } else if (tvScreen) {
    try {
      tv.moveTo(tvScreen.availLeft, tvScreen.availTop);
      tv.resizeTo(tvScreen.availWidth, tvScreen.availHeight);
    } catch {}
  }
  const d = tv.document;
  d.open();
  d.write(
    `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Devocional no Lar — TV</title><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Nunito+Sans:wght@400;600;800&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet"><style>${STAGE_CSS} html,body{margin:0;height:100%;background:#000;overflow:hidden}body{display:grid;place-items:center;cursor:none}#frame{width:min(100vw,177.78vh)}#hint{position:fixed;top:12px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.75);color:#fff;font:15px system-ui;padding:10px 16px;border-radius:10px;transition:opacity 1s}</style></head><body><div class="frame" id="frame">${FRAME_INNER}</div><div id="hint">${tvScreen ? "Dê dois cliques aqui na TV (ou F11) para tela cheia" : "Arraste esta janela para a TV e dê dois cliques (ou F11) para tela cheia"}</div></body></html>`
  );
  d.close();
  d.addEventListener("dblclick", () => {
    const el = d.documentElement;
    (el.requestFullscreen ? el.requestFullscreen() : Promise.reject()).catch(() => {});
  });
  d.addEventListener("keydown", onKey);
  tv.addEventListener("resize", () => {
    const f = tvFrame();
    if (f) fit(f);
  });
  setTimeout(() => {
    const h = d.getElementById("hint");
    if (h) h.style.opacity = 0;
  }, 7000);
  startTimer();
  setTimeout(renderAll, 120);
  setTimeout(renderAll, 900);
}
$("#bTV").onclick = () => openTV();
setInterval(() => {
  const c = !!tvFrame();
  $("#tvState").textContent = c ? "TV: conectada" : "TV: não conectada";
  $("#tvState").dataset.on = c;
}, 2000);

/* tela única */
function toggleSingle() {
  const s = $("#single");
  if (s.classList.contains("on")) {
    s.classList.remove("on");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    return;
  }
  s.classList.add("on");
  (s.requestFullscreen ? s.requestFullscreen() : Promise.reject()).catch(() => {});
  startTimer();
  setTimeout(renderAll, 60);
}
$("#bSingle").onclick = toggleSingle;
$("#single").addEventListener("click", (e) => {
  e.clientX > innerWidth / 3 ? next() : prev();
});
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && $("#single").classList.contains("on")) $("#single").classList.remove("on");
});

/* cronômetro */
let t0 = null;
function startTimer() {
  if (!t0) t0 = Date.now();
}
setInterval(() => {
  if (!t0) return;
  const s = Math.floor((Date.now() - t0) / 1000);
  $("#timer b").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}, 1000);
$("#timer").onclick = () => {
  t0 = Date.now();
  $("#timer b").textContent = "00:00";
};
