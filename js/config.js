/* ==========================================================================
   config.js — AJUSTES E TEXTOS DO APP
   Este é o arquivo para mexer primeiro. Aqui não tem lógica complicada:
   só listas e textos. Salve, recarregue a página (F5) e veja o resultado.
   Dica: se algo parar de funcionar, confira vírgulas e aspas.
   ========================================================================== */

/* Fundos da TV (aparecem no menu "Fundo" do topo).
   A chave (à esquerda) precisa ter um visual correspondente em js/palco.js
   (procure por  data-theme=NOME ). "vinho" é o visual padrão do palco. */
const TEMAS = {
  grafite: "Grafite",
  vinho: "Vinho",
  oliva: "Oliveira",
  linho: "Linho (claro)",
  contraste: "Alto contraste",
  criancas: "Crianças (colorido)"
};
const TEMA_PADRAO = "grafite";

/* Versão da Bíblia usada em cultos novos (código do getbible.net). */
const VERSAO_PADRAO = "livre";

/* Momentos que um culto novo já traz: [nome, subtítulo da capa]. */
const MOMENTOS_PADRAO = [
  ["Oração de abertura", "Entregamos este momento a Deus"],
  ["Louvor", "Cantemos juntos"],
  ["Leitura do texto principal", ""],
  ["Oração", "Pedidos e agradecimentos da família"],
  ["Exposição do texto", ""],
  ["Palavra para a família", "Aplicação para a semana"],
  ["Oração final e bênção", ""]
];

/* Repertório: false = só músicas gospel (Cifras Gospel, as suas e as do catálogo);
   true = também os hinários (hinos clássicos, salmos e Cantor Cristão). */
const MOSTRAR_HINARIOS = false;

/* Nomes dos tipos de item do roteiro. */
const TIPOS = { biblia: "Bíblia", cancao: "Cântico", expo: "Slide", texto: "Texto", mapa: "Mapa do versículo" };

/* Quantos caracteres de texto bíblico cabem num slide antes de quebrar em outro. */
const TEXTO_MAX_POR_SLIDE = 320;

/* Lembrar de salvar um arquivo de backup depois de quantos dias. */
const DIAS_LEMBRETE_BACKUP = 7;

/* Falas de Jesus (aba "Jesus"): [título, referência]. */
const JESUS = [
  ["Eu sou o pão da vida", "João 6:35"],
  ["Eu sou a luz do mundo", "João 8:12"],
  ["Eu sou o bom pastor", "João 10:11"],
  ["Eu sou a ressurreição e a vida", "João 11:25"],
  ["Eu sou o caminho, a verdade e a vida", "João 14:6"],
  ["Eu sou a videira", "João 15:5"],
  ["Vinde a mim", "Mateus 11:28-30"],
  ["Buscai primeiro o Reino", "Mateus 6:33"],
  ["O grande mandamento", "Mateus 22:37-39"],
  ["Amai-vos uns aos outros", "João 13:34-35"],
  ["Deixo-vos a paz", "João 14:27"],
  ["Tende bom ânimo", "João 16:33"],
  ["Pedi e dar-se-vos-á", "Mateus 7:7"],
  ["Ide e fazei discípulos", "Mateus 28:19-20"],
  ["As bem-aventuranças", "Mateus 5:3-10"],
  ["A oração do Pai Nosso", "Mateus 6:9-13"],
  ["Deixai vir a mim as crianças", "Marcos 10:14"],
  ["Não se turbe o vosso coração", "João 14:1"]
];

/* Atalhos de teclado (funcionam no notebook e na janela da TV).
   Para cada ação, a lista de teclas. Nomes de teclas especiais:
   ArrowRight, ArrowLeft, ArrowUp, ArrowDown, PageUp, PageDown, Home, " " (espaço). */
const ATALHOS = {
  proximo: ["ArrowRight", "ArrowDown", "PageDown", " "],
  anterior: ["ArrowLeft", "ArrowUp", "PageUp"],
  primeiro: ["Home"],
  telaPreta: ["b", "B", "."],
  esmaecer: ["d", "D"],
  limparDestaques: ["x", "X"],
  apontador: ["p", "P"],
  cifrasNaTV: ["c", "C"],
  letraMaior: ["+", "="],
  letraMenor: ["-"],
  telaUnica: ["f", "F"]
  /* Esc sempre fecha o versículo em destaque ou a tela única. */
};

/* Culto de exemplo (botão "Carregar exemplo" e primeira abertura do app). */
function sampleCulto() {
  const c = blankCulto();
  c.tema = "O Senhor é o meu pastor";
  const s = c.secoes;
  s[0].itens = [
    {
      tipo: "texto",
      titulo: "Boas-vindas",
      corpo: "Que bom estarmos juntos!\nVamos guardar os celulares e respirar fundo.\nNesta casa, Deus é bem-vindo."
    },
    {
      tipo: "texto",
      titulo: "Oração de abertura",
      corpo: "Agradecer pelo dia e pela família\nPedir que Deus fale conosco hoje\nEntregar as preocupações da semana"
    }
  ];
  s[1].itens = [songItem(SAMPLE)];
  s[2].desc = "Salmo 23";
  s[2].itens = [{ tipo: "biblia", ref: "Salmos 23", ver: "livre" }];
  s[3].itens = [{ tipo: "texto", titulo: "Pedidos da família", corpo: "Agradecer por: \nPedir por: \nInterceder por: " }];
  s[4].desc = "O que o Salmo 23 nos ensina";
  s[4].itens = [
    {
      tipo: "expo",
      titulo: "“O Senhor é o meu pastor” (v.1)",
      topicos: "Um pastor conhece cada ovelha pelo nome\nEle guia, alimenta e protege\nNão é um pastor qualquer: é o meu pastor",
      refs: [{ ref: "João 10:11", j: true }, { ref: "João 10:14", j: true }, { ref: "Isaías 40:11" }]
    },
    {
      tipo: "expo",
      titulo: "Nada me faltará (v.1-3)",
      topicos: "Descanso: pastos verdejantes\nRefrigério: águas tranquilas\nDireção: veredas da justiça",
      refs: [{ ref: "Mateus 11:28", j: true }, { ref: "Mateus 6:33", j: true }, { ref: "Filipenses 4:19" }]
    },
    {
      tipo: "expo",
      titulo: "O vale da sombra da morte (v.4)",
      topicos: "Deus não promete ausência de vales\nEle promete presença no vale\nVara e cajado: correção e cuidado",
      refs: [{ ref: "João 16:33", j: true }, { ref: "Mateus 28:20", j: true }, { ref: "Isaías 41:10" }]
    },
    {
      tipo: "expo",
      titulo: "A mesa e a casa do Senhor (v.5-6)",
      topicos: "Mesa preparada mesmo diante das lutas\nBondade e misericórdia nos seguem\nO destino final: a casa do Pai",
      refs: [{ ref: "João 14:2-3", j: true }, { ref: "Salmos 27:4" }]
    }
  ];
  s[5].itens = [
    {
      tipo: "texto",
      titulo: "Para conversar",
      corpo:
        "Em que área você precisa ser guiado por Deus esta semana?\nQual “vale” nossa família já atravessou com Deus?\nComo podemos cuidar uns dos outros como o Pastor cuida de nós?"
    }
  ];
  s[6].itens = [{ tipo: "biblia", ref: "Números 6:24-26", ver: "livre" }];
  return c;
}
