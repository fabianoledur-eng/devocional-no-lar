/* ==========================================================================
   palco.js — A APARÊNCIA DOS SLIDES
   STAGE_CSS: o visual dos slides (cores de cada fundo, fontes, tamanhos).
   É usado na prévia, na tela única e na janela da TV.
   slideHTML: como cada tipo de slide (capa, Bíblia, cântico, exposição, texto)
   vira HTML. renderInto: desenha um slide dentro de uma moldura.
   ILUS: ilustrações animadas usadas como imagem nos slides de exposição.
   ========================================================================== */
const css = String.raw; /* só marca o texto como CSS para o editor/Prettier formatarem */
const STAGE_CSS = css`
  .frame {
    position: relative;
    width: 100%;
    aspect-ratio: 16/9;
    container-type: inline-size;
    overflow: hidden;
    --ink: #f7efe6;
    --acc: #e9b872;
    --jes: #ff8f7e;
    --card: rgba(255, 255, 255, 0.06);
    --bg0: #16070b;
    background: radial-gradient(120% 90% at 20% 10%, #4a1422 0%, #24090f 55%, #14060a 100%);
    color: var(--ink);
  }
  .frame[data-theme="grafite"] {
    --ink: #f2f2f2;
    --acc: #f5b754;
    --jes: #ff8a76;
    --card: rgba(255, 255, 255, 0.05);
    --bg0: #0a0a0a;
    background: radial-gradient(90% 70% at 50% -10%, #2a2116 0%, #121212 55%, #0a0a0a 100%);
  }
  .frame[data-theme="grafite"] .capa h1,
  .frame[data-theme="grafite"] .expo h2,
  .frame[data-theme="grafite"] .texto h2 {
    font-family: "Plus Jakarta Sans", Inter, sans-serif;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
  .frame[data-theme="grafite"] .orn {
    background: linear-gradient(90deg, #f7c873, #ff6a55);
  }
  .frame[data-theme="oliva"] {
    --ink: #f2efe2;
    --acc: #d9c277;
    --jes: #ffa08a;
    --bg0: #0d130b;
    background: radial-gradient(120% 90% at 80% 0%, #33452b 0%, #18221a 55%, #0b100a 100%);
  }
  .frame[data-theme="linho"] {
    --ink: #2a1d17;
    --acc: #8a3b2b;
    --jes: #b3261e;
    --card: rgba(90, 50, 20, 0.07);
    --bg0: #f6f0e4;
    background: linear-gradient(160deg, #fbf6ec, #efe4d0);
  }
  .frame[data-theme="contraste"] {
    --ink: #ffffff;
    --acc: #ffd34d;
    --jes: #ff6b5b;
    --card: rgba(255, 255, 255, 0.09);
    --bg0: #000;
    background: #000;
  }
  .stg {
    position: absolute;
    inset: 0;
  }
  .sl {
    position: absolute;
    inset: 0;
    padding: 4cqw 6cqw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    font-family: "Cormorant Garamond", Georgia, serif;
    font-size: calc(2.35cqw * var(--user, 1) * var(--fit, 1));
    line-height: 1.32;
    overflow: hidden;
  }
  .frame.anim .sl {
    animation: slIn 0.45s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }
  @keyframes slIn {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.995);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  .sl .ref {
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-weight: 800;
    font-size: 0.62em;
    color: var(--acc);
    margin-bottom: 0.7em;
  }
  .sl .ref span {
    font-weight: 400;
    opacity: 0.8;
    margin-left: 0.9em;
  }
  .capa {
    align-items: flex-start;
  }
  .capa .kick {
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-weight: 800;
    font-size: 0.7em;
    color: var(--acc);
  }
  .capa h1 {
    font-size: 2.35em;
    line-height: 1.06;
    margin: 0.15em 0 0.25em;
    font-weight: 700;
    max-width: 90%;
  }
  .capa .sub {
    font-size: 1.1em;
    font-style: italic;
    opacity: 0.88;
    margin: 0;
  }
  .capa .orn {
    width: 4em;
    height: 0.12em;
    background: var(--acc);
    margin-top: 1em;
    border-radius: 1em;
  }
  .bib p {
    font-size: 1.08em;
    line-height: 1.38;
    margin: 0 0 0.32em;
    font-weight: 600;
  }
  .bib sup {
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-size: 0.42em;
    color: var(--acc);
    font-weight: 800;
    margin-right: 0.3em;
    vertical-align: 0.9em;
  }
  .muted {
    opacity: 0.7;
    font-style: italic;
  }
  .sl.cancao {
    padding: 3.2cqw 5.5cqw;
    align-items: center;
    text-align: center;
    justify-content: safe center;
  }
  .sl.cancao .ref {
    margin-bottom: 0.65em;
  }
  .cancao .stz-inst {
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-size: 1.25em;
    font-weight: 800;
    margin: 0.4em 0;
  }
  .cancao .stz-inst b {
    display: block;
    font-size: 0.65em;
    opacity: 0.85;
    margin-bottom: 0.35em;
  }
  .cancao .stz-inst span {
    color: var(--acc);
    letter-spacing: 0.06em;
  }
  .nochords .stz-inst {
    display: none;
  }
  .cancao .ln {
    text-align: center;
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-size: 1.28em;
    font-weight: 600;
    line-height: 1.22;
    margin: 0.2em 0;
  }
  .sg {
    display: inline-flex;
    flex-direction: column;
    white-space: pre;
    vertical-align: bottom;
    position: relative;
  }
  .sg i {
    font-style: normal;
    font-size: 0.64em;
    font-weight: 800;
    color: var(--acc);
    height: 1.25em;
    line-height: 1.25em;
    text-align: left;
  }
  /* acorde no meio de uma palavra: não abre espaço entre as sílabas (ex.: "m im" → "mim") */
  .sg.mid {
    padding-top: 0.8em;
  }
  .sg.mid i {
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    overflow: visible;
    white-space: nowrap;
  }
  .nochords .sg.mid {
    padding-top: 0;
  }
  .nochords .sg i {
    display: none;
  }
  .expo h2,
  .texto h2 {
    font-size: 1.55em;
    line-height: 1.08;
    margin: 0 0 0.45em;
    font-weight: 700;
  }
  .cols {
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    gap: 2.2em;
    align-items: start;
  }
  .cols.one {
    grid-template-columns: 1fr;
  }
  .expo ul {
    margin: 0;
    padding-left: 1.1em;
  }
  .expo li {
    font-size: 1.05em;
    line-height: 1.32;
    font-weight: 600;
    margin-bottom: 0.42em;
  }
  .expo li::marker {
    color: var(--acc);
  }
  .rc {
    position: relative;
    overflow: hidden;
    border-left: 0.16em solid var(--acc);
    background: var(--card);
    padding: 0.45em 0.8em;
    margin-bottom: 0.55em;
    border-radius: 0 0.4em 0.4em 0;
    font-size: 0.95em;
    font-weight: 600;
    line-height: 1.25;
  }
  .rc .rl {
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-weight: 800;
    font-size: 0.68em;
    color: var(--acc);
    margin-bottom: 0.15em;
  }
  .rc.j {
    border-color: var(--jes);
  }
  .rc.j .rl,
  .rc.j .tx {
    color: var(--jes);
  }
  .texto p {
    font-size: 1.08em;
    line-height: 1.38;
    font-weight: 600;
    margin: 0 0 0.42em;
  }
  [data-k] {
    transition:
      background 0.25s,
      opacity 0.35s,
      box-shadow 0.25s;
    border-radius: 0.2em;
  }
  .hl {
    background: color-mix(in srgb, var(--acc) 30%, transparent);
    box-shadow: 0 0 0 0.18em color-mix(in srgb, var(--acc) 30%, transparent);
  }
  .rc.hl {
    background: color-mix(in srgb, var(--acc) 30%, transparent);
  }
  mark {
    background: var(--acc);
    color: var(--bg0);
    border-radius: 0.15em;
    padding: 0 0.08em;
  }
  .dim [data-k]:not(.hl):not(.hl2) {
    opacity: 0.18;
  }

  /* ---------- tópico que começa com emoji: o emoji vira o marcador e balança ---------- */
  .expo li.emo {
    list-style: none;
    margin-left: -1.1em;
  }
  .expo li.emo .em {
    display: inline-block;
    font-size: 1.35em;
    margin-right: 0.3em;
    vertical-align: -0.12em;
    animation: emoBalanca 2.4s ease-in-out infinite;
    animation-delay: calc(var(--d, 0s) - var(--ph, 0) * 1s);
  }
  @keyframes emoBalanca {
    0%,
    100% {
      transform: rotate(-8deg) scale(1);
    }
    50% {
      transform: rotate(8deg) scale(1.12);
    }
  }

  /* no modo Adultos os emojis dos tópicos ficam escondidos (volta a bolinha) */
  .frame:not([data-theme="criancas"]) .expo li.emo {
    list-style: disc;
    margin-left: 0;
  }
  .frame:not([data-theme="criancas"]) .expo li.emo .em {
    display: none;
  }

  /* ---------- tema CRIANÇAS: colorido, letra redonda, figuras com contorno ---------- */
  .frame[data-theme="criancas"] {
    --ink: #1f2a44;
    --acc: #ff7a1a;
    --jes: #e6397b;
    --card: rgba(255, 255, 255, 0.85);
    --bg0: #ffffff;
    background:
      radial-gradient(18cqw 18cqw at 8% 88%, #ffd84d55, transparent 70%),
      radial-gradient(22cqw 22cqw at 92% 10%, #6ee7b755, transparent 70%),
      radial-gradient(16cqw 16cqw at 55% 0%, #93c5fd55, transparent 70%), linear-gradient(135deg, #fff6d6 0%, #ffe6f2 50%, #dcf1ff 100%);
  }
  .frame[data-theme="criancas"] .sl {
    font-family: "Nunito", "Nunito Sans", system-ui, sans-serif;
    font-weight: 700;
  }
  .frame[data-theme="criancas"] .capa h1,
  .frame[data-theme="criancas"] .expo h2,
  .frame[data-theme="criancas"] .texto h2 {
    font-family: "Baloo 2", "Nunito", sans-serif;
    font-weight: 800;
    color: #6c3fd9;
    letter-spacing: -0.01em;
  }
  .frame[data-theme="criancas"] .sl .ref,
  .frame[data-theme="criancas"] .capa .kick {
    color: #e6397b;
  }
  .frame[data-theme="criancas"] .capa .orn {
    height: 0.3em;
    width: 6em;
    background: linear-gradient(90deg, #ff7a1a, #ffd84d, #22c55e, #3b82f6, #e6397b);
  }
  .frame[data-theme="criancas"] .expo li,
  .frame[data-theme="criancas"] .texto p,
  .frame[data-theme="criancas"] .bib p,
  .frame[data-theme="criancas"] .rc {
    font-weight: 700;
  }
  .frame[data-theme="criancas"] .expo li:nth-child(4n + 1)::marker {
    color: #ff7a1a;
  }
  .frame[data-theme="criancas"] .expo li:nth-child(4n + 2)::marker {
    color: #22c55e;
  }
  .frame[data-theme="criancas"] .expo li:nth-child(4n + 3)::marker {
    color: #3b82f6;
  }
  .frame[data-theme="criancas"] .expo li:nth-child(4n + 4)::marker {
    color: #e6397b;
  }
  .frame[data-theme="criancas"] .expo li::marker {
    font-size: 1.3em;
  }
  .frame[data-theme="criancas"] .rc {
    border: 0.12em solid #ffd84d;
    border-left: 0.35em solid #3b82f6;
    border-radius: 0.9em;
    box-shadow: 0 0.25em 0 #1f2a4422;
  }
  .frame[data-theme="criancas"] .rc.j {
    border-left-color: #e6397b;
  }
  .frame[data-theme="criancas"] .media {
    -webkit-mask-image: none;
    mask-image: none;
    top: 6%;
    bottom: 6%;
    right: 2%;
    border-radius: 2.5cqw;
    border: 0.5cqw solid #fff;
    box-shadow: 0 1cqw 0 #1f2a4422;
  }
  .frame[data-theme="criancas"] .mi.il {
    background: radial-gradient(70% 55% at 50% 40%, #fff7cc, #ffd6ea 60%, #c7e7ff);
  }
  .frame[data-theme="criancas"] .il .a {
    fill: #ff8a1f;
  }
  .frame[data-theme="criancas"] .il .k {
    fill: #ffffff;
  }
  .frame[data-theme="criancas"] .il .j {
    fill: #ef4f8f;
  }
  .frame[data-theme="criancas"] .il .s {
    stroke: #22a35a;
  }
  .frame[data-theme="criancas"] .il .sk {
    stroke: #1f2a44;
  }
  .frame[data-theme="criancas"] .il .a,
  .frame[data-theme="criancas"] .il .k,
  .frame[data-theme="criancas"] .il .j {
    stroke: #1f2a44;
    stroke-width: 3;
    paint-order: stroke;
  }
  .frame[data-theme="criancas"] .il .gl {
    stroke: none;
    fill: #ffffff;
  }
  .frame[data-theme="criancas"] .il svg {
    animation: ilFloat 4s ease-in-out infinite;
  }
  .frame[data-theme="criancas"] .sl [data-st].nw {
    animation: rvPula 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .frame[data-theme="criancas"].anim .capa h1 {
    animation: rvPula 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  @keyframes rvPula {
    0% {
      opacity: 0;
      transform: translateY(1.2em) scale(0.4) rotate(-6deg);
    }
    100% {
      opacity: 1;
      transform: none;
    }
  }

  /* ---------- exposição com imagem (painel à direita, estilo Canva) ---------- */
  .expo.wimg {
    padding-right: calc(33% + 3cqw);
  }
  .expo.wimg .cols {
    grid-template-columns: 1fr;
    gap: 0.6em;
  }
  .media {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 33%;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 22%);
    mask-image: linear-gradient(90deg, transparent 0, #000 22%);
  }
  .frame.anim .media {
    animation: mediaIn 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }
  @keyframes mediaIn {
    from {
      opacity: 0;
      transform: translateX(6%) scale(1.04);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  .frame.anim .expo h2 {
    animation: rvSubir 0.45s 0.05s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }
  .mi {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .mi.foto {
    object-fit: cover;
    animation: kenBurns 24s ease-in-out infinite alternate;
    animation-delay: calc(var(--ph, 0) * -1s);
  }
  @keyframes kenBurns {
    from {
      transform: scale(1.04) translate(0, 0);
    }
    to {
      transform: scale(1.18) translate(-3%, -2%);
    }
  }
  .mi.il {
    background:
      radial-gradient(70% 55% at 60% 40%, color-mix(in srgb, var(--acc) 26%, transparent), transparent 70%),
      linear-gradient(180deg, color-mix(in srgb, var(--acc) 10%, transparent), color-mix(in srgb, var(--bg0) 40%, transparent));
  }
  .mi.il svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .il .a {
    fill: var(--acc);
  }
  .il .k {
    fill: var(--ink);
  }
  .il .j {
    fill: var(--jes);
  }
  .il .s {
    fill: none;
    stroke: var(--acc);
    stroke-linecap: round;
  }
  .il .sk {
    fill: none;
    stroke: var(--ink);
    stroke-linecap: round;
  }
  .il * {
    animation-delay: calc(var(--d, 0s) - var(--ph, 0) * 1s);
    transform-box: view-box;
  }
  .frame:not(.rodando) .il *,
  .frame:not(.rodando) .mi.foto {
    animation-play-state: paused;
  }
  .il .spin {
    animation: ilSpin 60s linear infinite;
  }
  .il .flt {
    animation: ilFloat 6s ease-in-out infinite;
  }
  .il .pls {
    animation: ilPulse 4s ease-in-out infinite;
  }
  .il .flk {
    animation: ilFlick 1.2s ease-in-out infinite alternate;
  }
  .il .wav {
    animation: ilWave 6s linear infinite;
  }
  .il .sw {
    animation: ilSway 5s ease-in-out infinite alternate;
  }
  .il .tw {
    animation: ilTwinkle 3s ease-in-out infinite;
  }
  .il .flap {
    animation: ilFlap 1.5s ease-in-out infinite alternate;
  }
  .il .rise {
    animation: ilRise 12s ease-in-out infinite alternate;
  }
  .il .rip {
    animation: ilRipple 4s ease-out infinite;
  }
  @keyframes ilSpin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes ilFloat {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  @keyframes ilPulse {
    0%,
    100% {
      opacity: 0.55;
      transform: scale(1);
    }
    50% {
      opacity: 1;
      transform: scale(1.06);
    }
  }
  @keyframes ilFlick {
    from {
      transform: scale(1, 1) skewX(0deg);
    }
    to {
      transform: scale(0.92, 1.08) skewX(3deg);
    }
  }
  @keyframes ilWave {
    to {
      transform: translateX(-200px);
    }
  }
  @keyframes ilSway {
    from {
      transform: rotate(-4deg);
    }
    to {
      transform: rotate(4deg);
    }
  }
  @keyframes ilTwinkle {
    0%,
    100% {
      opacity: 0.25;
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes ilFlap {
    from {
      transform: scaleY(1);
    }
    to {
      transform: scaleY(0.55);
    }
  }
  @keyframes ilRise {
    from {
      transform: translateY(18px);
    }
    to {
      transform: translateY(-12px);
    }
  }
  @keyframes ilRipple {
    from {
      transform: scale(0.3);
      opacity: 0.9;
    }
    to {
      transform: scale(1.6);
      opacity: 0;
    }
  }

  /* ---------- mapa do versículo (o versículo no centro, ramos ligando a outros textos) ---------- */
  .sl.mapa {
    padding: 2.6cqw 3cqw;
    justify-content: stretch;
    font-size: calc(1.55cqw * var(--user, 1) * var(--fit, 1));
  }
  .mapa .mg {
    position: relative;
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 0.9fr 1fr;
    grid-template-rows: repeat(3, 1fr);
    gap: 0.9em 1.4em;
    min-height: 0;
  }
  .mapa .lig {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  .mapa .lig path {
    fill: none;
    stroke: var(--c);
    stroke-width: 0.45;
    stroke-linecap: round;
    vector-effect: none;
    opacity: 0.85;
  }
  .mapa .ctr {
    grid-column: 2;
    grid-row: 1 / 4;
    align-self: center;
    text-align: center;
    position: relative;
    z-index: 1;
    padding: 1.2em 0.8em;
    border-radius: 50%;
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: radial-gradient(circle, color-mix(in srgb, var(--acc) 22%, transparent), transparent 70%);
    box-shadow: inset 0 0 0 0.14em color-mix(in srgb, var(--acc) 70%, transparent);
  }
  .mapa .ctr .cr {
    color: var(--acc);
    font-size: 1.6em;
    line-height: 1;
  }
  .mapa .ctr h2 {
    margin: 0.1em 0 0.25em;
    font-size: 2.6em;
    line-height: 1;
    color: var(--ink);
  }
  .mapa .ctr p {
    margin: 0;
    font-size: 0.82em;
    line-height: 1.3;
    font-style: italic;
    color: var(--ink2);
  }
  .mapa .rm {
    position: relative;
    z-index: 1;
    align-self: center;
    border-left: 0.22em solid var(--c);
    padding: 0.35em 0.6em;
    border-radius: 0.3em;
    background: color-mix(in srgb, var(--c) 8%, transparent);
  }
  .mapa .rm.dir {
    border-left: 0;
    border-right: 0.22em solid var(--c);
  }
  .mapa .rm h3 {
    margin: 0 0 0.2em;
    color: var(--c);
    font-size: 1.05em;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    line-height: 1.15;
  }
  .mapa .rm h3 b {
    font-size: 1.3em;
    margin-right: 0.25em;
  }
  .mapa .rm p {
    margin: 0 0 0.25em;
    font-size: 0.9em;
    line-height: 1.25;
  }
  .mapa .rm .vr {
    font-size: 0.8em;
    line-height: 1.25;
    margin-top: 0.15em;
  }
  .mapa .rm .vr b {
    color: var(--c);
  }
  .frame[data-theme="criancas"] .mapa .ctr p {
    color: #4a4a6a;
  }
  .frame:not([data-theme="criancas"]) .mapa .rm,
  .frame:not([data-theme="criancas"]) .mapa .lig path {
    --c: var(--acc) !important;
  }

  /* ---------- revelar por clique (tópicos e ligações) ---------- */
  .sl [data-st] {
    transition:
      opacity 0.35s,
      background 0.25s,
      box-shadow 0.25s;
  }
  .sl [data-st].oc,
  .dim [data-st].oc {
    opacity: 0 !important;
  }
  .frame.peek .sl [data-st].oc {
    opacity: 0.22 !important;
    outline: 0.08em dashed color-mix(in srgb, var(--acc) 70%, transparent);
    outline-offset: 0.12em;
  }
  .sl [data-st].nw {
    animation: rvSubir 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }
  .sl.an-deslizar [data-st].nw {
    animation-name: rvDeslizar;
  }
  .sl.an-pop [data-st].nw {
    animation-name: rvPop;
  }
  .sl.an-desfoque [data-st].nw {
    animation-name: rvDesfoque;
    animation-duration: 0.9s;
  }
  .sl.an-limpar [data-st].nw {
    animation-name: rvLimpar;
  }
  .rc.nw::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, transparent 30%, rgba(255, 255, 255, 0.35) 50%, transparent 70%);
    transform: translateX(-120%);
    animation: rvBrilho 1.1s 0.35s ease-out both;
    pointer-events: none;
  }
  @keyframes rvSubir {
    from {
      opacity: 0;
      transform: translateY(1.1em);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes rvDeslizar {
    from {
      opacity: 0;
      transform: translateX(-2.2em);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes rvPop {
    0% {
      opacity: 0;
      transform: scale(0.6);
    }
    60% {
      opacity: 1;
      transform: scale(1.06);
    }
    100% {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes rvDesfoque {
    from {
      opacity: 0;
      filter: blur(12px);
      transform: scale(1.06);
    }
    to {
      opacity: 1;
      filter: none;
      transform: none;
    }
  }
  @keyframes rvLimpar {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes rvBrilho {
    to {
      transform: translateX(120%);
    }
  }
  .frame.medindo .sl,
  .frame.medindo .sl * {
    animation: none !important;
    transition: none !important;
  }
  /* ---------- personagens bíblicos desenhados (contorno de desenho animado) ---------- */
  .il .ct * {
    stroke: #1f2a44;
    stroke-width: 2.5;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .il .ct [stroke="none"] {
    stroke: none;
  }
  .il .olhos {
    transform-box: fill-box;
    transform-origin: center;
    animation: bPisca 4s infinite;
  }
  .il .gira {
    transform-box: fill-box;
    transform-origin: center;
    animation: ilSpin 1.1s linear infinite;
  }
  .il .acena {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: ilAcena 1.2s ease-in-out infinite alternate;
  }
  .il .respira {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: ilRespira 3s ease-in-out infinite;
  }
  .il .nada {
    animation: ilNada 3s ease-in-out infinite;
  }
  @keyframes ilAcena {
    from {
      transform: rotate(-14deg);
    }
    to {
      transform: rotate(14deg);
    }
  }
  @keyframes ilRespira {
    0%,
    100% {
      transform: scale(1, 1);
    }
    50% {
      transform: scale(1.015, 0.985);
    }
  }
  @keyframes ilNada {
    0%,
    100% {
      transform: translate(0, 0) rotate(-2deg);
    }
    50% {
      transform: translate(-6px, -10px) rotate(2deg);
    }
  }
  /* personagem 3D recortado (imagem da pasta personagens/) */
  .mi.recorte {
    object-fit: contain;
    object-position: center bottom;
    padding: 6% 4% 0;
    box-sizing: border-box;
    background: radial-gradient(60% 50% at 50% 55%, color-mix(in srgb, var(--acc) 22%, transparent), transparent 75%);
    animation: ilFloat 6s ease-in-out infinite;
    animation-delay: calc(var(--ph, 0) * -1s);
  }
  .frame:not(.rodando) .mi.recorte {
    animation-play-state: paused;
  }

  /* ---------- bichinhos que passam pela tela (só no fundo Crianças) ---------- */
  .fx {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .frame:not([data-theme="criancas"]) .fx {
    display: none;
  }
  .bichos {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .frame:not([data-theme="criancas"]) .bichos {
    display: none;
  }
  .bicho {
    position: absolute;
    left: 0;
    width: 9cqw;
    animation: atravessa var(--dur, 14s) linear both;
    animation-delay: var(--atraso, 0s);
  }
  .bicho.esq {
    animation-name: atravessaEsq;
  }
  .bicho.esq .vira {
    transform: scaleX(-1);
  }
  .bicho.chao {
    bottom: 0.6cqw;
  }
  .bicho.ceu {
    top: 1.2cqw;
    width: 7cqw;
  }
  .bicho svg {
    display: block;
    width: 100%;
    overflow: visible;
  }
  .bicho svg * {
    stroke: #1f2a44;
    stroke-width: 2.5;
    stroke-linejoin: round;
    stroke-linecap: round;
    transform-box: fill-box;
  }
  .aura {
    transform-box: fill-box;
    transform-origin: center;
    animation: auraP 2.4s ease-in-out infinite alternate;
  }
  @keyframes auraP {
    from {
      opacity: 0.55;
      transform: scale(0.93);
    }
    to {
      opacity: 1;
      transform: scale(1.07);
    }
  }
  .bicho .anda {
    animation: bAnda 0.5s ease-in-out infinite alternate;
  }
  .bicho.pessoa {
    width: 6.5cqw;
  }
  .bicho.pessoa .anda {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: bPassos 0.4s ease-in-out infinite alternate;
  }
  .bicho .pe {
    animation: bPe 0.4s ease-in-out infinite alternate;
  }
  .bicho .pe.b,
  .bicho .braco.d {
    animation-direction: alternate-reverse;
  }
  .bicho .braco {
    transform-origin: 50% 6%;
    animation: bBraco 0.4s ease-in-out infinite alternate;
  }
  .bicho .braco.segura {
    animation-name: bSegura;
  }
  .bicho .cabeca {
    transform-origin: 50% 95%;
    animation: bCabeca 4.5s ease-in-out infinite;
  }
  .bicho .rosto {
    animation: bRosto 4.5s ease-in-out infinite;
  }
  .bicho .cab {
    transform-origin: 15% 85%;
    animation: bCab 3.4s ease-in-out infinite;
  }
  .bicho .cauda {
    transform-origin: 100% 0%;
    animation: bCauda 0.5s ease-in-out infinite alternate;
  }
  .bicho .boia {
    animation: bBoia 1.6s ease-in-out infinite;
  }
  @keyframes bPe {
    from {
      transform: translate(-3px, 0);
    }
    to {
      transform: translate(3px, -6px);
    }
  }
  @keyframes bBraco {
    from {
      transform: rotate(-16deg);
    }
    to {
      transform: rotate(16deg);
    }
  }
  @keyframes bSegura {
    from {
      transform: rotate(-6deg);
    }
    to {
      transform: rotate(7deg);
    }
  }
  @keyframes bCabeca {
    0%,
    30%,
    100% {
      transform: rotate(0);
    }
    40%,
    55% {
      transform: rotate(-9deg);
    }
    65%,
    85% {
      transform: rotate(8deg);
    }
  }
  @keyframes bRosto {
    0%,
    30%,
    100% {
      transform: translateX(0);
    }
    40%,
    55% {
      transform: translateX(-5px);
    }
    65%,
    85% {
      transform: translateX(5px);
    }
  }
  @keyframes bCab {
    0%,
    35%,
    100% {
      transform: rotate(0);
    }
    45%,
    60% {
      transform: rotate(-10deg);
    }
    70%,
    85% {
      transform: rotate(7deg);
    }
  }
  @keyframes bCauda {
    from {
      transform: rotate(-12deg);
    }
    to {
      transform: rotate(14deg);
    }
  }
  @keyframes bBoia {
    0%,
    100% {
      transform: translateY(0) rotate(-2deg);
    }
    50% {
      transform: translateY(-8%) rotate(3deg);
    }
  }
  .bicho svg [stroke="none"] {
    stroke: none;
  }
  .bicho .olhos {
    transform-box: fill-box;
    transform-origin: center;
    animation: bPisca 3.5s infinite;
  }
  @keyframes bPassos {
    from {
      transform: rotate(-2.5deg) translateY(0);
    }
    to {
      transform: rotate(2.5deg) translateY(-2.5%);
    }
  }
  .bicho .pula {
    animation: bPula 0.8s ease-in-out infinite;
  }
  .bicho .voa {
    animation: bVoa 2.2s ease-in-out infinite;
  }
  .bicho .perna {
    transform-origin: 50% 0;
    animation: bPerna 0.5s ease-in-out infinite alternate;
  }
  .bicho .perna.b {
    animation-direction: alternate-reverse;
  }
  .bicho .asa {
    transform-origin: 50% 100%;
    animation: bAsa 0.35s ease-in-out infinite alternate;
  }
  .bicho .asa2 {
    transform-origin: 0% 50%;
    animation: bAsa2 0.3s ease-in-out infinite alternate;
  }
  .bicho .olha {
    animation: bPisca 3s infinite;
    transform-origin: center;
  }
  @keyframes atravessa {
    from {
      transform: translateX(-12cqw);
    }
    to {
      transform: translateX(104cqw);
    }
  }
  @keyframes atravessaEsq {
    from {
      transform: translateX(104cqw);
    }
    to {
      transform: translateX(-12cqw);
    }
  }
  @keyframes bAnda {
    from {
      transform: translateY(0) rotate(-2deg);
    }
    to {
      transform: translateY(-6%) rotate(2deg);
    }
  }
  @keyframes bPula {
    0%,
    100% {
      transform: translateY(0) scaleY(0.92);
    }
    45% {
      transform: translateY(-45%) scaleY(1.05);
    }
  }
  @keyframes bVoa {
    0%,
    100% {
      transform: translateY(0) rotate(-4deg);
    }
    50% {
      transform: translateY(40%) rotate(4deg);
    }
  }
  @keyframes bPerna {
    from {
      transform: rotate(-18deg);
    }
    to {
      transform: rotate(18deg);
    }
  }
  @keyframes bAsa {
    from {
      transform: scaleY(1);
    }
    to {
      transform: scaleY(-0.4);
    }
  }
  @keyframes bAsa2 {
    from {
      transform: scaleX(1);
    }
    to {
      transform: scaleX(0.25);
    }
  }
  @keyframes bPisca {
    0%,
    92%,
    100% {
      transform: scaleY(1);
    }
    96% {
      transform: scaleY(0.1);
    }
  }

  .stepb {
    position: absolute;
    left: 1.6cqw;
    bottom: 1.4cqw;
    font:
      800 1.25cqw "Nunito Sans",
      system-ui,
      sans-serif;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    padding: 0.35em 0.8em;
    border-radius: 1em;
    pointer-events: none;
  }

  .ov {
    position: absolute;
    inset: 0;
    display: none;
    place-items: center;
    background: rgba(0, 0, 0, 0.62);
    backdrop-filter: blur(3px);
  }
  .ov.on {
    display: grid;
  }
  .ov.on .card {
    animation: rvPop 0.55s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }
  .card {
    width: 78%;
    font-family: "Cormorant Garamond", Georgia, serif;
    font-size: calc(3.4cqw * var(--user, 1));
    line-height: 1.3;
    color: #fff;
    text-align: center;
  }
  .card .lab {
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-weight: 800;
    font-size: 0.5em;
    color: #e9b872;
    margin-top: 1em;
  }
  .card.j .tx {
    color: #ffb1a3;
  }
  .card.j .lab {
    color: #ffb1a3;
  }
  .card .tx::before {
    content: "“";
  }
  .card .tx::after {
    content: "”";
  }
  .blk {
    position: absolute;
    inset: 0;
    background: #000;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.45s;
  }
  .frame.black .blk {
    opacity: 1;
  }
  .dot {
    position: absolute;
    width: 1.5cqw;
    height: 1.5cqw;
    border-radius: 50%;
    background: #ff3b30;
    box-shadow: 0 0 1.4cqw 0.3cqw #ff3b30;
    transform: translate(-50%, -50%);
    display: none;
    pointer-events: none;
  }
  .mark-brand {
    position: absolute;
    right: 3cqw;
    bottom: 2.4cqw;
    font-family: "Nunito Sans", system-ui, sans-serif;
    font-size: 1.1cqw;
    opacity: 0.5;
  }
`;
const FRAME_INNER = '<div class="bichos"></div><div class="stg"></div><div class="ov"></div><div class="dot"></div><div class="blk"></div>';
document.getElementById("stagecss").textContent = STAGE_CSS;

/* ============ ilustrações animadas (imagem dos slides de exposição) ============ */
/* Desenho em SVG (400 × 500), nas cores do fundo escolhido; não precisa de internet. */
function ilRaios(cx, cy, r, n, larg) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2,
      b = a + larg;
    d += `M${cx} ${cy}L${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}L${(cx + r * Math.cos(b)).toFixed(1)} ${(cy + r * Math.sin(b)).toFixed(1)}Z`;
  }
  return `<g class="spin" style="transform-origin:${cx}px ${cy}px"><path class="a gl" opacity=".13" d="${d}"/></g>`;
}
const ilBrilho = (cx, cy, r) =>
  `<g class="pls" style="transform-origin:${cx}px ${cy}px"><circle class="a gl" cx="${cx}" cy="${cy}" r="${r}" opacity=".16"/><circle class="a gl" cx="${cx}" cy="${cy}" r="${r * 0.6}" opacity=".2"/></g>`;
function ilEstrelas(n, semente, yMax) {
  let s = semente,
    out = "";
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++)
    out += `<circle class="k tw" style="--d:${(rnd() * 3).toFixed(2)}s" cx="${(rnd() * 400).toFixed(0)}" cy="${(rnd() * yMax).toFixed(0)}" r="${(1 + rnd() * 2.4).toFixed(1)}"/>`;
  return out;
}
function ilTrigo(x, y, h, d) {
  let g = "";
  for (let i = 0; i < 7; i++) {
    const yy = y - h + 14 + i * 13;
    g += `<ellipse class="a" cx="${x - 7}" cy="${yy}" rx="6" ry="11" transform="rotate(-25 ${x - 7} ${yy})"/><ellipse class="a" cx="${x + 7}" cy="${yy + 6}" rx="6" ry="11" transform="rotate(25 ${x + 7} ${yy + 6})"/>`;
  }
  return `<g class="sw" style="transform-origin:${x}px ${y}px;--d:${d}s"><path class="s" stroke-width="4" d="M${x} ${y}V${y - h}"/>${g}<ellipse class="a" cx="${x}" cy="${y - h + 2}" rx="5" ry="12"/></g>`;
}
const ILUS = {
  biblia: {
    nome: "Bíblia aberta",
    svg: `${ilRaios(200, 250, 420, 18, 0.12)}${ilBrilho(200, 250, 130)}<g class="flt"><path class="k" opacity=".92" d="M200 270C160 250 110 250 60 264L60 380C110 366 160 366 200 390Z"/><path class="k" opacity=".82" d="M200 270C240 250 290 250 340 264L340 380C290 366 240 366 200 390Z"/><path class="s" stroke-width="3" opacity=".7" d="M85 290Q130 280 180 292M85 312Q130 302 180 314M85 334Q130 324 180 336M220 292Q270 280 315 290M220 314Q270 302 315 312M220 336Q270 324 315 334"/><path class="a" d="M196 270H204V398H196Z"/></g>`
  },
  cruz: {
    nome: "Cruz",
    svg: `${ilRaios(200, 230, 420, 16, 0.1)}${ilBrilho(200, 230, 120)}<path class="k" opacity=".25" d="M0 500L0 425Q200 350 400 425L400 500Z"/><g class="rise" style="--d:-6s"><rect class="k" x="189" y="140" width="22" height="260" rx="3"/><rect class="k" x="138" y="195" width="124" height="20" rx="3"/></g>`
  },
  pomba: {
    nome: "Pomba (Espírito / paz)",
    svg: `${ilRaios(200, 200, 420, 20, 0.08)}${ilBrilho(200, 200, 110)}<g class="flt"><path class="k" d="M120 270Q190 240 250 258Q285 246 312 222Q306 256 278 272Q246 300 186 296Q150 292 120 270Z"/><circle class="a" cx="292" cy="236" r="3.5"/><path class="a" d="M312 222L332 226L314 234Z"/><g class="flap" style="transform-origin:200px 262px"><path class="k" opacity=".9" d="M186 262Q160 180 232 132Q226 205 214 262Z"/></g><path class="s" stroke-width="3" d="M328 232Q350 250 344 276"/><ellipse class="a" cx="340" cy="252" rx="5" ry="9" transform="rotate(30 340 252)"/><ellipse class="a" cx="350" cy="266" rx="5" ry="9" transform="rotate(-20 350 266)"/></g>`
  },
  caminho: {
    nome: "Caminho e montanhas",
    svg: `<g class="rise"><circle class="a" cx="200" cy="215" r="60" opacity=".9"/>${ilBrilho(200, 215, 110)}</g><path class="k" opacity=".35" d="M0 330L90 230L160 300L240 200L330 290L400 240L400 500L0 500Z"/><path class="k" opacity=".55" d="M0 360L70 310L150 350L230 300L310 345L400 310L400 500L0 500Z"/><path class="a" opacity=".85" d="M140 500L260 500L206 352L194 352Z"/><path class="sk" stroke-width="3" stroke-dasharray="10 12" d="M200 495V360"/>`
  },
  luz: {
    nome: "Luz / lâmpada",
    svg: `${ilRaios(200, 205, 420, 14, 0.14)}${ilBrilho(200, 205, 120)}<g class="flk" style="transform-origin:200px 250px"><path class="a" d="M200 150Q232 205 216 236Q200 258 184 236Q168 205 200 150Z"/><path class="k" opacity=".85" d="M200 190Q214 218 207 232Q200 242 193 232Q186 218 200 190Z"/></g><rect class="k" x="172" y="255" width="56" height="170" rx="6" opacity=".9"/><path class="sk" stroke-width="3" d="M200 248V258"/><rect class="a" x="140" y="420" width="120" height="16" rx="8"/>`
  },
  agua: {
    nome: "Água viva",
    svg: `${ilBrilho(200, 170, 100)}<path class="a" d="M200 90Q232 140 232 165A32 32 0 0 1 168 165Q168 140 200 90Z"/><circle class="s rip" style="transform-origin:200px 300px" cx="200" cy="300" r="60" stroke-width="3"/><circle class="s rip" style="transform-origin:200px 300px;--d:2s" cx="200" cy="300" r="60" stroke-width="3"/><g class="wav"><path class="k" opacity=".35" d="M0 330Q50 310 100 330T200 330T300 330T400 330T500 330T600 330V500H0Z"/></g><g class="wav" style="--d:-3s"><path class="a" opacity=".45" d="M0 370Q50 350 100 370T200 370T300 370T400 370T500 370T600 370V500H0Z"/></g><g class="wav" style="--d:-1s"><path class="k" opacity=".5" d="M0 415Q50 395 100 415T200 415T300 415T400 415T500 415T600 415V500H0Z"/></g>`
  },
  trigo: {
    nome: "Trigo / colheita",
    svg: `${ilBrilho(200, 200, 120)}${ilTrigo(140, 470, 260, 0)}${ilTrigo(200, 470, 300, -1.5)}${ilTrigo(262, 470, 250, -3)}<path class="k" opacity=".3" d="M0 500L0 460Q200 430 400 460L400 500Z"/>`
  },
  coroa: {
    nome: "Coroa (Reino / glória)",
    svg: `${ilRaios(200, 260, 420, 22, 0.07)}${ilBrilho(200, 260, 130)}<g class="flt"><path class="a" d="M100 340L100 225L150 280L200 190L250 280L300 225L300 340Z"/><rect class="a" x="96" y="336" width="208" height="30" rx="6"/><circle class="k" cx="200" cy="300" r="12"/><circle class="k" cx="145" cy="310" r="8"/><circle class="k" cx="255" cy="310" r="8"/><circle class="k" cx="200" cy="186" r="9"/></g><path class="k tw" d="M90 160l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/><path class="k tw" style="--d:1.5s" d="M320 140l5 11 11 5-11 5-5 11-5-11-11-5 11-5z"/>`
  },
  coracao: {
    nome: "Coração (amor / graça)",
    svg: `${ilRaios(200, 280, 420, 16, 0.1)}<g class="pls" style="transform-origin:200px 300px"><path class="j" opacity=".9" d="M200 410C70 330 80 205 155 205C182 205 200 228 200 250C200 228 218 205 245 205C320 205 330 330 200 410Z"/></g><rect class="k" x="194" y="250" width="12" height="80" rx="2"/><rect class="k" x="176" y="272" width="48" height="11" rx="2"/>`
  },
  ovelha: {
    nome: "Pastor e ovelha",
    svg: `${ilRaios(200, 230, 420, 16, 0.1)}${ilBrilho(200, 240, 130)}<path class="k" opacity=".25" d="M0 500L0 410Q200 360 400 410L400 500Z"/><path class="sk" stroke-width="9" d="M110 440V235Q110 195 142 195Q172 195 172 225"/><g class="flt"><rect class="a" x="190" y="345" width="9" height="42" rx="4"/><rect class="a" x="214" y="350" width="9" height="40" rx="4"/><rect class="a" x="240" y="350" width="9" height="40" rx="4"/><rect class="a" x="262" y="345" width="9" height="42" rx="4"/><circle class="k" cx="205" cy="320" r="36"/><circle class="k" cx="240" cy="312" r="38"/><circle class="k" cx="268" cy="330" r="30"/><circle class="k" cx="222" cy="345" r="30"/><circle class="k" cx="252" cy="347" r="28"/><ellipse class="a" cx="296" cy="306" rx="19" ry="25"/><ellipse class="a" cx="284" cy="290" rx="9" ry="5" transform="rotate(-30 284 290)"/><circle class="k" cx="302" cy="302" r="3"/></g>`
  },
  maos: {
    nome: "Mãos em oração",
    svg: `${ilRaios(200, 200, 420, 18, 0.09)}${ilBrilho(200, 220, 125)}<g class="flt"><path class="k" opacity=".95" d="M198 150Q182 168 178 230L166 345Q164 380 190 388L198 390Z"/><path class="k" opacity=".8" d="M202 150Q218 168 222 230L234 345Q236 380 210 388L202 390Z"/><path class="s" stroke-width="2.5" opacity=".6" d="M184 250Q190 246 196 252M184 285Q190 281 196 287M216 250Q210 246 204 252M216 285Q210 281 204 287"/><rect class="a" x="162" y="386" width="76" height="34" rx="8"/></g>`
  },
  ancora: {
    nome: "Âncora (esperança)",
    svg: `${ilBrilho(200, 220, 120)}<g class="sw" style="transform-origin:200px 130px"><circle class="s" cx="200" cy="140" r="20" stroke-width="10"/><rect class="k" x="192" y="160" width="16" height="230" rx="6"/><rect class="k" x="145" y="200" width="110" height="14" rx="7"/><path class="sk" stroke-width="15" d="M110 320Q120 395 200 395Q280 395 290 320"/><path class="k" d="M92 330L110 300L128 332Z"/><path class="k" d="M272 332L290 300L308 330Z"/></g><g class="wav"><path class="a" opacity=".35" d="M0 430Q50 410 100 430T200 430T300 430T400 430T500 430T600 430V500H0Z"/></g>`
  },
  peixe: {
    nome: "Peixe (discípulos / missão)",
    svg: `${ilBrilho(200, 230, 120)}<g class="flt"><path class="sk" stroke-width="12" d="M95 300Q190 175 305 255M95 220Q190 345 305 265"/><circle class="k" cx="265" cy="245" r="7"/></g><circle class="s tw" style="--d:.4s" cx="320" cy="200" r="8" stroke-width="3"/><circle class="s tw" style="--d:1.3s" cx="335" cy="165" r="6" stroke-width="3"/><circle class="s tw" style="--d:2.1s" cx="318" cy="135" r="4" stroke-width="3"/><g class="wav"><path class="a" opacity=".35" d="M0 410Q50 390 100 410T200 410T300 410T400 410T500 410T600 410V500H0Z"/></g><g class="wav" style="--d:-2s"><path class="k" opacity=".3" d="M0 445Q50 425 100 445T200 445T300 445T400 445T500 445T600 445V500H0Z"/></g>`
  },
  uvas: {
    nome: "Videira e uvas",
    svg: `${ilBrilho(200, 240, 125)}<g class="sw" style="transform-origin:200px 140px"><path class="s" stroke-width="5" d="M200 120Q205 160 200 190M200 140Q240 120 262 150Q270 168 252 172"/><path class="k" opacity=".8" d="M200 180Q150 150 120 185Q150 175 160 205Q175 190 200 195Z"/>${[
      [200, 215],
      [178, 232],
      [222, 232],
      [160, 255],
      [200, 252],
      [240, 255],
      [178, 275],
      [222, 275],
      [200, 296],
      [188, 318],
      [212, 318],
      [200, 340]
    ]
      .map(([x, y], i) => `<circle class="j" cx="${x}" cy="${y}" r="17" opacity="${0.75 + (i % 3) * 0.08}"/>`)
      .join("")}</g>`
  },
  ceia: {
    nome: "Santa Ceia (pão e cálice)",
    svg: `${ilRaios(200, 230, 420, 14, 0.12)}${ilBrilho(200, 240, 125)}<g class="flt"><path class="a" d="M140 200H250Q250 290 195 300Q140 290 140 200Z"/><rect class="a" x="189" y="298" width="12" height="70"/><ellipse class="a" cx="195" cy="372" rx="48" ry="12"/><path class="k" opacity=".25" d="M148 212H242Q240 240 230 255H160Q150 240 148 212Z"/></g><g class="flt" style="--d:-3s"><ellipse class="k" cx="285" cy="360" rx="62" ry="30"/><path class="s" stroke-width="4" d="M250 350Q262 362 256 374M280 344Q292 356 286 372M310 348Q320 360 314 372"/></g>`
  },
  escudo: {
    nome: "Escudo e espada (armadura de Deus)",
    svg: `${ilRaios(200, 260, 420, 20, 0.07)}${ilBrilho(200, 270, 130)}<g transform="rotate(35 200 270)"><rect class="k" x="194" y="100" width="12" height="270" rx="3" opacity=".9"/><rect class="a" x="165" y="330" width="70" height="12" rx="4"/><rect class="a" x="194" y="342" width="12" height="40" rx="3"/></g><g class="pls" style="transform-origin:200px 280px"><path class="a" d="M200 170L295 205Q295 330 200 395Q105 330 105 205Z"/><path class="k" d="M193 215H207V355H193ZM155 255H245V269H155Z" opacity=".9"/></g>`
  },
  arcoiris: {
    nome: "Arco-íris (aliança)",
    svg: `${ilBrilho(200, 330, 150)}<g class="rise"><path class="j" opacity=".75" d="M40 380A160 160 0 0 1 360 380H335A135 135 0 0 0 65 380Z"/><path class="a" opacity=".85" d="M65 380A135 135 0 0 1 335 380H312A112 112 0 0 0 88 380Z"/><path class="k" opacity=".55" d="M88 380A112 112 0 0 1 312 380H290A90 90 0 0 0 110 380Z"/></g><g class="flt"><ellipse class="k" cx="70" cy="385" rx="55" ry="26"/><ellipse class="k" cx="105" cy="372" rx="35" ry="22"/></g><g class="flt" style="--d:-2s"><ellipse class="k" cx="330" cy="385" rx="55" ry="26"/><ellipse class="k" cx="295" cy="372" rx="35" ry="22"/></g>${ilEstrelas(10, 3, 200)}`
  },
  tumulo: {
    nome: "Túmulo vazio (ressurreição)",
    svg: `${ilRaios(200, 300, 420, 22, 0.08)}${ilBrilho(200, 300, 110)}<path class="k" opacity=".35" d="M0 500L0 260Q200 170 400 260L400 500Z"/><path class="k" opacity=".85" d="M150 400V320A50 50 0 0 1 250 320V400Z" style="fill:var(--bg0)"/><circle class="a pls" style="transform-origin:200px 350px" cx="200" cy="350" r="26" opacity=".5"/><g class="flt"><circle class="k" cx="305" cy="375" r="48" opacity=".75"/></g><path class="k" opacity=".5" d="M0 500L0 410Q200 385 400 410L400 500Z"/>`
  },
  casa: {
    nome: "Casa (família / lar)",
    svg: `${ilBrilho(200, 260, 130)}<path class="k" opacity=".25" d="M0 500L0 430Q200 400 400 430L400 500Z"/><rect class="k" x="120" y="270" width="160" height="150" rx="4"/><path class="a" d="M100 280L200 195L300 280Z"/><rect class="a flk" style="transform-origin:160px 320px" x="140" y="300" width="40" height="40" rx="3"/><rect class="a" x="215" y="340" width="38" height="80" rx="3" opacity=".8"/><g class="flt"><path class="j" d="M200 165C170 140 172 110 190 110C198 110 200 118 200 124C200 118 202 110 210 110C228 110 230 140 200 165Z"/></g>`
  },
  arvore: {
    nome: "Árvore junto às águas (Salmo 1)",
    svg: `${ilBrilho(200, 220, 130)}<path class="k" d="M190 400Q195 330 188 280L212 280Q205 330 210 400Z"/><path class="sk" stroke-width="7" d="M200 300Q175 280 160 260M200 290Q230 270 245 250"/><g class="sw" style="transform-origin:200px 290px"><circle class="a" cx="200" cy="200" r="70" opacity=".9"/><circle class="a" cx="140" cy="235" r="48" opacity=".8"/><circle class="a" cx="262" cy="232" r="50" opacity=".8"/><circle class="j" cx="175" cy="205" r="9"/><circle class="j" cx="228" cy="190" r="9"/><circle class="j" cx="255" cy="240" r="8"/><circle class="j" cx="150" cy="245" r="8"/></g><g class="wav"><path class="k" opacity=".35" d="M0 420Q50 400 100 420T200 420T300 420T400 420T500 420T600 420V500H0Z"/></g>`
  },
  fogo: {
    nome: "Fogo (Pentecostes / avivamento)",
    svg: `${ilBrilho(200, 300, 130)}<g class="flk" style="transform-origin:200px 400px"><path class="j" d="M200 150Q270 250 250 330Q240 390 200 400Q160 390 150 330Q130 250 200 150Z"/></g><g class="flk" style="transform-origin:200px 400px;--d:-.5s"><path class="a" d="M200 230Q245 290 232 345Q225 385 200 392Q175 385 168 345Q155 290 200 230Z"/></g><g class="flk" style="transform-origin:200px 400px;--d:-.8s"><path class="k" opacity=".85" d="M200 300Q222 335 215 365Q210 385 200 388Q190 385 185 365Q178 335 200 300Z"/></g>${[
      [150, 200, 0],
      [255, 180, 1],
      [180, 140, 2],
      [235, 120, 0.6],
      [130, 260, 1.6],
      [275, 250, 2.3]
    ]
      .map(([x, y, d]) => `<circle class="a tw" style="--d:${d}s" cx="${x}" cy="${y}" r="4"/>`)
      .join("")}`
  },
  estrelas: {
    nome: "Céu estrelado (promessa / fé)",
    svg: `${ilEstrelas(46, 7, 420)}<path class="a tw" style="--d:.8s" d="M240 150l14 32 32 14-32 14-14 32-14-32-32-14 32-14z"/><path class="a" opacity=".9" d="M120 120A55 55 0 1 0 170 200A44 44 0 1 1 120 120Z"/><path class="k" opacity=".3" d="M0 500L0 440Q120 410 220 440T400 430L400 500Z"/>`
  }
};
/* ============ personagens bíblicos (desenho próprio, estilo desenho animado) ============ */
/* Desenha uma pessoa com a cabeça em (0,0) e os pés em y≈166; posicione com <g transform>. */
function ilPessoa(o = {}) {
  const pele = o.pele || "#f3c79d",
    roupa = o.roupa || "#5b8def",
    faixa = o.faixa || "#ffd84d";
  const curta = !!o.curta;
  const bracoE =
    o.bracoE ?? `<path fill="${roupa}" d="M-19 32q-24 28-20 64l13 2q-1-32 15-52z"/><circle fill="${pele}" cx="-32" cy="100" r="8.5"/>`;
  const bracoD =
    o.bracoD ?? `<path fill="${roupa}" d="M19 32q24 28 20 64l-13 2q1-32-15-52z"/><circle fill="${pele}" cx="32" cy="100" r="8.5"/>`;
  const olhos = o.olhosFechados
    ? `<path fill="none" d="M-13-3q4 4 8 0M5-3q4 4 8 0"/>`
    : `<g class="olhos"><ellipse fill="#1f2a44" stroke="none" cx="-9" cy="-3" rx="3.4" ry="4"/><ellipse fill="#1f2a44" stroke="none" cx="9" cy="-3" rx="3.4" ry="4"/><circle fill="#fff" stroke="none" cx="-8" cy="-4.5" r="1.2"/><circle fill="#fff" stroke="none" cx="10" cy="-4.5" r="1.2"/></g>`;
  const cachos = o.cachos
    ? `<g fill="${o.cachos}">${[
        [-22, -8],
        [-18, -20],
        [-8, -26],
        [4, -27],
        [15, -22],
        [22, -11]
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`)
        .join("")}</g>`
    : "";
  return `<g class="ct"><g class="respira">
${o.atras || ""}
<g class="pe">${curta ? `<rect fill="${pele}" x="-17" y="122" width="10" height="42" rx="4"/>` : ""}<ellipse fill="#7a4a2a" cx="-15" cy="167" rx="13" ry="6"/></g>
<g class="pe b">${curta ? `<rect fill="${pele}" x="7" y="122" width="10" height="42" rx="4"/>` : ""}<ellipse fill="#7a4a2a" cx="15" cy="167" rx="13" ry="6"/></g>
<path fill="${roupa}" d="M-19 24L19 24L${curta ? 30 : 38} ${curta ? 128 : 162}L${curta ? -30 : -38} ${curta ? 128 : 162}Z"/>
${o.manto ? `<path fill="${o.manto}" d="M-20 26q-8 64-18 132l14 3 9-132zM20 26q8 64 18 132l-14 3-9-132z"/>` : ""}
${o.faixaOmbro ? `<path fill="${o.faixaOmbro}" d="M-18 26l12-2 30 70-12 6z"/>` : ""}
<rect fill="${faixa}" x="-27" y="76" width="54" height="9" rx="4"/>
<g class="braco e">${bracoE}</g><g class="braco d${o.segura ? " segura" : ""}">${bracoD}</g>
<g class="cabeca">${o.aureola || ""}
${o.lenco ? `<path fill="${o.lenco}" d="M-31 8q-2-40 31-40t31 40l5 30-12-4q1-36-24-36t-24 36l-12 4z"/>` : ""}
<circle fill="${pele}" cx="0" cy="0" r="26"/>
${o.cabelo ? `<path fill="${o.cabelo}" d="M-27 4a27 27 0 0 1 54 0q-6-15-27-15t-27 15z"/>` : ""}${cachos}
${o.lenco ? `<path fill="${o.lenco}" d="M-28 -6q2-24 28-24t28 24q-10-10-28-10t-28 10z"/>` : ""}
${o.barba ? `<path fill="${o.barba}" d="M-25 2q0 42 25 46q25-4 25-46q-8 15-25 15t-25-15z"/><path fill="${o.barba}" d="M-14 10q14 6 28 0q-2 6-14 6t-14-6z"/>` : ""}
<g class="rosto">${olhos}
<path fill="none" d="M-8 ${o.barba ? 13 : 10}q8 7 16 0"/>
<circle fill="#ff9db5" stroke="none" opacity=".75" cx="-16" cy="7" r="4.5"/><circle fill="#ff9db5" stroke="none" opacity=".75" cx="16" cy="7" r="4.5"/></g></g>
${o.extra || ""}
</g></g>`;
}
/* braços prontos para poses comuns (pele, roupa) */
const ilBracoErguido = (pele, roupa, lado = 1) =>
  `<g class="acena"><path fill="${roupa}" d="M${19 * lado} 32q${22 * lado}-22 ${26 * lado}-62l${-13 * lado}-2q${-6 * lado} 34 ${-22 * lado} 52z"/><circle fill="${pele}" cx="${39 * lado}" cy="-34" r="9"/></g>`;
const ilBracosFrente = (pele, roupa) =>
  `<path fill="${roupa}" d="M-19 32q-20 22-8 48l12-4q-6-18 6-34zM19 32q20 22 8 48l-12-4q6-18-6-34z"/><circle fill="${pele}" cx="-12" cy="74" r="8.5"/><circle fill="${pele}" cx="12" cy="74" r="8.5"/>`;
const ilLeao = (x, y, s = 1) =>
  `<g class="ct" transform="translate(${x} ${y}) scale(${s})"><path fill="none" d="M-70 30q-30-4-34-30"/><circle fill="#c9772d" cx="-104" cy="-2" r="9"/><ellipse fill="#ffc94d" cx="-20" cy="34" rx="62" ry="28"/><ellipse fill="#ffc94d" cx="-62" cy="58" rx="16" ry="8"/><ellipse fill="#ffc94d" cx="18" cy="60" rx="18" ry="8"/><circle fill="#d9822b" cx="42" cy="0" r="44"/><circle fill="#ffd36e" cx="44" cy="4" r="30"/><g class="olhos"><circle fill="#1f2a44" stroke="none" cx="34" cy="-2" r="3.6"/><circle fill="#1f2a44" stroke="none" cx="54" cy="-2" r="3.6"/></g><path fill="#8a4b1f" d="M40 8h9l-4.5 5z"/><path fill="none" d="M38 16q6 6 12 0"/><circle fill="#ffc94d" cx="20" cy="-28" r="8"/><circle fill="#ffc94d" cx="66" cy="-28" r="8"/></g>`;
const ilOvelhinha = (x, y, s = 1) =>
  `<g class="ct" transform="translate(${x} ${y}) scale(${s})"><rect fill="#3a3a4a" x="-18" y="14" width="7" height="16" rx="3"/><rect fill="#3a3a4a" x="10" y="14" width="7" height="16" rx="3"/><path fill="#fff" d="M-26 8a12 12 0 0 1 6-20 14 14 0 0 1 22-6 13 13 0 0 1 22 6 12 12 0 0 1 2 22 11 11 0 0 1-14 8 13 13 0 0 1-22 0 11 11 0 0 1-16-10z"/><ellipse fill="#4a4a5a" cx="30" cy="-6" rx="10" ry="12"/><g class="olhos"><circle fill="#fff" stroke="none" cx="33" cy="-9" r="2.2"/></g></g>`;
const ilCeu = (n = 14) =>
  Array.from(
    { length: n },
    (_, i) =>
      `<path class="a tw" style="--d:${((i * 0.37) % 3).toFixed(2)}s" d="M${30 + ((i * 97) % 340)} ${30 + ((i * 53) % 150)}l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>`
  ).join("");
/* aura dourada de santidade (Jesus e o Espírito Santo) — centro (x,y) */
const AURA_DEFS = `<defs><radialGradient id="auraSanta"><stop offset="0" stop-color="#fff6c2" stop-opacity=".95"/><stop offset=".55" stop-color="#ffd84d" stop-opacity=".45"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient></defs>`;
const ilAura = (x, y, r) => `<circle class="aura" fill="url(#auraSanta)" stroke="none" cx="${x}" cy="${y}" r="${r}"/>`;
const ilAureola = (x, y, r) =>
  `<circle class="aura" fill="none" stroke="#ffcf33" stroke-width="${(r / 8).toFixed(1)}" opacity=".9" cx="${x}" cy="${y}" r="${r}"/>`;
/* pomba branca do Espírito Santo, desenhada em 104×80 (centro ≈ 55,42) */
const POMBA_ESPIRITO = `<path fill="#fff" stroke="#1f2a44" stroke-width="2.5" stroke-linejoin="round" d="M20 50q30-14 52-6 10-6 18-14-2 14-12 20-14 12-38 10-12-2-20-10z"/><g class="asa"><path fill="#eef4ff" stroke="#1f2a44" stroke-width="2.5" stroke-linejoin="round" d="M42 46q-6-30 26-38-6 24-14 38z"/></g><circle cx="80" cy="38" r="2.2" fill="#1f2a44" stroke="none"/><path fill="#ffb020" stroke="#1f2a44" stroke-width="2" d="M90 32l8 2-8 4z"/>`;
/* Jesus: túnica branca, manto vermelho, cabelo comprido */
const TRAJE_JESUS = { roupa: "#f7f3ea", manto: "#c0392b", lenco: "#6b3b1a", barba: "#6b3b1a", faixa: "#e0b040", pele: "#e0b48a" };
/* ============ ilustrações para o perfil Adultos: cruz e teologia bíblica/reformada ============ */
const ilEspinhos = () => {
  let d = "";
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2,
      x = 200 + 112 * Math.cos(a),
      y = 280 + 48 * Math.sin(a),
      ox = Math.cos(a + 0.5) * 16,
      oy = Math.sin(a + 0.5) * 12;
    d += `M${(x - 4).toFixed(1)} ${y.toFixed(1)}L${(x + ox).toFixed(1)} ${(y + oy).toFixed(1)}L${(x + 4).toFixed(1)} ${(y + 2).toFixed(1)}Z`;
  }
  return d;
};
const ilTextoArco = (id, cx, cy, r, txt, tam) =>
  `<defs><path id="${id}" d="M${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0"/></defs><text class="a" font-family="Georgia,serif" font-size="${tam}" letter-spacing="2"><textPath href="#${id}" startOffset="2%">${txt}</textPath></text>`;
Object.assign(ILUS, {
  tulip: {
    nome: "TULIP — os 5 pontos do calvinismo",
    svg: `${ilBrilho(200, 150, 120)}<g class="flt"><path class="s" stroke-width="5" d="M200 238V262"/><path class="a" opacity=".8" d="M200 250q-30-6-44-26 26 0 44 18z"/><path class="a" d="M200 236q-50-6-56-62-2-36 18-58 14 30 38 40 24-10 38-40 20 22 18 58-6 56-56 62z"/><path class="k" opacity=".55" d="M200 236q-20-30-14-86 6-30 14-42 8 12 14 42 6 56-14 86z"/></g><g font-family="Georgia,serif">${[
      ["T", "Depravação total"],
      ["U", "Eleição incondicional"],
      ["L", "Expiação limitada"],
      ["I", "Graça irresistível"],
      ["P", "Perseverança dos santos"]
    ]
      .map(
        ([l, t], i) =>
          `<g class="rise" style="--d:-${(i * 0.4).toFixed(1)}s"><text class="a" x="104" y="${300 + i * 34}" font-size="28" font-weight="700">${l}</text><text class="k" x="134" y="${296 + i * 34}" font-size="15">${t}</text></g>`
      )
      .join("")}</g>`
  },
  "cruz-gloria": {
    nome: "Cruz da redenção (adultos)",
    svg: `${ilRaios(200, 190, 470, 26, 0.06)}${ilBrilho(200, 190, 150)}<path class="k" opacity=".28" d="M0 500L0 440Q110 382 200 372Q290 382 400 440L400 500Z"/><g class="rise" style="--d:-4s"><rect class="k" x="186" y="100" width="28" height="282" rx="3"/><rect class="k" x="120" y="164" width="160" height="26" rx="3"/><path class="a" opacity=".85" d="M146 190q54 44 108 0q-8 74-54 92q-46-18-54-92z"/></g>`
  },
  "coroa-espinhos": {
    nome: "Coroa de espinhos (a paixão de Cristo)",
    svg: `${ilRaios(200, 280, 440, 18, 0.07)}${ilBrilho(200, 280, 140)}<g class="flt"><ellipse class="sk" stroke-width="9" cx="200" cy="280" rx="112" ry="48"/><path class="sk" stroke-width="6" fill="none" d="M88 280q56-70 112-48t112 48M88 280q56 70 112 48t112-48"/><path class="k" d="${ilEspinhos()}"/></g>`
  },
  tabuas: {
    nome: "Tábuas da Lei (os mandamentos)",
    svg: `${ilRaios(200, 240, 440, 20, 0.07)}${ilBrilho(200, 240, 150)}<g class="flt"><path class="k" d="M104 410V214q0-58 46-58t46 58v196z"/><path class="k" d="M204 410V214q0-58 46-58t46 58v196z"/><g class="a" font-family="Georgia,serif" font-size="24" text-anchor="middle">${["I", "II", "III", "IV", "V"].map((n, i) => `<text x="150" y="${222 + i * 40}">${n}</text>`).join("")}${["VI", "VII", "VIII", "IX", "X"].map((n, i) => `<text x="250" y="${222 + i * 40}">${n}</text>`).join("")}</g></g>`
  },
  "rosa-lutero": {
    nome: "Rosa de Lutero (selo da Reforma)",
    svg: `${ilRaios(200, 260, 440, 22, 0.06)}<g class="flt"><circle cx="200" cy="260" r="150" fill="#2f5fa8" opacity=".9"/><circle class="s" stroke-width="10" cx="200" cy="260" r="150"/>${[
      0, 1, 2, 3, 4
    ]
      .map((i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return `<circle cx="${(200 + 62 * Math.cos(a)).toFixed(1)}" cy="${(260 + 62 * Math.sin(a)).toFixed(1)}" r="62" fill="#fbfbf5"/>`;
      })
      .join(
        ""
      )}<circle cx="200" cy="260" r="66" fill="#fbfbf5"/><path fill="#c0392b" d="M200 318q-62-40-62-82 0-30 30-30 22 0 32 22 10-22 32-22 30 0 30 30 0 42-62 82z"/><path fill="#1b1b1b" d="M194 224h12v18h20v12h-20v40h-12v-40h-20v-12h20z"/></g>`
  },
  "selo-calvino": {
    nome: "Selo de Calvino (coração oferecido a Deus)",
    svg: `${ilBrilho(200, 250, 150)}<g class="flt">${ilTextoArco("arcoCalvino", 200, 255, 122, "COR MEUM TIBI OFFERO DOMINE PROMPTE ET SINCERE", 13)}<g class="flk" style="transform-origin:200px 200px"><path class="a" opacity=".85" d="M200 150q-26 30-12 52 4-16 12-22 8 6 12 22 14-22-12-52z"/></g><path class="a" d="M200 300q-56-34-56-74 0-28 28-28 20 0 28 20 8-20 28-20 28 0 28 28 0 40-56 74z"/><path class="k" d="M100 330q40-8 70-4l60 2q20 0 20 12t-20 12h-46q24 6 70 2 22-2 34-14 10-8 18 0t-4 18q-30 30-86 32-60 2-116-10z"/></g>`
  },
  pulpito: {
    nome: "Púlpito com a Bíblia (pregação da Palavra)",
    svg: `${ilRaios(200, 200, 440, 20, 0.07)}${ilBrilho(200, 210, 130)}<g class="flt"><path class="a" opacity=".95" d="M200 214c-26-14-58-14-84-4v40c26-10 58-10 84 4zM200 214c26-14 58-14 84-4v40c-26-10-58-10-84 4z"/></g><g class="rise" style="--d:-3s"><path class="k" d="M108 262h184l-22 30H130z"/><path class="k" d="M136 296h128l-12 150H148z"/><rect class="k" x="120" y="446" width="160" height="16" rx="3"/><path class="s" stroke-width="3" d="M188 330h24M200 318v54"/></g>`
  },
  cordeiro: {
    nome: "Cordeiro de Deus (Agnus Dei)",
    svg: `${ilRaios(200, 230, 440, 18, 0.07)}${ilBrilho(200, 260, 140)}<path class="k" opacity=".25" d="M0 500L0 430Q200 380 400 430L400 500Z"/><g class="flt"><path class="s" stroke-width="5" d="M282 410V170"/><path class="s" stroke-width="5" d="M268 190h28"/><path class="a" d="M284 176q40 6 60 22-22 2-30 14 18 6 28 20-36 0-58-18z"/><path class="k" d="M128 330a26 26 0 0 1 14-40 30 30 0 0 1 46-14 28 28 0 0 1 46 10 24 24 0 0 1 10 42 22 22 0 0 1-30 20 26 26 0 0 1-44 0 22 22 0 0 1-42-18z"/><rect class="k" x="150" y="352" width="10" height="50" rx="4"/><rect class="k" x="176" y="352" width="10" height="50" rx="4"/><rect class="k" x="214" y="352" width="10" height="50" rx="4"/><rect class="k" x="238" y="352" width="10" height="50" rx="4"/><ellipse class="k" cx="262" cy="276" rx="22" ry="26"/><circle class="a" cx="262" cy="270" r="34" opacity=".25"/></g>`
  },
  jesus: {
    nome: "Jesus (com a pomba do Espírito)",
    svg: `${AURA_DEFS}${ilRaios(200, 230, 420, 20, 0.12)}${ilAura(200, 250, 210)}<path class="k" opacity=".2" d="M0 500L0 440Q200 400 400 440L400 500Z"/><g class="flt"><g transform="translate(200 96)">${ilAura(0, 0, 58)}<g transform="translate(-72 -55) scale(1.35)">${POMBA_ESPIRITO}</g></g></g><g transform="translate(200 196) scale(1.6)">${ilAureola(0, -2, 36)}${ilPessoa({ ...TRAJE_JESUS, bracoE: ilBracoErguido(TRAJE_JESUS.pele, TRAJE_JESUS.roupa, -1), bracoD: ilBracoErguido(TRAJE_JESUS.pele, TRAJE_JESUS.roupa, 1) })}</g>`
  },
  espirito: {
    nome: "Espírito Santo (pomba)",
    svg: `${AURA_DEFS}${ilRaios(200, 230, 420, 22, 0.12)}${ilAura(200, 235, 190)}<g class="flt"><g transform="translate(200 235)">${ilAureola(0, 0, 110)}<g transform="translate(-162 -125) scale(3)">${POMBA_ESPIRITO}</g></g></g><g class="flk" style="transform-origin:200px 420px"><path class="a" opacity=".8" d="M200 380q22 26 10 46-10 12-20 0-12-20 10-46z"/></g>`
  },
  "noe-3d": { nome: "Noé (3D)", img: "personagens/noe.png" },
  noe: {
    nome: "Noé com a pomba",
    svg: `${ilRaios(200, 220, 420, 16, 0.1)}${ilBrilho(200, 230, 120)}<path fill="none" stroke-width="14" opacity=".55" style="stroke:#ff6b6b" d="M70 330A130 130 0 0 1 330 330"/><path fill="none" stroke-width="14" opacity=".55" style="stroke:#ffd84d" d="M86 330A114 114 0 0 1 314 330"/><path fill="none" stroke-width="14" opacity=".55" style="stroke:#4fc3f7" d="M102 330A98 98 0 0 1 298 330"/><g transform="translate(200 161) scale(1.76)">${ilPessoa({ roupa: "#9a6a3a", manto: "#c8a77a", barba: "#f2f2f2", cabelo: "#f2f2f2", faixa: "#6b4423", bracoE: "", bracoD: ilBracosFrente("#f3c79d", "#9a6a3a"), extra: `<g class="flt"><ellipse fill="#fff" cx="0" cy="62" rx="15" ry="11"/><circle fill="#fff" cx="12" cy="54" r="8"/><path fill="#ffb020" d="M19 53l7 2-7 3z"/><circle fill="#1f2a44" stroke="none" cx="14" cy="52" r="1.6"/><path fill="#eef4ff" d="M-6 60q-14-18 4-24 4 14 4 24z"/></g>` })}</g>`
  },
  davi: {
    nome: "Davi com a funda",
    svg: `${ilBrilho(200, 220, 120)}<path class="k" opacity=".2" d="M0 500L0 410Q200 370 400 410L400 500Z"/>${ilOvelhinha(310, 400, 1.1)}<g transform="translate(180 161) scale(1.76)">${ilPessoa({ curta: true, roupa: "#e8813a", faixa: "#8a4b1f", cachos: "#6b3b1a", bracoD: `<path fill="#e8813a" d="M19 32q22-22 26-62l-13-2q-6 34-22 52z"/><circle fill="#f3c79d" cx="39" cy="-34" r="9"/><g class="gira"><circle cx="39" cy="-34" r="34" fill="none" stroke="none"/><path fill="none" d="M39-34L39-66"/><circle fill="#9aa0a6" cx="39" cy="-68" r="6"/></g>` })}</g>`
  },
  moises: {
    nome: "Moisés com as tábuas",
    svg: `${ilRaios(200, 200, 420, 18, 0.09)}${ilBrilho(250, 240, 110)}<g transform="translate(190 161) scale(1.76)"><g class="ct"><rect fill="#8a5a2b" x="-50" y="-40" width="8" height="210" rx="4"/></g>${ilPessoa({ roupa: "#c0392b", manto: "#f2e2c4", barba: "#d9d9d9", cabelo: "#d9d9d9", faixa: "#8a5a2b", bracoE: `<path fill="#c0392b" d="M-19 32q-24 20-28 40l12 4q4-16 18-28z"/><circle fill="#f3c79d" cx="-45" cy="76" r="8.5"/>`, extra: `<g class="pls" style="transform-origin:52px 70px"><path fill="#cfd3d8" d="M30 40q0-12 11-12t11 12v56H30z"/><path fill="#cfd3d8" d="M54 40q0-12 11-12t11 12v56H54z"/><path fill="none" stroke-width="1.6" d="M35 50h12M35 58h12M35 66h12M59 50h12M59 58h12M59 66h12"/></g>` })}</g>`
  },
  daniel: {
    nome: "Daniel e o leão",
    svg: `${ilRaios(200, 180, 420, 14, 0.1)}${ilBrilho(200, 200, 120)}${ilLeao(250, 380, 1.15)}<g transform="translate(120 184) scale(1.62)">${ilPessoa({ roupa: "#f2e2c4", faixaOmbro: "#4f7cff", faixa: "#8a5a2b", cabelo: "#3b2412", bracoD: ilBracoErguido("#f3c79d", "#f2e2c4") })}</g>`
  },
  jonas: {
    nome: "Jonas e o grande peixe",
    svg: `${ilBrilho(200, 200, 110)}<g class="nada"><g class="ct"><path fill="#4f9dff" d="M60 300q40-90 170-80 70 6 110 60l40-40v120l-40-40q-40 54-110 60-130 10-170-80z"/><ellipse fill="#bfe1ff" cx="190" cy="330" rx="100" ry="32"/><circle fill="#fff" cx="110" cy="275" r="14"/><circle fill="#1f2a44" stroke="none" cx="113" cy="275" r="6"/><path fill="none" d="M80 312q30 16 60 4"/><path fill="#4f9dff" d="M200 222q20-30 50-20-10 20-30 26z"/></g></g><g transform="translate(205 120) scale(.85)">${ilPessoa({ roupa: "#2f9e72", faixa: "#ffd84d", cabelo: "#3b2412", barba: "#3b2412", bracoD: ilBracoErguido("#f3c79d", "#2f9e72") })}</g><g class="wav"><path class="a" opacity=".35" d="M0 430Q50 410 100 430T200 430T300 430T400 430T500 430T600 430V500H0Z"/></g>`
  },
  pastor: {
    nome: "Pastor com as ovelhas",
    svg: `${ilRaios(200, 220, 420, 16, 0.1)}${ilBrilho(200, 230, 120)}<path class="k" opacity=".2" d="M0 500L0 420Q200 380 400 420L400 500Z"/>${ilOvelhinha(90, 420, 1)}${ilOvelhinha(320, 425, 0.9)}<g transform="translate(200 173) scale(1.69)"><g class="ct"><path fill="none" stroke-width="7" style="stroke:#8a5a2b" d="M-52 170V-20q0-24 20-24t18 22"/></g>${ilPessoa({ roupa: "#7aa36b", manto: "#e9dcc0", lenco: "#c9772d", barba: "#6b3b1a", faixa: "#8a5a2b", bracoE: "", bracoD: ilBracosFrente("#f3c79d", "#7aa36b"), extra: `<g transform="translate(0 62) scale(.6)">${ilOvelhinha(0, 0, 1)}</g>` })}</g>`
  },
  zaqueu: {
    nome: "Zaqueu na árvore",
    svg: `${ilBrilho(200, 200, 130)}<g class="ct"><path fill="#8a5a2b" d="M180 470q8-120-4-200l40 0q-12 80 0 200z"/><path fill="none" stroke-width="12" style="stroke:#8a5a2b" d="M196 300q-50-30-80-60M200 290q60-30 90-70"/></g><g class="sw" style="transform-origin:200px 300px"><g class="ct"><circle fill="#4cc36b" cx="200" cy="170" r="90"/><circle fill="#3fae5c" cx="110" cy="210" r="60"/><circle fill="#3fae5c" cx="290" cy="205" r="62"/></g><g transform="translate(118 205) scale(.7)">${ilPessoa({ roupa: "#9b59b6", faixa: "#ffd84d", cabelo: "#2d1b0e", barba: "#2d1b0e", bracoD: ilBracoErguido("#e0a878", "#9b59b6"), pele: "#e0a878" })}</g></g><path class="k" opacity=".2" d="M0 500L0 460Q200 440 400 460L400 500Z"/>`
  },
  "menino-paes": {
    nome: "Menino com pães e peixes",
    svg: `${ilRaios(200, 230, 420, 18, 0.09)}${ilBrilho(200, 260, 120)}<g transform="translate(200 161) scale(1.76)">${ilPessoa({ curta: true, roupa: "#ef4f8f", faixa: "#ffd84d", cabelo: "#3b2412", bracoE: "", bracoD: ilBracosFrente("#e8b98f", "#ef4f8f"), pele: "#e8b98f", extra: `<g class="flt"><path fill="#c98a4b" d="M-36 66h72l-8 34h-56z"/><path fill="none" stroke-width="1.6" d="M-32 76h64M-30 86h60"/><ellipse fill="#f0c06a" cx="-20" cy="62" rx="10" ry="7"/><ellipse fill="#f0c06a" cx="-4" cy="58" rx="10" ry="7"/><ellipse fill="#f0c06a" cx="12" cy="60" rx="10" ry="7"/><ellipse fill="#f0c06a" cx="-12" cy="52" rx="9" ry="6"/><ellipse fill="#f0c06a" cx="6" cy="50" rx="9" ry="6"/><path fill="#7fb6ff" d="M18 46q12-8 22 0l6-5v12l-6-5q-10 8-22 0z"/><path fill="#7fb6ff" d="M-44 50q12-8 22 0l6-5v12l-6-5q-10 8-22 0z"/></g>` })}</g>`
  },
  abraao: {
    nome: "Abraão e as estrelas",
    svg: `${ilCeu(18)}${ilBrilho(200, 120, 90)}<g class="ct"><path fill="#e8c07a" d="M260 440L330 330L400 440Z" opacity=".9"/><path fill="#c98a4b" d="M318 440l12-60 12 60z"/></g><g transform="translate(170 173) scale(1.69)">${ilPessoa({ roupa: "#5b7fd6", manto: "#f2e2c4", lenco: "#e8c07a", barba: "#f2f2f2", faixa: "#8a5a2b", bracoD: `<path fill="#5b7fd6" d="M19 32q22-22 30-60l-13-4q-8 32-24 48z"/><circle fill="#f3c79d" cx="43" cy="-34" r="9"/>` })}</g>`
  },
  "menina-orando": {
    nome: "Menina orando",
    svg: `${ilRaios(200, 200, 420, 18, 0.09)}${ilBrilho(200, 220, 120)}<g transform="translate(200 161) scale(1.76)">${ilPessoa({ roupa: "#f7a1c4", faixa: "#ffd84d", lenco: "#9b8ce0", olhosFechados: true, bracoE: "", bracoD: `<path fill="#f7a1c4" d="M-19 32q-16 16-6 34l10-4q-4-10 4-20zM19 32q16 16 6 34l-10-4q4-10-4-20z"/><path fill="#f3c79d" d="M-8 44q8-16 16 0l-2 24h-12z"/>` })}</g><g class="flt"><path class="j" d="M90 150c-12-10-11-22-3-22 3 0 4 3 4 5 0-2 1-5 4-5 8 0 9 12-5 22z"/></g><g class="flt" style="--d:-3s"><path class="j" d="M310 120c-12-10-11-22-3-22 3 0 4 3 4 5 0-2 1-5 4-5 8 0 9 12-5 22z"/></g>`
  }
});

/* escolhe a ilustração pelo assunto do slide */
/* passagens que contam a história de cada personagem (o texto já vem sem acento) */
const ILU_PASSAGENS = [
  ["noe", /genesis [6-9]\b/],
  ["abraao", /genesis (1[2-9]|2[0-5])\b|hebreus 11:(8|9|1[0-9])/],
  ["moises", /exodo|deuteronomio 5\b|numeros/],
  ["davi", /1 samuel (1[6-9]|2\d)\b|2 samuel/],
  ["daniel", /daniel/],
  ["jonas", /jonas/],
  ["zaqueu", /lucas 19:([1-9]|10)\b/],
  ["menino-paes", /joao 6:([1-9]|1[0-5])\b|marcos 6:(3\d|4[0-4])|mateus 14:(1[3-9]|2[01])|lucas 9:(1[0-7])\b/],
  ["pastor", /salmos? 23\b|joao 10:([1-9]|1[0-8])\b|lucas 15:([3-7])\b/],
  ["espirito", /atos 2\b/],
  ["jesus", /\b(mateus|marcos|lucas)\b|(^|[^123] )joao \d/]
];
const PERSONAGENS = [
  "jesus",
  "espirito",
  "noe",
  "abraao",
  "moises",
  "davi",
  "daniel",
  "jonas",
  "zaqueu",
  "menino-paes",
  "pastor",
  "menina-orando"
];
/* ============ símbolos em medalhão (linha dourada) — perfil Adultos ============ */
/* ícones desenhados num quadrado de 100×100, só com traço */
const ICONES_LINHA = {
  biblia: `<path d="M10 30Q30 22 50 30Q70 22 90 30V78Q70 70 50 78Q30 70 10 78Z"/><path d="M50 30V78M30 38V60M23 45H37M58 42H82M58 50H82M58 58H82M58 66H80"/>`,
  cruz: `<path d="M44 14H56V34H76V46H56V86H44V46H24V34H44Z"/>`,
  pomba: `<path d="M18 58Q36 50 54 52Q66 44 76 44Q84 44 86 48L94 50L86 53Q82 60 70 62Q50 72 30 64L14 70Q18 63 18 58Z"/><path d="M44 53Q38 30 58 14Q62 32 58 51"/><path d="M56 51Q62 26 84 20Q78 38 66 50"/><circle cx="78" cy="49" r="1.6"/><path d="M94 51Q100 58 97 68"/><path d="M98 57q6-1 6 4q-6 1-6-4zM97 64q5 1 4 6q-5-1-4-6z"/>`,
  ancora: `<circle cx="50" cy="20" r="6"/><path d="M50 26V82M36 36H64M20 60Q24 82 50 82Q76 82 80 60M20 60l-4 7M20 60l7 2M80 60l4 7M80 60l-7 2"/>`,
  peixe: `<path d="M86 32Q52 18 20 50Q52 82 86 68"/><circle cx="34" cy="48" r="1.6"/>`,
  maos: `<path d="M50 24C46 32 43 44 41 54L32 66L37 72L50 62L63 72L68 66L59 54C57 44 54 32 50 24Z"/><path d="M50 26V62"/><path d="M50 6V14M78 16L72 22M90 44H82M22 16L28 22M10 44H18M80 74L74 70M20 74L26 70"/>`,
  coroa: `<path d="M22 70L18 32L36 50L50 24L64 50L82 32L78 70Z"/><path d="M22 80H78"/><circle cx="50" cy="20" r="3"/><circle cx="18" cy="28" r="3"/><circle cx="82" cy="28" r="3"/>`,
  cordeiro: `<path d="M26 50a8 8 0 0 1 10-12a9 9 0 0 1 16-4a9 9 0 0 1 16 4a8 8 0 0 1 4 14a8 8 0 0 1-12 10H36a8 8 0 0 1-10-12z"/><ellipse cx="76" cy="44" rx="7" ry="9"/><path d="M70 38l-7-3M36 62V78M44 62V78M58 62V78M64 62V78"/>`,
  trindade: `<path d="M50 20A30 30 0 0 0 24 66A30 30 0 0 0 50 20Z"/><path d="M50 20A30 30 0 0 1 76 66A30 30 0 0 1 50 20Z"/><path d="M24 66A30 30 0 0 0 76 66A30 30 0 0 0 24 66Z"/><circle cx="50" cy="51" r="16"/>`,
  trono: `<path d="M34 80V32Q50 16 66 32V80"/><path d="M28 58H72M32 58V84M68 58V84M38 50H62M40 40H60"/><path d="M42 20l3-7 5 5 5-5 3 7z"/>`,
  candelabro: `<path d="M40 86H60M50 86V40M50 70C42 70 40 60 40 40M50 70C58 70 60 60 60 40M50 74C34 74 30 60 30 40M50 74C66 74 70 60 70 40M50 78C26 78 20 60 20 40M50 78C74 78 80 60 80 40"/><path d="M20 34q-3-5 0-9q3 4 0 9zM30 34q-3-5 0-9q3 4 0 9zM40 34q-3-5 0-9q3 4 0 9zM50 34q-3-5 0-9q3 4 0 9zM60 34q-3-5 0-9q3 4 0 9zM70 34q-3-5 0-9q3 4 0 9zM80 34q-3-5 0-9q3 4 0 9z"/>`,
  oliveira: `<path d="M24 86Q42 56 76 16"/><path d="M36 68q-12-2-14-12q12 0 14 12zM44 56q-12-4-12-14q12 2 12 14zM54 44q-10-6-8-16q10 4 8 16zM64 32q-8-6-6-16q8 4 6 16zM38 66q10-8 20-6q-8 10-20 6zM48 52q10-8 20-6q-8 10-20 6zM58 40q10-8 18-4q-8 8-18 4z"/>`
};
/* medalhão: círculo dourado com o ícone dentro */
const ilMedalha = (cx, cy, r, icone, larg = 3) =>
  `<circle class="s" stroke-width="${larg}" cx="${cx}" cy="${cy}" r="${r}"/><g class="s" stroke-width="${larg * 0.9}" stroke-linejoin="round" transform="translate(${cx - r * 0.66} ${cy - r * 0.66}) scale(${(r * 1.32) / 100})">${ICONES_LINHA[icone].replace(/<(path|circle|ellipse)/g, '<$1 vector-effect="non-scaling-stroke"')}</g>`;
const ilSimbolo = (icone, titulo, legenda, ref) =>
  `${ilRaios(200, 220, 460, 28, 0.035)}${ilBrilho(200, 220, 120)}<g class="flt">${ilMedalha(200, 220, 112, icone, 3.2)}<circle class="s" stroke-width="1.2" opacity=".5" cx="200" cy="220" r="124"/></g><g font-family="Georgia,serif" text-anchor="middle"><text class="a" x="200" y="378" font-size="24" letter-spacing="3">${titulo}</text><text class="k" x="200" y="404" font-size="14" opacity=".85">${legenda}</text>${ref ? `<text class="a" x="200" y="428" font-size="13" letter-spacing="2">${ref}</text>` : ""}</g>`;
Object.assign(ILUS, {
  "m-biblia": { nome: "Bíblia (a Palavra de Deus)", svg: ilSimbolo("biblia", "A PALAVRA", "verdade que transforma", "SALMO 119:105") },
  "m-cruz": { nome: "Cruz (sacrifício e salvação)", svg: ilSimbolo("cruz", "A CRUZ", "o sacrifício de Cristo por nós", "JOÃO 3:16") },
  "m-pomba": { nome: "Pomba (o Espírito Santo)", svg: ilSimbolo("pomba", "O ESPÍRITO", "paz e pureza", "MATEUS 3:16") },
  "m-ancora": { nome: "Âncora (esperança segura)", svg: ilSimbolo("ancora", "ESPERANÇA", "segura e firme em Deus", "HEBREUS 6:19") },
  "m-peixe": { nome: "Peixe (a fé cristã)", svg: ilSimbolo("peixe", "ΙΧΘΥΣ", "Jesus Cristo, Filho de Deus, Salvador", "MATEUS 4:19") },
  "m-maos": { nome: "Mãos em oração (Sola Fide)", svg: ilSimbolo("maos", "ORAÇÃO", "pela fé nos achegamos a Deus", "FILIPENSES 4:6") },
  "m-coroa": { nome: "Coroa (o Reino de Deus)", svg: ilSimbolo("coroa", "O REI", "o Reino de Cristo", "APOCALIPSE 19:16") },
  "m-cordeiro": {
    nome: "Cordeiro de Deus (Solus Christus)",
    svg: ilSimbolo("cordeiro", "O CORDEIRO", "que tira o pecado do mundo", "JOÃO 1:29")
  },
  "m-trindade": {
    nome: "Trindade (Pai, Filho e Espírito)",
    svg: ilSimbolo("trindade", "A TRINDADE", "um só Deus em três pessoas", "MATEUS 28:19")
  },
  "m-trono": { nome: "Trono (Soli Deo Gloria)", svg: ilSimbolo("trono", "SOLI DEO GLORIA", "a glória somente a Deus", "ROMANOS 11:36") },
  "m-candelabro": {
    nome: "Candelabro (a luz de Deus)",
    svg: ilSimbolo("candelabro", "A LUZ", "a presença de Deus no mundo", "APOCALIPSE 1:20")
  },
  "m-oliveira": { nome: "Ramo de oliveira (paz e aliança)", svg: ilSimbolo("oliveira", "A ALIANÇA", "paz e restauração", "GÊNESIS 8:11") },
  solas: {
    nome: "Cinco Solas da Reforma",
    svg: `${ilRaios(200, 255, 460, 30, 0.03)}${ilBrilho(200, 255, 110)}${[
      [200, 110, "trindade", "SOLA GRATIA"],
      [118, 186, "maos", "SOLA FIDE"],
      [282, 186, "cordeiro", "SOLUS CHRISTUS"],
      [146, 338, "biblia", "SOLA SCRIPTURA"],
      [254, 338, "trono", "SOLI DEO GLORIA"]
    ]
      .map(
        ([x, y, ic, t], i) =>
          `<g class="rise" style="--d:-${(i * 0.5).toFixed(1)}s">${ilMedalha(x, y, 36, ic, 2.2)}<text class="a" x="${x}" y="${y + 54}" font-family="Georgia,serif" font-size="10.5" letter-spacing="1" text-anchor="middle">${t}</text></g>`
      )
      .join(
        ""
      )}<text class="a" x="200" y="292" font-family="Georgia,serif" font-size="40" text-anchor="middle" font-style="italic">Sola</text>`
  }
});
/* temas teológicos (valem nos dois perfis; no Adultos ganham prioridade) */
const ILU_TEOLOGIA = [
  ["m-trindade", /trindade|triun|tres pessoas|pai, filho e espirito/],
  ["m-trono", /trono|soli deo|gloria de deus|soberan|majestade/],
  ["m-candelabro", /candelabro|candeeiro|menora|luz do mundo|sete igrejas/],
  ["m-oliveira", /oliveira|ramo|alianca com noe|restaurac/],
  [
    "tulip",
    /tulip|cinco pontos|calvinis|eleicao|eleitos|predestina|depravacao|graca irresistivel|perseveranca dos santos|expiacao limitada/
  ],
  ["solas", /\bsolas?\b|somente a escritura|so a graca|somente a fe|reforma protestante|reformad|justificacao pela fe/],
  ["rosa-lutero", /lutero/],
  ["selo-calvino", /calvino|coracao oferecido|soberania de deus/],
  ["tabuas", /mandament|lei de deus|\ba lei\b|decalogo|obedien|obedec|sinai/],
  ["coroa-espinhos", /espinhos|paixao de cristo|sofrimento de cristo|homem de dores|servo sofredor/],
  ["cordeiro", /cordeiro|agnus|pascoa/],
  ["cruz-gloria", /expiac|redenc|redimid|sacrificio|sangue de cristo|propicia|substitui|cruz|calvario|crucific/],
  ["pulpito", /pregac|pregar|prega a palavra|anunciar o evangelho|ministerio da palavra/]
];
/* perfil Adultos: nada de personagens em desenho nem figuras infantis */
const PERFIL_ADULTO_TROCA = {
  noe: "m-oliveira",
  "noe-3d": "m-oliveira",
  arcoiris: "m-oliveira",
  davi: "m-coroa",
  moises: "tabuas",
  daniel: "escudo",
  jonas: "m-ancora",
  zaqueu: "cruz-gloria",
  "menino-paes": "ceia",
  abraao: "estrelas",
  pastor: "m-cordeiro",
  ovelha: "m-cordeiro",
  cordeiro: "m-cordeiro",
  biblia: "m-biblia",
  cruz: "m-cruz",
  pomba: "m-pomba",
  ancora: "m-ancora",
  coroa: "m-coroa",
  maos: "m-maos",
  luz: "m-candelabro",
  jesus: "cruz-gloria",
  espirito: "m-pomba",
  "menina-orando": "m-maos",
  casa: "m-biblia",
  peixe: "m-peixe"
};
const ehPerfilAdulto = () => typeof S === "undefined" || S.theme !== "criancas";
const ILU_ADULTO = [
  "m-cruz",
  "m-biblia",
  "m-cordeiro",
  "m-trindade",
  "m-trono",
  "m-pomba",
  "m-ancora",
  "m-coroa",
  "m-maos",
  "m-candelabro",
  "m-oliveira",
  "m-peixe",
  "tulip",
  "solas",
  "cruz-gloria",
  "coroa-espinhos",
  "tabuas",
  "pulpito",
  "rosa-lutero",
  "selo-calvino",
  "ceia",
  "tumulo"
];
const ILU_INFANTIL = new Set(Object.keys(PERFIL_ADULTO_TROCA));
const ILU_PALAVRAS = [
  ["noe", /\bnoe\b|arca|diluvio/],
  ["davi", /\bdavi\b|golias|funda\b/],
  ["moises", /moises|tabuas|dez mandamentos|mar vermelho|egito|sinai/],
  ["daniel", /daniel|cova dos leoes/],
  ["jonas", /jonas|ninive|grande peixe/],
  ["zaqueu", /zaqueu/],
  ["menino-paes", /cinco paes|5 paes|multiplicac|paes e (dois )?peixes/],
  ["abraao", /abraao|isaque|\bsara\b/],
  ["pastor", /pastor|ovelha|rebanho|aprisco|cajado/],
  ["tumulo", /ressurrei|ressuscit|tumulo|sepulc|pascoa/],
  ["ceia", /\bceia|calice|comunhao/],
  ["cruz", /cruz|sangue|morte|morreu|calvario|sacrificio|redenc|expiac|cordeiro|crucific|pecado/],
  ["jesus", /\bjesus\b|\bcristo\b|salvador|messias|filho de deus|filho do homem/],
  ["maos", /oracao|orar\b|orai|suplica|intercess|clamar|clamou/],
  ["fogo", /\bfogo|chama|avivamento|zelo/],
  ["espirito", /espirito santo|pentecost|consolador/],
  ["pomba", /espirito|paz|pentecost|consolador|pomba|batismo/],
  ["escudo", /armadura|escudo|espada|batalha|guerra|inimigo|tentac|protec/],
  ["arcoiris", /alianca|arco-iris|\bnoe\b|diluvio|pacto|fidelidade/],
  ["casa", /familia|\bcasa\b|\blar\b|filhos|\bpais\b|casamento|marido|esposa/],
  ["ancora", /ancora|firmeza|seguranc|tempestade|esperanc/],
  ["peixe", /pescador|peixe|discipul|evangeliz|missao|pregar|anunciar/],
  ["uvas", /videira|ramo|\buva|vinho|permanec/],
  ["arvore", /arvore|plantad|raiz|ribeiro|crescer|frutific|salmo 1\b/],
  ["luz", /\bluz|lampada|trevas|candeia|ilumin|brilh/],
  ["agua", /agua|fonte|sede|\brio\b|mar\b|chuva|lavar/],
  ["trigo", /\bpao|semente|colheita|semeador|fruto|trigo/],
  ["coracao", /amor|coracao|graca|misericord|perdao|compaix/],
  ["coroa", /\brei\b|reino|coroa|gloria|vitoria|soberan|majest|trono/],
  ["estrelas", /promessa|abraao|\bfe\b|ceu|eternid|estrela/],
  ["caminho", /caminho|andar|seguir|jornada|peregrin|vida|obedi|passos/],
  ["biblia", /palavra|escritura|\blei\b|mandamento|verdade|evangelho/]
];
const semAcento = (t) =>
  String(t || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
/* personagem citado num texto (título, tópicos, ligações, leitura) ou "" */
function personagemDe(s) {
  if (!s) return "";
  const t = semAcento([s.titulo, s.label, s.sec, ...(s.topicos || []), ...(s.linhas || [])].filter(Boolean).join(" "));
  const refs = semAcento([s.label, ...(s.refs || []).map((r) => r.label || r.ref)].filter(Boolean).join(" | "));
  if (/\bcruz\b|calvario|golgota|crucific|via dolorosa/.test(t)) return "jesus-cruz";
  const porNome = ILU_PALAVRAS.find(([id, re]) => PERSONAGENS.includes(id) && re.test(t));
  if (porNome) return porNome[0];
  const porRef = ILU_PASSAGENS.find(([, re]) => re.test(refs));
  return porRef ? porRef[0] : "";
}
function autoIlu(s) {
  const t = semAcento([s.titulo, ...(s.topicos || [])].join(" "));
  if (ehPerfilAdulto()) {
    const teo = ILU_TEOLOGIA.find(([, re]) => re.test(t));
    if (teo) return teo[0];
    const ac = ILU_PALAVRAS.find(([, re]) => re.test(t));
    if (ac) return PERFIL_ADULTO_TROCA[ac[0]] || ac[0];
    let h = 0;
    for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return ILU_ADULTO[h % ILU_ADULTO.length];
  }
  const achou = ILU_PALAVRAS.find(([, re]) => re.test(t));
  if (achou) return achou[0];
  const pers = personagemDe(s);
  if (pers && ILUS[pers]) return pers;
  /* sem assunto reconhecido: sorteia só entre os símbolos (não entre os personagens) */
  const ids = [
    "biblia",
    "cruz",
    "pomba",
    "caminho",
    "luz",
    "agua",
    "trigo",
    "coroa",
    "coracao",
    "estrelas",
    "maos",
    "ancora",
    "uvas",
    "arvore"
  ];
  let h = 0;
  for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return ids[h % ids.length];
}
const isFoto = (im) => !!im && im !== "none" && !im.startsWith("ilu:");
function mediaHTML(s) {
  const im = s.img || "";
  if (im === "none") return "";
  if (isFoto(im)) return `<div class="media"><img class="mi foto" src="${esc(im)}" alt=""></div>`;
  let id = im.startsWith("ilu:") && ILUS[im.slice(4)] ? im.slice(4) : autoIlu(s);
  for (let n = 0; n < 2 && ehPerfilAdulto() && PERFIL_ADULTO_TROCA[id]; n++) id = PERFIL_ADULTO_TROCA[id];
  if (ILUS[id].img) {
    /* caminho completo: a janela da TV não tem endereço próprio */
    const src = new URL(ILUS[id].img, document.baseURI).href;
    return `<div class="media"><img class="mi recorte" src="${esc(src)}" alt=""></div>`;
  }
  return `<div class="media"><div class="mi il"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ILUS[id].svg}</svg></div></div>`;
}
/* tópico que começa com emoji (ex.: "🐑 Somos ovelhas"): o emoji vira o marcador animado */
const EMOJI_INICIO =
  /^((?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\p{Extended_Pictographic})|\p{Emoji_Modifier})*)\s*/u;
function topicoHTML(t, i, cls) {
  const m = EMOJI_INICIO.exec(t);
  if (!m) return `<li class="${cls}" data-k="t${i}" data-st="${i}">${esc(t)}</li>`;
  return `<li class="emo ${cls}" data-k="t${i}" data-st="${i}"><span class="em" style="--d:-${(i * 0.6).toFixed(1)}s">${m[1]}</span>${esc(t.slice(m[0].length))}</li>`;
}
/* ============ bichinhos (desenhos próprios) que passam pelas bordas no fundo Crianças ============ */
/* faixa: "chao" anda pela borda de baixo, "ceu" voa pela borda de cima — longe do texto */
/* viewBox 0 0 104 80, olhando para a direita, chão em y≈74 */
const pata = (x, cor, y = 50, h = 22, casco = "#3a3a4a", cls = "") =>
  `<g class="perna${cls}"><rect x="${x}" y="${y}" width="7" height="${h}" rx="3" fill="${cor}"/><rect x="${x - 0.5}" y="${y + h - 4}" width="8" height="5" rx="2" fill="${casco}"/></g>`;
const BICHOS = {
  ovelha: {
    faixa: "chao",
    svg: `<g class="anda"><path class="cauda" fill="#fff" d="M22 40q-10 2-8 12 6 2 10-4z"/>${pata(30, "#3a3a4a", 54, 18)}${pata(42, "#3a3a4a", 54, 18, "#3a3a4a", " b")}${pata(60, "#3a3a4a", 54, 18, "#3a3a4a", " b")}${pata(72, "#3a3a4a", 54, 18)}<path fill="#fff" d="M24 50a12 12 0 0 1 8-20 14 14 0 0 1 22-7 13 13 0 0 1 22 6 12 12 0 0 1 4 22 11 11 0 0 1-14 10 13 13 0 0 1-22 0 11 11 0 0 1-20-11z"/><g class="cab"><ellipse cx="86" cy="34" rx="11" ry="13" fill="#4a4a5a"/><path fill="#fff" d="M76 24q6-8 16-4-6 4-16 4z"/><path fill="#4a4a5a" d="M78 30q-10-4-14 4 6 4 14 0z"/><g class="olhos"><circle cx="90" cy="32" r="2.6" fill="#fff" stroke="none"/><circle cx="90.6" cy="32" r="1.4" fill="#1f2a44" stroke="none"/></g><circle cx="84" cy="41" r="2" fill="#ff9db5" stroke="none"/></g></g>`
  },
  leao: {
    faixa: "chao",
    svg: `<g class="anda"><g class="cauda"><path fill="none" d="M26 42q-14-2-16-16"/><circle cx="10" cy="24" r="4.5" fill="#b8641f"/></g>${pata(28, "#f2b544", 52, 20, "#e09a2f")}${pata(40, "#f2b544", 52, 20, "#e09a2f", " b")}${pata(62, "#f2b544", 52, 20, "#e09a2f", " b")}${pata(72, "#f2b544", 52, 20, "#e09a2f")}<ellipse cx="50" cy="46" rx="29" ry="14" fill="#f7c55a"/><g class="cab"><g fill="#c8701f">${[0, 45, 90, 135, 180, 225, 270, 315].map((g) => `<circle cx="${(80 + 15 * Math.cos((g * Math.PI) / 180)).toFixed(1)}" cy="${(32 + 15 * Math.sin((g * Math.PI) / 180)).toFixed(1)}" r="8"/>`).join("")}</g><circle cx="80" cy="32" r="16" fill="#c8701f" stroke="none"/><circle cx="81" cy="34" r="11.5" fill="#ffd77a"/><circle cx="74" cy="22" r="3.5" fill="#ffd77a"/><circle cx="88" cy="22" r="3.5" fill="#ffd77a"/><g class="olhos"><circle cx="77" cy="31" r="1.9" fill="#1f2a44" stroke="none"/><circle cx="86" cy="31" r="1.9" fill="#1f2a44" stroke="none"/></g><path fill="#8a4b1f" d="M79 36h5l-2.5 3z" stroke-width="1"/><path fill="none" d="M78 41q3.5 3 7 0"/></g></g>`
  },
  camelo: {
    faixa: "chao",
    svg: `<g class="anda"><path class="cauda" fill="none" d="M24 44q-6 6-4 14"/>${pata(30, "#c98f4a", 50, 24, "#7a4a2a")}${pata(39, "#c98f4a", 50, 24, "#7a4a2a", " b")}${pata(62, "#c98f4a", 50, 24, "#7a4a2a", " b")}${pata(71, "#c98f4a", 50, 24, "#7a4a2a")}<path fill="#dba25e" d="M22 54q-4-20 14-22 6-16 18-14 10 2 13 13 12 3 12 23z"/><path fill="#e0574f" d="M38 40h26l-2 12H40z" stroke-width="1.5"/><path fill="none" stroke-width="1.5" style="stroke:#ffd84d" d="M40 46h22"/><g class="cab"><path fill="#dba25e" d="M74 50q8-12 8-30l10-2q2 18-8 34z"/><ellipse cx="92" cy="18" rx="11" ry="7" fill="#dba25e"/><ellipse cx="85" cy="11" rx="3" ry="5" fill="#c98f4a"/><g class="olhos"><circle cx="93" cy="15" r="1.8" fill="#1f2a44" stroke="none"/></g><path fill="none" d="M98 22q3 1 4-1"/></g></g>`
  },
  jumento: {
    faixa: "chao",
    svg: `<g class="anda"><g class="cauda"><path fill="none" d="M24 40q-8 6-8 18"/><path fill="#5a5c66" d="M13 56l3 9 5-8z"/></g>${pata(30, "#8d8f99", 50, 22)}${pata(40, "#8d8f99", 50, 22, "#3a3a4a", " b")}${pata(62, "#8d8f99", 50, 22, "#3a3a4a", " b")}${pata(72, "#8d8f99", 50, 22)}<ellipse cx="50" cy="44" rx="28" ry="14" fill="#a7a9b4"/><ellipse cx="50" cy="51" rx="18" ry="6" fill="#d7d8de" stroke="none"/><g class="cab"><path fill="#a7a9b4" d="M70 42l10-18 9 5-8 18z"/><path fill="#5a5c66" d="M72 38l9-16 3 2-9 16z" stroke="none"/><path fill="#a7a9b4" d="M77 26q-4-20 2-24 5 6 3 22zM84 24q1-18 8-21 3 8-3 22z"/><path fill="#a7a9b4" d="M76 26q10-10 20 0 8 6 4 12-6 4-14 0-8-4-10-12z"/><ellipse cx="97" cy="35" rx="7" ry="5.5" fill="#d7d8de"/><g class="olhos"><circle cx="88" cy="24" r="2" fill="#1f2a44" stroke="none"/></g><circle cx="98" cy="33" r="1.2" fill="#1f2a44" stroke="none"/></g></g>`
  },
  passarinho: {
    faixa: "ceu",
    svg: `<g class="voa"><path fill="#7a5232" d="M30 44l-20-6 6 14z"/><ellipse cx="54" cy="44" rx="26" ry="17" fill="#b07a4a"/><ellipse cx="60" cy="52" rx="15" ry="8" fill="#f1dcc0" stroke="none"/><g class="cab"><circle cx="76" cy="36" r="11" fill="#8a5a36"/><circle cx="79" cy="38" r="6" fill="#f1dcc0" stroke="none"/><path fill="#ffb020" d="M86 34l10 3-10 4z"/><g class="olhos"><circle cx="80" cy="33" r="2.4" fill="#1f2a44" stroke="none"/></g></g><g class="asa"><path fill="#7a5232" d="M40 42q10-30 28-6z"/></g></g>`
  },
  pomba: {
    faixa: "ceu",
    svg: `<g class="voa"><path fill="#fff" d="M20 50q30-14 52-6 10-6 18-14-2 14-12 20-14 12-38 10-12-2-20-10z"/><g class="asa"><path fill="#eef4ff" d="M42 46q-6-30 26-38-6 24-14 38z"/></g><circle cx="80" cy="38" r="2.2" fill="#1f2a44" stroke="none"/><path fill="#ffb020" d="M90 32l8 2-8 4z"/><path fill="none" stroke="#2f9e44" d="M96 40q8 6 6 16"/><ellipse cx="100" cy="48" rx="3" ry="5" fill="#4cc36b"/></g>`
  },
  espirito: {
    faixa: "ceu",
    svg: `${AURA_DEFS}<g class="voa">${ilAura(55, 40, 50)}${POMBA_ESPIRITO}</g>`
  },
  baleia: {
    faixa: "chao",
    svg: `<g class="boia"><g transform="translate(104 0) scale(-1 1)"><g class="cauda" style="transform-origin:0% 50%"><path fill="#4f9dff" d="M86 40l14-14v28z"/></g><path fill="#4f9dff" d="M6 46q8-26 44-26 26 0 40 16v20q-14 18-40 18-36 0-44-18z"/><ellipse fill="#bfe1ff" cx="46" cy="58" rx="30" ry="8" stroke="none"/><g class="olhos"><circle fill="#fff" cx="26" cy="40" r="5"/><circle fill="#1f2a44" stroke="none" cx="25" cy="40" r="2.6"/></g><path fill="none" d="M14 52q10 6 20 0"/><path class="flt" fill="none" style="stroke:#4fc3f7" d="M50 18q-4-10 0-14M50 18q4-10 10-10M50 18q-8-8-14-6"/></g></g>`
  }
};
/* duplas: o bicho da história vai na frente e o personagem logo atrás */
const COMPANHIA = {
  jonas: "baleia",
  daniel: "leao",
  davi: "ovelha",
  pastor: "ovelha",
  moises: "ovelha",
  noe: "pomba",
  abraao: "camelo",
  "menina-orando": "passarinho",
  jesus: "espirito"
};
/* solta um bichinho igual em todas as telas indicadas (prévia, tela única, TV) */
/* personagens que passam andando (desenho de frente, balançando o corpo) */
const ANDANTES = {
  jesus: { ...TRAJE_JESUS, aura: true },
  "jesus-cruz": { ...TRAJE_JESUS, aura: true, cruz: true },
  noe: { roupa: "#9a6a3a", manto: "#c8a77a", barba: "#f2f2f2", cabelo: "#f2f2f2", faixa: "#6b4423" },
  abraao: { roupa: "#5b7fd6", manto: "#f2e2c4", lenco: "#e8c07a", barba: "#f2f2f2", faixa: "#8a5a2b" },
  moises: { roupa: "#c0392b", manto: "#f2e2c4", barba: "#d9d9d9", cabelo: "#d9d9d9", faixa: "#8a5a2b", cajado: true },
  davi: { curta: true, roupa: "#e8813a", faixa: "#8a4b1f", cachos: "#6b3b1a" },
  daniel: { roupa: "#f2e2c4", faixaOmbro: "#4f7cff", faixa: "#8a5a2b", cabelo: "#3b2412" },
  jonas: { roupa: "#2f9e72", faixa: "#ffd84d", cabelo: "#3b2412", barba: "#3b2412" },
  zaqueu: { roupa: "#9b59b6", faixa: "#ffd84d", cabelo: "#2d1b0e", barba: "#2d1b0e", pele: "#e0a878" },
  "menino-paes": { curta: true, roupa: "#ef4f8f", faixa: "#ffd84d", cabelo: "#3b2412", pele: "#e8b98f" },
  pastor: { roupa: "#7aa36b", manto: "#e9dcc0", lenco: "#c9772d", barba: "#6b3b1a", faixa: "#8a5a2b", cajado: true },
  "menina-orando": { roupa: "#f7a1c4", faixa: "#ffd84d", lenco: "#9b8ce0" }
};
function andanteSVG(id) {
  const o = { ...ANDANTES[id] };
  const pele = o.pele || "#f3c79d",
    roupa = o.roupa || "#5b8def";
  if (o.cajado) {
    /* o cajado vai na mão direita e balança com o braço */
    o.segura = true;
    o.bracoD = `<path fill="none" stroke-width="5" style="stroke:#8a5a2b" d="M36 168V-12q0-20 14-20t12 16"/><path fill="${roupa}" d="M19 32q22 24 18 60l-13 2q0-30-14-48z"/><circle fill="${pele}" cx="33" cy="94" r="8.5"/>`;
  }
  if (o.cruz) {
    /* a cruz no ombro, arrastando atrás */
    o.segura = true;
    o.atras = `<g transform="rotate(28 22 26)"><rect fill="#9a6a3a" x="15" y="-76" width="14" height="250" rx="3"/><rect fill="#9a6a3a" x="-22" y="-40" width="88" height="13" rx="3"/></g>`;
    o.bracoD = `<path fill="${roupa}" d="M19 32q16-2 20-22l-12-5q-3 12-12 14z"/><circle fill="${pele}" cx="34" cy="6" r="8.5"/>`;
  }
  if (o.aura) o.aureola = ilAureola(0, -2, 34);
  const aura = o.aura ? `${AURA_DEFS}${ilAura(0, 60, 95)}` : "";
  return `<svg viewBox="-60 -45 135 222" aria-hidden="true"><g class="anda">${aura}${ilPessoa(o)}</g></svg>`;
}
/* ============ brilhos desenhados em canvas (fundo Crianças): bolhas, estrelinhas e o rastro dourado de Jesus e do Espírito ============ */
const FX_CORES = ["#ff8fb8", "#ffd84d", "#7fd3ff", "#9be38a", "#c6a8ff", "#ffb470"];
function fxLigar(frame) {
  const doc = frame.ownerDocument,
    win = doc.defaultView;
  if (frame._fx && frame._fx.cv.isConnected) return;
  const cv = doc.createElement("canvas");
  cv.className = "fx";
  frame.prepend(cv);
  const st = { cv, ctx: cv.getContext("2d"), ps: [], ult: 0 };
  frame._fx = st;
  const tick = (agora) => {
    if (!cv.isConnected) return;
    if (agora - st.ult > 33) {
      fxPasso(frame, st, Math.min(0.1, (agora - (st.ult || agora)) / 1000));
      st.ult = agora;
    }
    win.requestAnimationFrame(tick);
  };
  win.requestAnimationFrame(tick);
}
function fxPasso(frame, st, dt) {
  const { cv, ctx } = st;
  const ativo = frame.dataset.theme === "criancas" && frame.classList.contains("rodando") && !frame.classList.contains("black");
  const fw = frame.clientWidth,
    fh = frame.clientHeight;
  if (!ativo || !fw) {
    if (st.ps.length) {
      st.ps = [];
      ctx.clearRect(0, 0, cv.width, cv.height);
    }
    return;
  }
  const dpr = Math.min(1.5, frame.ownerDocument.defaultView.devicePixelRatio || 1);
  if (cv.width !== Math.round(fw * dpr) || cv.height !== Math.round(fh * dpr)) {
    cv.width = Math.round(fw * dpr);
    cv.height = Math.round(fh * dpr);
  }
  const W = cv.width,
    H = cv.height,
    R = Math.random;
  /* bolhas que sobem devagar e estrelinhas que piscam */
  const bolhas = st.ps.filter((p) => p.t === "b").length,
    estrelas = st.ps.filter((p) => p.t === "e").length;
  if (bolhas < 12 && R() < 0.08)
    st.ps.push({
      t: "b",
      x: (R() < 0.5 ? R() * 0.035 : 0.965 + R() * 0.035) * W,
      y: H + 40,
      r: (0.008 + R() * 0.014) * W,
      vy: -(0.03 + R() * 0.05) * H,
      fase: R() * 6,
      cor: FX_CORES[(R() * FX_CORES.length) | 0],
      vida: 99
    });
  if (estrelas < 10 && R() < 0.1) {
    /* estrelinhas só nas bordas, longe do texto */
    const borda = R() < 0.5;
    st.ps.push({
      t: "e",
      x: R() * W,
      y: borda ? R() * H * 0.16 : H * (0.86 + R() * 0.12),
      r: (0.006 + R() * 0.008) * W,
      vida: 2 + R() * 2,
      max: 0,
      cor: FX_CORES[(R() * FX_CORES.length) | 0]
    });
  }
  /* rastro dourado atrás de quem tem aura */
  const fr = frame.getBoundingClientRect();
  frame.querySelectorAll(".bicho[data-brilho]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right < fr.left || r.left > fr.right) return;
    for (let i = 0; i < 2; i++)
      st.ps.push({
        t: "o",
        x: (r.left - fr.left + R() * r.width) * dpr,
        y: (r.top - fr.top + R() * r.height * 0.8) * dpr,
        r: (0.003 + R() * 0.006) * W,
        vy: -(0.02 + R() * 0.04) * H,
        vida: 0.8 + R() * 0.8,
        max: 0,
        cor: R() < 0.5 ? "#ffd84d" : "#fff3b0"
      });
  });
  ctx.clearRect(0, 0, W, H);
  st.ps = st.ps.filter((p) => {
    if (p.max === 0) p.max = p.vida;
    p.vida -= dt;
    if (p.vida <= 0) return false;
    if (p.t === "b") {
      p.fase += dt;
      p.y += p.vy * dt;
      const x = p.x + Math.sin(p.fase * 1.3) * p.r * 0.8;
      if (p.y < -p.r * 2) return false;
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = p.cor;
      ctx.beginPath();
      ctx.arc(x, p.y, p.r, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = Math.max(1, p.r * 0.08);
      ctx.stroke();
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.18, 0, 7);
      ctx.fill();
      return true;
    }
    if (p.vy) p.y += p.vy * dt;
    const k = p.vida / p.max;
    const a = p.t === "e" ? Math.sin(k * Math.PI) : k;
    const r = p.r * (p.t === "e" ? 0.6 + 0.4 * Math.sin(k * Math.PI) : 1);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.cor;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4,
        rr = i % 2 ? r * 0.32 : r;
      ctx.lineTo(p.x + Math.cos(ang) * rr, p.y + Math.sin(ang) * rr);
    }
    ctx.closePath();
    ctx.fill();
    return true;
  });
  ctx.globalAlpha = 1;
}
/* id: personagem que a história do slide pede (passa com mais frequência) */
function soltarBicho(frames, preferido) {
  const animais = Object.keys(BICHOS),
    pessoas = Object.keys(ANDANTES);
  let id;
  if (preferido && (ANDANTES[preferido] || BICHOS[preferido]) && Math.random() < 0.6) id = preferido;
  else {
    const todos = animais.concat(pessoas);
    id = todos[Math.floor(Math.random() * todos.length)];
  }
  const ehPessoa = !!ANDANTES[id] && !BICHOS[id];
  const b = ehPessoa ? { faixa: "chao" } : BICHOS[id];
  /* intercala: às vezes sozinho, às vezes com o seu bicho, às vezes com outro bichinho */
  let par = "";
  if (ehPessoa) {
    const r = Math.random();
    if (r < 0.45 && BICHOS[COMPANHIA[id]]) par = COMPANHIA[id];
    else if (r < 0.65) {
      const outros = animais.filter((a) => a !== "espirito" && a !== COMPANHIA[id]);
      par = outros[Math.floor(Math.random() * outros.length)];
    }
  }
  const esq = Math.random() < 0.5,
    dur = (b.faixa === "ceu" ? 8 : 10) + Math.random() * 4;
  frames.forEach((f) => {
    if (!f || f.dataset.theme !== "criancas" || !f.classList.contains("rodando")) return;
    let camada = f.querySelector(".bichos");
    if (!camada) {
      camada = f.ownerDocument.createElement("div");
      camada.className = "bichos";
      f.prepend(camada);
    }
    if (camada.childElementCount) return; /* um de cada vez (ou uma dupla) */
    const durPessoa = dur + 2;
    const novo = (html, cls, d, atraso) => {
      const el = f.ownerDocument.createElement("div");
      if (html.includes("auraSanta")) el.dataset.brilho = "1";
      el.className = `bicho ${cls}${esq ? " esq" : ""}`;
      el.style.setProperty("--dur", d.toFixed(1) + "s");
      if (atraso) el.style.setProperty("--atraso", atraso + "s");
      el.innerHTML = `<div class="vira">${html}</div>`;
      el.addEventListener("animationend", (e) => e.target === el && el.remove());
      camada.appendChild(el);
    };
    if (par) {
      /* bicho na frente, no mesmo ritmo do personagem, que sai 2 s depois */
      const bp = BICHOS[par];
      novo(`<svg viewBox="0 0 104 80" aria-hidden="true">${bp.svg}</svg>`, bp.faixa, durPessoa, 0);
      novo(andanteSVG(id), "chao pessoa", durPessoa, bp.faixa === "ceu" ? 1.2 : 2);
    } else if (ehPessoa) novo(andanteSVG(id), "chao pessoa", durPessoa, 0);
    else novo(`<svg viewBox="0 0 104 80" aria-hidden="true">${b.svg}</svg>`, b.faixa, dur, 0);
  });
}

/* quantos cliques um slide tem para revelar tudo (0 = aparece tudo de uma vez) */
function revealTotal(s) {
  if (s && s.kind === "mapa") return s.revelar === false ? 0 : s.ramos.length;
  if (!s || s.kind !== "expo" || s.revelar === false) return 0;
  return s.topicos.length + s.refs.length;
}

/* ============ renderização dos slides ============ */
/* o = { rv: quantos itens já apareceram (sem rv = tudo), nw: anima o último que apareceu } */
function slideHTML(s, chords, o = {}) {
  if (!s) return "";
  if (s.kind === "capa")
    return `<div class="sl capa"><div class="kick">${esc(s.kick)}</div><h1>${esc(s.titulo)}</h1>${s.sub ? `<p class="sub">${esc(s.sub)}</p>` : ""}<div class="orn"></div></div>${s.brand ? '<div class="mark-brand">Devocional no Lar</div>' : ""}`;
  if (s.kind === "biblia") {
    if (s.pending)
      return `<div class="sl bib"><div class="ref">${esc(s.label)}<span>${esc(s.ver)}</span></div><p class="muted">${s.err ? "Não foi possível carregar o texto (" + esc(s.err) + ")." : "Carregando o texto…"}</p></div>`;
    return `<div class="sl bib"><div class="ref">${esc(s.label)}<span>${esc(s.ver)}</span></div>${s.verses.map((v) => `<p data-k="v${v.n}"><sup>${v.n}</sup>${esc(v.t)}</p>`).join("")}</div>`;
  }
  if (s.kind === "cancao") {
    const stanzas = s.stanzas || [{ label: s.label || "", lines: s.lines || [] }];
    let li = 0;
    const renderSeg = (x, idx, arr) => {
      const prev = idx > 0 ? arr[idx - 1] : null;
      const mid = Boolean(x.ch && prev && /\S$/.test(prev.tx || "") && /^\S/.test(x.tx || ""));
      return `<span class="sg${mid ? " mid" : ""}"><i>${esc(x.ch) || "\u00a0"}</i>${esc(x.tx)}</span>`;
    };
    const body = stanzas
      .map((stz) => {
        if (stz.instrumental) {
          if (!chords || !stz.chords || !stz.chords.length)
            return `<div class="muted" style="font-size:0.95em">${esc(stz.label || "Instrumental")}</div>`;
          return `<div class="stz stz-inst"><b>${esc(stz.label)}</b><span>( ${stz.chords.map(esc).join("   ")} )</span></div>`;
        }
        return stz.lines
          .map((g) => {
            const idx = li++;
            return chords ||
              g
                .map((x) => x.tx)
                .join("")
                .trim()
              ? `<div class="ln" data-k="l${idx}">${g.map(renderSeg).join("")}</div>`
              : "";
          })
          .join("");
      })
      .join("");
    return `<div class="sl cancao ${chords ? "" : "nochords"}"><div class="ref">${esc(s.titulo)}${s.label ? `<span>${esc(s.label)}</span>` : ""}${chords && s.tom ? `<span>Tom: ${esc(s.tom)}</span>` : ""}${s.paginas > 1 ? `<span>${s.pagina}/${s.paginas}</span>` : ""}</div>${body}</div>`;
  }
  if (s.kind === "expo") {
    const revela = revealTotal(s) > 0 && typeof o.rv === "number";
    /* classe de cada item: oc = ainda escondido, nw = acabou de aparecer (anima) */
    const stc = (n) => (!revela ? "" : n >= o.rv ? "oc" : o.nw && n === o.rv - 1 ? "nw" : "");
    const nt = s.topicos.length;
    const refs = s.refs
      .map(
        (r, i) =>
          `<div class="rc ${r.j ? "j" : ""} ${stc(nt + i)}" data-k="r${i}" data-r="${i}" data-st="${nt + i}"><div class="rl">${r.j ? "Jesus disse · " : ""}${esc(r.label || r.ref)}</div><div class="tx">${r.verses ? esc(r.verses.map((v) => v.t).join(" ")) : r.err ? "(texto indisponível)" : "…"}</div></div>`
      )
      .join("");
    const media = mediaHTML(s);
    return `<div class="sl expo an-${esc(s.anim || "subir")}${media ? " wimg" : ""}"><div class="ref">${esc(s.sec)}</div><h2>${esc(s.titulo)}</h2><div class="cols ${refs && nt ? "" : "one"}">${nt ? `<ul>${s.topicos.map((t, i) => topicoHTML(t, i, stc(i))).join("")}</ul>` : ""}${refs ? `<div>${refs}</div>` : ""}</div>${media}</div>`;
  }
  if (s.kind === "mapa") return mapaHTML(s, o);
  return `<div class="sl texto"><div class="ref">${esc(s.sec)}</div><h2>${esc(s.titulo)}</h2>${s.linhas.map((l, i) => `<p data-k="p${i}">${esc(l)}</p>`).join("")}</div>`;
}
/* mapa do versículo: posições dos ramos (como num relógio: esquerda em cima, direita em cima…) */
/* [coluna, linha] de cada ramo conforme quantos são (equilibra os dois lados) */
const MAPA_POS = {
  1: [[1, 2]],
  2: [
    [1, 2],
    [3, 2]
  ],
  3: [
    [1, 2],
    [3, 1],
    [3, 3]
  ],
  4: [
    [1, 1],
    [3, 1],
    [3, 3],
    [1, 3]
  ],
  5: [
    [1, 1],
    [3, 1],
    [3, 2],
    [3, 3],
    [1, 3]
  ],
  6: [
    [1, 1],
    [3, 1],
    [3, 2],
    [3, 3],
    [1, 3],
    [1, 2]
  ]
};
const MAPA_CORES = ["#e5484d", "#3b82f6", "#22a35a", "#8b5cf6", "#f59e0b", "#0ea5a4"];
function mapaHTML(s, o) {
  const revela = revealTotal(s) > 0 && typeof o.rv === "number";
  const stc = (n) => (!revela ? "" : n >= o.rv ? "oc" : o.nw && n === o.rv - 1 ? "nw" : "");
  /* linhas do centro (50,50) até cada ramo, num quadro de 100×100 */
  const ponta = (col, lin) => [col === 1 ? 33 : 67, [17, 50, 83][lin - 1]];
  const ramos = s.ramos.slice(0, 6);
  const linhas = ramos
    .map((r, i) => {
      const [col, lin] = MAPA_POS[ramos.length][i],
        [x, y] = ponta(col, lin);
      /* sai da borda do círculo do centro (não passa por cima do versículo) */
      const meio = lin === 2,
        sx = col === 1 ? (meio ? 34.6 : 41) : meio ? 65.4 : 59,
        sy = meio ? 50 : lin === 1 ? 27.5 : 72.5;
      return `<path class="${stc(i)}" data-st="${i}" style="--c:${MAPA_CORES[i]}" d="M${sx} ${sy}C${(sx + x) / 2} ${sy} ${(sx + x) / 2} ${y} ${x} ${y}"/>`;
    })
    .join("");
  const cards = ramos
    .map((r, i) => {
      const [col, lin] = MAPA_POS[ramos.length][i];
      return `<div class="rm ${col === 3 ? "dir" : ""} ${stc(i)}" data-st="${i}" data-k="m${i}" style="grid-column:${col};grid-row:${lin};--c:${MAPA_CORES[i]}"><h3><b>${i + 1}.</b>${esc(r.titulo)}</h3>${r.explicacao ? `<p>${esc(r.explicacao)}</p>` : ""}${(
        r.refs || []
      )
        .map((x) => `<div class="vr"><b>${esc(x.ref)}</b>${x.ligacao ? " — " + esc(x.ligacao) : ""}</div>`)
        .join("")}</div>`;
    })
    .join("");
  return `<div class="sl mapa"><div class="ref">${esc(s.sec || "Mapa do versículo")}</div><div class="mg"><svg class="lig" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${linhas}</svg><div class="ctr"><div class="cr">♛</div><h2>${esc(s.label)}</h2>${s.texto ? `<p>“${esc(s.texto.length > 230 ? s.texto.slice(0, 229).replace(/\s+\S*$/, "") + "…" : s.texto)}”</p>` : ""}</div>${cards}</div></div>`;
}
function markPhrase(root, p) {
  const doc = root.ownerDocument,
    w = doc.createTreeWalker(root, 4),
    nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  const pl = p.toLowerCase();
  nodes.forEach((n) => {
    if (!n.parentNode || n.parentNode.closest("mark,i,.ref,.rl")) return;
    const idx = n.nodeValue.toLowerCase().indexOf(pl);
    if (idx < 0) return;
    const mid = n.splitText(idx);
    mid.splitText(pl.length);
    const m = doc.createElement("mark");
    mid.parentNode.replaceChild(m, mid);
    m.appendChild(mid);
    const k = m.closest("[data-k]");
    if (k) k.classList.add("hl2");
  });
}
function fit(frame) {
  const sl = frame.querySelector(".sl");
  if (!sl || !frame.clientHeight) return;
  /* mede sem as animações de entrada (elas deslocam os itens e enganariam a medida) */
  frame.classList.add("medindo");
  const isCancao = sl.classList.contains("cancao");
  /* busca binária do tamanho que cabe (no máximo 6 medidas, em vez de até 16) */
  const cabe = (f) => {
    sl.style.setProperty("--fit", f);
    return sl.scrollHeight <= sl.clientHeight + 2 && (!isCancao || sl.scrollWidth <= sl.clientWidth + 2);
  };
  if (!cabe(1)) {
    let lo = isCancao ? 0.15 : 0.2,
      hi = 1;
    for (let i = 0; i < (isCancao ? 8 : 6); i++) {
      const m = (lo + hi) / 2;
      if (cabe(m)) lo = m;
      else hi = m;
    }
    cabe(lo);
  }
  frame.classList.remove("medindo");
}
/* opts: slide, chords, live, rv (itens revelados), nw (anima o último), peek (prévia do PC: mostra apagado o que falta) */
function renderInto(frame, opts = {}) {
  if (!frame) return;
  if (!frame.querySelector(".stg")) frame.innerHTML = FRAME_INNER;
  fxLigar(frame);
  const s = opts.slide !== undefined ? opts.slide : cur();
  frame.dataset.theme = S.theme;
  frame.style.setProperty("--user", S.user);
  /* fase das animações contínuas: não “recomeçam” quando o slide é redesenhado */
  frame.style.setProperty("--ph", ((Date.now() / 1000) % 600).toFixed(2));
  frame.classList.toggle("rodando", !!opts.live || !!opts.play);
  frame.classList.toggle("peek", !!opts.peek);
  const stg = frame.querySelector(".stg");
  stg.innerHTML = slideHTML(s, opts.chords, { rv: opts.rv, nw: opts.nw });
  const tot = revealTotal(s);
  if (opts.peek && tot && typeof opts.rv === "number") {
    const falta = tot - opts.rv;
    const prox = s.kind === "mapa" ? "ramo do mapa" : opts.rv < s.topicos.length ? "tópico" : "ligação bíblica";
    stg.insertAdjacentHTML(
      "beforeend",
      `<div class="stepb">${falta > 0 ? `${opts.rv}/${tot} · próximo clique: ${prox}` : `Tudo na tela (${tot}/${tot}) · próximo clique: slide seguinte`}</div>`
    );
  }
  frame.classList.toggle("black", !!opts.live && S.black);
  const ov = frame.querySelector(".ov");
  if (opts.live && S.overlay) {
    ov.innerHTML = `<div class="card ${S.overlay.j ? "j" : ""}"><div class="tx">${esc(S.overlay.text)}</div><div class="lab">${S.overlay.j ? "Palavras de Jesus · " : ""}${esc(S.overlay.label)}</div></div>`;
    ov.classList.add("on");
  } else {
    ov.classList.remove("on");
    ov.innerHTML = "";
  }
  if (opts.live) {
    const h = S.hl[key()],
      sl = frame.querySelector(".sl");
    if (h && sl) {
      sl.querySelectorAll("[data-k]").forEach((el) => el.classList.toggle("hl", h.k.includes(el.dataset.k)));
      h.ph.forEach((p) => markPhrase(sl, p));
      sl.classList.toggle("dim", S.dim && h.k.length + h.ph.length > 0);
    }
  }
  fit(frame);
}
