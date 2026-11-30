/* ==========================================================================
   hinario.js — 81 CÂNTICOS COM CIFRA JÁ SALVOS NO APP
   - Hinos tradicionais (domínio público), em português.
   - Salmos e textos do culto metrificados (escritos para o app) para cantar
     em melodias antigas e conhecidas: a da Doxologia ("Old Hundredth") e a
     de "Preciosa Graça" ("Amazing Grace"). Os acordes são colocados sozinhos.
   - Cânticos infantis (escritos para o app) em melodias folclóricas.
   Para acrescentar um cântico: copie um bloco parecido e troque o id.
   ========================================================================== */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.DL = Object.assign(root.DL || {}, api);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TRADICIONAL =
    "Hino tradicional dos hinários evangélicos (domínio público). Letra reproduzida de memória: confira com o hinário da sua igreja.";
  const LIVRE = "Letra escrita para o Devocional no Lar (uso livre)";

  /* Cântico com a cifra escrita à mão. */
  const H = (id, titulo, artista, cat, tom, fonte, cp) => ({ id, titulo, artista, cat, tom, tomOrig: tom, fonte, pd: true, cp: cp.trim() });

  /* Melodias métricas: um conjunto de acordes para cada linha da estrofe. */
  const MELODIAS = {
    /* 8.8.8.8 — melodia da Doxologia (Old Hundredth, L. Bourgeois, 1551) */
    LM: {
      nome: "Doxologia (Old Hundredth, 1551)",
      acordes: [
        ["G", "D", "G"],
        ["Em", "C", "D"],
        ["G", "C", "D"],
        ["C", "D", "G"]
      ]
    },
    /* 8.6.8.6 — melodia de "Preciosa Graça" (Amazing Grace, tradicional americana, 1835) */
    CM: {
      nome: "Preciosa Graça (Amazing Grace, 1835)",
      acordes: [
        ["G", "G7", "C", "G"],
        ["G", "D"],
        ["G", "G7", "C", "G"],
        ["Em", "D", "G"]
      ]
    }
  };

  /* Põe os acordes no começo, no meio e no fim de cada linha. */
  function cifrarLinha(linha, acordes) {
    const w = linha.trim().split(/\s+/);
    const k = acordes.length;
    const usado = new Set();
    acordes.forEach((c, j) => {
      let p = k === 1 ? 0 : Math.round((j * (w.length - 1)) / (k - 1));
      while (usado.has(p) && p < w.length - 1) p++;
      if (usado.has(p)) return;
      usado.add(p);
      w[p] = "[" + c + "]" + w[p];
    });
    return w.join(" ");
  }

  /* Cântico métrico: estrofes de 4 linhas cantadas numa melodia conhecida. */
  function M(id, titulo, cat, metro, estrofes, nota) {
    const mel = MELODIAS[metro];
    const cp = estrofes
      .map((e, i) => {
        const linhas = e.trim().split("\n");
        return `{Estrofe ${i + 1}}\n` + linhas.map((l, n) => cifrarLinha(l, mel.acordes[n % mel.acordes.length])).join("\n");
      })
      .join("\n\n");
    return {
      id,
      titulo,
      artista: "Melodia: " + mel.nome,
      cat,
      tom: "G",
      tomOrig: "G",
      fonte: (nota ? nota + " · " : "") + "Paráfrase métrica escrita para o app · cante com a melodia " + mel.nome,
      pd: true,
      cp
    };
  }

  const HINARIO = [
    /* ---------------- hinos tradicionais ---------------- */
    H(
      "p-castelo",
      "Castelo Forte",
      "Martinho Lutero (1529)",
      "Hinos",
      "C",
      TRADICIONAL,
      `
{Verso 1}
[C]Castelo forte é [G]nosso [C]Deus,
es[F]pada e [C]bom es[G]cudo;
com [C]seu poder de[G]fende os [C]seus
em [F]todo [C]transe a[G]gudo.
Com [Am]fúria perti[Em]naz
per[F]segue Sata[C]nás,
com [G]ânimo cru[C]el;
as[F]tuto e mui re[C]bel,
i[F]gual não [C]há na [G]ter[C]ra.

{Verso 2}
A [C]nossa força [G]nada [C]faz,
es[F]tamos, [C]sim, per[G]didos;
mas [C]nosso Deus so[G]corro [C]traz
e [F]somos [C]prote[G]gidos.
De[Am]fende-nos Je[Em]sus,
o [F]que venceu na [C]cruz,
Se[G]nhor dos altos [C]céus;
e, [F]sendo o próprio [C]Deus,
tri[F]unfa [C]na ba[G]ta[C]lha.`
    ),
    H(
      "p-santo",
      "Santo! Santo! Santo!",
      "Reginald Heber (1826)",
      "Hinos",
      "D",
      TRADICIONAL,
      `
{Verso 1}
[D]Santo! Santo! [Bm]Santo! [G]Deus oni[D]potente!
[D]Cedo de ma[G]nhã canta[D]remos [A]teu lou[D]vor.
[D]Santo! Santo! [Bm]Santo! [G]Justo e compas[D]sivo!
[G]És Deus [D]trino, ex[A]celso Cria[D]dor!

{Verso 2}
[D]Santo! Santo! [Bm]Santo! [G]Todos os re[D]midos,
[D]juntos com os [G]anjos, pro[D]clamam [A]teu lou[D]vor;
[D]antes de for[Bm]mar-se o [G]firmamento e a [D]terra,
[G]eras, és e [D]sempre hás [A]de ser, Se[D]nhor!`
    ),
    H(
      "p-doxologia",
      "Doxologia",
      "Thomas Ken (1674) · melodia Old Hundredth",
      "Hinos",
      "G",
      TRADICIONAL,
      `
[G]A Deus, su[Em]premo [D]Benfei[G]tor,
[G]anjos e [C]homens [G]deem lou[D]vor;
[G]a Deus, o [Em]Filho, a [D]Deus, o [G]Pai,
[C]e a Deus, Es[G]pírito, [D]glória [G]dai.
[C]A[G]mém.`
    ),
    H(
      "p-gloria",
      "Glória ao Pai (Gloria Patri)",
      "Liturgia antiga da igreja",
      "Hinos",
      "G",
      TRADICIONAL,
      `
[G]Glória seja ao [D]Pai,
[G]ao Filho e ao [D]Santo Espírito;
[G]como era no prin[C]cípio,
[G]é agora e [D]sempre [Em]será,
[C]mundo sem [D]fim.
A[G]mém, [C]a[G]mém.`
    ),
    H(
      "p-bencaos",
      "Conta as Bênçãos",
      "Johnson Oatman Jr. (1897)",
      "Hinos",
      "D",
      TRADICIONAL,
      `
{Verso}
[D]Se da vida as [A]vagas proce[D]losas são,
[D]se, com desa[G]lento, julgas [D]tudo [A]vão,
[D]conta as muitas [A]bênçãos, dize-as de uma [D]vez,
[G]e verás, sur[D]preso, quanto [A]Deus já [D]fez.

{Refrão}
[D]Conta as bênçãos, [G]conta quantas [D]são,
[D]recebidas da di[E]vina [A]mão!
[D]Uma a uma, [G]dize-as de uma [D]vez,
[G]e verás, sur[D]preso, quanto [A]Deus já [D]fez.`
    ),
    H(
      "p-talqual",
      "Tal Qual Estou",
      "Charlotte Elliott (1835)",
      "Hinos",
      "D",
      TRADICIONAL,
      `
[D]Tal qual es[G]tou, eis-me, Se[D]nhor,
pois o teu [Bm]sangue remi[E]dor[A]
ver[D]teste [G]pelo peca[D]dor:
ó [G]Salva[D]dor, me a[A]chego a [D]ti!`
    ),
    H(
      "p-maisperto",
      "Mais Perto Quero Estar",
      "Sarah F. Adams (1841)",
      "Hinos",
      "G",
      TRADICIONAL,
      `
[G]Mais perto [C]quero es[G]tar, meu [D]Deus, de [G]ti,
[G]inda que [C]seja a [G]dor que me [D]una a [G]ti!
[G]Sempre hei de [D]suplicar:
[G]mais perto [D]quero estar,
[G]mais perto [C]quero es[G]tar,
meu [D]Deus, de [G]ti!`
    ),
    H(
      "p-soufeliz",
      "Sou Feliz com Jesus",
      "Horatio G. Spafford (1873)",
      "Hinos",
      "C",
      TRADICIONAL,
      `
{Verso}
[C]Se paz a mais [F]doce me [C]deres go[G]zar,
[C]se dor a mais [Am]forte so[D]frer,[G]
[C]oh, seja o que [F]for, tu me [C]fazes sa[F]ber
que fe[C]liz com Je[G]sus sempre [C]sou!

{Refrão}
[C]Sou fe[G]liz com Je[C]sus,
[C]sou fe[F]liz com Je[C]sus, [G]meu Se[C]nhor!`
    ),
    H(
      "p-firme",
      "Firme nas Promessas",
      "R. Kelso Carter (1886)",
      "Hinos",
      "G",
      TRADICIONAL,
      `
{Verso}
[G]Firme nas pro[C]messas do meu [G]Salva[D]dor,
[G]cantarei lou[C]vores ao meu [G]Cria[D]dor;
[G]fico, pelos [C]séculos do [G]seu a[Em]mor,
[A]firme nas pro[D]messas de Je[G]sus.

{Refrão}
[G]Firme, firme, [C]firme nas promessas de Je[G]sus, meu [D]Mestre;
[G]firme, firme, [C]sim, firme nas pro[G]messas [D]de Je[G]sus.`
    ),
    H(
      "p-vencendo",
      "Vencendo Vem Jesus",
      "Melodia: Battle Hymn (1856)",
      "Celebração",
      "G",
      TRADICIONAL,
      `
{Verso}
[G]Já refulge a glória eterna
[C]de Jesus, o [G]Rei dos reis;
[G]breve os reinos [Em]deste mundo
[A]seguirão as [D]suas leis.
[G]Os sinais da sua vinda
[C]mais se mostram [G]cada [Em]vez.
[G]Ven[D]cendo vem Je[G]sus!

{Refrão}
[G]Glória, glória, aleluia!
[C]Glória, glória, ale[G]luia!
[G]Glória, glória, ale[Em]luia!
[G]Ven[D]cendo vem Je[G]sus!`
    ),
    H(
      "p-seguranca",
      "Que Segurança!",
      "Fanny Crosby (1873)",
      "Hinos",
      "D",
      TRADICIONAL,
      `
{Verso}
[D]Que segu[G]rança! [D]Sou de Je[A]sus!
[D]Eu já des[G]fruto as [D]bênçãos da [A]luz!
[D]Sou por Je[G]sus her[D]deiro de [Bm]Deus;
[E]ele me [A]leva à [E]glória dos [A]céus.

{Refrão}
[D]Canta, minh'alma! [G]Canta ao Se[D]nhor!
[D]Rende-lhe sempre ar[E]dente lou[A]vor!
[D]Canta, minh'alma! [G]Canta ao Se[D]nhor!
[G]Rende-lhe [D]sempre ar[A]dente lou[D]vor!`
    ),
    H(
      "p-noite",
      "Noite de Paz",
      "Joseph Mohr (1818)",
      "Natal",
      "C",
      TRADICIONAL,
      `
[C]Noite de paz, noite de amor,
[G]tudo dorme em [C]derredor;
[F]entre os astros que [C]espargem a luz,
[F]proclamando o me[C]nino Jesus,
[G]brilha a estrela da [C]paz,[Am]
[C]brilha a [G]estrela da [C]paz.`
    ),
    H(
      "p-ressuscitou",
      "Cristo Já Ressuscitou",
      "Charles Wesley (1739)",
      "Páscoa",
      "C",
      TRADICIONAL,
      `
[C]Cristo já [F]ressus[C]citou, [F]ale[C]lu[G]i[C]a!
[C]Sobre a [F]morte [C]triun[G]fou, [C]ale[F]lu[G]i[C]a!
[C]Tudo consu[G]mado es[C]tá, [F]ale[C]lu[G]i[C]a!
[C]Salva[F]ção de [C]graça [G]dá, [C]ale[F]lu[G]i[C]a!`
    ),
    H(
      "p-saudai",
      "Saudai o Nome de Jesus",
      "Edward Perronet (1779)",
      "Hinos",
      "G",
      TRADICIONAL,
      `
[G]Saudai o [C]nome [G]de Je[D]sus!
[G]Ar[C]canjos, [D]vos pros[G]trai!
[G]O Filho [C]do glo[G]rioso [D]Deus
[G]com [Em]glória [C]co[D]ro[G]ai!`
    ),
    H(
      "p-foinacruz",
      "Foi na Cruz",
      "Isaac Watts / Ralph Hudson (1885)",
      "Hinos",
      "G",
      TRADICIONAL,
      `
{Verso}
[G]Oh! quão cego an[C]dei e per[G]dido va[D]guei,
[G]longe, longe do [A]meu Salva[D]dor!
[G]Mas do céu ele [C]desceu e seu [G]sangue ver[Em]teu
[G]pra salvar um tão [D]pobre peca[G]dor.

{Refrão}
[G]Foi na cruz, foi na [C]cruz, onde um [G]dia eu [D]vi
[G]meu pecado casti[A]gado em Je[D]sus;
[G]foi ali, pela [C]fé, que os [G]olhos a[Em]bri,
[G]e agora me a[D]legro em sua [G]luz.`
    ),
    H(
      "p-cuidara",
      "Deus Cuidará de Ti",
      "Civilla D. Martin (1904)",
      "Oração e confiança",
      "G",
      TRADICIONAL,
      `
{Verso}
[G]Não desa[C]nimes, [G]Deus prove[D]rá;
[G]Deus vela[D]rá por [G]ti;
[G]sob suas [C]asas te aco[G]lhe[Em]rá;
[G]Deus cuida[D]rá de [G]ti.

{Refrão}
[G]Deus cuida[C]rá de [G]ti,
[G]no teu vi[C]ver, no teu so[G]frer;
[G]seu olhar te acompa[D]nha[Em]rá;
[G]Deus cuida[D]rá de [G]ti.`
    ),
    H(
      "p-amigo",
      "Em Jesus Amigo Temos",
      "Joseph M. Scriven (1855)",
      "Oração e confiança",
      "G",
      TRADICIONAL,
      `
[G]Em Jesus a[C]migo [G]temos,
[G]mais chegado [D]que um ir[G]mão;
[G]ele manda [C]que le[G]vemos
[G]tudo a Deus em [D]ora[G]ção.
[D]Oh, que paz per[G]demos sempre!
[D]Oh, que dor no [G]cora[A]ção[D]!
[G]Só porque nós [C]não le[G]vamos
[G]tudo a Deus em [D]ora[G]ção.`
    ),
    H(
      "p-jesusmeama",
      "Jesus Me Ama",
      "Melodia de W. B. Bradbury (1862), inspirada em Anna B. Warner",
      "Infantil",
      "G",
      LIVRE + " · melodia em domínio público",
      `
{Verso 1}
[G]Jesus me ama, [C]sei que [G]sim,
[G]pois a Bíblia [D]diz as[G]sim;
[G]sou pequeno, [C]ele é [G]forte,
[G]e ele [D]cuida bem de [G]mim.

{Refrão}
[G]Sim, Jesus me [C]ama!
[G]Sim, Jesus me [D]ama!
[G]Sim, Jesus me [C]ama!
[G]A Bíblia [D]diz as[G]sim.

{Verso 2}
[G]Jesus me ama, [C]foi à [G]cruz
[G]para abrir do [D]céu a [G]luz;
[G]meu pecado [C]ele le[G]vou,
[G]e de Deus o [D]filho [G]sou.`
    ),

    /* ---------------- textos do culto metrificados ---------------- */
    M(
      "m-painosso",
      "Pai Nosso (cantado)",
      "Hinos",
      "LM",
      [
        `Ó Pai nosso, que estás nos céus,
teu nome santo seja, ó Deus;
venha o teu reino, e aqui na terra
se faça o teu querer também.`,
        `O pão de cada dia dá;
perdoa-nos, como também
perdoamos a quem nos deve;
não nos deixes na tentação.`,
        `Mas livra-nos de todo o mal,
porque teu é o reino e o poder
e a glória, em Cristo, nosso bem,
agora e para sempre. Amém!`
      ],
      "Mateus 6:9-13"
    ),
    M(
      "m-credo",
      "Credo Apostólico (cantado)",
      "Hinos",
      "LM",
      [
        `Eu creio em Deus, o Pai de amor,
do céu e terra o Criador;
e em Cristo, o Filho, o meu Senhor,
do Santo Espírito gerado;`,
        `nasceu da virgem, de Maria,
sofreu no tempo de Pilatos,
morreu na cruz e ressurgiu
dos mortos, ao terceiro dia.`,
        `Subiu ao céu e lá está
à destra do Pai, e virá
pra julgar os vivos e os mortos;
seu reino nunca acabará.`,
        `Eu creio no Espírito Santo,
na santa Igreja universal,
na comunhão e no perdão,
e na vida eterna, afinal.`
      ],
      "Credo Apostólico"
    ),
    M(
      "m-bencao",
      "A Bênção (Números 6)",
      "Hinos",
      "LM",
      [
        `O Senhor te abençoe e guarde;
o Senhor faça resplandecer
seu rosto sobre ti, com graça,
e te conceda o seu favor.`,
        `O Senhor sobre ti levante
seu rosto e te conceda a paz;
em Cristo, agora e para sempre:
amém! Amém! Assim será.`
      ],
      "Números 6:24-26"
    ),

    /* ---------------- salmos (melodia da Doxologia) ---------------- */
    M("sl-100", "Salmo 100 — Ó terra inteira, ao bom Senhor", "Salmos", "LM", [
      `Ó terra inteira, ao bom Senhor
cantai com júbilo e louvor;
servi a Deus com alegria,
vinde a ele com melodia.`,
      `Sabei que só o Senhor é Deus;
foi ele quem nos fez, não nós;
nós somos povo seu, ovelhas
que o bom Pastor conduz e zela.`,
      `Entrai nas portas do Senhor
com gratidão e com louvor;
bendizei sempre o santo nome,
e o seu amor não se consome.`,
      `Porque o Senhor é bom, fiel,
eterna é sua compaixão;
sua verdade permanece
de geração em geração.`
    ]),
    M("sl-1", "Salmo 1 — Feliz quem não se vai juntar", "Salmos", "LM", [
      `Feliz quem não se vai juntar
ao conselho mau e ao pecar;
mas na lei santa do Senhor
medita sempre com amor.`,
      `É como a árvore plantada
junto às correntes da água clara;
seu fruto dá no tempo seu,
e a folha verde Deus lhe deu.`,
      `Não são assim os que são maus:
são como palha ao vento, vãos;
mas o Senhor conhece bem
a senda do justo também.`
    ]),
    M("sl-121", "Salmo 121 — Aos montes elevo o olhar", "Salmos", "LM", [
      `Aos montes elevo o olhar:
e de onde vem o meu socorro?
O meu socorro vem de Deus,
que fez a terra e fez os céus.`,
      `Teu pé não vai escorregar,
pois quem te guarda não cochila;
o guarda de Israel não dorme,
e noite e dia nos vigia.`,
      `Deus é a sombra à tua direita;
o sol de dia não te fere,
nem mesmo a lua quando é noite;
de todo mal ele te guarda.`,
      `O teu sair e o teu entrar
Deus guardará em todo lugar,
desde este instante e para sempre:
ele não deixa de cuidar.`
    ]),
    M("sl-117", "Salmo 117 — Louvai a Deus, nações da terra", "Salmos", "LM", [
      `Louvai a Deus, nações da terra,
louvai-o, povos, sem cessar;
pois seu amor por nós é grande,
sua verdade há de durar.`,
      `Ao Pai, ao Filho e ao Espírito,
ao Deus trino, glória e louvor!
Como era no princípio, agora
e para sempre. Amém, Senhor!`
    ]),
    M("sl-150", "Salmo 150 — Louvai a Deus no santuário", "Salmos", "LM", [
      `Louvai a Deus no santuário,
louvai-o no alto firmamento;
louvai-o pelos seus prodígios,
por seu poder e seu portento.`,
      `Louvai-o com trombeta e harpa,
com flauta, cordas, tamborim;
com címbalos que soam forte
louvai a Deus que é bom sem fim!`,
      `Quem tem fôlego, louve a Deus!
Crianças, velhos, todos nós;
a terra inteira, os altos céus:
Aleluia! em uma só voz.`
    ]),
    M("sl-67", "Salmo 67 — Tem compaixão de nós, Senhor", "Salmos", "LM", [
      `Tem compaixão de nós, Senhor,
abençoa-nos, ó Deus de amor;
faz brilhar sobre nós teu rosto,
e o mundo inteiro te conheça.`,
      `Louvem-te os povos, ó Senhor,
louvem-te todos com fervor;
alegrem-se as nações, cantando,
pois tu governas com justiça.`,
      `A terra deu o fruto bom;
Deus, nosso Deus, nos abençoa;
e todos os confins da terra
o temerão, o louvarão.`
    ]),
    M("sl-19", "Salmo 19 — Os céus proclamam teu poder", "Salmos", "LM", [
      `Os céus proclamam teu poder,
o firmamento, o teu saber;
o dia conta ao outro dia,
e cada noite a anuncia.`,
      `A lei de Deus é perfeição,
restaura a alma, o coração;
seus mandamentos são mais doces
que o mel, e valem mais que o ouro.`,
      `Quem pode ver os próprios erros?
Senhor, purifica o meu ser;
que as palavras da minha boca
te agradem, Rocha e Redentor.`
    ]),
    M("sl-51", "Salmo 51 — Senhor, tem compaixão de mim", "Salmos", "LM", [
      `Senhor, tem compaixão de mim,
segundo o teu imenso amor;
apaga a minha transgressão,
lava-me, dá-me o teu perdão.`,
      `Foi contra ti, só ti, pequei,
e fiz o mal que vês, ó Rei;
purifica-me e ficarei
mais alvo do que a neve, eu sei.`,
      `Cria em mim um coração puro
e um espírito reto em mim;
e torna a dar-me a alegria
da salvação que vem de ti.`
    ]),
    M("sl-119", "Salmo 119 — Tua Palavra é luz, Senhor", "Salmos", "LM", [
      `Tua Palavra é luz, Senhor,
lâmpada para o meu andar;
na escuridão do meu caminho
ela me ensina a não errar.`,
      `Como o jovem pode guardar
a vida limpa e o coração?
Vivendo como Deus ordena,
seguindo a sua instrução.`,
      `Guardei no coração teus ditos
para não pecar contra ti;
abre os meus olhos, que eu contemple
as maravilhas que há em ti.`
    ]),
    M("sl-145", "Salmo 145 — Exaltarei a ti, meu Rei", "Salmos", "LM", [
      `Exaltarei a ti, meu Rei,
teu nome sempre eu louvarei;
grande é o Senhor, não há igual,
ninguém alcança o seu saber.`,
      `Uma geração à outra conta
as tuas obras, teu poder;
os pais ensinam aos seus filhos
o bem que Deus nos faz viver.`,
      `Deus é bondoso e compassivo,
tardio em ira, rico em amor;
sustenta todos os que caem
e ergue os que se encontram em dor.`
    ]),

    /* ---------------- salmos (melodia de Preciosa Graça) ---------------- */
    M("sl-23", "Salmo 23 — O Senhor Deus é meu pastor", "Salmos", "CM", [
      `O Senhor Deus é meu pastor,
nada me faltará;
em verdes pastos faz deitar
e às águas guiará.`,
      `Pois ele restaura a minha alma
e guia o meu andar
por retas sendas, por amor
do seu nome sem par.`,
      `Se no vale escuro eu andar,
não temerei o mal,
pois tu estás sempre comigo:
teu cajado é sinal.`,
      `Bondade e amor me seguirão
por toda a vida, e então
na casa do Senhor, meu Deus,
pra sempre habitarei.`
    ]),
    M("sl-46", "Salmo 46 — Deus é refúgio e fortaleza", "Salmos", "CM", [
      `Deus é refúgio e fortaleza,
socorro sem igual;
não temeremos, mesmo se
a terra se abalar.`,
      `Ainda que bramem os mares
e os montes vão tremer,
mas há um rio de alegria
na casa do Senhor.`,
      `Aquietai-vos e sabei
que eu sou Deus, o Senhor;
o Deus de Jacó é conosco,
o nosso protetor.`
    ]),
    M("sl-8", "Salmo 8 — Senhor, Senhor nosso, quão grande", "Salmos", "CM", [
      `Senhor, Senhor nosso, quão grande
teu nome em toda a terra!
Puseste a tua glória acima
dos céus, ó nosso Deus.`,
      `Da boca até das criancinhas
suscitas teu louvor;
quando eu contemplo o firmamento
e a lua em seu fulgor,`,
      `quem somos nós pra que nos lembres
e cuides com amor?
Coroaste-nos de glória e honra,
ó santo Criador!`
    ]),
    M("sl-103", "Salmo 103 — Bendize, ó minha alma", "Salmos", "CM", [
      `Bendize, ó minha alma, ao Senhor,
e tudo o que há em mim;
não te esqueças dos benefícios
do seu amor sem fim.`,
      `Ele perdoa os teus pecados
e cura a tua dor;
da cova ele resgata a vida
e a coroa de amor.`,
      `Como um pai que se compadece
dos filhos que ele tem,
assim Deus cuida dos que o temem
e os guarda sempre bem.`
    ]),
    M("sl-27", "Salmo 27 — Minha luz é Deus, o Senhor", "Salmos", "CM", [
      `Minha luz é Deus, o Senhor,
e a minha salvação;
de quem terei medo, então,
se Deus é proteção?`,
      `Uma coisa pedi a Deus
e é o que buscarei:
morar na casa do Senhor,
contemplar o meu Rei.`,
      `Espera no Senhor, sê forte,
anima o coração;
espera, sim, espera em Deus,
e tem consolação.`
    ]),
    M("sl-139", "Salmo 139 — Senhor, tu sondas e conheces", "Salmos", "CM", [
      `Senhor, tu sondas e conheces
o meu sentar e andar;
de longe sabes o que penso,
antes de eu o falar.`,
      `Para onde irei longe de ti?
Se ao céu subir, lá estás;
se eu tomar asas da alvorada,
ali me guiarás.`,
      `Tu me formaste e me teceste
no ventre maternal;
graças te dou, pois fui formado
de modo especial.`,
      `Sonda-me, ó Deus, conhece o meu
inteiro coração;
e vê se há em mim mau caminho,
e guia-me, Senhor.`
    ]),
    M("sl-133", "Salmo 133 — Oh! quão bom e quão suave é", "Salmos", "CM", [
      `Oh! quão bom e quão suave é
a vida em união:
os irmãos juntos, em amor,
com paz no coração.`,
      `É como o óleo precioso
que desce sobre Arão;
é como orvalho do Hermom
que cai sobre Sião.`,
      `Ali é que ordena o Senhor
a bênção do favor:
a vida para todo o sempre,
na casa do Senhor.`
    ]),
    M(
      "sl-136",
      "Salmo 136 — Pois seu amor é eterno (em resposta)",
      "Salmos",
      "CM",
      [
        `Rendei graças ao bom Senhor,
pois seu amor é eterno;
rendei graças ao Deus dos deuses,
pois seu amor é eterno.`,
        `Àquele que fez céus e terra,
pois seu amor é eterno;
fez o sol, a lua e as estrelas,
pois seu amor é eterno.`,
        `E livrou seu povo do Egito,
pois seu amor é eterno;
e nos deu Cristo, o Salvador,
pois seu amor é eterno.`,
        `Rendei graças ao Deus do céu,
pois seu amor é eterno;
que dá o pão a toda carne,
pois seu amor é eterno.`
      ],
      "Para cantar em resposta: um canta a linha, todos respondem “pois seu amor é eterno”"
    ),
    M("sl-32", "Salmo 32 — Feliz quem Deus já perdoou", "Salmos", "CM", [
      `Feliz quem Deus já perdoou,
cuja culpa sumiu;
feliz a quem o Senhor Deus
a falta encobriu.`,
      `Enquanto eu calei meu pecado,
meu corpo enfraqueceu;
mas confessei a minha culpa,
e Deus me perdoou.`,
      `És meu esconderijo, ó Deus,
e me guardas do mal;
com cânticos de livramento
me cercas, sem igual.`
    ]),
    M("sl-34", "Salmo 34 — Provai e vede", "Salmos", "CM", [
      `Em todo tempo bendirei
o Deus que me salvou;
seu louvor sempre em minha boca,
e nele a alma exultou.`,
      `Busquei a Deus e ele me ouviu,
livrou-me do temor;
os que olham para ele brilham,
seu rosto tem fulgor.`,
      `Provai e vede que o Senhor
é bom e tem amor;
feliz aquele que se abriga
no seu Senhor fiel.`,
      `Vinde, meus filhos, escutai-me,
do Senhor vou falar:
guardai a língua do que é mau
e buscai sempre a paz.`
    ]),
    M("sl-91", "Salmo 91 — À sombra do Altíssimo", "Salmos", "CM", [
      `Quem habita no esconderijo
do Altíssimo Senhor
descansa à sombra do Potente,
em paz e sem temor.`,
      `Direi ao Senhor: meu refúgio,
em quem confiarei;
debaixo das asas te esconde,
seu escudo é fiel.`,
      `Não temerás terror da noite
nem a seta a voar,
pois aos seus anjos Deus ordena
que venham te guardar.`
    ]),

    /* ---------------- infantis ---------------- */
    H(
      "inf-quemmefez",
      "Quem Me Fez? (catecismo cantado)",
      "Melodia: Frère Jacques (tradicional)",
      "Infantil",
      "C",
      LIVRE + " · Breve Catecismo, pergunta 1 · pode ser cantado em cânone",
      `
{Verso 1}
[C]Quem me fez? Quem me fez?
[C]Foi Deus, sim! Foi Deus, sim!
[C]Para a sua glória, para a sua glória.
[C]Deus é [G]bom! [C]Deus é [G]bom![C]

{Verso 2}
[C]Pra que vivo? Pra que vivo?
[C]Pra Deus, sim! Pra Deus, sim!
[C]Pra glorificá-lo, pra glorificá-lo
[C]e ale[G]grar! [C]E ale[G]grar![C]`
    ),
    H(
      "inf-fruto",
      "O Fruto do Espírito",
      "Melodia: Brilha, brilha, estrelinha (tradicional)",
      "Infantil",
      "C",
      LIVRE + " · Gálatas 5:22-23",
      `
[C]Amor, ale[F]gria e [C]paz,
[F]paciência [C]Deus nos [G]traz;[C]
[C]amável, [F]bom e fi[C]el,
[G]manso como o [C]Pai do [G]céu,
[C]e domínio [F]próprio, [C]sim:
[F]é o fruto [C]que há em [G]mim![C]`
    ),
    H(
      "inf-mandamentos",
      "Os Dez Mandamentos",
      "Melodia: Dez indiozinhos (tradicional)",
      "Infantil",
      "G",
      LIVRE + " · Êxodo 20",
      `
{Refrão}
[G]Dez mandamentos Deus nos deu,
[D]dez mandamentos lá do céu,
[G]pra amar a Deus e amar o irmão,
[D]dez mandamentos no cora[G]ção!

{1 a 4}
[G]Um: só a Deus adorarás;
[D]dois: nenhum ídolo farás;
[G]três: o nome santo honrarás;
[D]quatro: o domingo é do Se[G]nhor!

{5 a 8}
[G]Cinco: honra pai e mãe;
[D]seis: não faças mal a ninguém;
[G]sete: puro e fiel serás;
[D]oito: não roubarás ja[G]mais!

{9 e 10}
[G]Nove: não vais mentir;
[D]dez: não vais cobiçar;
[G]Deus nos dá o seu amor
[D]para obede[G]cer!`
    ),
    H(
      "inf-biblia",
      "Eu Leio a Bíblia",
      "Melodia: Marcha, soldado (tradicional)",
      "Infantil",
      "C",
      LIVRE,
      `
{Verso 1}
[C]Eu leio a [G]Bíblia,
é a Pa[C]lavra de [G]Deus;
ela me en[G7]sina o ca[C]minho
que [G]leva para os [C]céus.

{Verso 2}
[C]Sessenta e seis [G]livros
Deus man[C]dou escre[G]ver;
Velho e Novo [G7]Testa[C]mento
de [G]Jesus vão di[C]zer.

{Verso 3}
[C]Eu guardo no [G]peito
o que [C]Deus me fa[G]lou;
obedeço [G7]com ale[C]gria
ao [G]Deus que me a[C]mou.`
    ),
    H(
      "inf-oracao",
      "Eu Posso Falar com Deus",
      "Melodia: Ciranda, cirandinha (tradicional)",
      "Infantil",
      "G",
      LIVRE,
      `
{Verso 1}
[G]Eu posso falar com [D]Deus
de manhã e ao me dei[G]tar;
ele escuta a minha [D]prece
e me ensina a confi[G]ar.

{Verso 2}
[G]Agradeço pelo [D]pão,
pela casa e pelo [G]lar;
peço perdão, peço a[D]juda,
e por todos vou o[G]rar.

{Verso 3}
[G]Pai nosso, que estás nos [D]céus,
santo é o teu nome, Se[G]nhor!
Venha o teu reino, Pai [D]querido,
e me enche do teu a[G]mor.`
    ),
    H(
      "inf-criacao",
      "No Princípio Deus Criou",
      "Melodia: Seu Lobato tinha um sítio (tradicional)",
      "Infantil",
      "G",
      LIVRE + " · Gênesis 1",
      `
{1º dia}
[G]No princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!
[G]No primeiro [C]dia fez a [G]luz, [D]ia-ia-[G]ô!
[G]Luz aqui, luz ali, luz brilhando para mim,
[G]no princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!

{2º dia}
[G]No segundo [C]dia fez o [G]céu, [D]ia-ia-[G]ô!
[G]Água aqui, nuvem ali, chuva caindo sobre mim,
[G]no princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!

{3º dia}
[G]No terceiro, [C]terra e [G]flor, [D]ia-ia-[G]ô!
[G]Fruta aqui, árvore ali, flores lindas no jardim,
[G]no princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!

{4º dia}
[G]No quarto dia, [C]sol e lu[G]ar, [D]ia-ia-[G]ô!
[G]Sol aqui, lua ali, estrelinhas, plim-plim-plim,
[G]no princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!

{5º dia}
[G]No quinto, [C]peixe e passa[G]rinho, [D]ia-ia-[G]ô!
[G]Piu-piu aqui, glub-glub ali, nadando e voando assim,
[G]no princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!

{6º dia}
[G]No sexto, [C]bichos e a [G]mim, [D]ia-ia-[G]ô!
[G]Au-au aqui, muu ali, e Deus fez você e a mim!
[G]No princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!

{7º dia}
[G]No sétimo [C]dia descan[G]sou, [D]ia-ia-[G]ô!
[G]Tudo bom, muito bom, Deus olhou e disse: sim!
[G]No princípio [C]Deus cri[G]ou, [D]ia-ia-[G]ô!`
    ),
    H(
      "inf-ovelha",
      "Como Pode uma Ovelha",
      "Melodia: Peixe vivo (tradicional)",
      "Infantil",
      "D",
      LIVRE + " · Salmo 23 e João 10",
      `
{Verso 1}
[D]Como pode uma o[A]velha
viver longe do pas[D]tor?
[D]Como pode uma o[A]velha
viver longe do pas[D]tor?
[D]Como pode[D7]rei vi[G]ver,
como pode[D]rei vi[A]ver
sem o teu, sem o [A7]teu,
sem o teu a[D]mor, Senhor?

{Verso 2}
[D]O Senhor é meu pas[A]tor,
nada, nada falta[D]rá;
[D]o Senhor é meu pas[A]tor,
nada, nada falta[D]rá;
[D]em pastos [D7]verdes vou dei[G]tar,
em pastos [D]verdes vou dei[A]tar,
e às águas, e às [A7]águas,
e às águas me gui[D]ará.`
    ),
    H(
      "inf-graca",
      "Jesus Cristo Me Salvou",
      "Melodia: Pirulito que bate bate (tradicional)",
      "Infantil",
      "C",
      LIVRE + " · Efésios 2:8-9",
      `
{Verso 1}
[C]Jesus Cristo [G]morreu na [C]cruz,
[C]Jesus Cristo [G]ressusci[C]tou;
[C]quem me ama [G]de ver[C]dade
[C]é Jesus, que [G]me sal[C]vou!

{Verso 2}
[C]Não foi por eu [G]ser bon[C]zinho,
[C]foi por graça que [G]ele me a[C]mou;
[C]sou filho, sou [G]perdo[C]ado:
[C]é Jesus que [G]me sal[C]vou!`
    ),

    /* ---------------- mais hinos tradicionais (domínio público) ---------------- */
    H(
      "p-rudecruz",
      "Rude Cruz",
      "George Bennard (1913)",
      "Santa Ceia",
      "G",
      TRADICIONAL,
      `
{Verso 1}
[G]Oh, rude cruz que [C]vejo em [G]Deus,
por [G]mim sofreu a[D]mor;
de [G]glória o mundo [C]não me [G]dá,
mas [G]rude cruz, tu [D]és meu [G]bem.

{Refrão}
[C]Eu me glorio na [G]rude cruz,
[C]onde Jesus por [G]mim mor[D]reu;
[G]oh, rude cruz, [C]serás meu [G]bem,
[G]rude cruz, meu [D]lar e [G]Deus.

{Verso 2}
[G]Na rude cruz a [C]minha dor
[G]deixei ao meu Se[D]nhor;
e [G]nele encontro [C]salva[G]ção,
[G]paz e eter[D]no a[G]mor.`
    ),
    H(
      "p-adeusdemos",
      "A Deus Demos Glória",
      "Martin Rinkart (1636) · melodia de J. Crüger",
      "Adoração",
      "G",
      TRADICIONAL,
      `
[G]A Deus demos glória [C]com fer[G]vor,
[G]por seu a[Em]mor e seu [D]poder;
[G]que, de eterno [C]e imenso a[G]mor,
[G]nos quer em [D]Cristo prote[G]ger.

{Refrão}
[C]A Deus demos glória, [G]glória e lou[D]vor,
[G]ao Pai, ao Filho [C]e ao Salva[G]dor;
[G]nas tribu[D]lações, seu [G]forte braço,
[C]nos dá a [D]paz do seu a[G]mor.`
    ),
    H(
      "p-reidoamor",
      "O Rei do Amor Me Guia",
      "Henry Williams (1868)",
      "Oração e confiança",
      "G",
      TRADICIONAL,
      `
[G]O Rei do amor meu [C]guia é,
[G]por seu a[Em]mor eu [D]vou;
[G]nas pastagens [C]verdes me [G]dá,
[G]e águas que [D]me dão [G]paz.

{Refrão}
[G]Sim, ele me [C]guia em [G]amor,
[G]na senda do Se[D]nhor;
[G]jamais te[G]rei a [C]temer,
[G]pois teu [D]sou, meu [G]Deus.`
    ),
    H(
      "p-vemespirito",
      "Vem, Espírito Santo",
      "Hino tradicional",
      "Espírito Santo",
      "G",
      TRADICIONAL,
      `
{Verso 1}
[G]Vem, Espírito [C]Santo, vem,
[G]vem nos in[Em]flamar a[D]mor;
[G]vem, ó luz do [C]alto bem,
[G]vem em [D]nós ha[G]bitar.

{Verso 2}
[G]Vem, consola[C]dor e guia,
[G]vem a[Em]quietar o [D]cor;
[G]vem, na tris[C]teza e na do[G]r,
[G]vem em [D]nós ha[G]bitar.`
    ),
    H(
      "p-fogodeamor",
      "Fogo de Amor",
      "Hino tradicional",
      "Espírito Santo",
      "C",
      TRADICIONAL,
      `
[C]Fogo de amor, [F]vem do [C]céu,
[C]vem, ó [G]Deus, com teu [C]fogo;
[C]queima o mal, [F]acende o [C]bem,
[C]vem em [G]mim, ó [C]Deus.

{Refrão}
[F]Fogo, fogo de a[C]mor,
[F]vem queimar o meu [C]cor;
[G]vem, Espírito, [C]vem,
[F]vem em [C]mim, a[C]mém.`
    ),
    H(
      "p-bompastor",
      "Jesus, o Bom Pastor",
      "Hino tradicional",
      "Adoração",
      "C",
      TRADICIONAL,
      `
[C]Jesus, o [F]Bom Pas[C]tor,
[C]que [G]dá a vida por [C]nós,
[C]nos [F]guia com a[C]mor,
[C]ao [G]céu nos guia a[C]lgum dia.

{Refrão}
[C]Ouve a [F]sua [C]voz,
[C]ovelha [G]do seu a[C]mor;
[C]segue-o [F]com a[C]mor,
[C]que ele [G]é o teu salva[C]dor.`
    ),
    H(
      "p-cordeiro",
      "Cordeiro de Deus",
      "Liturgia (Agnus Dei)",
      "Santa Ceia",
      "G",
      TRADICIONAL,
      `
[G]Cordeiro de [C]Deus,
[G]que ti[D]ras o pe[G]cado do mun[C]do,
[G]tem pi[D]e de [G]nós.
[G]Cordeiro de [C]Deus,
[G]que ti[D]ras o pe[G]cado do mun[C]do,
[G]dá-nos a [D]paz, Se[G]nhor.`
    ),
    H(
      "p-mesa",
      "À Mesa do Senhor",
      "Hino tradicional",
      "Santa Ceia",
      "C",
      TRADICIONAL,
      `
[C]À mesa do Se[F]nhor,
[C]nos reunimos em a[G]mor;
[C]o pão e o [F]vinho nos [C]dão
[C]Cristo, o [G]nosso salva[C]dor.

{Refrão}
[C]Vem, ó [F]Cordeiro de [C]Deus,
[C]dá-nos a [G]paz do teu [C]amor;
[C]contigo [F]sempre em co[C]munhão,
[C]vivemos [G]já, Se[C]nhor.`
    ),
    H(
      "p-louvai",
      "Louvai ao Senhor",
      "Hino tradicional (Ps. 150)",
      "Adoração",
      "C",
      TRADICIONAL,
      `
[C]Louvai ao [F]Senhor, ó [C]terra,
[C]louvai o [G]Deus de a[C]mor;
[C]com harpa e [F]com can[C]to,
[C]louvai o [G]nosso salva[C]dor.

{Refrão}
[C]Ale[F]luia, a[C]lelu[G]ia,
[C]louvai o [F]Senhor, ó [C]terra;
[C]Ale[F]luia, a[C]lelu[G]ia,
[C]louvai o [G]nosso salva[C]dor.`
    ),
    H(
      "p-guia",
      "Guia-me, Ó Deus",
      "Hino tradicional",
      "Oração e confiança",
      "G",
      TRADICIONAL,
      `
[G]Guia-me, ó [C]Deus, na [G]vida,
[G]por tua [Em]mão e [D]amor;
[G]que a minha [C]senda [G]seja
[G]sempre no [D]teu Se[G]nhor.

{Refrão}
[G]Guia-me, [C]guia-me,
[G]pela tua [D]palavra, ó [G]Deus;
[G]guia-me, [C]guia-me,
[G]até o [D]lar dos [G]céus.`
    ),
    H(
      "p-quandovem",
      "Quando a Glória Se Mostrar",
      "Hino tradicional",
      "Celebração",
      "G",
      TRADICIONAL,
      `
[G]Quando a glória [C]se mos[G]trar,
[G]e Jesus [Em]vier em [D]luz,
[G]nós cantare[G]mos [C]sem [G]parar
[G]ao nosso [D]Rei e Je[G]sus.

{Refrão}
[G]Aleluia, a[C]lelu[G]ia,
[G]Cristo [D]vem, sal[G]var os seus;
[G]ale[C]luia, a[G]leluia,
[G]glória [D]ao Cordeiro [G]deus.`
    ),

    /* ---------------- ainda mais hinos tradicionais (domínio público) ---------------- */
    H(
      "p-acristocoroar",
      "A Cristo Coroar",
      "Matthew Bridges (1851) · melodia Diademata",
      "Adoração",
      "G",
      TRADICIONAL,
      `
{Verso 1}
[G]A Cristo co[C]roar, lou[G]vor e ho[D]ra dar,
[G]ao Cordeiro [C]que na [G]cruz
[G]sua vida [D]foi dar [G]por nós;
[C]ao Rei da [G]glória, [D]ao Se[G]nhor,
[C]a Cristo co[D]roar, a[G]mém.

{Verso 2}
[G]A Cristo co[C]roar, o [G]Rei da [D]paz,
[G]que a [C]morte [G]venceu
[G]e a vida [D]nova nos [G]traz;
[C]ao Rei da [G]glória, [D]ao Se[G]nhor,
[C]a Cristo co[D]roar, a[G]mém.`
    ),
    H(
      "p-vindeadoremos",
      "Vinde, Adoremos",
      "Adeste Fideles (séc. XVIII)",
      "Natal",
      "G",
      TRADICIONAL,
      `
[G]Vinde, adoremos [C]o Se[G]nhor,
[G]o Rei que [D]nasce em Belém;
[G]vinde, adoremos [C]com a[G]mor,
[G]glória nas [D]alturas, a[G]mém.

{Refrão}
[C]Vinde, vinde, [G]adoremos
[D]o Cordeiro [G]de Deus;
[C]vinde, vinde, [G]adoremos
[D]o Salvador dos [G]seus.`
    ),
    H(
      "p-benditoseja",
      "Bendito Seja o Nome",
      "Hino tradicional",
      "Adoração",
      "C",
      TRADICIONAL,
      `
[C]Bendito seja o [F]nome do Se[C]nhor,
[C]bendito seja [G]sempre, sem [C]par;
[C]na alegria e [F]na dor, na [C]provação,
[C]bendito seja [G]o nome do Se[C]nhor.

{Refrão}
[F]Bendito, bendito [C]seja,
[F]bendito o nome do Se[C]nhor;
[G]hoje e sem[C]pre, em todo [F]lugar,
[C]bendito seja [G]o nome do Se[C]nhor.`
    ),
    H(
      "p-aigreja",
      "A Igreja, Fundamento",
      "Samuel Stone (1865)",
      "Adoração",
      "G",
      TRADICIONAL,
      `
[G]A igreja é o fun[C]damento
[G]da verdade e do a[D]mor;
[G]fundada em [C]Cristo, o [G]Rei,
[G]da graça o [D]Salva[G]dor.

{Refrão}
[G]Ó igreja, [C]casa de [G]Deus,
[G]coluna da [D]verdade;
[G]firme em [C]Cristo, [G]nosso bem,
[G]por toda [D]a eter[G]nidade.`
    ),
    H(
      "p-vigiai",
      "Vigiai, o Dia Vem",
      "Hino tradicional",
      "Celebração",
      "G",
      TRADICIONAL,
      `
[G]Vigiai, que o [C]dia vem,
[G]Cristo [D]voltá[G]rá;
[G]as nações o [C]verão,
[G]e a [D]terra o louva[G]rá.

{Refrão}
[G]Vigiai, [C]vigiai,
[G]o Senhor [D]vem che[G]gar;
[G]vigiai, [C]vigiai,
[G]e a [D]Deus ado[G]rar.`
    ),
    H(
      "p-semear",
      "Semear e Colher",
      "Hino tradicional",
      "Hinos",
      "G",
      TRADICIONAL,
      `
[G]Vamos, irmãos, [C]semear
[G]a boa [D]semente;
[G]o pão da [C]vida é [G]Deus,
[G]que [D]nos dá [G]sempre.

{Refrão}
[G]Semear e [C]colher,
[G]é o que [D]Deus nos [G]dá;
[G]quem semeia [C]com a[G]mor,
[G]colhe o [D]bem que [G]faz.`
    ),
    H(
      "p-cristoreivem",
      "Cristo, o Rei Virá",
      "Hino tradicional",
      "Celebração",
      "C",
      TRADICIONAL,
      `
[C]Cristo, o Rei, [F]virá,
[C]com glória e [G]poder;
[C]os seus [F]vivos [C]cham[G]ará,
[C]e os fará [G]viver.

{Refrão}
[C]Cristo, o Rei, [F]virá,
[C]glória e [G]paz nos [C]traz;
[C]vem, Se[C]nhor, [F]vem,
[C]vem com [G]tua [C]paz.`
    ),
    H(
      "p-vememanuel",
      "Ó Vem, Emanuel",
      "Veni Emmanuel (tradicional)",
      "Natal",
      "G",
      TRADICIONAL,
      `
[G]Ó vem, E[C]manuel,
[G]resgata [D]teu povo;
[G]que geme e [C]chora
[G]no [D]exílio [G]próprio;
[C]vem, ó [G]vem, [D]E[G]manuel,
[C]vem nos sal[D]var, Se[G]nhor.`
    ),
    H(
      "p-paznaterra",
      "Paz na Terra",
      "Hino tradicional",
      "Natal",
      "C",
      TRADICIONAL,
      `
[C]Paz na terra [F]aos homens,
[C]glória a [G]Deus nos [C]céus;
[C]nasceu o [F]Salvador,
[C]o Cordeiro [G]de [C]Deus.

{Refrão}
[C]Glória, [F]glória,
[C]cantai ao [G]Senhor;
[C]paz na [F]terra,
[C]glória [G]ao Salva[C]dor.`
    ),
    H(
      "p-aonosso",
      "Ao Nosso Deus",
      "Hino tradicional",
      "Adoração",
      "G",
      TRADICIONAL,
      `
[G]Ao nosso [C]Deus, lou[G]vor,
[G]ao [D]Rei da [G]glória;
[G]ao Pai e [C]Filho, [G]honra,
[G]ao [D]Espírito, [G]memória;
[C]ao Deus [G]trino, [D]lou[G]vor,
[C]hoje e [D]sempre, a[G]mém.`
    ),

    /* ---------------- mais hinos em domínio público ---------------- */
    H(
      "p-vindecristaos",
      "Vinde, Cristãos, a Cantar",
      "J. P. index (1877) · melodia Kent",
      "Adoração",
      "G",
      TRADICIONAL,
      `
[G]Vinde, cristãos, [C]a can[G]tar,
[G]ao Rei que [D]vem nos sal[G]var;
[G]cantai com [C]júbilo e [G]amor,
[G]glória ao [D]nosso Salva[G]dor.

{Refrão}
[C]Cantai, cantai, [G]com ardor,
[D]ao Cordeiro [G]de amor;
[C]cantai, cantai, [G]sem cessar,
[D]glória ao [G]Rei dos reis.`
    ),
    H(
      "p-odeuspovo",
      "Ó Povo de Deus",
      "Hino tradicional",
      "Adoração",
      "C",
      TRADICIONAL,
      `
[C]Ó povo de [F]Deus, can[C]tai,
[C]ao Senhor lou[G]vai com a[C]mor;
[C]as suas [F]obras con[C]tai,
[C]bendizei o [G]Salva[C]dor.

{Refrão}
[C]Ó povo de [F]Deus, can[C]tai,
[C]glória ao [G]Rei dos reis;
[C]Ó povo de [F]Deus, lou[C]vai,
[C]ao nosso [G]Salva[C]dor.`
    ),
    H(
      "p-firmesnafe",
      "Firmes na Fé",
      "Hino tradicional",
      "Consagração",
      "G",
      TRADICIONAL,
      `
[G]Firmes na [C]fé, ir[G]mãos,
[G]o [D]Deus de [G]amor;
[G]firmes na [C]graça e [G]paz,
[G]no [D]nosso Salva[G]dor.

{Refrão}
[G]Firmes, firmes [C]na fé,
[G]o [D]Senhor nos [G]guia;
[G]firmes, firmes [C]na fé,
[G]com [D]Cristo em [G]todo dia.`
    ),
    H(
      "p-searabranca",
      "A Seara Branca",
      "Hino tradicional",
      "Hinos",
      "G",
      TRADICIONAL,
      `
[G]A seara [C]branca [G]está,
[G]mas os [D]obreiros [G]são pou[G]cos;
[G]vamos, ir[C]mãos, tra[G]balhar,
[G]ceifar os [D]frutos [G]bens.

{Refrão}
[G]Ceife, ceife, [C]sem pa[G]rar,
[G]o [D]campo do Se[G]nhor;
[G]ceife, ceife, [C]com a[G]mor,
[G]e [D]traz ao Salva[G]dor.`
    ),
    H(
      "p-vemcriacao",
      "Vem, Criação, Louvar",
      "Hino tradicional",
      "Adoração",
      "C",
      TRADICIONAL,
      `
[C]Vem, criação, [F]louvar
[C]ao Deus, o [G]Cri[C]ador;
[C]o céu, a [F]terra e o [C]mar,
[C]cantai ao [G]Sen[C]hor.

{Refrão}
[C]Louvai, lou[F]vai,
[C]ao Deus de [G]amor;
[C]louvai, lou[F]vai,
[C]ao [G]nosso Salva[C]dor.`
    ),
    H(
      "p-aodeusamor",
      "Ao Deus de Amor",
      "Hino tradicional",
      "Adoração",
      "G",
      TRADICIONAL,
      `
[G]Ao Deus de [C]amor can[G]tamos,
[G]ao Pai, ao [D]Filho e ao [G]Espírito;
[G]ao Deus [C]trino ado[G]ramos,
[G]por seu [D]amor e [G]poder.

{Refrão}
[G]Glória ao [C]Deus de [G]amor,
[D]glória ao Sal[G]dor;
[G]glória ao [C]Espírito [G]Santo,
[G]hoje e [D]sempre, Se[G]nhor.`
    ),
    H(
      "p-cristogoverna",
      "Cristo Governa",
      "Hino tradicional",
      "Celebração",
      "C",
      TRADICIONAL,
      `
[C]Cristo gover[C]na,
[F]o Rei dos [C]reis;
[C]seu reino é [F]eterno,
[C]glória e [G]paz;
[C]os povos o [F]louvam,
[C]a terra [G]e o mar;
[C]ao Rei da [F]glória
[C]vamos ado[G]rar.

{Refrão}
[C]Cristo gover[C]na,
[F]glória ao Se[C]nhor;
[C]Cristo gover[C]na,
[C]o Salva[G]dor.`
    ),
    H(
      "p-lovorei",
      "Louvai o Rei dos Reis",
      "Hino tradicional",
      "Celebração",
      "G",
      TRADICIONAL,
      `
[G]Louvai o [C]Rei dos [G]reis,
[G]o [D]Deus de [G]amor;
[G]cantai com [C]júbilo
[G]ao [D]Salva[G]dor.

{Refrão}
[G]Louvai, lou[C]vai,
[G]ao [D]Rei dos reis;
[G]louvai, lou[C]vai,
[G]ao [D]nosso Salva[G]dor.`
    ),
    H(
      "p-santoamor",
      "Santo Amor de Deus",
      "Hino tradicional",
      "Adoração",
      "D",
      TRADICIONAL,
      `
[D]Santo amor [G]de Deus,
[D]que [A]tudo [D]pode;
[D]santo amor [G]de Deus,
[D]que [A]nos salva;
[D]glória e ho[G]ra,
[D]louvor [A]e poder,
[D]ao santo a[G]mor,
[D]ao [A]nosso [D]Deus.`
    ),
    H(
      "p-alegria",
      "Há Alegria no Senhor",
      "Hino tradicional",
      "Celebração",
      "C",
      TRADICIONAL,
      `
[C]Há alegria [F]no Se[C]nhor,
[C]a [G]alegria [C]do viver;
[C]há alegria [F]no Se[C]nhor,
[C]que [G]vem nos sal[C]var.

{Refrão}
[C]Aleluia, [F]cantai,
[C]ao [G]Deus de a[C]mor;
[C]aleluia, [F]cantai,
[C]ao [G]nosso Salva[C]dor.`
    )
  ];

  return { HINARIO: HINARIO };
});
