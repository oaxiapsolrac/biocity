window.BIOCITY_INTERIORS = {
  house: {
    id: "casa",
    name: "Minha Casa",
    eyebrow: "Primeira parada",
    title: "A bioeconomia também mora aqui",
    description: "Escolha um cômodo e procure recursos, resíduos e decisões do cotidiano.",
    rooms: [
      {
        id: "cozinha",
        name: "Cozinha",
        icon: "🍲",
        description: "Alimentos, água, óleo e resíduos entram em vários ciclos.",
        available: true
      },
      {
        id: "sala",
        name: "Sala",
        icon: "🛋️",
        description: "Móveis, papel, plantas e materiais de origem biológica.",
        available: true
      },
      {
        id: "quarto",
        name: "Quarto",
        icon: "🛏️",
        description: "Roupas, fibras naturais, madeira e escolhas de consumo.",
        available: true
      },
      {
        id: "banheiro",
        name: "Banheiro",
        icon: "🚿",
        description: "Água, higiene, embalagens e tratamento de resíduos.",
        available: true
      }
    ],
    kitchen: {
      id: "kitchen",
      image: "assets/rooms/cozinha/cozinha_com_oleo_composteira_agua_1920x1080.png",
      // Na imagem da cozinha, pia e prato ficam à direita; o painel vai para a faixa do piso.
      panelPlacement: "bottom",
      eyebrow: "Cômodo explorável",
      title: "Cozinha",
      challengeLabel: "Responder ao desafio da cozinha",
      returnLabel: "Continuar na cozinha",
      guide: "Encontre os quatro pontos luminosos. Observe primeiro; as perguntas serão liberadas depois.",
      description: "Alimentos, água, óleo e resíduos entram em vários ciclos.",
      introTitle: "O que chama sua atenção?",
      introExplanation: "Os pontos luminosos indicam objetos que podem revelar uma conexão com a bioeconomia.",
      requiredHotspots: ["oleo", "residuos", "alimentos", "pia"],
      hotspots: [
        {
          id: "oleo",
          label: "Óleo usado",
          ariaLabel: "Investigar a garrafa com óleo usado",
          bounds: { x: 10.8, y: 35.5, width: 5.7, height: 12 },
          marker: { x: 11.7, y: 43 },
          title: "Óleo de cozinha usado",
          explanation: "O óleo pode ter origem vegetal, mas isso não significa que possa voltar diretamente para a natureza. Na pia, ele prejudica tubulações e pode contaminar a água.",
          action: "Depois de frio, um adulto pode guardá-lo em recipiente fechado e procurar a forma de coleta disponível na cidade.",
          agency: "Podemos fazer juntos",
          withAdult: true
        },
        {
          id: "residuos",
          label: "Composteira",
          ariaLabel: "Investigar a composteira de resíduos orgânicos",
          bounds: { x: 17.4, y: 29, width: 8.9, height: 18 },
          marker: { x: 20.3, y: 41.5 },
          title: "Resíduos orgânicos",
          explanation: "Cascas e restos inevitáveis ainda contêm matéria orgânica. Quando tudo é misturado, fica mais difícil devolver esses nutrientes a um ciclo útil.",
          action: "Investigue se a casa, o prédio, a escola ou a cidade possui compostagem ou coleta separada de orgânicos.",
          agency: "Podemos fazer juntos"
        },
        {
          id: "alimentos",
          label: "Alimentos",
          ariaLabel: "Investigar o prato de comida sobre a bancada",
          bounds: { x: 77.2, y: 41.5, width: 6.8, height: 8 },
          marker: { x: 80.4, y: 45.6 },
          title: "Alimentos antes de virarem resíduos",
          explanation: "Produzir alimentos mobiliza recursos biológicos, água, solo, energia e trabalho. Evitar a perda deve acontecer antes de pensar no tratamento das sobras.",
          action: "Planejar porções, armazenar corretamente e aproveitar alimentos seguros ajuda a prevenir desperdícios.",
          agency: "Eu posso fazer"
        },
        {
          id: "pia",
          label: "Pia e água",
          ariaLabel: "Investigar a pia, a torneira pingando e o copo de água",
          bounds: { x: 84.4, y: 33.5, width: 10.6, height: 20 },
          marker: { x: 88.6, y: 49.3 },
          title: "A pia conecta a casa à cidade",
          explanation: "A água chega tratada pela torneira e, depois do uso, desce pelo ralo até tubulações e sistemas de tratamento. A pia não faz resíduos desaparecerem.",
          action: "Uma torneira pingando desperdiça água: avise um adulto. Nunca coloque óleo, alimentos ou objetos no ralo.",
          agency: "Eu posso fazer"
        }
      ]
    },
    living: {
      id: "living",
      image: "assets/rooms/sala/sala_1920x1080.png",
      eyebrow: "Cômodo explorável",
      title: "Sala",
      challengeLabel: "Responder ao desafio da sala",
      returnLabel: "Continuar na sala",
      guide: "Encontre os quatro pontos luminosos e descubra os recursos biológicos presentes na sala.",
      description: "Observe os objetos da sala e descubra de onde vêm seus materiais.",
      introTitle: "O que existe por trás dos objetos?",
      introExplanation: "Os pontos luminosos revelam materiais e seres vivos que se conectam à bioeconomia.",
      requiredHotspots: ["livros", "madeira", "fibras", "planta"],
      hotspots: [
        {
          id: "livros",
          label: "Livros",
          ariaLabel: "Investigar a pilha de livros",
          bounds: { x: 26.3, y: 46, width: 8.3, height: 9.5 },
          marker: { x: 30.6, y: 50.5 },
          title: "Papel que guarda histórias",
          explanation: "As páginas geralmente são produzidas com fibras vegetais. Quanto mais tempo um livro é cuidado, reparado e compartilhado, mais valor obtemos do recurso utilizado.",
          action: "Livros em bom estado podem ser trocados, doados ou levados a bibliotecas. A reciclagem é uma opção quando já não podem ser usados.",
          agency: "Eu posso fazer"
        },
        {
          id: "madeira",
          label: "Móvel de madeira",
          ariaLabel: "Investigar a estante de madeira",
          bounds: { x: 43.2, y: 20.5, width: 15, height: 48 },
          marker: { x: 48.5, y: 58.5 },
          title: "Madeira pode durar muitas histórias",
          explanation: "A madeira é um recurso biológico renovável somente quando sua origem e o manejo das florestas respeitam o tempo de regeneração.",
          action: "Antes de trocar um móvel, podemos cuidar, consertar, adaptar ou encontrar outra pessoa que possa utilizá-lo.",
          agency: "Podemos fazer juntos"
        },
        {
          id: "fibras",
          label: "Tapete de fibras",
          ariaLabel: "Investigar as fibras do tapete",
          bounds: { x: 38, y: 69, width: 28, height: 11 },
          marker: { x: 50, y: 73 },
          title: "Fibras que viram objetos",
          explanation: "Alguns cestos, tecidos e tapetes usam fibras de plantas. Ser de origem natural não garante baixo impacto: produção, transporte, durabilidade e descarte também importam.",
          action: "Escolha objetos duráveis, cuide deles e procure reparar ou reutilizar antes de descartar.",
          agency: "Eu posso fazer"
        },
        {
          id: "planta",
          label: "Planta",
          ariaLabel: "Investigar a planta sobre o aparador",
          bounds: { x: 34.6, y: 25, width: 8.4, height: 27 },
          marker: { x: 39.5, y: 36 },
          title: "Um ciclo vivo dentro da cidade",
          explanation: "A planta precisa de água, luz, nutrientes e tempo. Folhas secas e pequenas podas podem voltar ao ciclo orgânico quando existe compostagem adequada.",
          action: "Observe as necessidades da planta e peça ajuda a um adulto antes de podar, trocar o vaso ou usar qualquer produto.",
          agency: "Eu posso fazer"
        }
      ]
    },
    bedroom: {
      id: "bedroom",
      image: "assets/rooms/quarto/quarto_1920x1080.png",
      eyebrow: "Cômodo explorável",
      title: "Quarto",
      challengeLabel: "Responder ao desafio do quarto",
      returnLabel: "Continuar no quarto",
      guide: "Encontre os quatro pontos luminosos e investigue materiais presentes no quarto.",
      description: "Observe livros, tecidos, madeira e brinquedos antes de tomar decisões.",
      introTitle: "Quantos materiais vivem neste quarto?",
      introExplanation: "Objetos conhecidos podem esconder fibras vegetais, madeira, papel e oportunidades de reparo.",
      requiredHotspots: ["livro", "madeira", "tecidos", "brinquedo"],
      hotspots: [
        {
          id: "livro",
          label: "Livro aberto",
          ariaLabel: "Investigar o livro aberto sobre a cama",
          bounds: { x: 46, y: 54, width: 18, height: 14.5 },
          marker: { x: 54, y: 60.5 },
          title: "Um livro também vem de recursos biológicos",
          explanation: "O papel costuma ser produzido com fibras vegetais. Cuidar, reparar e compartilhar o livro prolonga o valor da matéria, da energia e do trabalho usados nele.",
          action: "Evite dobrar ou rasgar páginas e compartilhe livros que continuam em bom estado.",
          agency: "Eu posso fazer"
        },
        {
          id: "madeira",
          label: "Escrivaninha",
          ariaLabel: "Investigar a escrivaninha de madeira",
          bounds: { x: 20, y: 45, width: 23.5, height: 26 },
          marker: { x: 29.5, y: 49 },
          title: "Madeira feita para durar",
          explanation: "A escrivaninha pode guardar carbono e permanecer útil por muitos anos. A madeira só é renovável quando sua origem respeita a regeneração das florestas.",
          action: "Limpar corretamente, apertar peças e reparar pequenos danos evita uma troca antes da necessidade.",
          agency: "Podemos fazer juntos"
        },
        {
          id: "tecidos",
          label: "Roupa de cama",
          ariaLabel: "Investigar os tecidos da roupa de cama",
          bounds: { x: 28, y: 71.5, width: 40, height: 19 },
          marker: { x: 45, y: 78 },
          title: "A aparência não revela a fibra",
          explanation: "Uma colcha pode usar algodão, fibras artificiais, sintéticas ou misturas. A etiqueta ajuda a descobrir sua composição e os cuidados necessários.",
          action: "Cuidar, lavar conforme a orientação e reparar pequenos rasgos prolonga a vida do tecido.",
          agency: "Eu posso fazer"
        },
        {
          id: "brinquedo",
          label: "Brinquedo",
          ariaLabel: "Investigar o robô de brinquedo",
          bounds: { x: 5.5, y: 47, width: 7.8, height: 14.5 },
          marker: { x: 9.5, y: 53 },
          title: "Brincar por mais tempo",
          explanation: "Nem todo brinquedo é de origem biológica, mas reparar, compartilhar e reutilizar reduz o descarte e complementa uma economia mais circular.",
          action: "Se um brinquedo parar de funcionar, peça ajuda antes de descartá-lo. Pilhas exigem destinação específica.",
          agency: "Podemos fazer juntos",
          withAdult: true
        }
      ]
    },
    bedroomQuiz: {
      title: "Desafio do quarto",
      completionImpacts: { nature: 1, community: 1, resources: 1 },
      questions: [
        {
          id: "etiqueta-tecido",
          question: "Como descobrir do que a roupa de cama é feita?",
          options: [
            {
              id: "adivinhar-cor",
              label: "Adivinhar pela cor e pelo desenho",
              feedback: "A aparência não informa a composição. Tecidos parecidos podem usar fibras muito diferentes.",
              correct: false
            },
            {
              id: "consultar-etiqueta",
              label: "Consultar a etiqueta com ajuda de um adulto",
              feedback: "Boa escolha! A etiqueta informa a composição e como cuidar do tecido para fazê-lo durar mais.",
              correct: true
            },
            {
              id: "rasgar-tecido",
              label: "Rasgar um pedaço para tentar descobrir",
              feedback: "Isso danificaria um produto ainda útil e não é uma forma segura de identificar a fibra.",
              correct: false
            }
          ]
        },
        {
          id: "brinquedo-parado",
          question: "O robô parou de funcionar. O que fazer primeiro?",
          options: [
            {
              id: "robo-lixo",
              label: "Jogar o robô no lixo e pedir um brinquedo novo",
              feedback: "O brinquedo talvez precise apenas de pilha ou pequeno reparo. Descartá-lo agora desperdiçaria materiais.",
              correct: false
            },
            {
              id: "robo-abrir",
              label: "Abrir o robô sozinho e mexer nas pilhas para testar",
              feedback: "Crianças não devem abrir pilhas ou componentes elétricos. É necessário pedir ajuda a um adulto.",
              correct: false
            },
            {
              id: "robo-adulto",
              label: "Pedir a um adulto para verificar pilha e possibilidade de reparo",
              feedback: "Muito bem! Reparar prolonga o uso. Pilhas nunca devem ser abertas e precisam de coleta adequada.",
              correct: true
            }
          ]
        }
      ]
    },
    bathroom: {
      id: "bathroom",
      image: "assets/rooms/banheiro/banheiro_1920x1080.png",
      eyebrow: "Cômodo explorável",
      title: "Banheiro",
      challengeLabel: "Responder ao desafio do banheiro",
      returnLabel: "Continuar no banheiro",
      guide: "Encontre os quatro pontos luminosos e descubra ciclos de água, fibras e produtos de higiene.",
      description: "Observe o chuveiro, a toalha, o papel e o sabonete antes do desafio.",
      introTitle: "Para onde vão a água e os materiais?",
      introExplanation: "O banheiro conecta hábitos pessoais a recursos naturais e sistemas da cidade.",
      requiredHotspots: ["agua", "papel", "toalhas", "sabonete"],
      hotspots: [
        {
          id: "agua",
          label: "Água do chuveiro",
          ariaLabel: "Investigar o chuveiro e o uso da água",
          bounds: { x: 5, y: 11, width: 10.5, height: 13 },
          marker: { x: 10.5, y: 17.5 },
          title: "A água não começa na torneira",
          explanation: "Antes de chegar ao chuveiro, a água precisa ser captada, tratada e distribuída. Depois do uso, segue para outro sistema da cidade.",
          action: "Banhos adequados e sem demora evitam usar água e energia além da necessidade.",
          agency: "Eu posso fazer"
        },
        {
          id: "papel",
          label: "Papel higiênico",
          ariaLabel: "Investigar o papel higiênico",
          bounds: { x: 54, y: 53, width: 6.5, height: 10.5 },
          marker: { x: 57, y: 58.5 },
          title: "Celulose usada com responsabilidade",
          explanation: "O papel higiênico é feito principalmente de celulose, geralmente obtida de fibras vegetais. Seu uso precisa ser suficiente, sem desperdício.",
          action: "Use apenas a quantidade necessária. Outros resíduos não devem ser jogados no vaso sanitário.",
          agency: "Eu posso fazer"
        },
        {
          id: "toalhas",
          label: "Toalhas",
          ariaLabel: "Investigar as toalhas e suas fibras",
          bounds: { x: 30.5, y: 33.5, width: 11, height: 25 },
          marker: { x: 36, y: 44 },
          title: "Fibras que precisam de cuidado",
          explanation: "Toalhas podem conter algodão, fibras sintéticas ou misturas. Secar bem, lavar corretamente e reparar ajuda a usá-las por mais tempo.",
          action: "Pendure a toalha para secar e consulte sua etiqueta antes da lavagem.",
          agency: "Eu posso fazer"
        },
        {
          id: "sabonete",
          label: "Sabonete",
          ariaLabel: "Investigar o sabonete líquido",
          bounds: { x: 63, y: 44, width: 5.5, height: 12 },
          marker: { x: 65.1, y: 50.5 },
          title: "Origem biológica não resolve tudo",
          explanation: "Um produto pode ter ingredientes de origem vegetal e ainda gerar impactos na produção, embalagem, transporte e descarte.",
          action: "Use a quantidade necessária e, com um adulto, compare composição, segurança, durabilidade e opções de refil.",
          agency: "Podemos fazer juntos"
        }
      ]
    },
    bathroomQuiz: {
      title: "Desafio do banheiro",
      completionImpacts: { nature: 1, community: 1, resources: 1 },
      questions: [
        {
          id: "banho-responsavel",
          question: "Qual hábito usa água e energia com mais cuidado durante o banho?",
          options: [
            {
              id: "banho-adequado",
              label: "Tomar um banho adequado, sem prolongar além da necessidade",
              feedback: "Boa escolha! Isso preserva conforto e higiene sem desperdiçar água e energia.",
              correct: true
            },
            {
              id: "banho-demora",
              label: "Deixar o chuveiro ligado enquanto faço outras coisas",
              feedback: "A água tratada e a energia continuam sendo usadas sem cumprir a função do banho.",
              correct: false
            },
            {
              id: "banho-sem-higiene",
              label: "Evitar todo banho para não usar água",
              feedback: "Higiene também é importante. O objetivo é usar a quantidade adequada, não abandonar uma necessidade de saúde.",
              correct: false
            }
          ]
        },
        {
          id: "produto-natural",
          question: "Um sabonete diz ter ingrediente vegetal. Isso basta para afirmar que ele é sustentável?",
          options: [
            {
              id: "natural-sempre",
              label: "Sim, todo ingrediente vegetal é automaticamente sustentável",
              feedback: "A origem é apenas uma parte. Produção, quantidade usada, embalagem, transporte e descarte também importam.",
              correct: false
            },
            {
              id: "avaliar-conjunto",
              label: "Não; é preciso avaliar segurança, produção, embalagem e uso",
              feedback: "Muito bem! Uma solução de base biológica precisa ser analisada em todo o seu ciclo.",
              correct: true
            },
            {
              id: "usar-muito",
              label: "Sim, e por isso podemos usar a quantidade que quisermos",
              feedback: "Mesmo um produto adequado deve ser usado apenas na quantidade necessária para evitar desperdício.",
              correct: false
            }
          ]
        }
      ]
    },
    livingQuiz: {
      location: "Minha Casa · Sala",
      title: "Desafio da sala",
      intro: "Você encontrou recursos biológicos escondidos nos objetos da sala. Agora escolha como prolongar o valor desses materiais.",
      concept: "Usar por mais tempo, reparar e compartilhar produtos de origem biológica reduz desperdícios e evita retirar novos recursos antes da necessidade.",
      completionImpacts: { nature: 1, community: 1, resources: 1 },
      questions: [
        {
          id: "livro-sem-uso",
          question: "Um livro está em bom estado, mas ninguém mais o lê. Qual caminho aproveita melhor esse recurso?",
          options: [
            {
              id: "livro-lixo",
              label: "Jogar o livro no lixo comum para liberar espaço",
              feedback: "O livro ainda pode cumprir sua função. Descartá-lo agora encerra cedo demais o uso das fibras, do trabalho e da energia empregados nele.",
              correct: false
            },
            {
              id: "livro-arrancar",
              label: "Arrancar as páginas para usar apenas algumas delas",
              feedback: "Isso impede que outra pessoa aproveite o livro completo. Primeiro devemos preservar sua função; reutilizar partes vem apenas quando ele já não pode ser reparado.",
              correct: false
            },
            {
              id: "livro-compartilhar",
              label: "Compartilhar, trocar ou doar para outra pessoa ou biblioteca",
              feedback: "Boa escolha! O mesmo material continua gerando conhecimento e novas experiências antes de chegar ao fim de sua vida útil.",
              correct: true
            }
          ]
        },
        {
          id: "mesa-bamba",
          question: "Uma gaveta do aparador de madeira ficou frouxa. O que fazer primeiro?",
          options: [
            {
              id: "mesa-reparar",
              label: "Pedir ajuda a um adulto para avaliar e consertar a gaveta",
              feedback: "Muito bem! Um reparo seguro pode prolongar a vida da madeira e conservar o valor já incorporado ao móvel.",
              correct: true
            },
            {
              id: "mesa-descartar",
              label: "Descartar o aparador e comprar outro imediatamente",
              feedback: "Uma gaveta frouxa não precisa encerrar a vida do móvel. Um novo aparador exigiria mais materiais, produção e transporte.",
              correct: false
            },
            {
              id: "mesa-usar-bamba",
              label: "Continuar usando a gaveta frouxa sem avisar ninguém da casa",
              feedback: "Uma gaveta solta pode cair ou prender os dedos. A criança deve avisar um adulto para que o móvel seja avaliado com segurança.",
              correct: false
            }
          ]
        }
      ]
    },
    quiz: {
      location: "Minha Casa · Cozinha",
      title: "Desafio da cozinha",
      intro: "Você explorou os objetos da cozinha. Agora use as descobertas para decidir como esses recursos podem seguir por caminhos melhores.",
      concept: "Na bioeconomia urbana, prevenir desperdícios, separar materiais e conectar a casa aos sistemas da comunidade ajuda recursos biológicos a permanecerem em ciclos úteis.",
      completionImpacts: { nature: 1, community: 1, resources: 1 },
      questions: [
        {
          id: "oleo-usado",
          question: "Depois que o óleo de cozinha esfriou, qual é a opção mais segura?",
          options: [
            {
              id: "oleo-pia",
              label: "Despejar o óleo na pia e deixar a água da torneira levar tudo",
              feedback: "A pia não faz o óleo desaparecer. Ele pode entupir tubulações e prejudicar a água.",
              correct: false
            },
            {
              id: "oleo-quente",
              label: "Colocar o óleo ainda quente em qualquer garrafa que estiver por perto",
              feedback: "Óleo quente pode causar queimaduras e danificar recipientes. Somente um adulto deve manipulá-lo depois que esfriar.",
              correct: false
            },
            {
              id: "oleo-coleta",
              label: "Pedir a um adulto que guarde em recipiente fechado e procure a coleta local",
              feedback: "Boa decisão! A participação da criança é observar e pedir ajuda. A coleta adequada depende dos serviços existentes na cidade.",
              correct: true
            }
          ]
        },
        {
          id: "restos-alimentos",
          question: "O que devemos fazer primeiro para lidar melhor com restos de alimentos?",
          options: [
            {
              id: "prevenir-separar",
              label: "Evitar desperdício e separar os resíduos inevitáveis para uma solução disponível",
              feedback: "Muito bem! Primeiro prevenimos perdas. Depois, resíduos inevitáveis podem seguir para compostagem ou coleta orgânica, quando essas soluções existirem.",
              correct: true
            },
            {
              id: "produzir-sobra",
              label: "Pegar mais comida do que precisamos e pensar no resíduo depois",
              feedback: "Tratar resíduos é importante, mas evitar que alimentos próprios sejam desperdiçados deve vir antes.",
              correct: false
            },
            {
              id: "misturar-tudo",
              label: "Misturar alimentos, embalagens e outros materiais na mesma lixeira",
              feedback: "Misturar materiais dificulta seu aproveitamento. É importante conhecer a separação e os serviços disponíveis no local.",
              correct: false
            }
          ]
        }
      ]
    }
  }
};
