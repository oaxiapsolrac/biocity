window.BIOCITY_CONTENT = {
  language: "pt-BR",
  // bounds: área clicável de cada lugar, em % da imagem do mapa (assets/mapa/mapa_cidade_1920x1080.webp)
  places: [
    {
      id: "casa",
      number: 1,
      name: "Minha Casa",
      type: "Eu posso começar",
      shortDescription: "Descubra novos caminhos para os restos do lanche.",
      bounds: { top: 4, left: 11, width: 15.5, height: 21 },
      icon: "home",
      title: "Para onde vai a casca?",
      intro: "Depois do lanche, uma casca de banana ficou sobre a mesa. Ela parece apenas lixo, mas ainda guarda matéria orgânica e nutrientes.",
      concept: "Na bioeconomia, recursos biológicos podem circular. Os resíduos inevitáveis dos alimentos podem retornar ao solo quando existe uma solução segura de compostagem.",
      agency: "Podemos fazer juntos",
      question: "O que você faria com a casca?",
      options: [
        {
          id: "pia",
          label: "Jogaria na pia ou no vaso sanitário",
          feedback: "A casca pode entupir tubulações e não deve seguir pelo esgoto. A água também é um recurso que precisamos proteger.",
          correct: false
        },
        {
          id: "misturado",
          label: "Misturaria com todo o lixo da casa",
          feedback: "Quando resíduos orgânicos ficam misturados, torna-se mais difícil aproveitar seus nutrientes. Nem toda cidade possui coleta separada, mas podemos investigar as opções locais.",
          correct: false
        },
        {
          id: "compostagem",
          label: "Separaria e pediria ajuda para usar uma composteira ou coleta orgânica",
          feedback: "Boa escolha! Com orientação de um adulto e uma solução disponível, a casca pode virar composto e devolver nutrientes ao solo.",
          correct: true,
          impacts: { nature: 1, community: 1, resources: 1 }
        }
      ]
    },
    {
      id: "escola",
      number: 2,
      name: "Escola",
      type: "Podemos fazer juntos",
      shortDescription: "Descubra a bioeconomia na sala de aula, no refeitório, na horta e no pátio.",
      bounds: { top: 4, left: 41, width: 20, height: 22 },
      icon: "school",
      title: "Um lanche do tamanho da fome",
      intro: "Na hora do lanche, muitas crianças pegam mais comida do que conseguem comer. No fim, alimentos ainda próprios acabam descartados.",
      concept: "Evitar o desperdício vem antes de tratar o resíduo. Produzir alimentos utiliza solo, água, energia, trabalho e recursos biológicos.",
      agency: "Podemos fazer juntos",
      question: "Qual proposta ajuda a turma primeiro?",
      options: [
        {
          id: "porcao",
          label: "Pegar uma porção menor e repetir se ainda houver fome",
          feedback: "Muito bem! Planejar a porção previne o desperdício. A escola também pode definir um destino seguro para os resíduos inevitáveis.",
          correct: true,
          impacts: { nature: 1, community: 1, resources: 1 }
        },
        {
          id: "obrigar",
          label: "Obrigar todas as crianças a comer tudo",
          feedback: "Cuidar dos alimentos não deve ignorar a fome, a saúde ou o bem-estar de cada criança. É melhor ajustar as porções e permitir repetir.",
          correct: false
        },
        {
          id: "esconder",
          label: "Esconder as sobras para ninguém perceber",
          feedback: "Esconder o problema não reduz o desperdício. A turma pode observar as sobras e construir uma solução com a escola.",
          correct: false
        }
      ]
    },
    {
      id: "mercado",
      number: 3,
      name: "Mercado",
      type: "Escolhas do cotidiano",
      shortDescription: "Veja como escolher, conservar e doar alimentos sem desperdício.",
      bounds: { top: 15, left: 77, width: 20, height: 23 },
      icon: "market",
      title: "A fruta diferente",
      intro: "Uma fruta está com formato diferente das outras, mas continua fresca e própria para consumo. Muitas pessoas passam por ela sem olhar.",
      concept: "Parte das perdas de alimentos acontece por padrões de aparência. Valorizar alimentos seguros, mesmo fora do padrão visual, aproveita melhor os recursos usados na produção.",
      agency: "Eu posso fazer",
      question: "Como escolher sem desperdiçar?",
      options: [
        {
          id: "aparencia",
          label: "Escolher apenas as frutas com formato perfeito",
          feedback: "Formato e tamanho nem sempre indicam qualidade. Quando alimentos seguros são rejeitados apenas pela aparência, recursos também são desperdiçados.",
          correct: false
        },
        {
          id: "seguranca",
          label: "Verificar com um adulto se está própria e considerar escolhê-la",
          feedback: "Ótima decisão! Primeiro vem a segurança do alimento. Se estiver próprio, uma aparência diferente não precisa transformá-lo em desperdício.",
          correct: true,
          impacts: { nature: 1, community: 1, resources: 1 }
        },
        {
          id: "qualquer",
          label: "Levar qualquer alimento sem verificar seu estado",
          feedback: "Evitar desperdício não significa ignorar a segurança. Uma pessoa adulta deve ajudar a observar conservação, validade e sinais de deterioração.",
          correct: false
        }
      ]
    },
    {
      id: "biblioteca",
      number: 4,
      name: "Biblioteca",
      type: "Materiais que contam histórias",
      shortDescription: "Descubra as muitas vidas do papel e dos livros.",
      bounds: { top: 33, left: 6, width: 15, height: 24 },
      icon: "library",
      title: "Quantas vidas tem uma folha?",
      intro: "Uma atividade ocupou apenas um lado de uma folha. Depois da aula, o papel ainda limpo iria direto para a lixeira.",
      concept: "O papel costuma ser produzido com fibras de origem vegetal. Usar bem, reutilizar e reciclar ajuda a aproveitar esse recurso por mais tempo.",
      agency: "Eu posso fazer",
      question: "Qual sequência aproveita melhor a folha?",
      options: [
        {
          id: "amassar",
          label: "Amassar a folha imediatamente e jogar no lixo comum",
          feedback: "Ainda havia espaço útil. Antes de descartar, podemos reduzir o consumo e reutilizar. Depois, a coleta adequada permite reciclar.",
          correct: false
        },
        {
          id: "reusar",
          label: "Usar o outro lado e, no fim, separar para reciclagem onde ela existir",
          feedback: "Você prolongou a vida do material! Reduzir, reutilizar e encaminhar corretamente evita que novas fibras sejam usadas antes da hora.",
          correct: true,
          impacts: { nature: 1, community: 1, resources: 1 }
        },
        {
          id: "guardar",
          label: "Guardar todas as folhas para sempre, mesmo sem uso",
          feedback: "Guardar sem finalidade apenas muda o lugar do problema. O melhor é usar com cuidado e encaminhar o material quando terminar sua vida útil.",
          correct: false
        }
      ]
    },
    {
      id: "praca",
      number: 5,
      name: "Praça Bio",
      type: "A cidade também participa",
      shortDescription: "Siga o caminho das folhas, da água da chuva e do pólen.",
      bounds: { top: 38, left: 35, width: 34, height: 22 },
      icon: "park",
      title: "As folhas da praça",
      intro: "Muitas folhas caíram das árvores. Algumas cobrem o solo; outras estão sobre o caminho por onde as pessoas passam.",
      concept: "Folhas podem proteger o solo e devolver nutrientes, mas o espaço também precisa continuar seguro e acessível. A solução depende do lugar.",
      agency: "A cidade precisa fazer",
      question: "Que plano considera natureza e pessoas?",
      options: [
        {
          id: "queimar",
          label: "Juntar e queimar todas as folhas",
          feedback: "A queima produz fumaça, desperdiça matéria orgânica e pode causar incêndios. Essa não é uma prática segura.",
          correct: false
        },
        {
          id: "planejar",
          label: "Liberar os caminhos e usar parte das folhas no solo ou em compostagem adequada",
          feedback: "Boa solução! O caminho permanece acessível e parte da matéria orgânica volta ao ciclo, conforme o manejo da praça.",
          correct: true,
          impacts: { nature: 1, community: 1, resources: 1 }
        },
        {
          id: "ignorar",
          label: "Deixar todas as folhas exatamente onde caíram",
          feedback: "Em canteiros isso pode ajudar o solo, mas folhas sobre caminhos podem dificultar a passagem. É preciso observar cada espaço.",
          correct: false
        }
      ]
    },
    {
      id: "bairro",
      number: 6,
      name: "Meu Bairro",
      type: "Uma rede de soluções",
      shortDescription: "Conheça a rede que dá um novo destino aos resíduos.",
      bounds: { top: 60, left: 59, width: 39, height: 36 },
      icon: "neighborhood",
      title: "Óleo usado não desaparece",
      intro: "Depois de cozinhar, uma família guardou óleo usado em uma garrafa fechada. Agora precisa encontrar uma destinação segura.",
      concept: "Alguns resíduos de origem biológica podem ser transformados em novos produtos, mas isso exige coleta, conhecimento e condições seguras. Crianças não devem manipular óleo quente nem fabricar produtos químicos.",
      agency: "Podemos fazer juntos",
      question: "Qual é o próximo passo mais seguro?",
      options: [
        {
          id: "ralo",
          label: "Despejar no ralo para esvaziar a garrafa",
          feedback: "O óleo pode entupir tubulações e prejudicar a água. Ele nunca deve ser despejado no ralo.",
          correct: false
        },
        {
          id: "coleta",
          label: "Pedir a um adulto que procure um ponto de coleta local",
          feedback: "Essa é a escolha segura! Uma rede de coleta pode encaminhar o óleo para tratamento e aproveitamento apropriados.",
          correct: true,
          impacts: { nature: 1, community: 1, resources: 1 }
        },
        {
          id: "experimento",
          label: "Tentar transformar o óleo sozinho em casa",
          feedback: "Algumas transformações usam substâncias perigosas. Crianças não devem tentar fazê-las. A participação segura é ajudar a localizar a coleta com um adulto.",
          correct: false
        }
      ]
    }
  ]
};
