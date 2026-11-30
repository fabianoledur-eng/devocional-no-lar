# Devocional no Lar

App de navegador para conduzir o culto em família: o notebook controla e a TV mostra os slides.

## Como abrir

- **No dia a dia (com IA):** dê dois cliques no atalho **Devocional no Lar** da área de trabalho
  (`Devocional no Lar.vbs`). Ele liga `scripts/servidor.mjs` escondido e abre <http://127.0.0.1:3000>.
  A chave da IA fica em `scripts/.groq-key` (nunca vai para o GitHub).
- **Pelo VS Code:** abra a pasta do projeto, abra o terminal (**Ctrl + '**) e digite `npm start`.
  O app abre no navegador com a IA. Se abrir pelo Live Server, a IA funciona quando o atalho ou o
  `npm start` estiver ligado.
- **Na internet (Vercel):** importe o repositório na Vercel e crie as variáveis
  `GROQ_API_KEY` (a chave da IA) e `DL_SENHA` (uma senha sua; o app pede uma vez em cada
  navegador, para ninguém mais gastar a sua chave). As rotas da IA ficam em `api/`.
- **Direto:** dê dois cliques em `index.html` (abre no Edge/Chrome). Funciona sem instalar nada.
- **No VS Code:** abra a pasta, aceite instalar as extensões recomendadas (_Live Server_ e _Prettier_),
  clique com o botão direito em `index.html` → **Open with Live Server**. A página recarrega sozinha a cada arquivo salvo.
- **Pelo terminal:** `npm start` e abra <http://localhost:5501>.

## Onde mexer para mudar o quê

| Quero mudar…                                                     | Arquivo                           |
| ---------------------------------------------------------------- | --------------------------------- |
| Momentos de um culto novo, culto de exemplo, falas de Jesus      | `js/config.js`                    |
| Atalhos de teclado, fundos da TV no menu, versão bíblica padrão  | `js/config.js`                    |
| Os 52 devocionais semanais (catecismo, pontos, aplicação)        | `js/devocionais.js`               |
| Os 50 cânticos com cifra (hinos, salmos, infantis)               | `js/hinario.js`                   |
| Hinos em inglês e catálogo de cânticos (sem letra)               | `js/biblioteca.js`                |
| Cores, fontes e tamanhos **dos slides** (prévia, tela única, TV) | `js/palco.js` (bloco `STAGE_CSS`) |
| Como cada tipo de slide é montado (capa, Bíblia, cântico…)       | `js/palco.js` (`slideHTML`)       |
| Visual do painel e da página inicial                             | `css/estilo.css`                  |
| Textos e botões das telas                                        | `index.html`                      |
| Busca na Bíblia, cânticos salvos, salvar/backup                  | `js/dados.js`                     |
| Navegação, destaques, apontador, botões da barra, teclado        | `js/apresentacao.js`              |
| Janela da TV, tela única, cronômetro                             | `js/tv.js`                        |
| Roteiro (esquerda) e abas Bíblia / Cânticos / Jesus / Culto      | `js/painel.js`                    |
| Janelas de edição (item, momento, cântico)                       | `js/editores.js`                  |

**Novo fundo da TV:** acrescente o nome em `TEMAS` (`js/config.js`) e, em `js/palco.js`, copie um bloco
`.frame[data-theme="grafite"] { … }` trocando o nome e as cores.

**Arquivo .js novo:** coloque o `<script>` no `index.html` (antes de `main.js`) e o caminho em `SHELL` no `sw.js`.
O `npm test` avisa se esquecer.

### Como os arquivos se encaixam

São scripts comuns (não módulos), para o app abrir com dois cliques em `file://`. Eles são carregados na
ordem do `index.html` e enxergam as variáveis uns dos outros — por exemplo `C` (o culto atual, em `dados.js`)
e `S` (o estado da apresentação, em `apresentacao.js`).

Regra prática: no nível de cima de um arquivo, só use o que foi definido **antes**; dentro de funções e
cliques pode usar qualquer coisa, porque tudo já carregou. `main.js` é o último e dá a partida.

`core.js` e `biblioteca.js` funcionam no navegador (via `window.DL`) e no Node (para os testes).

```
devocional-no-lar/
├── index.html              # estrutura das telas (Início e Painel)
├── css/estilo.css          # visual do painel e da página inicial
├── js/                     # ver tabela acima (carregados nesta ordem)
│   ├── core.js · biblioteca.js · hinario.js · devocionais.js · config.js · util.js · palco.js
│   └── dados.js · apresentacao.js · tv.js · painel.js · editores.js · main.js
├── sw.js                   # service worker (modo offline / PWA)
├── manifest.webmanifest    # manifesto do app instalável
├── icon.svg                # ícone do app
├── scripts/smoke.mjs       # teste que abre o app no Chrome/Edge e clica pelas telas
└── test/                   # testes automatizados (núcleo e estrutura dos arquivos)
```

## Offline e instalação (PWA)

Aberto por um servidor (Live Server, `npm start` ou hospedagem), o app funciona **offline**: o `sw.js`
guarda em cache a página, os estilos, os scripts e as fontes. Os arquivos do app vêm sempre da rede
primeiro, então uma alteração salva aparece no F5; sem conexão, usa a cópia guardada. No Chrome/Edge o
app também pode ser **instalado** pelo ícone na barra de endereço (usa o `manifest.webmanifest`).

> Em `file://` (dois cliques no `index.html`) o service worker não é usado — o app já vem
> dos arquivos locais e funciona normalmente; o modo offline/instalação vale para http(s).

## Segurança dos dados

Culto, cânticos e textos bíblicos lidos ficam no `localStorage` do navegador.

- **Culto → Salvar arquivo** guarda um backup em `.json` (com versão e data).
- O painel de Culto mostra **quando foi o último salvamento** e o último backup.
- Se faz tempo que você não salva um arquivo, o app lembra na abertura.
- Ao abrir um `.json`, o app valida o formato e avisa se for incompatível.

> Observação: o `localStorage` é separado por endereço. Ao abrir pelo Live Server
> (`http://127.0.0.1:5501`) os dados começam vazios em relação ao arquivo aberto
> direto (`file:///`). Use Salvar/Abrir arquivo para levar o culto de um para o outro.

## Testes e qualidade

```bash
npm install        # instala ESLint e Prettier (uma vez)
npm run check      # tudo de uma vez: lint + testes + smoke  ← rode depois de mexer
npm test           # testes do núcleo e da estrutura (node --test)
npm run smoke      # abre o app num Chrome/Edge invisível, clica pelas telas e acusa erros de JavaScript
npm run lint       # ESLint
npm run format     # Prettier (formata js/css/html/json/md)
```

Os testes cobrem `core.js` (referências bíblicas, ChordPro, troca de tom, conversão de cifra do Cifra Club)
e conferem se todo script do `index.html` existe e está no `sw.js`. O smoke usa o Chrome ou Edge já
instalado (ou o caminho em `CHROME_PATH`); o passo do Salmo 23 precisa de internet.

## Fontes

- Textos bíblicos: [getbible.net](https://getbible.net) (versões abertas; Bíblia Livre CC BY 3.0 BR).
- Hinos incluídos: textos em domínio público (anteriores a 1929).
