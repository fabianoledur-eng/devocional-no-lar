/* ==========================================================================
   devocionais.js — 52 DEVOCIONAIS EM FAMÍLIA (UM POR SEMANA)
   Seguem o Breve Catecismo de Westminster (padrão da Igreja Presbiteriana),
   do começo ao fim, e viram um culto completo no modelo reformado:
   chamada à adoração → cântico → leitura → catecismo → exposição →
   aplicação para a família → oração e bênção.
   Linguagem pensada para crianças de 7 e 11 anos.

   Campos de cada semana:
     pergunta/resposta  catecismo (resposta tradicional, um pouco resumida)
     simples            a mesma resposta para os pequenos
     chamada, leitura, versiculo   referências bíblicas
     canticos           ids de js/hinario.js (ou biblioteca.js)
     pontos             [título do slide, [tópicos], "referências; J: fala de Jesus"]
     conversa, desafio, oracao     aplicação para a semana
   ========================================================================== */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.DL = Object.assign(root.DL || {}, api);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEVOCIONAIS = [
    {
      n: 1,
      titulo: "Para que fomos criados?",
      q: "1",
      pergunta: "Qual é o fim principal do homem?",
      resposta: "O fim principal do homem é glorificar a Deus e alegrar-se nele para sempre.",
      simples: "Deus me fez para mostrar como ele é maravilhoso e para ser feliz com ele para sempre.",
      chamada: "Salmos 100:1-3",
      leitura: "Salmos 73:23-28",
      versiculo: "1 Coríntios 10:31",
      canticos: ["sl-100", "inf-quemmefez"],
      pontos: [
        [
          "Glorificar a Deus",
          [
            "Glorificar é mostrar a todos como Deus é grande",
            "Fazemos isso estudando, brincando e trabalhando",
            "Nada é pequeno demais para ser feito para Deus"
          ],
          "1 Coríntios 10:31; J: Mateus 5:16; Isaías 43:7"
        ],
        [
          "Alegrar-se em Deus",
          [
            "Em Deus está a maior alegria que existe",
            "Celular, jogos e presentes não enchem o coração",
            "A alegria com Deus dura para sempre"
          ],
          "Salmos 16:11; J: João 10:10; Salmos 73:25-26"
        ]
      ],
      conversa: [
        "O que você fez hoje que pode ser feito para a glória de Deus?",
        "Por que as coisas que a gente ganha param de alegrar depois de um tempo?",
        "Como nossa família pode mostrar a glória de Deus para os vizinhos?"
      ],
      desafio: "Antes de cada atividade (escola, jogo, tarefa), dizer baixinho: “Para a glória de Deus”.",
      oracao: [
        "Agradecer porque Deus nos criou",
        "Pedir alegria em Deus acima das coisas",
        "Pedir ajuda para fazer tudo para a glória dele"
      ]
    },
    {
      n: 2,
      titulo: "A Bíblia é a Palavra de Deus",
      q: "2–3",
      pergunta: "Que regra Deus nos deu para nos dirigir? O que as Escrituras principalmente ensinam?",
      resposta:
        "A Palavra de Deus, que está nas Escrituras do Antigo e do Novo Testamento, é a única regra para nos dirigir em como glorificá-lo e alegrar-nos nele. Elas ensinam principalmente o que devemos crer acerca de Deus e o dever que Deus requer de nós.",
      simples: "A Bíblia é a Palavra de Deus. Ela me ensina quem Deus é e como devo viver.",
      chamada: "Salmos 19:7-8",
      leitura: "2 Timóteo 3:14-17",
      versiculo: "Salmos 119:105",
      canticos: ["sl-119", "inf-biblia"],
      pontos: [
        [
          "Deus falou",
          ["A Bíblia foi soprada por Deus", "Deus usou pessoas, mas as palavras são dele", "Por isso ela nunca erra"],
          "2 Timóteo 3:16; 2 Pedro 1:21; J: João 17:17"
        ],
        [
          "Nossa única regra",
          [
            "Opiniões, vídeos e influenciadores mudam; a Palavra não",
            "Ela ensina o que crer e como viver",
            "Quem ouve e pratica constrói sobre a rocha"
          ],
          "J: Mateus 7:24; Salmos 119:9; Isaías 40:8"
        ]
      ],
      conversa: [
        "Qual é a sua história preferida da Bíblia?",
        "Como saber se algo que vemos na internet sobre Deus é verdade?",
        "Quando podemos ler a Bíblia juntos esta semana?"
      ],
      desafio: "Ler um capítulo do Evangelho de Marcos por dia, em família ou cada um no seu tempo.",
      oracao: ["Agradecer por termos a Bíblia na nossa língua", "Pedir amor pela Palavra", "Orar pelos povos que ainda não têm a Bíblia"]
    },
    {
      n: 3,
      titulo: "Quem é Deus?",
      q: "4",
      pergunta: "Quem é Deus?",
      resposta: "Deus é espírito, infinito, eterno e imutável em seu ser, sabedoria, poder, santidade, justiça, bondade e verdade.",
      simples: "Deus é espírito e não tem corpo. Ele sempre existiu, nunca muda, sabe tudo, pode tudo e é santo, justo, bom e verdadeiro.",
      chamada: "Salmos 145:3",
      leitura: "Isaías 40:25-31",
      versiculo: "Salmos 90:2",
      canticos: ["p-santo", "sl-145"],
      pontos: [
        [
          "Deus é diferente de tudo",
          [
            "Deus é espírito: não o vemos, mas ele está em todo lugar",
            "Ele sempre existiu e nunca vai acabar",
            "Ele nunca muda de ideia sobre o que é bom"
          ],
          "J: João 4:24; Salmos 90:2; Tiago 1:17"
        ],
        [
          "Grande e bom ao mesmo tempo",
          [
            "Ele sabe tudo, até o que pensamos",
            "Ele pode tudo: nada é difícil para ele",
            "E usa esse poder com bondade, justiça e verdade"
          ],
          "Salmos 139:1-4; Jeremias 32:17; Salmos 145:9"
        ]
      ],
      conversa: [
        "Se Deus sabe tudo, ele sabe quando você está triste. Como isso ajuda?",
        "As pessoas mudam de opinião; Deus não. Por que isso é bom?",
        "Qual dessas qualidades de Deus mais impressiona você?"
      ],
      desafio: "Cada noite, cada um diz uma coisa que aprendeu sobre como Deus é.",
      oracao: ["Adorar a Deus por quem ele é", "Confessar quando esquecemos que ele vê tudo", "Confiar a ele as coisas difíceis"]
    },
    {
      n: 4,
      titulo: "Um só Deus em três pessoas",
      q: "5–6",
      pergunta: "Há mais de um Deus? Quantas pessoas há na Divindade?",
      resposta:
        "Há só um Deus, o Deus vivo e verdadeiro. Há três pessoas na Divindade: o Pai, o Filho e o Espírito Santo; e estas três são um só Deus, da mesma substância, iguais em poder e glória.",
      simples: "Há um só Deus, que existe em três pessoas: o Pai, o Filho e o Espírito Santo.",
      chamada: "Deuteronômio 6:4-5",
      leitura: "Mateus 3:13-17",
      versiculo: "Mateus 28:19",
      canticos: ["p-gloria", "p-doxologia"],
      pontos: [
        [
          "Um só Deus",
          ["Não existem muitos deuses", "Ídolos são coisas que as pessoas inventam", "Só o Deus da Bíblia é vivo e verdadeiro"],
          "Deuteronômio 6:4; Isaías 45:5; J: João 17:3"
        ],
        [
          "Três pessoas, um Deus",
          [
            "No batismo de Jesus vemos os três: o Pai fala, o Filho é batizado, o Espírito desce",
            "Os três são igualmente Deus",
            "É um mistério para adorar, não para entender tudo"
          ],
          "Mateus 3:16-17; J: Mateus 28:19; Efésios 2:18"
        ]
      ],
      conversa: [
        "O que o Pai, o Filho e o Espírito fizeram para nos salvar?",
        "Por que é bom que Deus seja maior do que conseguimos entender?",
        "Como nossa família pode viver unida em amor?"
      ],
      desafio: "Aprender de cor a Doxologia e cantá-la antes das refeições.",
      oracao: [
        "Agradecer ao Pai pelo seu amor",
        "Agradecer ao Filho pela salvação",
        "Pedir que o Espírito Santo nos ajude a viver para Deus"
      ]
    },
    {
      n: 5,
      titulo: "Deus tem um plano",
      q: "7–8",
      pergunta: "O que são os decretos de Deus? Como Deus executa os seus decretos?",
      resposta:
        "Os decretos de Deus são o seu eterno propósito, segundo o conselho da sua vontade, pelo qual, para a sua própria glória, ele preordenou tudo o que acontece. Deus executa os seus decretos nas obras da criação e da providência.",
      simples: "Deus tem um plano para tudo, e é ele quem faz o plano acontecer.",
      chamada: "Salmos 33:10-11",
      leitura: "Gênesis 50:15-21",
      versiculo: "Romanos 8:28",
      canticos: ["p-firme", "sl-121"],
      pontos: [
        [
          "Nada acontece por acaso",
          ["Deus planejou tudo antes de criar o mundo", "O plano dele é sábio e bom", "Nem um passarinho cai sem o Pai saber"],
          "Efésios 1:11; J: Mateus 10:29-31; Provérbios 16:9"
        ],
        [
          "José: o mal virou bem",
          ["Os irmãos de José fizeram o mal", "Deus usou aquilo para salvar muitas vidas", "Quando não entendemos, podemos confiar"],
          "Gênesis 50:20; Romanos 8:28; Isaías 55:8-9"
        ]
      ],
      conversa: [
        "Lembra de algo ruim que depois Deus transformou em algo bom?",
        "Por que é melhor Deus estar no controle do que nós?",
        "O que está nos preocupando agora que podemos entregar ao plano de Deus?"
      ],
      desafio: "Cada um escreve uma preocupação num papel; colar na geladeira com Romanos 8:28 e orar por elas a semana toda.",
      oracao: ["Agradecer porque Deus está no controle", "Entregar nossas preocupações", "Pedir confiança quando não entendemos"]
    },
    {
      n: 6,
      titulo: "Deus criou todas as coisas",
      q: "9",
      pergunta: "Qual é a obra da criação?",
      resposta:
        "A obra da criação é aquela pela qual Deus fez todas as coisas do nada, pela palavra do seu poder, no espaço de seis dias, e tudo muito bom.",
      simples: "Deus fez tudo do nada, só com a sua palavra, e tudo era muito bom.",
      chamada: "Salmos 8:1",
      leitura: "Gênesis 1:1-19",
      versiculo: "Gênesis 1:1",
      canticos: ["sl-8", "inf-criacao"],
      pontos: [
        [
          "Do nada, pela palavra",
          [
            "Nós fazemos coisas com materiais; Deus fez sem nada",
            "Ele falou e tudo passou a existir",
            "O universo inteiro mostra o seu poder"
          ],
          "Hebreus 11:3; Salmos 33:6-9; João 1:3"
        ],
        [
          "Tudo muito bom",
          [
            "Deus fez a criação com beleza e ordem",
            "Cuidar da natureza é obedecer ao Criador",
            "A criação nos leva a adorar o Criador, e não a criação"
          ],
          "Gênesis 1:31; Romanos 1:20; J: Mateus 6:26"
        ]
      ],
      conversa: [
        "Qual é a coisa mais bonita que Deus criou, para você?",
        "Muita gente diz que tudo surgiu por acaso. O que a Bíblia diz?",
        "Como podemos cuidar melhor da criação em casa?"
      ],
      desafio: "Fazer um passeio (praça, quintal ou janela) e cada um achar 5 coisas que mostram a criatividade de Deus.",
      oracao: ["Louvar a Deus pela criação", "Agradecer pela comida, pela água e pelo ar", "Pedir sabedoria para cuidar do que ele fez"]
    },
    {
      n: 7,
      titulo: "Feitos à imagem de Deus",
      q: "10",
      pergunta: "Como Deus criou o homem?",
      resposta:
        "Deus criou o homem, macho e fêmea, conforme a sua própria imagem, em conhecimento, retidão e santidade, com domínio sobre as criaturas.",
      simples: "Deus fez o homem e a mulher parecidos com ele, para conhecê-lo, serem bons e cuidarem do mundo.",
      chamada: "Salmos 139:13-14",
      leitura: "Gênesis 1:26-31",
      versiculo: "Salmos 139:14",
      canticos: ["sl-139", "inf-quemmefez"],
      pontos: [
        [
          "Parecidos com Deus",
          [
            "Podemos pensar, amar, criar e escolher",
            "Fomos feitos para conhecer a Deus",
            "Toda pessoa tem valor, de qualquer cor, idade ou jeito"
          ],
          "Gênesis 1:27; Tiago 3:9; Salmos 8:4-5"
        ],
        [
          "Um valor que não vem de curtidas",
          [
            "Seu valor não depende de notas, roupas ou seguidores",
            "Deus formou você com cuidado especial",
            "Por isso tratamos todos com respeito, também na escola"
          ],
          "Salmos 139:13-16; J: Mateus 10:31; 1 Samuel 16:7"
        ]
      ],
      conversa: [
        "O que faz as pessoas serem diferentes dos animais?",
        "Você já se sentiu sem valor por se comparar com alguém? O que Deus diz sobre você?",
        "Como tratar um colega que é zoado na escola?"
      ],
      desafio: "Elogiar sinceramente cada pessoa da família uma vez por dia; na escola, ser amigo de quem está sozinho.",
      oracao: [
        "Agradecer porque Deus nos fez com cuidado",
        "Pedir perdão quando desprezamos alguém",
        "Orar por colegas que se sentem sozinhos"
      ]
    },
    {
      n: 8,
      titulo: "Deus cuida de tudo",
      q: "11",
      pergunta: "Quais são as obras da providência de Deus?",
      resposta:
        "As obras da providência de Deus são a sua maneira santíssima, sábia e poderosa de preservar e governar todas as suas criaturas e todas as ações delas.",
      simples: "Deus cuida de tudo o que criou e governa tudo, a toda hora.",
      chamada: "Salmos 121:1-2",
      leitura: "Mateus 6:25-34",
      versiculo: "1 Pedro 5:7",
      canticos: ["sl-23", "p-cuidara"],
      pontos: [
        [
          "Deus sustenta tudo",
          ["O sol nasce porque Deus manda", "Ele alimenta os pássaros e veste os lírios", "Nada escapa do cuidado dele"],
          "J: Mateus 6:26; Hebreus 1:3; Salmos 104:27-28"
        ],
        [
          "Por isso não precisamos viver ansiosos",
          [
            "Preocupação não acrescenta nem um minuto à vida",
            "Podemos entregar tudo a Deus em oração",
            "Buscamos primeiro o Reino, e ele cuida do resto"
          ],
          "J: Mateus 6:33; Filipenses 4:6-7; 1 Pedro 5:7"
        ]
      ],
      conversa: [
        "Com o que você fica preocupado?",
        "O que Jesus manda fazer com as preocupações?",
        "Como Deus cuidou da nossa família este ano?"
      ],
      desafio: "Montar um “pote das bênçãos”: cada dia, colocar um papel com um cuidado de Deus que percebemos.",
      oracao: ["Agradecer pelos cuidados de Deus", "Entregar as ansiedades de cada um", "Orar por quem está passando necessidade"]
    },
    {
      n: 9,
      titulo: "Obedecer é confiar",
      q: "12",
      pergunta: "Que ato especial de providência Deus exerceu para com o homem no estado em que ele foi criado?",
      resposta:
        "Quando Deus criou o homem, fez com ele um pacto de vida, com a condição de perfeita obediência, proibindo-lhe comer da árvore do conhecimento do bem e do mal, sob pena de morte.",
      simples: "Deus prometeu vida a Adão se ele obedecesse, e avisou que desobedecer traria a morte.",
      chamada: "Salmos 34:8",
      leitura: "Gênesis 2:7-17",
      versiculo: "João 14:15",
      canticos: ["sl-1", "inf-mandamentos"],
      pontos: [
        [
          "Um jardim cheio de presentes",
          ["Deus deu a Adão um lar, um trabalho e companhia", "Havia só uma proibição", "A regra era para o bem dele"],
          "Gênesis 2:15-17; Salmos 16:6; Deuteronômio 10:13"
        ],
        [
          "Obedecer é confiar",
          [
            "Obedecer é acreditar que Deus sabe o que é melhor",
            "Os limites dos pais também são proteção",
            "Jesus diz: quem me ama obedece"
          ],
          "J: João 14:15; Efésios 6:1-3; 1 João 5:3"
        ]
      ],
      conversa: [
        "Qual regra de casa você acha difícil? Por que ela existe?",
        "Por que confiar em Deus faz parte de obedecer?",
        "Pais: qual regra vocês podem explicar melhor aos filhos?"
      ],
      desafio: "Obedecer na primeira vez que for pedido, sem reclamar. E os pais explicam o porquê das regras.",
      oracao: ["Agradecer pelos presentes de Deus", "Pedir um coração obediente", "Pedir sabedoria para os pais"]
    },
    {
      n: 10,
      titulo: "A queda: o que é pecado",
      q: "13–15",
      pergunta: "Nossos primeiros pais continuaram no estado em que foram criados? O que é pecado?",
      resposta:
        "Nossos primeiros pais, sendo deixados à liberdade da sua própria vontade, caíram do estado em que foram criados, pecando contra Deus. Pecado é qualquer falta de conformidade com a lei de Deus, ou qualquer transgressão dessa lei.",
      simples: "Adão e Eva desobedeceram a Deus. Pecado é deixar de fazer o que Deus manda ou fazer o que ele proíbe.",
      chamada: "Salmos 130:3-4",
      leitura: "Gênesis 3:1-15",
      versiculo: "1 João 1:9",
      canticos: ["sl-51", "p-talqual"],
      pontos: [
        [
          "A mentira da serpente",
          ["A serpente fez Deus parecer mau", "Eva duvidou, olhou, desejou e pegou", "A tentação ainda funciona assim hoje"],
          "Gênesis 3:4-6; Tiago 1:14-15; J: João 8:44"
        ],
        [
          "Esconder ou confessar?",
          [
            "Depois do pecado vieram a vergonha e o esconderijo",
            "Deus foi procurar Adão: “Onde estás?”",
            "E já prometeu um Salvador que venceria a serpente"
          ],
          "Gênesis 3:8-9; Gênesis 3:15; 1 João 1:9"
        ]
      ],
      conversa: [
        "O que a gente sente depois que faz algo errado?",
        "Quais são as “serpentes” de hoje que fazem o errado parecer bom (vídeos, amigos, jogos)?",
        "Por que é melhor confessar do que esconder?"
      ],
      desafio: "Combinar em família: quem errar pode contar sem medo; quem ouvir responde “eu te perdoo”.",
      oracao: ["Confessar pecados a Deus", "Agradecer pela promessa do Salvador", "Pedir força contra a tentação"]
    },
    {
      n: 11,
      titulo: "O pecado está no coração",
      q: "16–18",
      pergunta: "Em que consiste a pecaminosidade do estado em que o homem caiu?",
      resposta:
        "Consiste na culpa do primeiro pecado de Adão, na falta da retidão original e na corrupção de toda a nossa natureza, juntamente com todos os pecados que dela procedem.",
      simples: "Por causa de Adão, todos nascemos com o coração inclinado ao pecado, e por isso pecamos.",
      chamada: "Salmos 51:1-2",
      leitura: "Romanos 5:12-19",
      versiculo: "Romanos 3:23",
      canticos: ["sl-32", "p-foinacruz"],
      pontos: [
        [
          "Um problema de coração",
          [
            "Pecado não é só o que fazemos, é o que somos por dentro",
            "Ninguém precisa ensinar uma criança a mentir",
            "Do coração saem os maus pensamentos"
          ],
          "J: Marcos 7:21-23; Salmos 51:5; Romanos 3:10-12"
        ],
        [
          "Todos precisamos de Jesus",
          ["Pais e filhos estão no mesmo barco", "Por um homem veio a morte; por outro, a vida", "Jesus é o novo Adão, que obedeceu"],
          "Romanos 3:23; Romanos 5:19; 1 Coríntios 15:22"
        ]
      ],
      conversa: [
        "Por que até as “pessoas boas” precisam de Jesus?",
        "Pais: contem, de forma adequada, uma luta que vocês têm contra o pecado.",
        "Como lembrar disso nos ajuda a não nos acharmos melhores que os outros?"
      ],
      desafio: "Quando alguém da família errar, lembrar: “eu também preciso de graça”. Sem apelidos nem julgamentos.",
      oracao: ["Reconhecer que precisamos de Jesus", "Agradecer por Jesus, o novo Adão", "Pedir um coração humilde"]
    },
    {
      n: 12,
      titulo: "Longe de casa",
      q: "19",
      pergunta: "Qual é a miséria do estado em que o homem caiu?",
      resposta:
        "Por sua queda, toda a humanidade perdeu a comunhão com Deus, está debaixo da sua ira e maldição, e assim sujeita a todas as misérias desta vida, à própria morte e às penas do inferno para sempre.",
      simples: "O pecado nos separou de Deus e trouxe tristeza, morte e castigo. Precisamos ser resgatados.",
      chamada: "Isaías 1:18",
      leitura: "Lucas 15:11-24",
      versiculo: "Romanos 6:23",
      canticos: ["p-talqual", "p-maisperto"],
      pontos: [
        [
          "Longe do pai",
          [
            "O filho mais novo quis viver sem o pai",
            "Terminou com fome, cuidando de porcos",
            "O pecado promete liberdade e entrega miséria"
          ],
          "J: Lucas 15:13-16; Isaías 59:2; Romanos 6:23"
        ],
        [
          "O Pai corre ao nosso encontro",
          ["O filho voltou arrependido", "O pai correu, abraçou e fez festa", "Deus recebe quem volta para ele"],
          "J: Lucas 15:20-24; Isaías 1:18; Efésios 2:4-5"
        ]
      ],
      conversa: [
        "Por que o filho achou que seria mais feliz longe do pai?",
        "Que tristezas que vemos no mundo vêm do pecado?",
        "O que o abraço do pai ensina sobre Deus?"
      ],
      desafio: "Encenar a parábola do filho pródigo em família (os filhos escolhem os papéis).",
      oracao: ["Agradecer porque Deus nos recebe", "Orar por alguém que está longe de Deus", "Pedir um coração que sempre volta para o Pai"]
    },
    {
      n: 13,
      titulo: "A promessa da graça",
      q: "20",
      pergunta: "Deus deixou toda a humanidade perecer no estado de pecado e miséria?",
      resposta:
        "Deus, unicamente pela sua boa vontade, escolheu desde toda a eternidade alguns para a vida eterna e fez com eles um pacto de graça, para os livrar do estado de pecado e miséria e os trazer a um estado de salvação por meio de um Redentor.",
      simples: "Por pura bondade, Deus prometeu salvar o seu povo por meio de um Salvador.",
      chamada: "Salmos 103:8",
      leitura: "Gênesis 15:1-6",
      versiculo: "Efésios 2:8-9",
      canticos: ["sl-103", "inf-graca"],
      pontos: [
        [
          "Graça: um presente que não merecemos",
          ["Não ganhamos a salvação sendo bonzinhos", "Deus escolheu amar por sua própria vontade", "Por isso ninguém pode se gabar"],
          "Efésios 2:8-9; Efésios 1:4-5; Tito 3:5"
        ],
        [
          "Deus promete e cumpre",
          [
            "Deus prometeu a Abraão uma família tão grande quanto as estrelas",
            "Abraão creu, e isso lhe foi contado como justiça",
            "Todas as promessas de Deus têm o “sim” em Jesus"
          ],
          "Gênesis 15:5-6; Gálatas 3:29; 2 Coríntios 1:20"
        ]
      ],
      conversa: [
        "Qual é a diferença entre um salário e um presente?",
        "Por que Deus nos ama se não merecemos?",
        "Que promessa de Deus você quer lembrar esta semana?"
      ],
      desafio: "Olhar as estrelas uma noite e contar as promessas de Deus para a família.",
      oracao: ["Agradecer pela graça", "Agradecer pelas promessas cumpridas", "Pedir fé como a de Abraão"]
    },
    {
      n: 14,
      titulo: "Jesus: Deus e homem",
      q: "21–22",
      pergunta: "Quem é o Redentor dos escolhidos de Deus?",
      resposta:
        "O único Redentor dos escolhidos de Deus é o Senhor Jesus Cristo, que, sendo o eterno Filho de Deus, se fez homem, e assim foi e continua a ser Deus e homem, em duas naturezas distintas e uma só pessoa, para sempre.",
      simples: "Jesus é o único Salvador. Ele é Deus e se tornou homem, para sempre.",
      chamada: "Isaías 9:6",
      leitura: "João 1:1-14",
      versiculo: "João 1:14",
      canticos: ["p-saudai", "p-noite"],
      pontos: [
        [
          "O Filho eterno",
          ["Jesus não começou a existir no Natal", "Ele é o Verbo, que estava com Deus e era Deus", "Tudo foi feito por meio dele"],
          "João 1:1-3; J: João 8:58; Colossenses 1:16-17"
        ],
        [
          "Ele se fez um de nós",
          [
            "Jesus teve fome e sono, chorou e foi criança",
            "Ele entende as nossas fraquezas",
            "Só alguém que é Deus e homem poderia nos salvar"
          ],
          "João 1:14; Hebreus 4:15; 1 Timóteo 2:5"
        ]
      ],
      conversa: [
        "Jesus já teve 7 anos e já teve 11. O que isso significa para você?",
        "Por que o Salvador precisava ser homem? E por que precisava ser Deus?",
        "Como Jesus entende quando estamos cansados ou tristes?"
      ],
      desafio: "Ler um trecho dos Evangelhos por dia e notar algo “humano” e algo “divino” que Jesus fez.",
      oracao: ["Adorar a Jesus, Deus conosco", "Agradecer porque ele nos entende", "Pedir para conhecê-lo melhor"]
    },
    {
      n: 15,
      titulo: "Jesus, nosso Profeta",
      q: "23–24",
      pergunta: "Como Cristo exerce o ofício de profeta?",
      resposta:
        "Cristo exerce o ofício de profeta revelando-nos, pela sua palavra e pelo seu Espírito, a vontade de Deus para a nossa salvação.",
      simples: "Jesus é o nosso Profeta: ele nos mostra quem Deus é e como podemos ser salvos.",
      chamada: "Salmos 95:6-7",
      leitura: "Mateus 17:1-8",
      versiculo: "Hebreus 1:1-2",
      canticos: ["p-firme", "inf-biblia"],
      pontos: [
        [
          "Deus falou pelo Filho",
          ["Antes, Deus falou pelos profetas", "Agora falou de forma completa por Jesus", "Quem vê Jesus vê o Pai"],
          "Hebreus 1:1-2; J: João 14:9; João 1:18"
        ],
        [
          "A ele ouvi",
          ["No monte, o Pai mandou ouvir Jesus", "Ouvimos Jesus quando lemos a Bíblia", "Ouvir de verdade é obedecer"],
          "Mateus 17:5; J: Lucas 11:28; Tiago 1:22"
        ]
      ],
      conversa: [
        "Que ensino de Jesus você lembra?",
        "Que vozes competem com a voz de Jesus no nosso dia (TV, redes, amigos)?",
        "Como podemos ouvir melhor a Jesus em casa?"
      ],
      desafio: "Cada um escolhe uma frase de Jesus para decorar e recitar no próximo culto.",
      oracao: ["Agradecer porque Jesus nos mostra o Pai", "Pedir ouvidos atentos", "Pedir coragem para obedecer"]
    },
    {
      n: 16,
      titulo: "Jesus, nosso Sacerdote",
      q: "25",
      pergunta: "Como Cristo exerce o ofício de sacerdote?",
      resposta:
        "Cristo exerce o ofício de sacerdote oferecendo-se a si mesmo, uma vez, em sacrifício, para satisfazer a justiça divina e reconciliar-nos com Deus, e intercedendo continuamente por nós.",
      simples: "Jesus é o nosso Sacerdote: ele se entregou na cruz no nosso lugar e ora por nós.",
      chamada: "Salmos 24:3-4",
      leitura: "Hebreus 4:14-16",
      versiculo: "Hebreus 7:25",
      canticos: ["p-foinacruz", "p-seguranca"],
      pontos: [
        [
          "O sacrifício perfeito",
          [
            "No Antigo Testamento, cordeiros eram oferecidos pelos pecados",
            "Eles apontavam para Jesus, o Cordeiro de Deus",
            "Jesus se ofereceu uma vez, e isso basta"
          ],
          "João 1:29; Hebreus 9:12; Isaías 53:5-6"
        ],
        [
          "Ele ora por nós agora",
          [
            "Jesus está no céu falando com o Pai a nosso favor",
            "Podemos chegar a Deus com confiança",
            "Nunca estamos sozinhos na luta contra o pecado"
          ],
          "Hebreus 4:15-16; Hebreus 7:25; J: Lucas 22:32"
        ]
      ],
      conversa: [
        "O que significa Jesus morrer “no meu lugar”?",
        "Como é saber que Jesus está orando por você?",
        "Que preocupação você quer levar a Deus com confiança?"
      ],
      desafio: "Orar uns pelos outros, pelo nome, todos os dias, como Jesus ora por nós.",
      oracao: ["Agradecer pelo sacrifício de Jesus", "Agradecer porque ele intercede por nós", "Orar uns pelos outros pelo nome"]
    },
    {
      n: 17,
      titulo: "Jesus, nosso Rei",
      q: "26",
      pergunta: "Como Cristo exerce o ofício de rei?",
      resposta:
        "Cristo exerce o ofício de rei sujeitando-nos a si mesmo, governando-nos e defendendo-nos, e restringindo e vencendo todos os seus e nossos inimigos.",
      simples: "Jesus é o nosso Rei: ele nos governa, nos protege e vence todos os inimigos.",
      chamada: "Salmos 24:7-10",
      leitura: "Mateus 21:1-11",
      versiculo: "Mateus 28:18",
      canticos: ["p-vencendo", "p-castelo"],
      pontos: [
        [
          "Um Rei diferente",
          ["Jesus entrou em Jerusalém montado num jumentinho", "Ele é Rei humilde e justo", "Seu reino começa no coração"],
          "Zacarias 9:9; Mateus 21:5; J: João 18:36"
        ],
        [
          "Ele governa e protege",
          ["Jesus tem toda a autoridade no céu e na terra", "Obedecer a ele é o melhor caminho", "Nenhum inimigo é maior que o nosso Rei"],
          "J: Mateus 28:18; Colossenses 1:13; 1 Coríntios 15:25"
        ]
      ],
      conversa: [
        "Se Jesus é Rei, quem manda no nosso tempo, no dinheiro e no celular?",
        "Do que você tem medo? Jesus é maior?",
        "Em que área da nossa casa Jesus precisa reinar mais?"
      ],
      desafio: "Fazer uma coroa de papel e escrever nela as áreas da vida que entregamos a Jesus.",
      oracao: ["Louvar a Jesus, o Rei", "Entregar a ele as áreas da nossa vida", "Pedir proteção contra o mal"]
    },
    {
      n: 18,
      titulo: "Jesus se humilhou por nós",
      q: "27",
      pergunta: "Em que consistiu a humilhação de Cristo?",
      resposta:
        "A humilhação de Cristo consistiu em ele nascer, e isso em condição humilde, em ser feito sujeito à lei, em sofrer as misérias desta vida, a ira de Deus e a maldita morte da cruz, em ser sepultado e permanecer debaixo do poder da morte por algum tempo.",
      simples: "Jesus se humilhou: nasceu pobre, obedeceu à lei, sofreu e morreu na cruz por nós.",
      chamada: "Isaías 53:4-5",
      leitura: "Filipenses 2:5-11",
      versiculo: "Marcos 10:45",
      canticos: ["p-foinacruz", "inf-graca"],
      pontos: [
        [
          "Do trono à manjedoura e à cruz",
          ["Jesus era rico e se fez pobre", "Nasceu num estábulo e viveu como servo", "Morreu a morte mais vergonhosa, por amor"],
          "Filipenses 2:6-8; 2 Coríntios 8:9; Isaías 53:3"
        ],
        [
          "Ter a mesma atitude",
          [
            "Jesus veio para servir, não para ser servido",
            "Humildade é pensar mais nos outros",
            "Em casa: lavar a louça, ceder a vez, ajudar o irmão"
          ],
          "J: Marcos 10:45; Filipenses 2:3-4; J: João 13:14-15"
        ]
      ],
      conversa: [
        "O que Jesus deixou para vir ao mundo?",
        "Por que é difícil ceder a vez ou admitir que errou?",
        "Que serviço escondido você pode fazer esta semana?"
      ],
      desafio: "Cada um faz um serviço secreto por dia para alguém da família.",
      oracao: ["Agradecer pela humildade de Jesus", "Pedir um coração servo", "Pedir perdão pelo orgulho"]
    },
    {
      n: 19,
      titulo: "Jesus está vivo!",
      q: "28",
      pergunta: "Em que consiste a exaltação de Cristo?",
      resposta:
        "A exaltação de Cristo consiste em ele ressuscitar dos mortos ao terceiro dia, em subir ao céu, em estar sentado à direita de Deus Pai e em vir para julgar o mundo no último dia.",
      simples: "Jesus ressuscitou, subiu ao céu, reina ao lado do Pai e vai voltar.",
      chamada: "Salmos 47:5-7",
      leitura: "Lucas 24:1-12",
      versiculo: "João 11:25",
      canticos: ["p-ressuscitou", "sl-150"],
      pontos: [
        [
          "O túmulo está vazio",
          ["As mulheres foram ao túmulo e não acharam o corpo", "Os anjos disseram: ele ressuscitou!", "A morte não venceu Jesus"],
          "Lucas 24:5-6; 1 Coríntios 15:3-4; Mateus 28:6"
        ],
        [
          "Ele reina e voltará",
          ["Jesus subiu ao céu e está à direita do Pai", "Ele voltará para julgar e fazer tudo novo", "Por isso vivemos com esperança"],
          "Atos 1:9-11; J: João 14:2-3; Apocalipse 21:4-5"
        ]
      ],
      conversa: [
        "Por que a ressurreição é a melhor notícia do mundo?",
        "O que Jesus está fazendo agora no céu?",
        "Saber que Jesus vai voltar muda o jeito de viver hoje? Como?"
      ],
      desafio: "Contar a alguém (avós, um amigo) a notícia de que Jesus está vivo.",
      oracao: ["Louvar a Jesus ressuscitado", "Agradecer pela esperança", "Orar por quem ainda não conhece Jesus"]
    },
    {
      n: 20,
      titulo: "O Espírito Santo nos dá vida nova",
      q: "29–31",
      pergunta: "O que é vocação eficaz?",
      resposta:
        "Vocação eficaz é a obra do Espírito de Deus pela qual, convencendo-nos do nosso pecado e miséria, iluminando o nosso entendimento no conhecimento de Cristo e renovando a nossa vontade, ele nos persuade e capacita a abraçar Jesus Cristo, que nos é oferecido gratuitamente no evangelho.",
      simples: "O Espírito Santo abre o nosso coração para entendermos e crermos em Jesus.",
      chamada: "Salmos 51:10",
      leitura: "João 3:1-8",
      versiculo: "Ezequiel 36:26",
      canticos: ["sl-139", "p-maisperto"],
      pontos: [
        [
          "Nascer de novo",
          [
            "Nicodemos era religioso, mas precisava de vida nova",
            "Jesus disse: é preciso nascer de novo",
            "Só o Espírito faz isso, como o vento que não vemos"
          ],
          "J: João 3:3; J: João 3:8; Tito 3:5"
        ],
        [
          "Um coração de carne",
          [
            "Sem Deus, temos um coração de pedra",
            "O Espírito dá um coração novo, que ama a Deus",
            "Quando você quer seguir Jesus, é o Espírito agindo"
          ],
          "Ezequiel 36:26-27; 1 Coríntios 2:14; Filipenses 2:13"
        ]
      ],
      conversa: [
        "O vento não se vê, mas se percebe. Como percebemos o Espírito agindo?",
        "Você já sentiu vontade de agradar a Deus? De onde vem isso?",
        "Vamos orar pelos amigos que ainda não creem?"
      ],
      desafio: "Escolher um amigo ou parente e orar por ele todos os dias, pedindo que o Espírito abra o seu coração.",
      oracao: ["Agradecer pelo Espírito Santo", "Pedir um coração cada vez mais novo", "Orar por amigos e parentes que não creem"]
    },
    {
      n: 21,
      titulo: "Declarados justos",
      q: "33",
      pergunta: "O que é justificação?",
      resposta:
        "Justificação é um ato da livre graça de Deus, no qual ele perdoa todos os nossos pecados e nos aceita como justos diante dele, somente por causa da justiça de Cristo, que nos é atribuída e recebida só pela fé.",
      simples: "Quando creio em Jesus, Deus me perdoa e me vê como justo, só por causa de Jesus.",
      chamada: "Salmos 32:1-2",
      leitura: "Lucas 18:9-14",
      versiculo: "Romanos 5:1",
      canticos: ["sl-32", "p-seguranca"],
      pontos: [
        [
          "Dois homens no templo",
          [
            "O fariseu confiava nas próprias obras",
            "O publicano só pediu misericórdia",
            "Jesus disse que o publicano voltou para casa justificado"
          ],
          "J: Lucas 18:13-14; Romanos 3:28; Gálatas 2:16"
        ],
        [
          "A grande troca",
          ["Jesus levou o nosso pecado", "Nós recebemos a justiça dele", "Por isso temos paz com Deus"],
          "2 Coríntios 5:21; Romanos 5:1; Filipenses 3:9"
        ]
      ],
      conversa: [
        "Com qual dos dois homens a gente se parece às vezes?",
        "Se Deus já nos aceitou por causa de Jesus, precisamos ficar provando nosso valor?",
        "Como explicar a “grande troca” para um amigo?"
      ],
      desafio: "Desenhar duas setas: “meu pecado → Jesus” e “justiça de Jesus → eu”. Colar no quarto.",
      oracao: ["Agradecer pelo perdão completo", "Pedir humildade como a do publicano", "Pedir paz no coração"]
    },
    {
      n: 22,
      titulo: "Filhos de Deus",
      q: "34",
      pergunta: "O que é adoção?",
      resposta:
        "Adoção é um ato da livre graça de Deus, pelo qual somos recebidos no número dos filhos de Deus e temos direito a todos os seus privilégios.",
      simples: "Deus me adota na sua família: posso chamá-lo de Pai.",
      chamada: "Salmos 68:5-6",
      leitura: "Romanos 8:14-17",
      versiculo: "1 João 3:1",
      canticos: ["p-jesusmeama", "sl-103"],
      pontos: [
        [
          "De estranhos a filhos",
          ["Estávamos longe de Deus", "Por Jesus fomos recebidos na família", "Não somos empregados: somos filhos"],
          "1 João 3:1; Gálatas 4:4-7; Efésios 1:5"
        ],
        [
          "Os privilégios de um filho",
          [
            "Podemos chamar Deus de “Aba, Pai”",
            "Ele nos ouve, cuida de nós e nos corrige com amor",
            "Temos irmãos na igreja e uma herança no céu"
          ],
          "Romanos 8:15-17; J: Mateus 7:11; Hebreus 12:6"
        ]
      ],
      conversa: [
        "O que significa ter Deus como Pai?",
        "Como Deus é um Pai ainda melhor que qualquer pai da terra?",
        "Quem na igreja também é da nossa família?"
      ],
      desafio: "Começar todas as orações da semana com “Pai querido” e agradecer por um irmão da igreja.",
      oracao: ["Agradecer por sermos filhos de Deus", "Orar pela família da igreja", "Orar por crianças que não têm família"]
    },
    {
      n: 23,
      titulo: "Crescendo parecidos com Jesus",
      q: "35",
      pergunta: "O que é santificação?",
      resposta:
        "Santificação é a obra da livre graça de Deus, pela qual somos renovados em todo o nosso ser, segundo a imagem de Deus, e capacitados a morrer cada vez mais para o pecado e a viver para a justiça.",
      simples: "Deus vai mudando o meu coração para eu ficar cada vez mais parecido com Jesus.",
      chamada: "Salmos 1:1-2",
      leitura: "Gálatas 5:16-25",
      versiculo: "Filipenses 1:6",
      canticos: ["sl-1", "inf-fruto"],
      pontos: [
        [
          "Crescer leva tempo",
          ["Uma árvore não dá fruto no dia seguinte", "Deus termina a obra que começa", "Cair não é o fim: levantamos e continuamos"],
          "Filipenses 1:6; 2 Coríntios 3:18; Provérbios 24:16"
        ],
        [
          "O fruto do Espírito",
          ["Amor, alegria, paz, paciência…", "Não é força nossa: é o Espírito em nós", "Dizemos não ao pecado e sim ao Espírito"],
          "Gálatas 5:22-23; J: João 15:5; Romanos 6:11-13"
        ]
      ],
      conversa: [
        "Qual fruto do Espírito você mais precisa agora?",
        "Em que você percebe que cresceu este ano?",
        "Como podemos ajudar uns aos outros a crescer, sem cobrar demais?"
      ],
      desafio: "Cada um escolhe um fruto do Espírito para praticar de propósito; contar no próximo culto.",
      oracao: ["Agradecer pelo que Deus já mudou em nós", "Pedir o fruto do Espírito", "Pedir paciência uns com os outros"]
    },
    {
      n: 24,
      titulo: "A esperança do cristão",
      q: "36–38",
      pergunta: "Que benefícios os crentes recebem de Cristo na morte e na ressurreição?",
      resposta:
        "As almas dos crentes, na sua morte, são aperfeiçoadas em santidade e imediatamente entram na glória; e os seus corpos, ainda unidos a Cristo, descansam até a ressurreição. Na ressurreição, sendo ressuscitados em glória, serão abertamente reconhecidos e absolvidos no dia do juízo e perfeitamente felizes, gozando de Deus por toda a eternidade.",
      simples: "Quem crê em Jesus, quando morre, vai estar com ele; e um dia vai ressuscitar para viver com Deus para sempre.",
      chamada: "Salmos 16:11",
      leitura: "1 Tessalonicenses 4:13-18",
      versiculo: "João 14:2",
      canticos: ["p-soufeliz", "sl-23"],
      pontos: [
        [
          "Certeza, paz e alegria",
          [
            "Quem é de Jesus tem certeza do amor de Deus",
            "Tem paz na consciência e alegria no Espírito Santo",
            "E cresce na graça até o fim"
          ],
          "Romanos 5:1-2; Romanos 8:38-39; 1 João 5:13"
        ],
        [
          "A morte não é o fim",
          ["Para o cristão, morrer é ir estar com Cristo", "Nossos corpos vão ressuscitar", "Podemos chorar, mas chorar com esperança"],
          "1 Tessalonicenses 4:13-14; Filipenses 1:21-23; J: João 11:25-26"
        ]
      ],
      conversa: [
        "Já perdemos alguém querido? Como a esperança em Jesus ajuda?",
        "O que será melhor no céu?",
        "Como consolar um amigo que está triste?"
      ],
      desafio: "Escrever um bilhete ou ligar para alguém que está de luto ou doente.",
      oracao: ["Agradecer pela vida eterna", "Orar por quem está de luto", "Orar pelos doentes que conhecemos"]
    },
    {
      n: 25,
      titulo: "A lei de Deus é boa",
      q: "39–40",
      pergunta: "Qual é o dever que Deus requer do homem? Qual a regra que ele revelou para a nossa obediência?",
      resposta:
        "O dever que Deus requer do homem é obediência à sua vontade revelada. A regra que Deus primeiro revelou ao homem para a sua obediência foi a lei moral.",
      simples: "Deus quer que eu obedeça ao que ele mostrou na sua lei.",
      chamada: "Salmos 119:1-2",
      leitura: "Êxodo 20:1-17",
      versiculo: "Salmos 119:11",
      canticos: ["sl-19", "inf-mandamentos"],
      pontos: [
        [
          "Primeiro o resgate, depois a lei",
          [
            "Deus tirou Israel do Egito antes de dar os mandamentos",
            "Não obedecemos para ser salvos: obedecemos porque fomos salvos",
            "A lei é o jeito de viver de quem é de Deus"
          ],
          "Êxodo 20:2; Efésios 2:10; Tito 2:14"
        ],
        [
          "Espelho e trilho",
          [
            "A lei mostra como Deus é",
            "Como um espelho, mostra a nossa sujeira e nos leva a Jesus",
            "Como um trilho, mostra o caminho certo"
          ],
          "Romanos 7:12; Gálatas 3:24; Salmos 19:7-8"
        ]
      ],
      conversa: [
        "Por que Deus salvou Israel antes de dar a lei?",
        "Para que serve um espelho? E a lei de Deus?",
        "Qual mandamento é mais difícil para você?"
      ],
      desafio: "Aprender os Dez Mandamentos com a música e cantar no carro.",
      oracao: ["Agradecer pela lei de Deus", "Pedir amor pelos mandamentos", "Pedir perdão pelas desobediências"]
    },
    {
      n: 26,
      titulo: "Amar a Deus e ao próximo",
      q: "41–42",
      pergunta: "Qual é o resumo dos Dez Mandamentos?",
      resposta:
        "O resumo dos Dez Mandamentos é: amar o Senhor nosso Deus de todo o nosso coração, de toda a nossa alma, de todas as nossas forças e de todo o nosso entendimento; e ao nosso próximo como a nós mesmos.",
      simples: "Os mandamentos se resumem em amar a Deus acima de tudo e ao próximo como a mim mesmo.",
      chamada: "Salmos 18:1-2",
      leitura: "Lucas 10:25-37",
      versiculo: "Mateus 22:37-39",
      canticos: ["sl-133", "sl-117"],
      pontos: [
        [
          "Amar a Deus de todo o coração",
          ["Amar a Deus envolve tudo: sentimentos, mente e força", "Não é só no domingo", "Quem ama quer agradar"],
          "J: Mateus 22:37-38; Deuteronômio 6:5; 1 João 4:19"
        ],
        [
          "Quem é o meu próximo?",
          ["O samaritano ajudou quem era “diferente” dele", "Próximo é quem precisa de mim", "Amar é parar, cuidar e gastar tempo"],
          "J: Lucas 10:36-37; 1 João 4:20-21; Gálatas 6:10"
        ]
      ],
      conversa: [
        "Quem é o “homem ferido” perto de nós (escola, prédio, igreja)?",
        "Por que às vezes passamos direto, como o sacerdote?",
        "O que nossa família pode fazer por alguém esta semana?"
      ],
      desafio: "Fazer juntos um ato de bondade para alguém de fora da família (vizinho, porteiro, colega).",
      oracao: ["Pedir um amor maior por Deus", "Orar por quem precisa de ajuda", "Pedir olhos para ver o próximo"]
    },
    {
      n: 27,
      titulo: "Deus em primeiro lugar",
      q: "45–48",
      pergunta: "O que o primeiro mandamento exige?",
      resposta:
        "O primeiro mandamento exige de nós conhecer e reconhecer a Deus como o único Deus verdadeiro e nosso Deus, e adorá-lo e glorificá-lo como tal.",
      simples: "Deus quer o primeiro lugar no meu coração; nada pode tomar o lugar dele.",
      chamada: "Salmos 96:4-5",
      leitura: "Daniel 3:13-18",
      versiculo: "Êxodo 20:3",
      canticos: ["p-castelo", "sl-46"],
      pontos: [
        [
          "Três jovens corajosos",
          [
            "O rei mandou todos se ajoelharem diante da estátua",
            "Sadraque, Mesaque e Abede-Nego disseram não",
            "Deus estava com eles dentro do fogo"
          ],
          "Daniel 3:17-18; Daniel 3:25; Êxodo 20:3"
        ],
        [
          "Os ídolos de hoje",
          [
            "Ídolo é qualquer coisa que amamos mais que Deus",
            "Pode ser celular, jogo, time, dinheiro, fama ou nota",
            "Deus em primeiro lugar, e o resto no lugar certo"
          ],
          "1 João 5:21; J: Mateus 6:24; J: Mateus 6:33"
        ]
      ],
      conversa: [
        "O que mais disputa o primeiro lugar no seu coração?",
        "Por que os três jovens não tiveram medo?",
        "Como fazer Deus ser o primeiro no nosso dia (o que vem primeiro de manhã)?"
      ],
      desafio: "Deus primeiro: nada de tela antes de orar ou ler um versículo pela manhã.",
      oracao: ["Adorar só a Deus", "Confessar os nossos ídolos", "Pedir coragem como a dos três jovens"]
    },
    {
      n: 28,
      titulo: "Adorar do jeito de Deus",
      q: "49–52",
      pergunta: "O que o segundo mandamento exige?",
      resposta:
        "O segundo mandamento exige que recebamos, observemos e guardemos puros e inteiros todo o culto e as ordenanças religiosas que Deus instituiu na sua palavra.",
      simples: "Devo adorar a Deus do jeito que ele ensinou na Bíblia, e não do meu jeito.",
      chamada: "Salmos 29:2",
      leitura: "Êxodo 32:1-8",
      versiculo: "João 4:24",
      canticos: ["sl-150", "p-doxologia"],
      pontos: [
        [
          "O bezerro de ouro",
          [
            "O povo quis um deus que pudesse ver",
            "Fizeram uma estátua e disseram que era o Senhor",
            "Deus não aceita ser adorado do nosso jeito"
          ],
          "Êxodo 32:4-8; Êxodo 20:4-5; Deuteronômio 12:32"
        ],
        [
          "Em espírito e em verdade",
          [
            "Deus busca adoradores sinceros",
            "No culto ouvimos a Palavra, oramos, cantamos e celebramos os sacramentos",
            "O culto em família também é adoração"
          ],
          "J: João 4:23-24; Atos 2:42; Hebreus 12:28"
        ]
      ],
      conversa: [
        "Por que o povo queria um deus que pudesse ver?",
        "O que fazemos no culto da igreja, e por quê?",
        "Como deixar o nosso culto em família mais sincero?"
      ],
      desafio: "No culto de domingo, cada filho anota uma coisa que aprendeu no sermão para contar no almoço.",
      oracao: ["Pedir sinceridade na adoração", "Orar pelo pastor e pela pregação de domingo", "Agradecer pelo culto em família"]
    },
    {
      n: 29,
      titulo: "O nome santo de Deus",
      q: "53–56",
      pergunta: "O que o terceiro mandamento exige?",
      resposta: "O terceiro mandamento exige o uso santo e reverente dos nomes, títulos, atributos, ordenanças, palavra e obras de Deus.",
      simples: "Devo falar de Deus e usar o nome dele com respeito e amor.",
      chamada: "Salmos 113:1-3",
      leitura: "Tiago 3:2-10",
      versiculo: "Êxodo 20:7",
      canticos: ["sl-8", "p-gloria"],
      pontos: [
        [
          "Um nome santo",
          [
            "O nome de Deus representa quem ele é",
            "Não usamos “Deus” como palavra de susto ou de piada",
            "Nem prometemos em nome de Deus o que não vamos cumprir"
          ],
          "Êxodo 20:7; J: Mateus 6:9; J: Mateus 5:37"
        ],
        [
          "Domar a língua",
          ["A língua é pequena, mas pode causar incêndios", "Com a mesma boca não devemos louvar e xingar", "Palavras boas constroem"],
          "Tiago 3:5-10; Efésios 4:29; Colossenses 4:6"
        ]
      ],
      conversa: [
        "Em que situações as pessoas usam o nome de Deus de forma errada (até em memes)?",
        "Como as nossas palavras em casa podem honrar a Deus?",
        "O que fazer quando um amigo fala palavrão?"
      ],
      desafio: "Para cada palavra grosseira, a pessoa diz depois três palavras de elogio a quem ouviu.",
      oracao: ["Louvar o nome de Deus", "Pedir perdão por palavras ruins", "Pedir palavras boas e gentis"]
    },
    {
      n: 30,
      titulo: "O Dia do Senhor",
      q: "57–62",
      pergunta: "O que o quarto mandamento exige?",
      resposta:
        "O quarto mandamento exige que consagremos a Deus os tempos determinados na sua palavra, expressamente um dia inteiro em cada sete, para ser um santo descanso para ele. Desde a ressurreição de Cristo, esse dia é o primeiro da semana, o Dia do Senhor.",
      simples: "Deus separou um dia em sete para descanso e adoração. Para os cristãos, é o domingo, o Dia do Senhor.",
      chamada: "Salmos 92:1-2",
      leitura: "Isaías 58:13-14",
      versiculo: "Êxodo 20:8",
      canticos: ["sl-27", "sl-100"],
      pontos: [
        [
          "Um presente de descanso",
          [
            "Deus trabalhou seis dias e descansou no sétimo",
            "O descanso é um presente, não um castigo",
            "O domingo lembra que Jesus ressuscitou no primeiro dia"
          ],
          "Êxodo 20:8-11; J: Marcos 2:27; Atos 20:7"
        ],
        [
          "Como guardar o Dia do Senhor",
          [
            "Ir ao culto com a igreja é prioridade",
            "Descansar do trabalho e das tarefas comuns",
            "Fazer o bem: visitar, ajudar, estar com a família"
          ],
          "Hebreus 10:24-25; Isaías 58:13-14; J: Mateus 12:12"
        ]
      ],
      conversa: [
        "O que faz o domingo ser diferente dos outros dias na nossa casa?",
        "O que atrapalha o nosso domingo (cansaço, telas, compromissos)?",
        "Como preparar o sábado à noite para o domingo?"
      ],
      desafio: "No sábado: roupas separadas, Bíblias na porta e dormir cedo. No domingo: almoço sem telas.",
      oracao: ["Agradecer pelo descanso", "Orar pela nossa igreja", "Pedir que o domingo seja alegre para todos"]
    },
    {
      n: 31,
      titulo: "Honrar pai e mãe",
      q: "63–66",
      pergunta: "O que o quinto mandamento exige?",
      resposta:
        "O quinto mandamento exige a preservação da honra e o cumprimento dos deveres que pertencem a cada um, nas suas diversas posições e relações, como superiores, inferiores ou iguais.",
      simples: "Devo honrar meus pais e as autoridades; e os pais devem cuidar dos filhos com amor.",
      chamada: "Salmos 128:1-4",
      leitura: "Efésios 6:1-4",
      versiculo: "Efésios 6:1",
      canticos: ["sl-145", "p-amigo"],
      pontos: [
        [
          "Filhos: honrar e obedecer",
          [
            "Obedecer aos pais agrada ao Senhor",
            "Honrar também é o tom de voz e a cara que fazemos",
            "É o primeiro mandamento com promessa"
          ],
          "Efésios 6:1-3; Colossenses 3:20; Provérbios 1:8-9"
        ],
        [
          "Pais: criar com amor",
          [
            "Os pais não devem provocar os filhos à ira",
            "Devem ensinar o caminho do Senhor",
            "Todos honram professores, avós e autoridades"
          ],
          "Efésios 6:4; Deuteronômio 6:6-7; Romanos 13:1"
        ]
      ],
      conversa: [
        "Filhos: em que é mais difícil obedecer?",
        "Pais: em que vocês precisam pedir perdão aos filhos?",
        "Como honrar os avós e os professores esta semana?"
      ],
      desafio: "Pais e filhos escrevem uma carta curta de gratidão uns para os outros.",
      oracao: ["Agradecer pela nossa família", "Pedir sabedoria para os pais", "Orar pelos avós e professores"]
    },
    {
      n: 32,
      titulo: "Cuidar da vida",
      q: "67–69",
      pergunta: "O que o sexto mandamento exige?",
      resposta: "O sexto mandamento exige todos os esforços legítimos para preservar a nossa vida e a dos outros.",
      simples: "Devo cuidar da minha vida e da dos outros, e não guardar raiva no coração.",
      chamada: "Salmos 36:7-9",
      leitura: "Mateus 5:21-26",
      versiculo: "Efésios 4:32",
      canticos: ["sl-34", "inf-graca"],
      pontos: [
        [
          "A raiva também importa para Deus",
          [
            "Jesus ensinou que o ódio no coração já quebra este mandamento",
            "Xingar e desprezar também ferem",
            "Antes de adorar, procure fazer as pazes"
          ],
          "J: Mateus 5:21-24; 1 João 3:15; Efésios 4:26-27"
        ],
        [
          "Proteger a vida",
          [
            "Toda vida vale, desde a barriga da mãe até a velhice",
            "Cuidamos do corpo: comer, dormir e ter cuidado na rua",
            "Defendemos quem é fraco ou sofre bullying"
          ],
          "Salmos 139:13; Provérbios 31:8-9; 1 Coríntios 6:19-20"
        ]
      ],
      conversa: [
        "O que você faz quando fica com muita raiva?",
        "Tem alguém com quem precisamos fazer as pazes?",
        "Como proteger um colega que está sendo maltratado?"
      ],
      desafio: "Antes de dormir, resolver qualquer briga do dia: “Me perdoa?” — “Eu te perdoo.”",
      oracao: ["Pedir domínio sobre a raiva", "Orar por quem sofre violência ou bullying", "Agradecer pela vida e pela saúde"]
    },
    {
      n: 33,
      titulo: "Olhos e coração puros",
      q: "70–72",
      pergunta: "O que o sétimo mandamento exige?",
      resposta:
        "O sétimo mandamento exige a preservação da nossa própria pureza e da do nosso próximo, no coração, nas palavras e no comportamento.",
      simples: "Devo manter puros os meus pensamentos, as minhas palavras e o que vejo. Deus criou o casamento para ser fiel.",
      chamada: "Salmos 101:2-3",
      leitura: "Gênesis 2:18-25",
      versiculo: "Mateus 5:8",
      canticos: ["sl-119", "p-maisperto"],
      pontos: [
        [
          "Deus criou o casamento",
          [
            "Deus fez o homem e a mulher e os uniu",
            "O casamento é um compromisso para a vida toda",
            "O amor fiel do casal mostra o amor de Cristo pela igreja"
          ],
          "Gênesis 2:24; J: Mateus 19:4-6; Efésios 5:25"
        ],
        [
          "Olhos e coração limpos",
          [
            "O que vemos entra no coração",
            "Nem todo vídeo, desenho ou música faz bem",
            "Se algo estranho aparecer na tela, conte ao papai ou à mamãe, sem medo"
          ],
          "J: Mateus 5:8; Salmos 101:3; Filipenses 4:8"
        ]
      ],
      conversa: [
        "O que fazer se aparecer algo que nos deixa desconfortáveis na internet?",
        "Por que Deus quer proteger os nossos olhos e o nosso coração?",
        "Que regras de tela nos ajudam a ser puros?"
      ],
      desafio: "Combinar juntos as regras de celular e internet (onde e quando usar) e escrevê-las num papel.",
      oracao: ["Agradecer pelo casamento dos pais", "Pedir olhos e coração puros", "Pedir proteção na internet"]
    },
    {
      n: 34,
      titulo: "Honestos e generosos",
      q: "73–75",
      pergunta: "O que o oitavo mandamento exige?",
      resposta:
        "O oitavo mandamento exige que procuremos e promovamos, por meios legítimos, os bens e o bem-estar nosso e do nosso próximo.",
      simples: "Não devo pegar o que é dos outros; devo trabalhar, cuidar do que tenho e repartir.",
      chamada: "Salmos 24:1",
      leitura: "Lucas 19:1-10",
      versiculo: "Efésios 4:28",
      canticos: ["p-bencaos", "sl-1"],
      pontos: [
        [
          "Zaqueu mudou de vida",
          ["Zaqueu enriqueceu roubando", "Quando encontrou Jesus, devolveu e repartiu", "A salvação muda até o bolso"],
          "J: Lucas 19:8-9; Efésios 4:28; Provérbios 11:1"
        ],
        [
          "Roubar não é só pegar",
          [
            "Colar na prova, pegar sem pedir, não devolver, desperdiçar",
            "Trabalhar bem é servir a Deus",
            "Dar é mais feliz do que receber"
          ],
          "Colossenses 3:23; J: Atos 20:35; 2 Coríntios 9:7"
        ]
      ],
      conversa: ["Colar na prova é roubar? Por quê?", "O que você tem que pode repartir?", "Como Zaqueu mostrou que tinha mudado?"],
      desafio: "Separar brinquedos ou roupas para doar; cada filho decide quanto da mesada vai guardar para ofertar.",
      oracao: ["Agradecer pelo que temos", "Pedir um coração honesto", "Orar por quem passa necessidade"]
    },
    {
      n: 35,
      titulo: "Falar a verdade",
      q: "76–78",
      pergunta: "O que o nono mandamento exige?",
      resposta:
        "O nono mandamento exige a manutenção e a promoção da verdade entre as pessoas, e da nossa boa reputação e da do nosso próximo, especialmente quando somos chamados a testemunhar.",
      simples: "Devo sempre falar a verdade e proteger o bom nome dos outros.",
      chamada: "Salmos 15:1-2",
      leitura: "Efésios 4:25-32",
      versiculo: "Efésios 4:25",
      canticos: ["sl-34", "p-firme"],
      pontos: [
        [
          "Deus é verdade",
          ["Deus nunca mente", "O diabo é o pai da mentira", "Filhos de Deus falam a verdade, mesmo quando custa"],
          "Números 23:19; J: João 8:44; Efésios 4:25"
        ],
        [
          "Fofoca e mentira na internet",
          [
            "Não espalhar boatos nem prints sem pensar",
            "Defender o bom nome de quem não está presente",
            "Mentira “pequena” também é mentira"
          ],
          "Provérbios 16:28; Provérbios 12:22; Tiago 4:11"
        ]
      ],
      conversa: [
        "Por que mentir parece fácil na hora?",
        "Você já viu alguém ser magoado por fofoca no grupo da turma?",
        "O que fazer quando a verdade vai trazer bronca?"
      ],
      desafio: "Semana da verdade: quem contar a verdade sobre um erro recebe um castigo menor e um abraço.",
      oracao: ["Agradecer porque Deus é fiel", "Pedir coragem para falar a verdade", "Pedir perdão pelas mentiras"]
    },
    {
      n: 36,
      titulo: "Contentes com o que Deus dá",
      q: "79–81",
      pergunta: "O que o décimo mandamento exige?",
      resposta:
        "O décimo mandamento exige pleno contentamento com a nossa própria condição, com uma disposição caridosa de espírito para com o nosso próximo e tudo o que lhe pertence.",
      simples: "Devo ficar contente com o que Deus me deu e alegre com o que os outros têm.",
      chamada: "Salmos 16:5-6",
      leitura: "Filipenses 4:10-13",
      versiculo: "Hebreus 13:5",
      canticos: ["p-bencaos", "sl-23"],
      pontos: [
        [
          "A cobiça começa no coração",
          [
            "Cobiçar é querer o que é do outro a ponto de perder a paz",
            "Propagandas e vídeos alimentam a sensação de que falta algo",
            "A cobiça nunca se satisfaz"
          ],
          "Êxodo 20:17; J: Lucas 12:15; Eclesiastes 5:10"
        ],
        [
          "O segredo do contentamento",
          ["Paulo aprendeu a estar contente com muito ou com pouco", "Deus prometeu nunca nos deixar", "Agradecer cura a inveja"],
          "Filipenses 4:11-13; Hebreus 13:5; 1 Tessalonicenses 5:18"
        ]
      ],
      conversa: [
        "O que você viu recentemente e ficou querendo muito?",
        "Por que agradecer ajuda a ficar contente?",
        "Como se alegrar quando um amigo ganha algo que você queria?"
      ],
      desafio: "Lista de gratidão: cada um escreve 10 coisas que já tem e agradece a Deus por elas.",
      oracao: ["Agradecer pelas bênçãos (uma de cada um)", "Pedir um coração contente", "Pedir alegria com a alegria dos outros"]
    },
    {
      n: 37,
      titulo: "Ninguém consegue sozinho",
      q: "82–84",
      pergunta: "Alguém é capaz de guardar perfeitamente os mandamentos de Deus?",
      resposta: "Nenhum mero homem, desde a queda, é capaz, nesta vida, de guardar perfeitamente os mandamentos de Deus.",
      simples: "Ninguém consegue obedecer perfeitamente; por isso precisamos de Jesus.",
      chamada: "Salmos 143:1-2",
      leitura: "Romanos 7:15-25",
      versiculo: "1 João 2:1",
      canticos: ["p-talqual", "inf-graca"],
      pontos: [
        [
          "A luta de Paulo",
          ["Paulo queria fazer o bem e acabava fazendo o mal", "Todo cristão sente essa luta", "A pergunta é: quem me livrará?"],
          "Romanos 7:19; Romanos 7:24-25; Tiago 3:2"
        ],
        [
          "Jesus cumpriu por nós",
          [
            "Jesus obedeceu perfeitamente no nosso lugar",
            "Quando pecamos, temos um advogado junto ao Pai",
            "Não desistimos: confessamos e recomeçamos"
          ],
          "J: Mateus 5:17; 1 João 2:1-2; Hebreus 4:15-16"
        ]
      ],
      conversa: [
        "Você já tentou muito não fazer algo e acabou fazendo de novo?",
        "Por que é bom saber que Jesus obedeceu por nós?",
        "O que fazer depois de pecar?"
      ],
      desafio: "No fim do dia, cada um completa: “Hoje errei em…, e Jesus me perdoa.”",
      oracao: ["Agradecer porque Jesus obedeceu por nós", "Confessar pecados da semana", "Pedir força para recomeçar"]
    },
    {
      n: 38,
      titulo: "Fé: confiar só em Jesus",
      q: "85–86",
      pergunta: "O que é fé em Jesus Cristo?",
      resposta:
        "Fé em Jesus Cristo é uma graça salvadora, pela qual o recebemos e confiamos só nele para a salvação, como ele nos é oferecido no evangelho.",
      simples: "Ter fé é confiar só em Jesus para me salvar.",
      chamada: "Salmos 62:1-2",
      leitura: "João 20:24-31",
      versiculo: "João 3:16",
      canticos: ["sl-91", "p-firme"],
      pontos: [
        [
          "Confiar como numa cadeira",
          [
            "Fé não é só saber que a cadeira existe: é sentar nela",
            "Fé é colocar todo o nosso peso em Jesus",
            "Não Jesus mais as nossas obras: só Jesus"
          ],
          "J: João 3:16; Efésios 2:8; Atos 16:31"
        ],
        [
          "Tomé e a fé que cresce",
          [
            "Tomé duvidou, e Jesus foi ao encontro dele",
            "Jesus chama felizes os que não viram e creram",
            "A Bíblia foi escrita para que creiamos"
          ],
          "J: João 20:27-29; João 20:31; Marcos 9:24"
        ]
      ],
      conversa: [
        "Em que você confia todo dia sem pensar (cadeira, elevador, os pais)?",
        "Você tem dúvidas sobre Deus? Pode falar sem medo.",
        "Como mostrar, nas preocupações, que confiamos em Jesus?"
      ],
      desafio: "Fazer a “experiência da cadeira” com os filhos e decorar João 3:16 juntos.",
      oracao: ["Agradecer pelo dom da fé", "Pedir: “Senhor, ajuda a minha falta de fé”", "Orar por quem tem dúvidas"]
    },
    {
      n: 39,
      titulo: "Arrependimento: dar meia-volta",
      q: "87",
      pergunta: "O que é arrependimento para a vida?",
      resposta:
        "Arrependimento para a vida é uma graça salvadora, pela qual o pecador, tendo verdadeira consciência do seu pecado e percebendo a misericórdia de Deus em Cristo, se entristece pelo pecado e o odeia, e se volta dele para Deus, com pleno propósito e esforço de nova obediência.",
      simples: "Arrepender-se é ficar triste pelo pecado, abandoná-lo e voltar para Deus.",
      chamada: "Salmos 51:10-12",
      leitura: "2 Samuel 12:1-13",
      versiculo: "Atos 3:19",
      canticos: ["sl-51", "sl-32"],
      pontos: [
        [
          "Davi e o profeta Natã",
          [
            "Davi pecou e tentou esconder",
            "Natã contou uma história e disse: “Tu és o homem!”",
            "Davi confessou: “Pequei contra o Senhor”"
          ],
          "2 Samuel 12:7; 2 Samuel 12:13; Salmos 51:3-4"
        ],
        [
          "Dar meia-volta",
          [
            "Arrepender-se não é só pedir desculpa para escapar do castigo",
            "É mudar de direção",
            "Deus apaga o pecado de quem volta para ele"
          ],
          "Atos 3:19; J: Lucas 15:7; Provérbios 28:13"
        ]
      ],
      conversa: [
        "Qual a diferença entre “foi mal” e arrependimento de verdade?",
        "Por que Davi tentou esconder o pecado?",
        "Como consertar um erro com alguém?"
      ],
      desafio: "Quando errar, usar a frase: “Eu errei em ___. Me perdoa? Vou fazer diferente assim: ___.”",
      oracao: ["Pedir um coração arrependido", "Agradecer pelo perdão de Deus", "Pedir ajuda para consertar o que estragamos"]
    },
    {
      n: 40,
      titulo: "Alimentados pela Palavra",
      q: "88–90",
      pergunta: "Como a Palavra se torna eficaz para a salvação? Como deve ser lida e ouvida?",
      resposta:
        "O Espírito de Deus torna a leitura, e especialmente a pregação da Palavra, um meio eficaz de convencer e converter pecadores e de edificá-los em santidade e conforto. Para isso devemos ouvi-la com diligência, preparo e oração, recebê-la com fé e amor, guardá-la no coração e praticá-la na vida.",
      simples: "Deus nos faz crescer pela Bíblia. Devo ler e ouvir a Palavra com atenção, oração e vontade de obedecer.",
      chamada: "Salmos 119:97",
      leitura: "Atos 17:10-12",
      versiculo: "Josué 1:8",
      canticos: ["sl-19", "inf-biblia"],
      pontos: [
        [
          "Comida para a alma",
          [
            "Sem comida o corpo enfraquece; sem a Palavra, a alma também",
            "Deus usa a pregação para mudar corações",
            "Os bereanos ouviam com alegria e conferiam nas Escrituras"
          ],
          "J: Mateus 4:4; Romanos 10:17; Atos 17:11"
        ],
        [
          "Como ouvir bem",
          ["Preparar o coração antes do culto", "Prestar atenção e anotar", "Guardar no coração e praticar"],
          "J: Lucas 8:15; Tiago 1:21-22; Salmos 119:11"
        ]
      ],
      conversa: [
        "Qual foi o último sermão de que você lembra?",
        "O que atrapalha prestar atenção no culto?",
        "Como fazer a leitura bíblica em família virar hábito?"
      ],
      desafio: "Criar um caderno de sermões: os filhos desenham ou escrevem o tema de cada domingo.",
      oracao: ["Agradecer pela pregação", "Orar pelo pastor", "Pedir fome da Palavra"]
    },
    {
      n: 41,
      titulo: "Sinais que Deus nos deu",
      q: "91–93",
      pergunta: "O que é um sacramento? Quais são os sacramentos do Novo Testamento?",
      resposta:
        "Sacramento é uma santa ordenança instituída por Cristo, na qual, por sinais visíveis, Cristo e as bênçãos da nova aliança são representados, selados e aplicados aos crentes. Os sacramentos do Novo Testamento são o batismo e a ceia do Senhor.",
      simples: "Os sacramentos são sinais que Jesus nos deu, o batismo e a Santa Ceia; eles mostram e confirmam as suas promessas.",
      chamada: "Salmos 116:12-14",
      leitura: "Gênesis 9:8-17",
      versiculo: "Gênesis 9:13",
      canticos: ["sl-103", "p-doxologia"],
      pontos: [
        [
          "Sinais de Deus",
          [
            "Depois do dilúvio, Deus deu o arco-íris como sinal",
            "Sinais lembram e confirmam promessas",
            "Como uma aliança de casamento no dedo"
          ],
          "Gênesis 9:12-13; Gênesis 17:11; Romanos 4:11"
        ],
        [
          "Dois sinais de Jesus",
          [
            "O batismo: sinal de que somos lavados e pertencemos a Deus",
            "A Ceia: sinal de que Jesus deu seu corpo e seu sangue por nós",
            "Eles não salvam sozinhos, mas fortalecem a fé"
          ],
          "J: Mateus 28:19; J: Lucas 22:19-20; 1 Coríntios 11:26"
        ]
      ],
      conversa: [
        "Que sinais usamos no dia a dia para lembrar promessas?",
        "Por que Jesus nos deu sinais que podemos ver e provar?",
        "O que você observa quando a igreja celebra a Ceia?"
      ],
      desafio: "Ver fotos do batismo dos filhos (ou de alguém da família) e contar como foi aquele dia.",
      oracao: ["Agradecer pelas promessas de Deus", "Agradecer pelo batismo e pela Ceia", "Pedir uma fé mais forte"]
    },
    {
      n: 42,
      titulo: "O batismo",
      q: "94–95",
      pergunta: "O que é o batismo? A quem deve ser administrado?",
      resposta:
        "O batismo é um sacramento no qual o lavar com água, em nome do Pai, do Filho e do Espírito Santo, significa e sela a nossa união com Cristo, a participação nas bênçãos da aliança da graça e o nosso compromisso de pertencer ao Senhor. Deve ser administrado aos que professam a fé e também aos filhos dos membros da igreja.",
      simples:
        "O batismo é o sinal de que pertencemos a Deus. Na Igreja Presbiteriana, os filhos dos crentes também são batizados, porque a promessa é para eles.",
      chamada: "Salmos 103:17-18",
      leitura: "Atos 2:36-41",
      versiculo: "Atos 2:39",
      canticos: ["sl-100", "p-jesusmeama"],
      pontos: [
        [
          "Lavados e unidos a Cristo",
          [
            "A água lembra que Jesus nos lava do pecado",
            "Somos batizados no nome do Pai, do Filho e do Espírito",
            "O batismo marca: você pertence ao Senhor"
          ],
          "Atos 2:38; Romanos 6:3-4; Gálatas 3:27"
        ],
        [
          "A promessa é para vocês e para os seus filhos",
          [
            "Na antiga aliança, os meninos recebiam a circuncisão",
            "Na nova aliança, os filhos dos crentes recebem o batismo",
            "O batismo chama cada filho a crer e seguir Jesus"
          ],
          "Atos 2:39; Gênesis 17:7; J: Marcos 10:14"
        ]
      ],
      conversa: [
        "O que o seu batismo diz sobre você?",
        "Por que Deus inclui as crianças na promessa?",
        "O que significa “viver o batismo” todos os dias?"
      ],
      desafio: "Os pais contam aos filhos como foi o batismo deles e por que decidiram batizá-los.",
      oracao: [
        "Agradecer porque a promessa é para os nossos filhos",
        "Pedir que cada filho creia em Jesus",
        "Orar pelas famílias da igreja"
      ]
    },
    {
      n: 43,
      titulo: "A Santa Ceia",
      q: "96–97",
      pergunta: "O que é a ceia do Senhor?",
      resposta:
        "A ceia do Senhor é um sacramento no qual, dando-se e recebendo-se pão e vinho, conforme a instituição de Cristo, se anuncia a sua morte; e os que participam dignamente tornam-se, não de modo corporal, mas pela fé, participantes do seu corpo e do seu sangue, com todas as suas bênçãos, para seu alimento espiritual e crescimento na graça.",
      simples: "Na Santa Ceia, com pão e vinho, lembramos a morte de Jesus e, pela fé, somos alimentados por ele.",
      chamada: "Salmos 34:8",
      leitura: "Lucas 22:14-20",
      versiculo: "1 Coríntios 11:26",
      canticos: ["p-foinacruz", "sl-23"],
      pontos: [
        [
          "A última ceia",
          ["Na Páscoa, Jesus tomou o pão e o cálice", "“Isto é o meu corpo… este é o meu sangue”", "“Fazei isto em memória de mim”"],
          "J: Lucas 22:19-20; Êxodo 12:13; 1 Coríntios 5:7"
        ],
        [
          "Lembrar, receber e anunciar",
          [
            "Lembramos o que Jesus fez",
            "Pela fé, ele nos alimenta como o pão sustenta o corpo",
            "Anunciamos a sua morte até que ele venha"
          ],
          "1 Coríntios 11:23-26; J: João 6:35; 1 Coríntios 10:16-17"
        ]
      ],
      conversa: [
        "Por que Jesus escolheu pão e vinho, coisas de todo dia?",
        "Como devemos nos preparar para a Ceia?",
        "Filhos: o que vocês observam quando a igreja celebra a Ceia?"
      ],
      desafio: "No próximo domingo de Ceia, conversar antes em família sobre como se preparar e, depois, sobre o que sentimos.",
      oracao: ["Agradecer pela morte de Jesus", "Pedir um coração preparado", "Orar pela unidade da igreja"]
    },
    {
      n: 44,
      titulo: "Conversando com Deus",
      q: "98",
      pergunta: "O que é oração?",
      resposta:
        "Oração é oferecer os nossos desejos a Deus, por coisas conformes à sua vontade, em nome de Cristo, com a confissão dos nossos pecados e um agradecido reconhecimento das suas misericórdias.",
      simples: "Orar é conversar com Deus em nome de Jesus: adorar, confessar, agradecer e pedir.",
      chamada: "Salmos 145:18",
      leitura: "Lucas 11:1-13",
      versiculo: "Filipenses 4:6",
      canticos: ["p-amigo", "inf-oracao"],
      pontos: [
        [
          "Ensina-nos a orar",
          [
            "Os discípulos viram Jesus orando e quiseram aprender",
            "Orar não precisa de palavras difíceis",
            "Oramos em nome de Jesus porque ele abriu o caminho"
          ],
          "J: Lucas 11:1-2; J: João 16:23-24; Hebreus 10:19-22"
        ],
        [
          "Um jeito de lembrar: A-C-A-S",
          [
            "A — Adorar a Deus por quem ele é",
            "C — Confessar os nossos pecados",
            "A — Agradecer pelas bênçãos",
            "S — Suplicar: pedir por nós e pelos outros"
          ],
          "J: Mateus 7:7-11; 1 Tessalonicenses 5:17-18; 1 João 5:14"
        ]
      ],
      conversa: [
        "O que você mais gosta de pedir a Deus? E de agradecer?",
        "Deus sempre responde: sim, não ou espere. Você já viu alguma resposta?",
        "Em que horário a família pode orar junta todos os dias?"
      ],
      desafio: "Montar um mural de pedidos e respostas de oração.",
      oracao: ["Adorar (A)", "Confessar (C)", "Agradecer (A) e suplicar (S) — cada um faz uma parte"]
    },
    {
      n: 45,
      titulo: "Pai nosso, que estás nos céus",
      q: "99–100",
      pergunta: "O que nos ensina o prefácio da oração do Senhor?",
      resposta:
        "O prefácio da oração do Senhor, “Pai nosso, que estás nos céus”, ensina-nos a aproximar-nos de Deus com toda a santa reverência e confiança, como filhos a um pai capaz e pronto a nos socorrer, e que devemos orar com os outros e pelos outros.",
      simples: "Deus é nosso Pai: podemos falar com ele com respeito e confiança, e orar uns pelos outros.",
      chamada: "Salmos 103:13",
      leitura: "Mateus 6:5-13",
      versiculo: "Mateus 6:9",
      canticos: ["m-painosso", "sl-103"],
      pontos: [
        [
          "Pai: perto e confiável",
          ["Jesus nos ensina a chamar Deus de Pai", "Um bom pai gosta de ouvir os filhos", "Não precisamos repetir palavras vazias"],
          "J: Mateus 6:7-8; J: Lucas 11:11-13; Romanos 8:15"
        ],
        [
          "“Nosso” e “nos céus”",
          [
            "“Nosso” lembra que oramos com os irmãos e por eles",
            "“Nos céus” lembra que ele é grande e santo",
            "Confiança e respeito andam juntos"
          ],
          "J: Mateus 6:9; Efésios 6:18; Eclesiastes 5:2"
        ]
      ],
      conversa: [
        "Como é falar com um Pai que pode tudo?",
        "Por que Jesus disse “Pai nosso”, e não “Pai meu”?",
        "Por quem vamos orar juntos esta semana?"
      ],
      desafio: "Decorar o Pai Nosso (os pequenos, com a música) e orar por um missionário ou um irmão da igreja.",
      oracao: ["Chamar Deus de Pai com gratidão", "Orar por um missionário", "Orar por um irmão da igreja"]
    },
    {
      n: 46,
      titulo: "Santificado seja o teu nome",
      q: "101",
      pergunta: "O que pedimos na primeira petição?",
      resposta:
        "Na primeira petição, “santificado seja o teu nome”, pedimos que Deus nos capacite, e aos outros, a glorificá-lo em tudo aquilo pelo qual ele se dá a conhecer, e que disponha todas as coisas para a sua própria glória.",
      simples: "Pedimos que todos conheçam e honrem o nome de Deus, começando por nós.",
      chamada: "Salmos 115:1",
      leitura: "Isaías 6:1-8",
      versiculo: "Isaías 6:3",
      canticos: ["p-santo", "sl-8"],
      pontos: [
        [
          "Isaías viu a santidade de Deus",
          ["Os anjos cantavam: Santo, santo, santo", "Isaías percebeu o próprio pecado", "Deus o purificou e o enviou"],
          "Isaías 6:3; Isaías 6:5-7; Apocalipse 4:8"
        ],
        [
          "Santificar o nome no dia a dia",
          [
            "Pedimos que Deus seja honrado em primeiro lugar",
            "O nosso comportamento fala do nome de Deus",
            "Que as pessoas vejam as nossas boas obras e glorifiquem o Pai"
          ],
          "J: Mateus 5:16; Salmos 115:1; 1 Pedro 2:12"
        ]
      ],
      conversa: [
        "O que a resposta de Isaías (“eis-me aqui”) nos ensina?",
        "Como o nosso jeito de jogar, estudar e falar mostra o nome de Deus?",
        "O que significa “santo”?"
      ],
      desafio: "Ser “propaganda boa” de Deus: cada um faz algo bom na escola ou no trabalho sem esperar elogio.",
      oracao: ["Adorar a Deus, o Santo", "Pedir que o nome dele seja honrado em nós", "Dizer como Isaías: “Eis-me aqui”"]
    },
    {
      n: 47,
      titulo: "Venha o teu reino",
      q: "102",
      pergunta: "O que pedimos na segunda petição?",
      resposta:
        "Na segunda petição, “venha o teu reino”, pedimos que o reino de Satanás seja destruído, que o reino da graça avance, que nós e outros sejamos trazidos a ele e nele guardados, e que o reino da glória venha depressa.",
      simples: "Pedimos que mais pessoas conheçam Jesus e que ele volte logo.",
      chamada: "Salmos 67:1-2",
      leitura: "Mateus 13:31-33",
      versiculo: "Habacuque 2:14",
      canticos: ["sl-67", "p-vencendo"],
      pontos: [
        [
          "Pequeno como uma semente",
          [
            "O reino de Deus começa pequeno e cresce",
            "Como o fermento, vai transformando tudo",
            "Cada pessoa que crê é parte desse crescimento"
          ],
          "J: Mateus 13:31-33; J: Lucas 17:20-21; Colossenses 1:13"
        ],
        [
          "Orar e trabalhar pelo reino",
          ["Oramos pelos missionários e pela igreja", "Contamos de Jesus para os amigos", "Esperamos a volta do Rei"],
          "J: Mateus 9:37-38; Romanos 10:14-15; Apocalipse 22:20"
        ]
      ],
      conversa: [
        "Que amigo seu ainda não conhece Jesus?",
        "Como uma semente pequena vira uma árvore enorme?",
        "Que missionário a nossa igreja sustenta?"
      ],
      desafio: "Escolher um país e orar por ele a semana inteira (procurar no mapa com os filhos).",
      oracao: ["Orar pelo país escolhido", "Orar pelos missionários", "Orar por um amigo que não conhece Jesus"]
    },
    {
      n: 48,
      titulo: "Seja feita a tua vontade",
      q: "103",
      pergunta: "O que pedimos na terceira petição?",
      resposta:
        "Na terceira petição, “seja feita a tua vontade, assim na terra como no céu”, pedimos que Deus, pela sua graça, nos torne capazes e desejosos de conhecer, obedecer e submeter-nos à sua vontade em tudo, como fazem os anjos no céu.",
      simples: "Pedimos ajuda para obedecer a Deus com alegria e aceitar o que ele decide.",
      chamada: "Salmos 40:8",
      leitura: "Mateus 26:36-46",
      versiculo: "Romanos 12:2",
      canticos: ["p-maisperto", "sl-139"],
      pontos: [
        [
          "Jesus no Getsêmani",
          [
            "Jesus estava muito triste antes da cruz",
            "Ele orou: “Não seja como eu quero, mas como tu queres”",
            "Ele confiou no Pai até o fim"
          ],
          "J: Mateus 26:39; Hebreus 5:8; J: João 4:34"
        ],
        [
          "A vontade de Deus para nós",
          [
            "A vontade de Deus é boa, agradável e perfeita",
            "Obedecer com alegria, sem resmungar",
            "Quando Deus diz “não”, ele tem algo melhor"
          ],
          "Romanos 12:2; Filipenses 2:14; 1 Tessalonicenses 4:3"
        ]
      ],
      conversa: [
        "Quando foi difícil aceitar um “não”?",
        "Como os anjos obedecem no céu (rápido, alegres, por completo)?",
        "O que Deus já deixou claro que é a vontade dele para nós?"
      ],
      desafio: "Obedecer “como os anjos”: na hora, com alegria e por completo. Os pais elogiam quando virem.",
      oracao: ["Entregar os nossos planos a Deus", "Pedir alegria em obedecer", "Pedir confiança quando Deus diz “não”"]
    },
    {
      n: 49,
      titulo: "O pão nosso de cada dia",
      q: "104",
      pergunta: "O que pedimos na quarta petição?",
      resposta:
        "Na quarta petição, “o pão nosso de cada dia dá-nos hoje”, pedimos que, do dom gratuito de Deus, recebamos uma porção suficiente das coisas boas desta vida e desfrutemos com elas a sua bênção.",
      simples: "Pedimos a Deus o que precisamos para cada dia e agradecemos por tudo.",
      chamada: "Salmos 145:15-16",
      leitura: "Êxodo 16:11-21",
      versiculo: "Provérbios 30:8",
      canticos: ["p-bencaos", "p-doxologia"],
      pontos: [
        [
          "O maná de cada dia",
          [
            "Deus alimentou Israel no deserto todos os dias",
            "Quem guardava a mais via o maná estragar",
            "Deus nos ensina a depender dele um dia de cada vez"
          ],
          "Êxodo 16:4; Êxodo 16:18; J: Mateus 6:34"
        ],
        [
          "Pão, trabalho e gratidão",
          [
            "Tudo o que temos vem de Deus, até pelo trabalho dos pais",
            "Pedimos o suficiente, não exageros",
            "Agradecemos antes das refeições e repartimos"
          ],
          "Tiago 1:17; Provérbios 30:8-9; 1 Timóteo 6:17-18"
        ]
      ],
      conversa: [
        "De onde vem a comida da nossa mesa? (Vá voltando até chegar em Deus.)",
        "Por que pedir só o “suficiente”?",
        "Como podemos repartir comida com quem precisa?"
      ],
      desafio: "Montar em família uma cesta básica para doar.",
      oracao: ["Agradecer pela comida e pelo trabalho", "Orar por quem passa fome", "Pedir contentamento"]
    },
    {
      n: 50,
      titulo: "Perdoa as nossas dívidas",
      q: "105",
      pergunta: "O que pedimos na quinta petição?",
      resposta:
        "Na quinta petição, “perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores”, pedimos que Deus, por amor de Cristo, nos perdoe gratuitamente todos os nossos pecados; e somos animados a pedir isso porque, pela sua graça, somos capacitados a perdoar de coração os outros.",
      simples: "Pedimos o perdão de Deus por causa de Jesus, e Deus nos ajuda a perdoar os outros.",
      chamada: "Salmos 103:10-12",
      leitura: "Mateus 18:21-35",
      versiculo: "Colossenses 3:13",
      canticos: ["sl-32", "inf-graca"],
      pontos: [
        [
          "Uma dívida impossível de pagar",
          ["O servo devia uma fortuna", "O rei perdoou tudo", "A nossa dívida com Deus é assim, e Jesus a pagou"],
          "J: Mateus 18:23-27; Colossenses 2:13-14; Salmos 103:12"
        ],
        [
          "Perdoados perdoam",
          [
            "O servo perdoado não quis perdoar uma dívida pequena",
            "Quem entende o perdão de Deus aprende a perdoar",
            "Perdoar não é dizer que não doeu: é entregar a Deus"
          ],
          "J: Mateus 18:32-33; Efésios 4:32; Romanos 12:19"
        ]
      ],
      conversa: [
        "Quantas vezes Jesus disse que devemos perdoar?",
        "Existe alguém que você tem dificuldade de perdoar?",
        "Qual a diferença entre perdoar e fingir que nada aconteceu?"
      ],
      desafio: "Cada um pensa em alguém para perdoar (ou a quem pedir perdão) e faz isso esta semana.",
      oracao: ["Agradecer pelo perdão de Deus", "Pedir ajuda para perdoar", "Orar por quem nos magoou"]
    },
    {
      n: 51,
      titulo: "Livra-nos do mal",
      q: "106",
      pergunta: "O que pedimos na sexta petição?",
      resposta:
        "Na sexta petição, “e não nos deixes cair em tentação, mas livra-nos do mal”, pedimos que Deus nos guarde de sermos tentados a pecar, ou nos sustente e livre quando formos tentados.",
      simples: "Pedimos que Deus nos proteja das tentações e nos ajude a fugir do mal.",
      chamada: "Salmos 91:1-2",
      leitura: "Mateus 4:1-11",
      versiculo: "1 Coríntios 10:13",
      canticos: ["sl-91", "p-castelo"],
      pontos: [
        [
          "Jesus venceu a tentação",
          ["O diabo tentou Jesus no deserto", "Jesus respondeu com a Palavra: “Está escrito”", "Por isso ele pode nos ajudar"],
          "J: Mateus 4:4; Hebreus 2:18; Efésios 6:11"
        ],
        [
          "Um plano de fuga",
          ["Deus sempre dá uma saída", "Fugir não é covardia: José fugiu", "Amigos que ajudam e versículos guardados são armas"],
          "1 Coríntios 10:13; Gênesis 39:12; Salmos 119:11"
        ]
      ],
      conversa: [
        "Que tentações aparecem na sua idade (mentir, colar, telas, raiva)?",
        "Qual é a saída que Deus mostra em cada uma?",
        "Como a família pode ajudar quando alguém está sendo tentado?"
      ],
      desafio: "Cada um escreve uma tentação e um versículo para usar contra ela; guardar no bolso ou na capinha do celular.",
      oracao: ["Pedir proteção contra o mal", "Pedir força nas tentações de cada um", "Agradecer porque Jesus venceu"]
    },
    {
      n: 52,
      titulo: "Teu é o reino, o poder e a glória",
      q: "107",
      pergunta: "O que nos ensina a conclusão da oração do Senhor?",
      resposta:
        "A conclusão da oração do Senhor, “porque teu é o reino, o poder e a glória para sempre. Amém”, ensina-nos a buscar encorajamento na oração só em Deus e, em nossas orações, louvá-lo, atribuindo a ele o reino, o poder e a glória; e, em testemunho do nosso desejo e da nossa confiança de sermos ouvidos, dizemos: Amém.",
      simples: "Terminamos a oração louvando a Deus, porque tudo é dele, e dizemos “Amém”: assim seja!",
      chamada: "Salmos 150:1-2",
      leitura: "1 Crônicas 29:10-13",
      versiculo: "1 Crônicas 29:11",
      canticos: ["sl-150", "p-doxologia"],
      pontos: [
        [
          "Tudo é de Deus",
          ["Davi louvou: tua é a grandeza, o poder e a glória", "Tudo no céu e na terra pertence a Deus", "Por isso oramos com confiança"],
          "1 Crônicas 29:11; Mateus 6:13; Romanos 11:36"
        ],
        [
          "Amém: assim seja!",
          [
            "“Amém” quer dizer “é verdade, assim seja”",
            "Terminamos como começamos: para a glória de Deus",
            "Ele é digno de louvor para sempre"
          ],
          "2 Coríntios 1:20; Apocalipse 5:13; Judas 1:24-25"
        ]
      ],
      conversa: [
        "O que mais marcou você nesses devocionais?",
        "Que oração Deus respondeu este ano?",
        "O que queremos que a nossa família lembre para sempre?"
      ],
      desafio: "Celebrar com um jantar especial de gratidão, contando o que Deus fez neste ano de devocionais.",
      oracao: ["Louvar a Deus pelo ano", "Agradecer por cada pessoa da família", "Entregar o próximo ano a Deus"]
    }
  ];

  /* Bênção do fim do culto (vai alternando a cada semana). */
  const BENCAOS = ["Números 6:24-26", "Hebreus 13:20-21", "Judas 1:24-25", "Efésios 3:20-21"];

  return { DEVOCIONAIS: DEVOCIONAIS, BENCAOS: BENCAOS };
});
