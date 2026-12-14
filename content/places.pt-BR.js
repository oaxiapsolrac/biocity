// Lugares da cidade com visão geral e quatro ambientes exploráveis (mesma estrutura da casa).
// bounds das áreas da visão geral: top/left/width/height em % da imagem.
// bounds dos objetos: x/y/width/height em % da imagem; marker: ponto do ✦, da etiqueta e do ✓.
(() => {
  const IMPACTS = { nature: 1, community: 1, resources: 1 };
  const base = "assets/lugares";

  function environment(data) {
    return {
      eyebrow: "Ambiente explorável",
      panelPlacement: "right",
      requiredHotspots: data.hotspots.map((hotspot) => hotspot.id),
      ...data,
      quiz: { completionImpacts: IMPACTS, ...data.quiz }
    };
  }

  window.BIOCITY_PLACES = {
    escola: {
      name: "Escola",
      eyebrow: "Segunda parada",
      description: "Escolha um ambiente e descubra como a turma pode praticar a bioeconomia.",
      areaNoun: "ambiente",
      enterLabel: "Entrar na escola",
      backLabel: "Voltar à escola",
      progressLabel: "Ambientes concluídos",
      stageChip: "Etapa 1 · Explore a escola",
      overviewHeading: "Em qual ambiente você quer entrar?",
      overviewText: "Observe a escola por dentro e toque em um dos ambientes iluminados.",
      overviewTip: "Os quatro ambientes estão disponíveis. Escolha onde deseja explorar.",
      overviewImage: `${base}/escola/00-visao-geral/escola_visao_geral_1920x1080.webp`,
      overviewAlt: "Escola em corte: sala de aula e horta no terraço em cima, refeitório e pátio embaixo",
      overviewRegionLabel: "Escola em corte com sala de aula, horta, refeitório e pátio; em telas pequenas, arraste para os lados",
      areas: [
        { envId: "escola-sala-de-aula", slug: "sala-de-aula", name: "Sala de aula", bounds: { top: 18, left: 7, width: 42, height: 31 } },
        { envId: "escola-horta", slug: "horta", name: "Horta no terraço", bounds: { top: 15, left: 51, width: 41, height: 33 } },
        { envId: "escola-refeitorio", slug: "refeitorio", name: "Refeitório", bounds: { top: 51, left: 7, width: 42, height: 36 } },
        { envId: "escola-patio", slug: "patio", name: "Pátio", bounds: { top: 51, left: 51, width: 41, height: 36 } }
      ],
      environments: {
        "escola-sala-de-aula": environment({
          image: `${base}/escola/01-sala-de-aula/sala_de_aula_1920x1080.webp`,
          title: "Sala de aula",
          challengeLabel: "Responder ao desafio da sala de aula",
          returnLabel: "Continuar na sala de aula",
          guide: "Encontre os quatro pontos luminosos e descubra o que vem das plantas na sala de aula.",
          description: "Papel, madeira, cortiça e sementes também fazem parte da bioeconomia.",
          introTitle: "O que a sala de aula esconde?",
          introExplanation: "Muitos materiais da escola vêm de plantas. Toque nos pontos luminosos para descobrir.",
          hotspots: [
            {
              id: "caderno", label: "Caderno e folhas", ariaLabel: "Investigar o caderno e as folhas de papel",
              bounds: { x: 5, y: 68, width: 40, height: 15 }, marker: { x: 25, y: 74 },
              title: "O papel vem das plantas",
              explanation: "O papel é feito de fibras de árvores. Usar os dois lados da folha faz o mesmo papel render mais.",
              action: "Antes de pegar uma folha nova, veja se o outro lado ainda está livre.",
              agency: "Eu posso fazer"
            },
            {
              id: "lapis", label: "Lápis de madeira", ariaLabel: "Investigar o estojo com lápis de madeira",
              bounds: { x: 53, y: 65, width: 20, height: 18 }, marker: { x: 62.5, y: 73 },
              title: "Madeira até o último pedacinho",
              explanation: "A madeira do lápis vem de árvores, que levam anos para crescer. Um lápis curto ainda serve para escrever.",
              action: "Use o lápis até ficar bem pequeno e guarde os tocos para desenhar.",
              agency: "Eu posso fazer"
            },
            {
              id: "cortica", label: "Cortiça", ariaLabel: "Investigar o mural de cortiça",
              bounds: { x: 66, y: 10, width: 21, height: 33 }, marker: { x: 67, y: 27 }, labelAlign: "end",
              title: "Uma casca que cresce de novo",
              explanation: "A cortiça é a casca de uma árvore chamada sobreiro. Ela é retirada sem cortar a árvore e volta a crescer.",
              action: "Com a turma, cuide do mural para que ele dure muitos anos.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "feijao", label: "Feijão germinando", ariaLabel: "Investigar o copo com feijão germinando",
              bounds: { x: 18, y: 30, width: 9, height: 19 }, marker: { x: 22.5, y: 40 },
              title: "Uma semente vira planta",
              explanation: "Com água, a semente de feijão brota. Depois, com luz, vira uma planta. Muitos alimentos começam assim.",
              action: "Observe o broto todos os dias e conte à turma o que mudou.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio da sala de aula",
            questions: [
              {
                id: "folha-um-lado",
                question: "Sua folha tem desenho só de um lado. O que fazer com ela?",
                options: [
                  { id: "usar-reciclar", label: "Usar o outro lado e depois separar para reciclar", correct: true,
                    feedback: "Boa escolha! Usar os dois lados faz o papel render. Depois, a reciclagem aproveita as fibras de novo." },
                  { id: "amassar", label: "Amassar e jogar no lixo comum agora mesmo", correct: false,
                    feedback: "Ainda havia espaço para usar. No lixo comum, as fibras do papel se perdem." },
                  { id: "gaveta", label: "Guardar a folha na gaveta e não usar mais", correct: false,
                    feedback: "Guardada sem uso, a folha não ajuda ninguém. O melhor é usar o outro lado." }
                ]
              },
              {
                id: "cortica-bioeconomia",
                question: "Por que a cortiça do mural é um bom exemplo de bioeconomia?",
                options: [
                  { id: "plastico", label: "Porque ela é feita de plástico e dura para sempre", correct: false,
                    feedback: "A cortiça não é plástico. Ela vem da casca de uma árvore." },
                  { id: "derrubar", label: "Porque é preciso derrubar a árvore inteira para tirá-la", correct: false,
                    feedback: "Não precisa! A casca é retirada com cuidado e a árvore continua viva." },
                  { id: "casca-renova", label: "Porque a casca sai sem cortar a árvore e volta a crescer", correct: true,
                    feedback: "Isso mesmo! Usar um recurso sem destruir a planta permite que ele se renove." }
                ]
              }
            ]
          }
        }),
        "escola-refeitorio": environment({
          image: `${base}/escola/02-refeitorio/refeitorio_1920x1080.webp`,
          title: "Refeitório",
          challengeLabel: "Responder ao desafio do refeitório",
          returnLabel: "Continuar no refeitório",
          guide: "Encontre os quatro pontos luminosos e descubra como a turma pode evitar desperdício.",
          description: "Comida, sobras e copos mostram escolhas que a turma pode fazer junta.",
          introTitle: "O que acontece com a comida da escola?",
          introExplanation: "Produzir alimentos usa solo, água e trabalho. Toque nos pontos luminosos para investigar.",
          hotspots: [
            {
              id: "bandeja", label: "Bandeja com porção", ariaLabel: "Investigar a bandeja com o prato de comida",
              bounds: { x: 2, y: 66, width: 38, height: 15 }, marker: { x: 22, y: 72 },
              title: "Uma porção do tamanho da fome",
              explanation: "Quando pegamos só o que vamos comer, sobra menos comida no prato. Se ainda tiver fome, dá para repetir.",
              action: "Sirva uma porção menor e volte para repetir, se quiser.",
              agency: "Eu posso fazer"
            },
            {
              id: "frutas", label: "Cesta de frutas", ariaLabel: "Investigar a cesta de frutas no balcão",
              bounds: { x: 16, y: 24, width: 15, height: 16 }, marker: { x: 23, y: 32 },
              title: "Frutas vêm do trabalho no campo",
              explanation: "Cada fruta precisou de solo, água, sol e do trabalho de agricultores. Desperdiçar uma fruta desperdiça tudo isso.",
              action: "Escolha a fruta que você vai comer e coloque a casca no lugar certo.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "sobras", label: "Sobras", ariaLabel: "Investigar o balde de sobras e a balança",
              bounds: { x: 62, y: 25, width: 18, height: 29 }, marker: { x: 67, y: 41 }, labelAlign: "end",
              title: "Medir para entender",
              explanation: "Pesar as sobras mostra quanta comida a turma deixa no prato. Com esse número, fica mais fácil combinar mudanças.",
              action: "Com a turma e os professores, pesem as sobras durante uma semana.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "copos", label: "Copo e caneca", ariaLabel: "Investigar o copo descartável e a caneca lavável",
              bounds: { x: 56, y: 59, width: 20, height: 18 }, marker: { x: 63.5, y: 67 },
              title: "Feito de planta não basta",
              explanation: "Alguns copos descartáveis são feitos de plantas, mas muitos só se desfazem em usinas especiais. A caneca lavável evita esse lixo.",
              action: "Traga sua caneca ou garrafinha e lave depois de usar.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio do refeitório",
            questions: [
              {
                id: "servir",
                question: "Qual é o melhor jeito de se servir no refeitório?",
                options: [
                  { id: "encher", label: "Encher o prato com tudo de uma vez", correct: false,
                    feedback: "Um prato muito cheio costuma deixar sobras. Elas acabam virando resíduo." },
                  { id: "porcao", label: "Pegar uma porção menor e repetir se tiver fome", correct: true,
                    feedback: "Boa escolha! Assim você come o que precisa e sobra menos comida." },
                  { id: "sobremesa", label: "Pegar só a sobremesa e deixar a comida de lado", correct: false,
                    feedback: "Seu corpo precisa de vários alimentos. E a comida deixada de lado vira desperdício." }
                ]
              },
              {
                id: "copo-planta",
                question: "Um copo diz que é feito de planta. Isso resolve o problema do lixo?",
                options: [
                  { id: "quantos", label: "Sim, então podemos usar quantos copos quisermos", correct: false,
                    feedback: "Mesmo feitos de planta, os copos viram lixo. Muitos só se desfazem em usinas especiais." },
                  { id: "some", label: "Sim, porque todo copo de planta some sozinho na natureza", correct: false,
                    feedback: "Muitos não somem sozinhos. Eles precisam de condições especiais para se decompor." },
                  { id: "caneca", label: "Não; usar uma caneca lavável evita esse lixo", correct: true,
                    feedback: "Muito bem! A origem é só uma parte. Usar a mesma caneca muitas vezes gera menos resíduos." }
                ]
              }
            ]
          }
        }),
        "escola-horta": environment({
          panelPlacement: "bottom",
          image: `${base}/escola/03-horta-no-terraco/horta_no_terraco_1920x1080.webp`,
          title: "Horta no terraço",
          challengeLabel: "Responder ao desafio da horta",
          returnLabel: "Continuar na horta",
          guide: "Encontre os quatro pontos luminosos e descubra como a escola pode plantar alimentos.",
          description: "Na cidade também dá para plantar, adubar e economizar água.",
          introTitle: "Como uma horta funciona no alto do prédio?",
          introExplanation: "Solo, água, minhocas e insetos trabalham juntos. Toque nos pontos luminosos para descobrir.",
          hotspots: [
            {
              id: "canteiro", label: "Canteiro de hortaliças", ariaLabel: "Investigar o canteiro com alface, cebolinha e tomate",
              bounds: { x: 23, y: 22, width: 45, height: 28 }, marker: { x: 45, y: 40 },
              title: "Comida plantada na escola",
              explanation: "Alface, cebolinha e tomate podem crescer no terraço. A palha em volta protege o solo do sol e guarda a umidade.",
              action: "Ajude a regar e a colher, com orientação de um adulto.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "minhocario", label: "Minhocário", ariaLabel: "Investigar o minhocário de caixas de madeira",
              bounds: { x: 4, y: 37, width: 18, height: 41 }, marker: { x: 13, y: 51.5 },
              title: "Minhocas que fazem adubo",
              explanation: "As minhocas comem cascas de frutas e de legumes e produzem um adubo que deixa a terra fértil.",
              action: "Leve cascas do refeitório para o minhocário, sem carne, óleo ou comida salgada.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "chuva", label: "Barril de chuva", ariaLabel: "Investigar o barril que guarda a água da chuva",
              bounds: { x: 71, y: 28, width: 23, height: 46 }, marker: { x: 80, y: 51 },
              title: "Água da chuva para a horta",
              explanation: "A calha leva a água do telhado até o barril. Essa água pode regar as plantas e poupar a água tratada.",
              action: "Use o regador com a água do barril e mantenha o barril tampado para evitar mosquitos.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "flores", label: "Flores e abelhas", ariaLabel: "Investigar os vasos de flores com abelhas",
              bounds: { x: 35, y: 50.5, width: 26, height: 31.5 }, marker: { x: 48, y: 51.5 },
              title: "Abelhas ajudam a formar frutos",
              explanation: "Ao visitar as flores, as abelhas levam o pólen de uma flor para outra. Assim muitas plantas formam frutos e sementes.",
              action: "Observe as abelhas de longe, sem tocar nelas.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio da horta",
            questions: [
              {
                id: "minhocario-recebe",
                question: "O que pode ir para o minhocário da escola?",
                options: [
                  { id: "carne", label: "Restos de carne e comida salgada", correct: false,
                    feedback: "Carne e sal fazem mal às minhocas e atraem bichos. O minhocário recebe cascas de frutas e legumes." },
                  { id: "cascas", label: "Cascas de frutas e de legumes", correct: true,
                    feedback: "Isso mesmo! As minhocas transformam essas cascas em adubo para a horta." },
                  { id: "embalagens", label: "Embalagens de plástico do lanche", correct: false,
                    feedback: "Plástico não vira adubo. Ele precisa ir para a coleta seletiva." }
                ]
              },
              {
                id: "barril",
                question: "Por que guardar a água da chuva no barril?",
                options: [
                  { id: "regar", label: "Para regar a horta e poupar a água tratada", correct: true,
                    feedback: "Muito bem! A água tratada fica para beber, cozinhar e tomar banho." },
                  { id: "parada", label: "Para deixar o barril aberto e cheio de água parada", correct: false,
                    feedback: "Água parada e aberta pode virar criadouro de mosquitos. O barril precisa ficar tampado." },
                  { id: "nao-cuidar", label: "Para não precisar mais cuidar das plantas", correct: false,
                    feedback: "As plantas continuam precisando de cuidado. A água da chuva só ajuda na rega." }
                ]
              }
            ]
          }
        }),
        "escola-patio": environment({
          image: `${base}/escola/04-patio/patio_1920x1080.webp`,
          title: "Pátio",
          challengeLabel: "Responder ao desafio do pátio",
          returnLabel: "Continuar no pátio",
          guide: "Encontre os quatro pontos luminosos e descubra a bioeconomia na hora do recreio.",
          description: "Árvores, lixeiras, lanches e brinquedos fazem parte do recreio.",
          introTitle: "O que o recreio tem a ver com a natureza?",
          introExplanation: "Na hora de brincar e lanchar também fazemos escolhas. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "arvore", label: "Árvore e folhas", ariaLabel: "Investigar a árvore e as folhas do canteiro",
              bounds: { x: 2, y: 5, width: 31, height: 48 }, marker: { x: 17, y: 46 },
              title: "Sombra e folhas que viram adubo",
              explanation: "A árvore dá sombra e refresca o pátio. As folhas que caem no canteiro protegem o solo e viram nutrientes.",
              action: "Deixe as folhas no canteiro e avise um adulto se houver galhos no caminho.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "lixeiras", label: "Lixeiras separadas", ariaLabel: "Investigar as lixeiras de cores diferentes",
              bounds: { x: 35, y: 30, width: 27, height: 21 }, marker: { x: 48, y: 41 },
              title: "Cada resíduo no seu lugar",
              explanation: "Nesta escola, a lixeira marrom com a folha recebe restos de comida. Separados, eles podem virar adubo em vez de ir para o aterro.",
              action: "Olhe o desenho de cada lixeira antes de jogar algo fora.",
              agency: "Eu posso fazer"
            },
            {
              id: "lancheira", label: "Lancheira", ariaLabel: "Investigar a lancheira com pote, fruta e guardanapo de pano",
              bounds: { x: 12, y: 54, width: 27, height: 26 }, marker: { x: 25, y: 67 },
              title: "Um lanche com menos lixo",
              explanation: "Pote reutilizável, fruta inteira e guardanapo de pano geram menos embalagens descartáveis.",
              action: "Com sua família, monte o lanche em potes que voltam para casa.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "brinquedos", label: "Brinquedos", ariaLabel: "Investigar a peteca de palha e a corda de fibra natural",
              bounds: { x: 62, y: 56, width: 31, height: 25 }, marker: { x: 67, y: 69 }, labelAlign: "end",
              title: "Brinquedos feitos de plantas",
              explanation: "A peteca pode ser feita com palha de milho, e a corda, com fibras de sisal. Partes de plantas também viram brinquedos.",
              action: "Cuide dos brinquedos da escola e avise quando precisarem de conserto.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio do pátio",
            questions: [
              {
                id: "casca-banana",
                question: "Sobrou casca de banana no recreio. Onde ela deve ir?",
                options: [
                  { id: "chao", label: "No chão do pátio, porque ela é natural", correct: false,
                    feedback: "No chão, a casca pode fazer alguém escorregar e atrair bichos. O lugar certo é a lixeira de orgânicos." },
                  { id: "papel", label: "Na lixeira do papel, porque está mais perto", correct: false,
                    feedback: "Misturada com papel, a casca atrapalha a reciclagem. Ela vai para a lixeira marrom." },
                  { id: "marrom", label: "Na lixeira marrom, que recebe restos de comida", correct: true,
                    feedback: "Boa escolha! Separada, a casca pode virar adubo." }
                ]
              },
              {
                id: "lanche-lixo",
                question: "Qual lanche gera menos lixo?",
                options: [
                  { id: "pote", label: "Fruta e sanduíche num pote que volta para casa", correct: true,
                    feedback: "Muito bem! O pote é usado muitas vezes, e a fruta já vem na própria casca." },
                  { id: "pacotinhos", label: "Biscoitos em vários pacotinhos de plástico separados", correct: false,
                    feedback: "Cada pacotinho vira um resíduo. Um pote reutilizável evita esse lixo." },
                  { id: "caixinha", label: "Suco de caixinha tomado com canudo de plástico", correct: false,
                    feedback: "A caixinha e o canudo vão para o lixo depois de um único uso." }
                ]
              }
            ]
          }
        })
      }
    },

    mercado: {
      name: "Mercado",
      eyebrow: "Terceira parada",
      description: "Escolha um ambiente e descubra como escolher, conservar e aproveitar os alimentos.",
      areaNoun: "ambiente",
      enterLabel: "Entrar no mercado",
      backLabel: "Voltar ao mercado",
      progressLabel: "Ambientes concluídos",
      stageChip: "Etapa 1 · Explore o mercado",
      overviewHeading: "Em qual ambiente você quer entrar?",
      overviewText: "Observe o mercado por dentro e toque em um dos ambientes iluminados.",
      overviewTip: "Os quatro ambientes estão disponíveis. Escolha onde deseja explorar.",
      overviewImage: `${base}/mercado/00-visao-geral/mercado_visao_geral_1920x1080.webp`,
      overviewAlt: "Mercado em corte: padaria e estoque em cima, hortifrúti e caixa embaixo",
      overviewRegionLabel: "Mercado em corte com padaria, estoque, hortifrúti e caixa; em telas pequenas, arraste para os lados",
      areas: [
        { envId: "mercado-padaria", slug: "padaria", name: "Padaria", bounds: { top: 22, left: 13, width: 37, height: 27 } },
        { envId: "mercado-estoque", slug: "estoque", name: "Estoque e doações", bounds: { top: 22, left: 50, width: 36, height: 27 } },
        { envId: "mercado-hortifruti", slug: "hortifruti", name: "Hortifrúti", bounds: { top: 50, left: 13, width: 37, height: 33 } },
        { envId: "mercado-caixa", slug: "caixa", name: "Caixa", bounds: { top: 50, left: 50, width: 36, height: 33 } }
      ],
      environments: {
        "mercado-hortifruti": environment({
          panelPlacement: "bottom",
          image: `${base}/mercado/01-hortifruti/hortifruti_1920x1080.webp`,
          title: "Hortifrúti",
          challengeLabel: "Responder ao desafio do hortifrúti",
          returnLabel: "Continuar no hortifrúti",
          guide: "Encontre os quatro pontos luminosos e descubra como escolher sem desperdiçar.",
          description: "Frutas e verduras chegam do campo. Como aproveitá-las melhor?",
          introTitle: "Toda fruta e verdura é aproveitada?",
          introExplanation: "Muitos alimentos se perdem antes de chegar à mesa. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "cenoura", label: "Cenoura diferente", ariaLabel: "Investigar a cenoura de duas pontas na cesta",
              bounds: { x: 3, y: 42, width: 33, height: 40 }, marker: { x: 14, y: 51 },
              title: "Formato diferente não é estragado",
              explanation: "Esta cenoura tem duas pontas, mas está fresca e boa para comer. Muitos alimentos assim ficam nas prateleiras só pela aparência.",
              action: "Com um adulto, confira se está fresca e escolha a cenoura diferente.",
              agency: "Eu posso fazer"
            },
            {
              id: "laranjas", label: "Laranjas da estação", ariaLabel: "Investigar a banca de laranjas",
              bounds: { x: 37, y: 43, width: 37, height: 29 }, marker: { x: 55, y: 51 },
              title: "Alimentos da estação",
              explanation: "Cada fruta tem sua época de colheita. Na estação certa, ela é mais fácil de encontrar e pode vir de lugares mais perto.",
              action: "Pergunte em casa quais frutas estão na época e experimente uma.",
              agency: "Eu posso fazer"
            },
            {
              id: "folhas", label: "Folhas e talos", ariaLabel: "Investigar as beterrabas com folhas e o brócolis com talo",
              bounds: { x: 9, y: 22, width: 36, height: 18 }, marker: { x: 30, y: 32 },
              title: "Folhas e talos também são comida",
              explanation: "As folhas da beterraba e o talo do brócolis podem ir para refogados, sopas e bolinhos.",
              action: "Peça a um adulto uma receita que use folhas e talos.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "caixas", label: "Caixas retornáveis", ariaLabel: "Investigar as caixas de madeira empilhadas",
              bounds: { x: 74, y: 46, width: 20, height: 33 }, marker: { x: 83, y: 51 },
              title: "Caixas que voltam ao produtor",
              explanation: "Caixas de madeira resistentes levam os alimentos do campo ao mercado e voltam para ser usadas muitas vezes.",
              action: "Repare se o mercado do seu bairro reutiliza as caixas.",
              agency: "Podemos fazer juntos"
            }
          ],
          quiz: {
            title: "Desafio do hortifrúti",
            questions: [
              {
                id: "cenoura-diferente",
                question: "Uma cenoura tem formato diferente, mas está fresca. O que fazer?",
                options: [
                  { id: "feia", label: "Deixar na prateleira porque ela é feia", correct: false,
                    feedback: "A aparência não mostra se o alimento é bom. Rejeitada, ela pode virar desperdício." },
                  { id: "lixo", label: "Jogar no lixo para não atrapalhar", correct: false,
                    feedback: "Ela está boa para comer. Jogá-la fora desperdiça o solo, a água e o trabalho usados para produzi-la." },
                  { id: "conferir", label: "Conferir com um adulto e levar para casa", correct: true,
                    feedback: "Boa escolha! Primeiro vem a segurança. Se está boa, o formato não importa." }
                ]
              },
              {
                id: "folhas-beterraba",
                question: "O que dá para fazer com as folhas da beterraba?",
                options: [
                  { id: "refogado", label: "Usar em um refogado ou numa sopa", correct: true,
                    feedback: "Isso mesmo! Folhas e talos também alimentam e evitam desperdício." },
                  { id: "balcao", label: "Arrancar e deixar no balcão do mercado", correct: false,
                    feedback: "Assim elas se perdem. As folhas podem ir para a panela." },
                  { id: "raiz", label: "Jogar fora, porque só a raiz serve", correct: false,
                    feedback: "Não é só a raiz que serve. As folhas também são comida." }
                ]
              }
            ]
          }
        }),
        "mercado-padaria": environment({
          panelPlacement: "bottom",
          image: `${base}/mercado/02-padaria/padaria_1920x1080.webp`,
          title: "Padaria",
          challengeLabel: "Responder ao desafio da padaria",
          returnLabel: "Continuar na padaria",
          guide: "Encontre os quatro pontos luminosos e descubra o caminho do pão.",
          description: "Pães, sacos de papel e borra de café também têm origem nas plantas.",
          introTitle: "De onde vem o pão?",
          introExplanation: "O pão começa numa plantação de trigo. Toque nos pontos luminosos para seguir esse caminho.",
          hotspots: [
            {
              id: "paes", label: "Pães do dia", ariaLabel: "Investigar a cesta de pães do dia",
              bounds: { x: 46, y: 37, width: 26, height: 26 }, marker: { x: 58, y: 49 },
              title: "O pão começa no campo",
              explanation: "A farinha do pão vem do trigo, uma planta cultivada. Água, solo e trabalho estão em cada pãozinho.",
              action: "Compre só a quantidade de pão que a família vai comer.",
              agency: "Eu posso fazer"
            },
            {
              id: "torradas", label: "Torradas e farinha", ariaLabel: "Investigar as torradas e o pote de farinha de rosca",
              bounds: { x: 29, y: 39, width: 16, height: 25 }, marker: { x: 37, y: 51 },
              title: "O pão de ontem ainda serve",
              explanation: "Pão do dia anterior pode virar torrada ou farinha de rosca. Assim ele não vai para o lixo.",
              action: "Com um adulto, transforme o pão amanhecido em torrada.",
              agency: "Podemos fazer juntos",
              withAdult: true
            },
            {
              id: "sacos", label: "Sacos de papel", ariaLabel: "Investigar a pilha de sacos de papel",
              bounds: { x: 73, y: 45, width: 17, height: 17 }, marker: { x: 81, y: 51 },
              title: "Papel feito de fibras de plantas",
              explanation: "Os sacos de papel pardo vêm de fibras de árvores. Limpos e secos, podem ser usados de novo e, depois, reciclados.",
              action: "Guarde o saco limpo e use de novo na próxima compra.",
              agency: "Eu posso fazer"
            },
            {
              id: "cafe", label: "Borra de café", ariaLabel: "Investigar a máquina de café e a gaveta de borra",
              bounds: { x: 17, y: 11, width: 15, height: 27 }, marker: { x: 25, y: 33 },
              title: "A borra pode virar adubo",
              explanation: "Depois do café pronto, a borra ainda tem nutrientes. Ela pode ir para a compostagem ou servir para cultivar cogumelos.",
              action: "Pergunte se a padaria separa a borra para a compostagem.",
              agency: "Podemos fazer juntos"
            }
          ],
          quiz: {
            title: "Desafio da padaria",
            questions: [
              {
                id: "pao-ontem",
                question: "Sobrou pão de ontem em casa. Qual é a melhor ideia?",
                options: [
                  { id: "jogar", label: "Jogar fora e comprar pão novo", correct: false,
                    feedback: "O pão ainda pode ser aproveitado. Jogá-lo fora desperdiça o trigo e o trabalho usados nele." },
                  { id: "torrada", label: "Pedir a um adulto para fazer torradas", correct: true,
                    feedback: "Boa escolha! A torrada aproveita o pão que ia para o lixo." },
                  { id: "mofar", label: "Deixar o pão guardado até mofar", correct: false,
                    feedback: "Pão mofado não deve ser comido. É melhor aproveitar antes." }
                ]
              },
              {
                id: "borra",
                question: "O que pode ser feito com a borra do café?",
                options: [
                  { id: "pia", label: "Despejar na pia para limpar a máquina", correct: false,
                    feedback: "A borra pode entupir o encanamento. Ela é melhor aproveitada na compostagem." },
                  { id: "plastico", label: "Misturar com o plástico na lixeira", correct: false,
                    feedback: "Misturada ao plástico, a borra se perde e atrapalha a reciclagem." },
                  { id: "compostagem", label: "Separar para a compostagem", correct: true,
                    feedback: "Muito bem! Na compostagem, a borra vira adubo para as plantas." }
                ]
              }
            ]
          }
        }),
        "mercado-estoque": environment({
          panelPlacement: "left",
          image: `${base}/mercado/03-estoque-e-doacoes/estoque_doacoes_1920x1080.webp`,
          title: "Estoque e doações",
          challengeLabel: "Responder ao desafio do estoque",
          returnLabel: "Continuar no estoque",
          guide: "Encontre os quatro pontos luminosos e descubra o que acontece com os alimentos que não foram vendidos.",
          description: "Nem todo alimento é vendido. Para onde ele vai?",
          introTitle: "O que o mercado faz com o que sobra?",
          introExplanation: "Alimento bom pode ser doado, e o que estragou pode virar adubo. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "doacao", label: "Caixas para doação", ariaLabel: "Investigar as caixas de alimentos para doação",
              bounds: { x: 3, y: 54, width: 41, height: 28 }, marker: { x: 37, y: 69 }, labelAlign: "start",
              title: "Alimento bom pode ser doado",
              explanation: "Seguindo regras de higiene, frutas, pães e verduras em bom estado que não foram vendidos podem ser doados.",
              action: "Descubra com a família se há bancos de alimentos na sua cidade.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "camara", label: "Câmara fria", ariaLabel: "Investigar a câmara fria aberta",
              bounds: { x: 35, y: 10, width: 31, height: 43 }, marker: { x: 46, y: 32 },
              title: "O frio conserva os alimentos",
              explanation: "Na câmara fria, verduras e frutas duram mais. Conservar bem é um jeito de evitar desperdício.",
              action: "Em casa, guarde na geladeira os alimentos que precisam de frio.",
              agency: "Eu posso fazer"
            },
            {
              id: "papelao", label: "Papelão dobrado", ariaLabel: "Investigar a pilha de papelão dobrado e amarrado",
              bounds: { x: 51, y: 60, width: 22, height: 21 }, marker: { x: 62, y: 69 },
              title: "Papelão volta a ser papel",
              explanation: "As caixas de papelão são feitas de fibras de plantas. Dobradas e separadas, voltam para a fábrica e viram papel de novo.",
              action: "Em casa, desmonte as caixas antes de mandar para a coleta.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "organicos", label: "Orgânicos", ariaLabel: "Investigar o contêiner marrom de restos orgânicos",
              bounds: { x: 74, y: 39, width: 23, height: 40 }, marker: { x: 85, y: 59 },
              title: "O que estragou pode virar adubo",
              explanation: "Alimentos que não servem mais para comer podem ir para a compostagem ou para a produção de biogás.",
              action: "A cidade precisa recolher esses restos separados e levá-los a uma usina.",
              agency: "A cidade precisa fazer"
            }
          ],
          quiz: {
            title: "Desafio do estoque",
            questions: [
              {
                id: "bananas-boas",
                question: "O mercado tem bananas boas que não foram vendidas. O que fazer?",
                options: [
                  { id: "doar", label: "Doar com segurança para quem precisa", correct: true,
                    feedback: "Boa escolha! Alimento bom alimenta pessoas em vez de virar resíduo." },
                  { id: "conteiner", label: "Jogar tudo no contêiner de orgânicos", correct: false,
                    feedback: "Elas ainda estão boas para comer. Primeiro vem a doação; o contêiner é para o que estragou." },
                  { id: "estragar", label: "Deixar as bananas no estoque até estragarem", correct: false,
                    feedback: "Assim um alimento bom vira desperdício. É melhor doar enquanto está bom." }
                ]
              },
              {
                id: "quem-leva",
                question: "Quem leva os restos do contêiner até a usina de compostagem?",
                options: [
                  { id: "crianca", label: "Cada criança, levando os restos sozinha", correct: false,
                    feedback: "Isso não é tarefa de criança. A coleta precisa de caminhões e de pessoas preparadas." },
                  { id: "coleta", label: "O serviço de coleta da cidade", correct: true,
                    feedback: "Isso mesmo! Algumas soluções dependem da cidade, não só de cada pessoa." },
                  { id: "somem", label: "Ninguém, porque os restos somem sozinhos", correct: false,
                    feedback: "Os resíduos não somem sozinhos. Alguém precisa recolher e tratar." }
                ]
              }
            ]
          }
        }),
        "mercado-caixa": environment({
          panelPlacement: "bottom",
          image: `${base}/mercado/04-caixa/caixa_1920x1080.webp`,
          title: "Caixa",
          challengeLabel: "Responder ao desafio do caixa",
          returnLabel: "Continuar no caixa",
          guide: "Encontre os quatro pontos luminosos e descubra escolhas na hora de levar as compras.",
          description: "Sacolas, grãos e óleo usado também passam pelo caixa.",
          introTitle: "Que escolhas fazemos na hora de levar as compras?",
          introExplanation: "Embalagens, quantidades e resíduos dependem das nossas escolhas. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "granel", label: "Grãos a granel", ariaLabel: "Investigar os grãos a granel e os potes de vidro",
              bounds: { x: 3, y: 22, width: 30, height: 36 }, marker: { x: 14, y: 39 },
              title: "Só a quantidade necessária",
              explanation: "No granel, levamos a quantidade certa de feijão, arroz ou aveia, com menos embalagens.",
              action: "Leve potes limpos e compre só o que a família vai usar.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "sacola", label: "Sacola de pano", ariaLabel: "Investigar a sacola de pano com compras",
              bounds: { x: 33, y: 40, width: 14, height: 25 }, marker: { x: 40, y: 51 },
              title: "Uma sacola para muitas compras",
              explanation: "A sacola de pano é feita de algodão, uma planta. Ela só compensa se for usada muitas e muitas vezes.",
              action: "Deixe a sacola perto da porta para não esquecer na próxima compra.",
              agency: "Eu posso fazer"
            },
            {
              id: "ervas", label: "Ervas com raiz", ariaLabel: "Investigar os vasinhos de ervas com raiz",
              bounds: { x: 56, y: 35, width: 14, height: 27 }, marker: { x: 63, y: 48 },
              title: "Uma planta que continua viva",
              explanation: "Manjericão e hortelã com raiz podem ser plantados em um vaso e continuar crescendo.",
              action: "Plante as ervas em um vaso perto da janela e regue.",
              agency: "Eu posso fazer"
            },
            {
              id: "oleo", label: "Coleta de óleo", ariaLabel: "Investigar a bombona e as garrafas de óleo usado",
              bounds: { x: 70, y: 31, width: 20, height: 31 }, marker: { x: 80, y: 48 },
              title: "Óleo usado tem ponto de coleta",
              explanation: "O óleo de cozinha usado não vai para a pia. Guardado em garrafa fechada, pode ser coletado e virar sabão ou biocombustível.",
              action: "Um adulto leva a garrafa fechada ao ponto de coleta.",
              agency: "Podemos fazer juntos",
              withAdult: true
            }
          ],
          quiz: {
            title: "Desafio do caixa",
            questions: [
              {
                id: "sacola-pano",
                question: "A sacola de pano ajuda a diminuir o lixo quando...",
                options: [
                  { id: "uma-vez", label: "é usada uma vez e depois jogada fora", correct: false,
                    feedback: "Usada uma vez só, ela gasta mais recursos do que ajuda." },
                  { id: "muitas", label: "é usada em muitas e muitas compras", correct: true,
                    feedback: "Isso mesmo! Quanto mais vezes for usada, mais embalagens ela evita." },
                  { id: "guardada", label: "fica guardada no armário sem uso", correct: false,
                    feedback: "Guardada, ela não substitui nenhuma embalagem. Precisa ser usada." }
                ]
              },
              {
                id: "oleo-usado",
                question: "A família tem uma garrafa com óleo de cozinha usado. Qual é o próximo passo?",
                options: [
                  { id: "coleta", label: "Um adulto leva a garrafa fechada à coleta", correct: true,
                    feedback: "Boa escolha! O óleo coletado pode virar novos produtos sem poluir a água." },
                  { id: "pia", label: "Despejar o óleo na pia e deixar a torneira aberta", correct: false,
                    feedback: "O óleo entope canos e polui rios. Ele nunca deve ir para a pia." },
                  { id: "lixo", label: "Jogar a garrafa aberta junto com o lixo comum", correct: false,
                    feedback: "Aberto, o óleo vaza e suja tudo. O melhor é levar fechado à coleta." }
                ]
              }
            ]
          }
        })
      }
    },

    biblioteca: {
      name: "Biblioteca",
      eyebrow: "Quarta parada",
      description: "Escolha um ambiente e descubra as muitas vidas do papel e dos livros.",
      areaNoun: "ambiente",
      enterLabel: "Entrar na biblioteca",
      backLabel: "Voltar à biblioteca",
      progressLabel: "Ambientes concluídos",
      stageChip: "Etapa 1 · Explore a biblioteca",
      overviewHeading: "Em qual ambiente você quer entrar?",
      overviewText: "Observe a biblioteca por dentro e toque em um dos ambientes iluminados.",
      overviewTip: "Os quatro ambientes estão disponíveis. Escolha onde deseja explorar.",
      overviewImage: `${base}/biblioteca/00-visao-geral/biblioteca_visao_geral_1920x1080.webp`,
      overviewAlt: "Biblioteca em corte: acervo e sala de leitura em cima, oficina de reparo e cantinho do papel embaixo",
      overviewRegionLabel: "Biblioteca em corte com acervo, sala de leitura, oficina de reparo e cantinho do papel; em telas pequenas, arraste para os lados",
      areas: [
        { envId: "biblioteca-acervo", slug: "acervo", name: "Acervo", bounds: { top: 20, left: 9, width: 41, height: 31 } },
        { envId: "biblioteca-leitura", slug: "sala-de-leitura", name: "Sala de leitura", bounds: { top: 20, left: 50, width: 41, height: 31 } },
        { envId: "biblioteca-oficina", slug: "oficina-de-reparo", name: "Oficina de reparo", bounds: { top: 52, left: 9, width: 41, height: 33 } },
        { envId: "biblioteca-papel", slug: "cantinho-do-papel", name: "Cantinho do papel", bounds: { top: 52, left: 50, width: 41, height: 33 } }
      ],
      environments: {
        "biblioteca-acervo": environment({
          image: `${base}/biblioteca/01-acervo-e-emprestimo/acervo_1920x1080.webp`,
          title: "Acervo",
          challengeLabel: "Responder ao desafio do acervo",
          returnLabel: "Continuar no acervo",
          guide: "Encontre os quatro pontos luminosos e descubra como os livros duram por muitos anos.",
          description: "Livros, estantes e mesas de madeira são usados por muitas pessoas.",
          introTitle: "Quantas pessoas leem o mesmo livro?",
          introExplanation: "Na biblioteca, cada livro passa por muitas mãos. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "estante", label: "Estante cheia", ariaLabel: "Investigar a estante cheia de livros",
              bounds: { x: 1, y: 13, width: 31, height: 49 }, marker: { x: 17, y: 37 },
              title: "Um livro, muitos leitores",
              explanation: "Quando pegamos um livro emprestado, o mesmo papel serve para muitas pessoas. Assim precisamos de menos livros novos.",
              action: "Peça ajuda a um adulto para pegar um livro emprestado na biblioteca.",
              agency: "Eu posso fazer"
            },
            {
              id: "carrinho", label: "Devolução", ariaLabel: "Investigar o carrinho de livros devolvidos",
              bounds: { x: 42, y: 40, width: 18, height: 21 }, marker: { x: 48, y: 49 },
              title: "Devolver para outro ler",
              explanation: "Os livros devolvidos voltam para a estante. Se estiverem em bom estado, outra pessoa pode ler logo depois.",
              action: "Devolva o livro no prazo e sem páginas dobradas.",
              agency: "Eu posso fazer"
            },
            {
              id: "antigo", label: "Livro antigo", ariaLabel: "Investigar o livro antigo na vitrine",
              bounds: { x: 65, y: 36, width: 16, height: 30 }, marker: { x: 67, y: 49 }, labelAlign: "end",
              title: "Papel que dura muitos anos",
              explanation: "Com cuidado, um livro pode durar mais de cem anos. Luz forte, umidade e sujeira estragam o papel.",
              action: "Leia com as mãos limpas e longe de comida e bebida.",
              agency: "Eu posso fazer"
            },
            {
              id: "mesa", label: "Mesa de madeira", ariaLabel: "Investigar a mesa de leitura de madeira",
              bounds: { x: 18, y: 63, width: 41, height: 30 }, marker: { x: 38, y: 71 },
              title: "Madeira que atravessa gerações",
              explanation: "A mesa de madeira é usada por muitos leitores. Bem cuidada, ela dura décadas e guarda a madeira em uso.",
              action: "Não risque a mesa e avise se alguma parte estiver solta.",
              agency: "Podemos fazer juntos"
            }
          ],
          quiz: {
            title: "Desafio do acervo",
            questions: [
              {
                id: "terminou",
                question: "Você terminou de ler um livro emprestado. O que fazer?",
                options: [
                  { id: "guardar", label: "Guardar o livro em casa para sempre", correct: false,
                    feedback: "Guardado em casa, ele não chega a outros leitores. A biblioteca precisa dele de volta." },
                  { id: "arrancar", label: "Arrancar as páginas de que você gostou", correct: false,
                    feedback: "Sem páginas, o livro não serve mais para ninguém. É melhor devolvê-lo inteiro." },
                  { id: "devolver", label: "Devolver no prazo e em bom estado", correct: true,
                    feedback: "Muito bem! Assim o mesmo livro pode ser lido por muitas pessoas." }
                ]
              },
              {
                id: "emprestimo",
                question: "Por que pegar livros emprestados ajuda a bioeconomia?",
                options: [
                  { id: "nao-papel", label: "Porque os livros da biblioteca não são feitos de papel", correct: false,
                    feedback: "Eles são feitos de papel, que vem de fibras de plantas." },
                  { id: "muitos-leitores", label: "Porque o mesmo papel é usado por muitos leitores", correct: true,
                    feedback: "Isso mesmo! Usar mais um mesmo livro evita gastar fibras de árvores com livros novos." },
                  { id: "para-sempre", label: "Porque cada leitor pode levar o livro para sempre", correct: false,
                    feedback: "Se cada um levasse um livro para sempre, a biblioteca ficaria vazia." }
                ]
              }
            ]
          }
        }),
        "biblioteca-oficina": environment({
          panelPlacement: "left",
          image: `${base}/biblioteca/02-oficina-de-reparo/oficina_reparo_1920x1080.webp`,
          title: "Oficina de reparo",
          challengeLabel: "Responder ao desafio da oficina",
          returnLabel: "Continuar na oficina",
          guide: "Encontre os quatro pontos luminosos e descubra como consertar livros.",
          description: "Na oficina, livros estragados ganham uma nova vida.",
          introTitle: "Um livro rasgado precisa ir para o lixo?",
          introExplanation: "Muitos livros podem ser consertados com materiais que vêm de plantas. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "livro", label: "Livro com capa solta", ariaLabel: "Investigar o livro aberto com a capa solta",
              bounds: { x: 34, y: 60, width: 24, height: 13 }, marker: { x: 45, y: 64 },
              title: "Consertar antes de trocar",
              explanation: "Uma capa solta pode ser colada de novo. O livro consertado continua servindo por muitos anos.",
              action: "Avise o bibliotecário quando encontrar um livro estragado.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "cola", label: "Cola", ariaLabel: "Investigar o pote de cola e a tigela de farinha",
              bounds: { x: 15, y: 44, width: 18.5, height: 24 }, marker: { x: 33, y: 56 }, labelAlign: "start",
              title: "Cola feita de planta",
              explanation: "O amido vem de plantas como o trigo e a mandioca. Com água e calor, ele vira uma cola usada para consertar papel.",
              action: "Peça a um adulto para preparar a cola, porque ela é feita no fogo.",
              agency: "Podemos fazer juntos",
              withAdult: true
            },
            {
              id: "retalhos", label: "Retalhos", ariaLabel: "Investigar os retalhos de papel e de papelão",
              bounds: { x: 59, y: 56, width: 19, height: 15 }, marker: { x: 68, y: 65 },
              title: "Sobras que viram capa nova",
              explanation: "Pedaços de papel e de papelão que sobraram podem virar uma capa nova ou um marcador de página.",
              action: "Guarde os retalhos limpos numa caixa para os consertos.",
              agency: "Eu posso fazer"
            },
            {
              id: "linha", label: "Linha", ariaLabel: "Investigar o carretel de linha de algodão e o alfineteiro",
              bounds: { x: 79, y: 49, width: 11, height: 21 }, marker: { x: 84, y: 52 },
              title: "Fibra que costura as páginas",
              explanation: "A linha de algodão vem de uma planta. Ela costura as folhas e deixa o livro firme.",
              action: "A agulha é usada por um adulto; você pode ajudar segurando as folhas.",
              agency: "Podemos fazer juntos",
              withAdult: true
            }
          ],
          quiz: {
            title: "Desafio da oficina",
            questions: [
              {
                id: "capa-solta",
                question: "A capa de um livro da biblioteca soltou. O que fazer primeiro?",
                options: [
                  { id: "esconder", label: "Esconder o livro na estante", correct: false,
                    feedback: "Escondido, o livro continua estragado e pode piorar." },
                  { id: "avisar", label: "Avisar o bibliotecário para consertar", correct: true,
                    feedback: "Boa escolha! O conserto faz o livro durar muito mais." },
                  { id: "lixo", label: "Jogar o livro no lixo", correct: false,
                    feedback: "Uma capa solta tem conserto. Jogar fora desperdiça papel e trabalho." }
                ]
              },
              {
                id: "linha-origem",
                question: "De onde vem a linha de algodão usada para costurar os livros?",
                options: [
                  { id: "planta", label: "De uma planta, o algodoeiro", correct: true,
                    feedback: "Isso mesmo! O algodão é uma fibra que nasce em volta das sementes do algodoeiro." },
                  { id: "petroleo", label: "Do petróleo, como o plástico", correct: false,
                    feedback: "Algumas linhas são de plástico, mas o algodão vem de uma planta." },
                  { id: "pedras", label: "De pedras moídas e misturadas", correct: false,
                    feedback: "Pedras não viram linha. O algodão vem de uma planta." }
                ]
              }
            ]
          }
        }),
        "biblioteca-papel": environment({
          image: `${base}/biblioteca/03-cantinho-do-papel/cantinho_papel_1920x1080.webp`,
          title: "Cantinho do papel",
          challengeLabel: "Responder ao desafio do cantinho do papel",
          returnLabel: "Continuar no cantinho do papel",
          guide: "Encontre os quatro pontos luminosos e descubra as muitas vidas de uma folha.",
          description: "O papel pode ser usado de novo, reciclado e até virar papel novo.",
          introTitle: "Quantas vidas tem uma folha?",
          introExplanation: "Antes de virar lixo, o papel pode ser usado de muitas formas. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "rascunho", label: "Caixa de rascunho", ariaLabel: "Investigar a caixa de folhas para rascunho",
              bounds: { x: 19, y: 37, width: 18, height: 18 }, marker: { x: 28, y: 44 },
              title: "O outro lado ainda serve",
              explanation: "Folhas usadas de um lado só vão para a caixa de rascunho. Elas ainda servem para contas, desenhos e bilhetes.",
              action: "Antes de pegar uma folha nova, procure na caixa de rascunho.",
              agency: "Eu posso fazer"
            },
            {
              id: "bacia", label: "Bacia com papel", ariaLabel: "Investigar a bacia com papel picado de molho",
              bounds: { x: 39, y: 40, width: 20, height: 15 }, marker: { x: 49, y: 46 },
              title: "Papel de molho vira massa",
              explanation: "O papel picado fica de molho na água até as fibras se soltarem. Essa massa pode virar uma folha nova.",
              action: "Faça papel artesanal com a turma e com ajuda de um adulto.",
              agency: "Podemos fazer juntos",
              withAdult: true
            },
            {
              id: "tela", label: "Papel novo", ariaLabel: "Investigar a tela com papel artesanal e o varal",
              bounds: { x: 59, y: 33, width: 16, height: 23 }, marker: { x: 64.5, y: 43 },
              title: "As fibras viram papel de novo",
              explanation: "A massa é espalhada numa tela e seca no varal. As mesmas fibras de planta formam uma folha nova.",
              action: "Use o papel feito pela turma em cartões e convites.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "cesto", label: "Cesto de coleta", ariaLabel: "Investigar o cesto de coleta de papel",
              bounds: { x: 14, y: 61, width: 17, height: 27 }, marker: { x: 22, y: 71 },
              title: "Quando não dá mais para usar",
              explanation: "O papel que não serve mais vai para a coleta seletiva. Na fábrica, ele é reciclado e vira papel de novo.",
              action: "Coloque no cesto só papel limpo e seco, sem restos de comida.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio do cantinho do papel",
            questions: [
              {
                id: "ordem-folha",
                question: "Qual é a ordem que aproveita melhor uma folha?",
                options: [
                  { id: "jogar", label: "Jogar fora e depois procurar outra folha", correct: false,
                    feedback: "Assim a folha é usada pouco. Antes de descartar, dá para usar o outro lado." },
                  { id: "reciclar-direto", label: "Mandar para a reciclagem sem usar o outro lado", correct: false,
                    feedback: "Reciclar é bom, mas usar o outro lado antes economiza ainda mais." },
                  { id: "dois-lados", label: "Usar os dois lados e depois mandar para a reciclagem", correct: true,
                    feedback: "Muito bem! Primeiro usamos ao máximo; depois a reciclagem aproveita as fibras." }
                ]
              },
              {
                id: "qual-papel",
                question: "Qual papel pode ir para o cesto de coleta?",
                options: [
                  { id: "guardanapo", label: "Guardanapo de papel sujo de comida", correct: false,
                    feedback: "Papel sujo de comida atrapalha a reciclagem. Ele vai para os orgânicos ou para o lixo comum." },
                  { id: "limpas", label: "Folhas limpas e secas", correct: true,
                    feedback: "Isso mesmo! Papel limpo e seco pode ser reciclado." },
                  { id: "chiclete", label: "Folha de papel com chiclete grudado", correct: false,
                    feedback: "O chiclete gruda nas máquinas e atrapalha a reciclagem. Esse papel vai para o lixo comum." }
                ]
              }
            ]
          }
        }),
        "biblioteca-leitura": environment({
          image: `${base}/biblioteca/04-sala-de-leitura/sala_leitura_1920x1080.webp`,
          title: "Sala de leitura",
          challengeLabel: "Responder ao desafio da sala de leitura",
          returnLabel: "Continuar na sala de leitura",
          guide: "Encontre os quatro pontos luminosos e descubra materiais de plantas na sala de leitura.",
          description: "Tapetes, almofadas, plantas e revistas também contam histórias.",
          introTitle: "O que mais vem das plantas aqui?",
          introExplanation: "Além dos livros, muitos objetos da sala vêm de plantas. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "troca", label: "Estante de troca", ariaLabel: "Investigar a estante de troca de livros",
              bounds: { x: 2, y: 30, width: 31, height: 46 }, marker: { x: 17, y: 51 },
              title: "Troque um livro por outro",
              explanation: "Na estante de troca, você deixa um livro que já leu e leva outro. Os livros ganham novos leitores.",
              action: "Traga de casa um livro em bom estado para trocar.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "planta", label: "Planta grande", ariaLabel: "Investigar a planta grande no vaso",
              bounds: { x: 33, y: 22, width: 14, height: 46 }, marker: { x: 40, y: 43 },
              title: "Uma planta precisa de cuidado",
              explanation: "A planta precisa de água, luz e solo bom. Folhas secas que caem podem ir para a compostagem.",
              action: "Veja se a terra está seca antes de regar e peça ajuda para trocar o vaso.",
              agency: "Eu posso fazer"
            },
            {
              id: "dobradura", label: "Revistas e dobraduras", ariaLabel: "Investigar as revistas e as dobraduras de papel",
              bounds: { x: 55, y: 45, width: 29, height: 14 }, marker: { x: 65.5, y: 51 }, labelAlign: "end",
              title: "Papel velho vira brinquedo",
              explanation: "Revistas velhas podem virar barquinhos e chapéus de papel. Depois de brincar, o papel ainda pode ser reciclado.",
              action: "Faça uma dobradura com uma revista que ninguém lê mais.",
              agency: "Eu posso fazer"
            },
            {
              id: "tapete", label: "Tapete e almofadas", ariaLabel: "Investigar o tapete trançado e as almofadas",
              bounds: { x: 14, y: 76, width: 66, height: 20 }, marker: { x: 47, y: 83 },
              title: "Fibras naturais para sentar",
              explanation: "O tapete é trançado com fibras de plantas, e as almofadas podem ter capas de algodão. Bem cuidados, duram muito.",
              action: "Sente sem sapatos sujos e ajude a guardar as almofadas.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio da sala de leitura",
            questions: [
              {
                id: "livro-lido",
                question: "Você já leu um livro que tem em casa. Como dar nova vida a ele?",
                options: [
                  { id: "rasgar", label: "Rasgar as folhas para fazer rascunho", correct: false,
                    feedback: "Um livro inteiro em bom estado ainda pode ser lido. Rasgá-lo encerra cedo a vida dele." },
                  { id: "troca", label: "Levar à estante de troca", correct: true,
                    feedback: "Boa escolha! Outro leitor aproveita o livro, e você leva um novo." },
                  { id: "armario", label: "Deixar no fundo do armário", correct: false,
                    feedback: "Guardado, ninguém lê. Na estante de troca, ele ganha novos leitores." }
                ]
              },
              {
                id: "revista-velha",
                question: "Ninguém lê mais uma revista velha. Qual é o melhor caminho?",
                options: [
                  { id: "organicos", label: "Jogar junto com os restos de comida", correct: false,
                    feedback: "Papel não vai com restos de comida. Assim ele se suja e não pode ser reciclado." },
                  { id: "queimar", label: "Queimar a revista no quintal", correct: false,
                    feedback: "Queimar solta fumaça e pode causar acidentes. Nunca queime papel." },
                  { id: "dobrar-reciclar", label: "Fazer dobraduras e depois reciclar", correct: true,
                    feedback: "Muito bem! O papel é usado mais uma vez antes de voltar para a fábrica." }
                ]
              }
            ]
          }
        })
      }
    },

    praca: {
      name: "Praça Bio",
      eyebrow: "Quinta parada",
      description: "Escolha uma área e descubra como árvores, folhas, água e insetos fazem parte da cidade.",
      areaNoun: "área",
      enterLabel: "Entrar na praça",
      backLabel: "Voltar à praça",
      progressLabel: "Áreas concluídas",
      stageChip: "Etapa 1 · Explore a praça",
      overviewHeading: "Em qual área você quer entrar?",
      overviewText: "Observe a praça do alto e toque em uma das áreas iluminadas.",
      overviewTip: "As quatro áreas estão disponíveis. Escolha onde deseja explorar.",
      overviewImage: `${base}/praca/00-visao-geral/praca_visao_geral_1920x1080.webp`,
      overviewAlt: "Praça vista do alto, com quatro áreas separadas por caminhos: árvores, composteira, jardim de chuva e jardim dos polinizadores",
      overviewRegionLabel: "Praça com quatro áreas separadas por caminhos; em telas pequenas, arraste para os lados",
      areas: [
        { envId: "praca-arvores", slug: "arvores", name: "Árvores e folhas", bounds: { top: 6, left: 5, width: 41, height: 41 } },
        { envId: "praca-composteira", slug: "composteira", name: "Composteira", bounds: { top: 6, left: 52, width: 43, height: 41 } },
        { envId: "praca-chuva", slug: "jardim-de-chuva", name: "Jardim de chuva", bounds: { top: 54, left: 3, width: 42, height: 33 } },
        { envId: "praca-polinizadores", slug: "polinizadores", name: "Polinizadores", bounds: { top: 54, left: 55, width: 42, height: 33 } }
      ],
      environments: {
        "praca-arvores": environment({
          panelPlacement: "left",
          image: `${base}/praca/01-arvores-e-folhas/arvores_folhas_1920x1080.webp`,
          title: "Árvores e folhas",
          challengeLabel: "Responder ao desafio das árvores",
          returnLabel: "Continuar entre as árvores",
          guide: "Encontre os quatro pontos luminosos e descubra o que as árvores fazem pela cidade.",
          description: "Folhas caídas não são só sujeira. Elas também alimentam o solo.",
          introTitle: "O que fazer com as folhas que caem?",
          introExplanation: "Algumas folhas ajudam o solo, outras atrapalham o caminho. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "arvore", label: "Árvore grande", ariaLabel: "Investigar a árvore grande de copa larga",
              bounds: { x: 4, y: 3, width: 40, height: 57 }, marker: { x: 35.5, y: 37 }, labelAlign: "start",
              title: "Sombra e frescor na cidade",
              explanation: "A copa da árvore faz sombra e deixa o ar mais fresco. Ela também abriga pássaros e insetos.",
              action: "A prefeitura planta e poda as árvores. Você ajuda não arrancando galhos nem folhas.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "canteiro", label: "Folhas no canteiro", ariaLabel: "Investigar as folhas secas no canteiro",
              bounds: { x: 4, y: 66, width: 38, height: 17 }, marker: { x: 37, y: 73 }, labelAlign: "start",
              title: "Folhas que alimentam o solo",
              explanation: "No canteiro, as folhas secas cobrem a terra, guardam a umidade e, aos poucos, viram nutrientes.",
              action: "Deixe as folhas no canteiro: elas estão trabalhando pelo solo.",
              agency: "Eu posso fazer"
            },
            {
              id: "caminho", label: "Folhas no caminho", ariaLabel: "Investigar as folhas espalhadas no caminho",
              bounds: { x: 45, y: 70, width: 38, height: 20 }, marker: { x: 62, y: 76.5 },
              title: "No caminho, as folhas atrapalham",
              explanation: "Folhas no caminho podem fazer alguém escorregar. Varridas, podem ir para o canteiro ou para a composteira da praça.",
              action: "Avise quem cuida da praça quando o caminho estiver coberto de folhas.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "ninho", label: "Ninho", ariaLabel: "Investigar o ninho com um pássaro na árvore",
              bounds: { x: 66, y: 18, width: 14, height: 14 }, marker: { x: 73, y: 24 },
              title: "A praça é casa de outros seres",
              explanation: "As árvores da praça abrigam ninhos de pássaros. Uma cidade com árvores tem mais vida.",
              action: "Observe o ninho de longe e não mexa nele.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio das árvores",
            questions: [
              {
                id: "folhas-canteiro",
                question: "O que fazer com as folhas secas do canteiro?",
                options: [
                  { id: "queimar", label: "Queimar todas as folhas", correct: false,
                    feedback: "A queima solta fumaça, pode causar incêndio e desperdiça nutrientes." },
                  { id: "deixar", label: "Deixar no canteiro para proteger o solo", correct: true,
                    feedback: "Isso mesmo! No canteiro, as folhas viram alimento para a terra." },
                  { id: "sacos", label: "Colocar em sacos de lixo comum", correct: false,
                    feedback: "No lixo comum, os nutrientes das folhas se perdem no aterro." }
                ]
              },
              {
                id: "caminho-folhas",
                question: "O caminho está coberto de folhas. Qual é o melhor plano?",
                options: [
                  { id: "deixar", label: "Deixar como está, mesmo que alguém escorregue", correct: false,
                    feedback: "Folhas no caminho podem causar quedas. O caminho precisa ficar livre." },
                  { id: "bueiro", label: "Varrer e jogar as folhas no bueiro", correct: false,
                    feedback: "Folhas no bueiro entopem a passagem da água da chuva." },
                  { id: "composteira", label: "Varrer e levar as folhas para a composteira", correct: true,
                    feedback: "Boa escolha! O caminho fica seguro e as folhas viram adubo." }
                ]
              }
            ]
          }
        }),
        "praca-composteira": environment({
          panelPlacement: "bottom",
          image: `${base}/praca/02-composteira-e-viveiro/composteira_viveiro_1920x1080.webp`,
          title: "Composteira e viveiro",
          challengeLabel: "Responder ao desafio da composteira",
          returnLabel: "Continuar na composteira",
          guide: "Encontre os quatro pontos luminosos e descubra como restos de plantas viram adubo.",
          description: "Galhos, folhas e terra escura mostram um ciclo que se renova.",
          introTitle: "Para onde vão os galhos da poda?",
          introExplanation: "Na composteira, restos de plantas viram adubo para novas mudas. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "galhos", label: "Galhos de poda", ariaLabel: "Investigar a pilha de galhos e folhas da poda",
              bounds: { x: 3, y: 45, width: 30, height: 23 }, marker: { x: 18, y: 51 },
              title: "A poda também é recurso",
              explanation: "Quando as árvores são podadas, sobram galhos e folhas. Picados, eles podem entrar na composteira.",
              action: "Quem cuida da praça corta e pica os galhos; crianças só observam.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "leira", label: "Composteira", ariaLabel: "Investigar o monte de composto no cercado de madeira",
              bounds: { x: 33, y: 33, width: 32, height: 25 }, marker: { x: 49, y: 44 },
              title: "Pequenos seres fazem adubo",
              explanation: "Dentro da composteira, fungos, bactérias e minhocas transformam folhas e galhos em adubo escuro.",
              action: "Com a turma, visitem uma composteira e observem a terra escura.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "carrinho", label: "Carrinho com composto", ariaLabel: "Investigar o carrinho de mão com composto pronto",
              bounds: { x: 65, y: 44, width: 25, height: 29 }, marker: { x: 77, y: 51 },
              title: "O adubo volta aos canteiros",
              explanation: "O composto pronto é levado de volta aos canteiros. Os nutrientes que estavam nas folhas voltam para o solo.",
              action: "Ajude a espalhar o composto num canteiro, com luvas e com um adulto.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "mudas", label: "Mudas", ariaLabel: "Investigar a bandeja de mudas no viveiro",
              bounds: { x: 11, y: 21, width: 21, height: 16 }, marker: { x: 21, y: 28 },
              title: "Novas plantas para a cidade",
              explanation: "As mudas crescem com o adubo da composteira. Depois, podem ser plantadas em praças e ruas.",
              action: "Participe de um plantio de mudas no seu bairro.",
              agency: "Podemos fazer juntos"
            }
          ],
          quiz: {
            title: "Desafio da composteira",
            questions: [
              {
                id: "quem-transforma",
                question: "Quem transforma as folhas e os galhos em adubo na composteira?",
                options: [
                  { id: "seres", label: "Fungos, bactérias e minhocas", correct: true,
                    feedback: "Isso mesmo! Esses seres vivos se alimentam dos restos e formam o adubo." },
                  { id: "sol", label: "O sol, que derrete as folhas", correct: false,
                    feedback: "O sol aquece, mas quem transforma as folhas são seres vivos bem pequenos." },
                  { id: "ninguem", label: "Ninguém; as folhas viram terra na hora", correct: false,
                    feedback: "A transformação leva semanas ou meses e depende de seres vivos." }
                ]
              },
              {
                id: "ciclo",
                question: "Qual frase descreve o ciclo da composteira?",
                options: [
                  { id: "aterro", label: "As folhas vão para o aterro e o ciclo acaba", correct: false,
                    feedback: "No aterro, o ciclo para. Os nutrientes não voltam para o solo." },
                  { id: "fumaca", label: "Os galhos são queimados e viram fumaça", correct: false,
                    feedback: "Queimar polui o ar e desperdiça nutrientes." },
                  { id: "adubo", label: "Folhas e galhos viram adubo, que ajuda novas plantas", correct: true,
                    feedback: "Muito bem! O que caiu das plantas volta para alimentar outras plantas." }
                ]
              }
            ]
          }
        }),
        "praca-chuva": environment({
          panelPlacement: "left",
          image: `${base}/praca/03-jardim-de-chuva/jardim_chuva_1920x1080.webp`,
          title: "Jardim de chuva",
          challengeLabel: "Responder ao desafio do jardim de chuva",
          returnLabel: "Continuar no jardim de chuva",
          guide: "Encontre os quatro pontos luminosos e descubra para onde vai a água da chuva.",
          description: "Depois da chuva, a água pode alagar a rua ou alimentar o solo.",
          introTitle: "Para onde vai a água da chuva?",
          introExplanation: "Telhados, canteiros e calçadas mudam o caminho da água. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "calha", label: "Calha", ariaLabel: "Investigar a calha que desce do telhado do quiosque",
              bounds: { x: 26, y: 12, width: 10, height: 46 }, marker: { x: 33, y: 43 }, labelAlign: "start",
              title: "A água do telhado tem destino",
              explanation: "A calha recolhe a água do telhado e leva até o canteiro. Assim ela rega as plantas em vez de correr pela rua.",
              action: "Num dia de chuva, observe para onde vai a água do telhado da sua casa.",
              agency: "Eu posso fazer"
            },
            {
              id: "canteiro", label: "Canteiro de chuva", ariaLabel: "Investigar o canteiro que recebe a água da calha",
              bounds: { x: 36, y: 38, width: 37, height: 23 }, marker: { x: 55, y: 50 },
              title: "Um canteiro que bebe a chuva",
              explanation: "Este canteiro recebe a água da calha. As plantas e o solo seguram a água, que entra devagar na terra.",
              action: "Com a escola, conheçam jardins de chuva na sua cidade.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "piso", label: "Piso com grama", ariaLabel: "Investigar o piso de blocos com grama e o asfalto com poça",
              bounds: { x: 10, y: 66, width: 56, height: 27 }, marker: { x: 38, y: 74 },
              title: "Piso que deixa a água entrar",
              explanation: "Nos blocos vazados, a água passa pela grama e entra no solo. No asfalto ao lado, ela fica parada e forma poças.",
              action: "Repare quais calçadas da sua rua deixam a água entrar no chão.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "bueiro", label: "Bueiro com folhas", ariaLabel: "Investigar o bueiro com folhas presas na grade",
              bounds: { x: 67, y: 68, width: 26, height: 16 }, marker: { x: 80, y: 74 },
              title: "Bueiro livre, rua sem alagamento",
              explanation: "Folhas e lixo no bueiro podem entupir a passagem da água. A limpeza dos bueiros é trabalho da cidade.",
              action: "Nunca jogue lixo na rua e avise um adulto se o bueiro estiver entupido.",
              agency: "A cidade precisa fazer"
            }
          ],
          quiz: {
            title: "Desafio do jardim de chuva",
            questions: [
              {
                id: "chao-agua",
                question: "Em que tipo de chão a água da chuva entra no solo com mais facilidade?",
                options: [
                  { id: "asfalto", label: "No asfalto liso da rua", correct: false,
                    feedback: "No asfalto a água não entra: ela escorre e forma poças." },
                  { id: "telhado", label: "No telhado de telhas do quiosque", correct: false,
                    feedback: "O telhado não deixa a água entrar. A calha leva essa água até o canteiro." },
                  { id: "blocos", label: "No piso de blocos com grama", correct: true,
                    feedback: "Isso mesmo! A grama e os furos deixam a água chegar à terra." }
                ]
              },
              {
                id: "quem-limpa",
                question: "O bueiro está cheio de folhas. Quem deve limpar?",
                options: [
                  { id: "crianca", label: "Uma criança, com as próprias mãos", correct: false,
                    feedback: "Bueiros são perigosos para crianças. A limpeza é feita por trabalhadores preparados." },
                  { id: "servico", label: "O serviço de limpeza da cidade", correct: true,
                    feedback: "Muito bem! Algumas tarefas são da cidade. Você ajuda não jogando lixo na rua." },
                  { id: "chuva", label: "Ninguém, a chuva leva as folhas", correct: false,
                    feedback: "A chuva pode empurrar as folhas e entupir ainda mais. É preciso limpar." }
                ]
              }
            ]
          }
        }),
        "praca-polinizadores": environment({
          panelPlacement: "bottom",
          image: `${base}/praca/04-jardim-dos-polinizadores/polinizadores_1920x1080.webp`,
          title: "Jardim dos polinizadores",
          challengeLabel: "Responder ao desafio dos polinizadores",
          returnLabel: "Continuar no jardim",
          guide: "Encontre os quatro pontos luminosos e descubra quem ajuda as plantas a dar frutos.",
          description: "Flores, insetos e árvores frutíferas trabalham juntos.",
          introTitle: "Como uma flor vira fruta?",
          introExplanation: "Insetos levam pólen de uma flor para outra. Toque nos pontos luminosos para descobrir.",
          hotspots: [
            {
              id: "hotel", label: "Hotel de insetos", ariaLabel: "Investigar o hotel de insetos de madeira",
              bounds: { x: 4, y: 25, width: 21, height: 45 }, marker: { x: 15, y: 46 },
              title: "Uma casa para insetos",
              explanation: "Os furos do bambu, da madeira e das pinhas servem de abrigo para abelhas solitárias e outros insetos úteis.",
              action: "Com a turma, montem um hotel de insetos com materiais naturais.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "flores", label: "Flores variadas", ariaLabel: "Investigar o canteiro de flores coloridas",
              bounds: { x: 30, y: 46, width: 30, height: 28 }, marker: { x: 44, y: 51 },
              title: "Flores diferentes, visitantes diferentes",
              explanation: "Cada flor tem cor, cheiro e formato próprios. Um jardim variado atrai mais tipos de abelhas, borboletas e besouros.",
              action: "Conte quantas cores de flores você encontra no jardim.",
              agency: "Eu posso fazer"
            },
            {
              id: "borboleta", label: "Borboleta", ariaLabel: "Investigar a borboleta pousada na flor",
              bounds: { x: 60, y: 27, width: 11, height: 18 }, marker: { x: 66, y: 34 },
              title: "Borboletas também levam pólen",
              explanation: "Ao pousar para beber o néctar, a borboleta carrega pólen no corpo e leva para outra flor.",
              action: "Observe a borboleta sem tentar pegá-la.",
              agency: "Eu posso fazer"
            },
            {
              id: "arvore", label: "Árvore frutífera", ariaLabel: "Investigar a árvore com frutas vermelhas",
              bounds: { x: 72, y: 5, width: 25, height: 62 }, marker: { x: 83, y: 20 },
              title: "Sem polinização, faltam frutos",
              explanation: "As frutas se formam depois que o pólen chega às flores. Sem abelhas e outros polinizadores, muitas árvores dão poucos frutos.",
              action: "A cidade pode plantar flores perto das árvores para atrair polinizadores.",
              agency: "A cidade precisa fazer"
            }
          ],
          quiz: {
            title: "Desafio dos polinizadores",
            questions: [
              {
                id: "sem-polinizadores",
                question: "O que acontece com uma árvore frutífera sem polinizadores?",
                options: [
                  { id: "mais", label: "Ela dá mais frutos", correct: false,
                    feedback: "É o contrário: sem pólen nas flores, muitos frutos não se formam." },
                  { id: "poucos", label: "Ela forma poucos frutos", correct: true,
                    feedback: "Isso mesmo! Os polinizadores levam o pólen que ajuda as flores a virarem frutos." },
                  { id: "sem-flores", label: "Os frutos nascem sem flores", correct: false,
                    feedback: "Os frutos se formam a partir das flores. Sem flores, não há frutos." }
                ]
              },
              {
                id: "cidade-ajuda",
                question: "Como a cidade pode ajudar abelhas e borboletas?",
                options: [
                  { id: "veneno", label: "Usando veneno em todas as plantas da praça", correct: false,
                    feedback: "Venenos podem matar abelhas e borboletas." },
                  { id: "flores-abrigos", label: "Plantando flores variadas e deixando abrigos", correct: true,
                    feedback: "Muito bem! As flores dão alimento, e os abrigos dão lugar para os insetos viverem." },
                  { id: "cimento", label: "Trocando os canteiros por cimento", correct: false,
                    feedback: "Sem flores, os polinizadores não têm alimento." }
                ]
              }
            ]
          }
        })
      }
    },

    bairro: {
      name: "Meu Bairro",
      eyebrow: "Sexta parada",
      description: "Escolha um lugar e descubra a rede que dá novo destino aos resíduos.",
      areaNoun: "lugar",
      enterLabel: "Entrar no bairro",
      backLabel: "Voltar ao bairro",
      progressLabel: "Lugares concluídos",
      stageChip: "Etapa 1 · Explore o bairro",
      overviewHeading: "Em qual lugar você quer entrar?",
      overviewText: "Observe o bairro do alto e toque em um dos lugares iluminados.",
      overviewTip: "Os quatro lugares estão disponíveis. Escolha onde deseja explorar.",
      overviewImage: `${base}/bairro/00-visao-geral/bairro_visao_geral_1920x1080.webp`,
      overviewAlt: "Quarteirão do bairro visto do alto: ecoponto, feira livre, oficina de conserto e usina de biogás",
      overviewRegionLabel: "Bairro com ecoponto, feira livre, oficina de conserto e usina; em telas pequenas, arraste para os lados",
      areas: [
        { envId: "bairro-ecoponto", slug: "ecoponto", name: "Ecoponto", bounds: { top: 14, left: 9, width: 37, height: 29 } },
        { envId: "bairro-feira", slug: "feira", name: "Feira livre", bounds: { top: 15, left: 53, width: 43, height: 28 } },
        { envId: "bairro-oficina", slug: "oficina", name: "Oficina de conserto", bounds: { top: 47, left: 3, width: 43, height: 35 } },
        { envId: "bairro-usina", slug: "usina", name: "Usina de biogás", bounds: { top: 48, left: 54, width: 43, height: 35 } }
      ],
      environments: {
        "bairro-ecoponto": environment({
          panelPlacement: "bottom",
          image: `${base}/bairro/01-ecoponto/ecoponto_1920x1080.webp`,
          title: "Ecoponto",
          challengeLabel: "Responder ao desafio do ecoponto",
          returnLabel: "Continuar no ecoponto",
          guide: "Encontre os quatro pontos luminosos e descubra o que cada contêiner recebe.",
          description: "O ecoponto recebe materiais que podem ter uma nova vida.",
          introTitle: "Para onde levar o que não usamos mais?",
          introExplanation: "Cada material tem um destino. Toque nos pontos luminosos para descobrir.",
          hotspots: [
            {
              id: "oleo", label: "Óleo usado", ariaLabel: "Investigar a bombona amarela e as garrafas de óleo usado",
              bounds: { x: 7, y: 34, width: 15, height: 44 }, marker: { x: 14.5, y: 51 },
              title: "Óleo usado tem coleta",
              explanation: "O óleo de cozinha usado chega em garrafas fechadas e é despejado aqui. Depois pode virar sabão ou biocombustível.",
              action: "Um adulto traz as garrafas fechadas; a criança pode ajudar a lembrar.",
              agency: "Podemos fazer juntos",
              withAdult: true
            },
            {
              id: "papelao", label: "Papelão", ariaLabel: "Investigar o contêiner azul com papelão",
              bounds: { x: 25, y: 37, width: 20, height: 39 }, marker: { x: 35, y: 51 },
              title: "Papelão para reciclar",
              explanation: "O papelão vem de fibras de plantas. Desmontado e seco, ele volta para a fábrica e vira papel de novo.",
              action: "Desmonte as caixas em casa antes de trazer ao ecoponto.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "organicos", label: "Orgânicos", ariaLabel: "Investigar o contêiner marrom com o desenho de folha",
              bounds: { x: 47, y: 43, width: 17, height: 34 }, marker: { x: 56, y: 51 },
              title: "Restos de comida separados",
              explanation: "No contêiner com a folha ficam restos de comida separados. A cidade leva esses restos para virar adubo ou biogás.",
              action: "A cidade recolhe; em casa, você ajuda separando as cascas.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "roupas", label: "Roupas e tecidos", ariaLabel: "Investigar a caixa de roupas e tecidos",
              bounds: { x: 66, y: 45, width: 25, height: 32 }, marker: { x: 78, y: 51 },
              title: "Roupas com nova vida",
              explanation: "Roupas em bom estado podem ser doadas. Tecidos velhos podem ser desfiados e virar novos materiais.",
              action: "Com a família, separe para doar as roupas que não servem mais.",
              agency: "Podemos fazer juntos"
            }
          ],
          quiz: {
            title: "Desafio do ecoponto",
            questions: [
              {
                id: "garrafa-oleo",
                question: "Onde deve ir uma garrafa fechada com óleo de cozinha usado?",
                options: [
                  { id: "papelao", label: "No contêiner de papelão", correct: false,
                    feedback: "O óleo sujaria o papelão e atrapalharia a reciclagem." },
                  { id: "pia", label: "Na pia, depois de abrir a garrafa", correct: false,
                    feedback: "O óleo entope os canos e polui a água. Nunca jogue óleo na pia." },
                  { id: "bombona", label: "Na bombona de óleo do ecoponto", correct: true,
                    feedback: "Boa escolha! Coletado, o óleo pode virar novos produtos sem sujar a água." }
                ]
              },
              {
                id: "separar-restos",
                question: "Por que separar os restos de comida do resto do lixo?",
                options: [
                  { id: "guardar", label: "Para eles ficarem mais tempo guardados dentro de casa", correct: false,
                    feedback: "Restos de comida não devem ficar muito tempo em casa. Eles precisam ser coletados." },
                  { id: "adubo", label: "Para virarem adubo ou biogás", correct: true,
                    feedback: "Isso mesmo! Separados, os restos voltam a ser úteis em vez de irem para o aterro." },
                  { id: "pesado", label: "Para que o lixo fique mais pesado", correct: false,
                    feedback: "O peso não é o objetivo. Separar ajuda cada material a ter um bom destino." }
                ]
              }
            ]
          }
        }),
        "bairro-feira": environment({
          panelPlacement: "bottom",
          image: `${base}/bairro/02-feira-livre/feira_1920x1080.webp`,
          title: "Feira livre",
          challengeLabel: "Responder ao desafio da feira",
          returnLabel: "Continuar na feira",
          guide: "Encontre os quatro pontos luminosos e descubra como a feira aproveita os alimentos.",
          description: "Na feira, os alimentos chegam de perto, e o que sobra pode ser aproveitado.",
          introTitle: "O que acontece no fim da feira?",
          introExplanation: "Alimentos bons, restos e sacolas mostram escolhas da comunidade. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "produtor", label: "Barraca do produtor", ariaLabel: "Investigar a barraca de verduras e o caixote de beterrabas",
              bounds: { x: 2, y: 38, width: 27, height: 40 }, marker: { x: 14, y: 51 },
              title: "Alimento que vem de perto",
              explanation: "Muitos alimentos da feira são de agricultores da região. Eles chegam frescos e viajam menos.",
              action: "Pergunte ao feirante de onde vêm as verduras.",
              agency: "Eu posso fazer"
            },
            {
              id: "xepa", label: "Frutas da xepa", ariaLabel: "Investigar a banca de frutas maduras do fim da feira",
              bounds: { x: 33, y: 42, width: 25, height: 30 }, marker: { x: 45, y: 51 },
              title: "No fim da feira, ainda é comida",
              explanation: "Frutas maduras e boas que sobram no fim da feira podem ser vendidas mais baratas ou doadas.",
              action: "Com um adulto, aproveite as frutas maduras para fazer suco ou doce.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "restos", label: "Restos", ariaLabel: "Investigar o contêiner marrom com restos da feira",
              bounds: { x: 60, y: 41, width: 17, height: 36 }, marker: { x: 68.5, y: 51 },
              title: "O que não serve vira adubo",
              explanation: "Folhas murchas e cascas que não servem mais para comer vão para a compostagem da cidade.",
              action: "A prefeitura recolhe os restos separados e leva para a usina.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "carrinho", label: "Carrinho", ariaLabel: "Investigar o carrinho de compras de tecido",
              bounds: { x: 82, y: 39, width: 15, height: 43 }, marker: { x: 88, y: 51 },
              title: "Menos sacolas descartáveis",
              explanation: "O carrinho de tecido é usado em todas as feiras. Assim a família precisa de menos sacolas descartáveis.",
              action: "Leve o carrinho ou uma sacola na próxima ida à feira.",
              agency: "Eu posso fazer"
            }
          ],
          quiz: {
            title: "Desafio da feira",
            questions: [
              {
                id: "frutas-maduras",
                question: "No fim da feira sobraram frutas maduras e boas. O que fazer?",
                options: [
                  { id: "conteiner", label: "Jogar no contêiner de restos", correct: false,
                    feedback: "Elas ainda são comida. O contêiner é para o que não dá mais para comer." },
                  { id: "vender-doar", label: "Vender mais barato ou doar", correct: true,
                    feedback: "Boa escolha! Assim as frutas alimentam pessoas em vez de virar resíduo." },
                  { id: "chao", label: "Deixar no chão da rua", correct: false,
                    feedback: "No chão, as frutas sujam a rua e atraem bichos." }
                ]
              },
              {
                id: "agricultores",
                question: "Por que comprar alimentos de agricultores da região?",
                options: [
                  { id: "frescos", label: "Porque eles chegam frescos e viajam menos", correct: true,
                    feedback: "Isso mesmo! Comprar de perto também ajuda quem produz na sua região." },
                  { id: "agua", label: "Porque as plantas da região nunca precisam de água", correct: false,
                    feedback: "Todo alimento precisa de água para crescer." },
                  { id: "lavar", label: "Porque eles não precisam ser lavados", correct: false,
                    feedback: "Todo alimento deve ser lavado antes de comer." }
                ]
              }
            ]
          }
        }),
        "bairro-oficina": environment({
          panelPlacement: "bottom",
          image: `${base}/bairro/03-oficina-de-conserto/oficina_conserto_1920x1080.webp`,
          title: "Oficina de conserto",
          challengeLabel: "Responder ao desafio da oficina",
          returnLabel: "Continuar na oficina",
          guide: "Encontre os quatro pontos luminosos e descubra o que pode ser consertado.",
          description: "Consertar faz os objetos durarem mais e mantém os materiais em uso.",
          introTitle: "Quebrou? Será que tem conserto?",
          introExplanation: "Madeira, tecido e fibras podem ser reparados. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "cadeira", label: "Cadeira de madeira", ariaLabel: "Investigar a cadeira com uma perna nova",
              bounds: { x: 8, y: 37, width: 21, height: 46 }, marker: { x: 18, y: 51 },
              title: "Uma perna nova, a mesma cadeira",
              explanation: "A cadeira ganhou uma perna nova de madeira. Trocar só a parte quebrada evita fazer uma cadeira inteira nova.",
              action: "Antes de jogar um móvel fora, peça a um adulto para ver se tem conserto.",
              agency: "Podemos fazer juntos",
              withAdult: true
            },
            {
              id: "calca", label: "Calça remendada", ariaLabel: "Investigar a calça com remendo no cabide",
              bounds: { x: 30, y: 12, width: 17, height: 60 }, marker: { x: 41, y: 49 },
              title: "Um remendo dá mais vida",
              explanation: "O tecido da calça pode ter algodão, que vem de uma planta. Um remendo fecha o furo, e a calça continua servindo.",
              action: "Mostre a um adulto quando uma roupa rasgar, antes de descartar.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "carrinho", label: "Carrinho de madeira", ariaLabel: "Investigar o carrinho de madeira na bancada",
              bounds: { x: 49, y: 33, width: 16, height: 15 }, marker: { x: 56, y: 40 },
              title: "Brinquedo bom tem conserto",
              explanation: "Este carrinho de madeira está ganhando uma roda nova. Brinquedos bem feitos podem ser consertados muitas vezes.",
              action: "Guarde as peças que soltarem e peça ajuda para consertar.",
              agency: "Podemos fazer juntos",
              withAdult: true
            },
            {
              id: "cesto", label: "Cesto trançado", ariaLabel: "Investigar o cesto trançado em conserto",
              bounds: { x: 74, y: 38, width: 21, height: 40 }, marker: { x: 83, y: 51 },
              title: "Fibras que se trançam de novo",
              explanation: "O cesto é feito de fibras de plantas, como palha ou vime. As partes soltas podem ser trançadas de novo.",
              action: "Conheça pessoas do seu bairro que sabem trançar cestos.",
              agency: "Podemos fazer juntos"
            }
          ],
          quiz: {
            title: "Desafio da oficina",
            questions: [
              {
                id: "roda-solta",
                question: "A roda do seu carrinho de madeira soltou. O que fazer primeiro?",
                options: [
                  { id: "jogar", label: "Jogar o carrinho fora e pedir outro", correct: false,
                    feedback: "Um conserto simples faz o brinquedo voltar a funcionar e evita lixo." },
                  { id: "martelo", label: "Tentar pregar a roda sozinho com martelo", correct: false,
                    feedback: "Ferramentas podem machucar. Peça ajuda a um adulto." },
                  { id: "guardar", label: "Guardar a roda e pedir ajuda para consertar", correct: true,
                    feedback: "Boa escolha! Com a peça guardada, o conserto fica mais fácil." }
                ]
              },
              {
                id: "consertar-bioeconomia",
                question: "Por que consertar é bom para a bioeconomia?",
                options: [
                  { id: "plastico", label: "Porque o objeto consertado passa a ser feito de plástico", correct: false,
                    feedback: "O conserto não muda o material. Ele faz o mesmo material durar mais." },
                  { id: "em-uso", label: "Porque a madeira e as fibras ficam mais tempo em uso", correct: true,
                    feedback: "Isso mesmo! Cada conserto evita tirar novos recursos da natureza antes da hora." },
                  { id: "nunca", label: "Porque objetos consertados nunca mais quebram", correct: false,
                    feedback: "Eles podem quebrar de novo, e aí podem ser consertados outra vez." }
                ]
              }
            ]
          }
        }),
        "bairro-usina": environment({
          panelPlacement: "bottom",
          image: `${base}/bairro/04-usina-de-compostagem-e-biogas/usina_1920x1080.webp`,
          title: "Usina de compostagem e biogás",
          challengeLabel: "Responder ao desafio da usina",
          returnLabel: "Continuar na usina",
          guide: "Encontre os quatro pontos luminosos e descubra como restos de comida viram adubo e energia.",
          description: "Na usina, restos orgânicos da cidade ganham uma nova utilidade.",
          introTitle: "Para onde vão os restos de comida separados?",
          introExplanation: "A cidade recolhe os orgânicos e transforma em adubo e energia. Toque nos pontos luminosos.",
          hotspots: [
            {
              id: "caminhao", label: "Caminhão de orgânicos", ariaLabel: "Investigar o caminhão verde de coleta de orgânicos",
              bounds: { x: 3, y: 36, width: 24, height: 26 }, marker: { x: 15, y: 48 },
              title: "A coleta dos orgânicos",
              explanation: "O caminhão recolhe os restos de comida separados nas casas, escolas e feiras e leva tudo para a usina.",
              action: "Separar os orgânicos em casa ajuda a coleta a funcionar.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "biodigestor", label: "Biodigestor", ariaLabel: "Investigar o tanque de cúpula verde",
              bounds: { x: 29, y: 22, width: 23, height: 34 }, marker: { x: 40, y: 41 },
              title: "Restos que viram biogás",
              explanation: "Dentro do tanque fechado, microrganismos se alimentam dos restos de comida e produzem biogás.",
              action: "Só profissionais entram na usina; a visita é feita com a escola.",
              agency: "A cidade precisa fazer"
            },
            {
              id: "leiras", label: "Composto", ariaLabel: "Investigar os montes de composto sob o telhado",
              bounds: { x: 54, y: 34, width: 28, height: 22 }, marker: { x: 68, y: 47 },
              title: "Adubo para parques e hortas",
              explanation: "Parte dos restos vira composto nestes montes. O adubo pronto vai para parques, hortas e praças.",
              action: "Pergunte se a horta da sua escola pode receber esse adubo.",
              agency: "Podemos fazer juntos"
            },
            {
              id: "energia", label: "Energia", ariaLabel: "Investigar a casinha de energia e o poste aceso",
              bounds: { x: 84, y: 20, width: 13, height: 38 }, marker: { x: 88, y: 45 },
              title: "Luz feita com restos de comida",
              explanation: "Na usina, o biogás pode gerar eletricidade, como a luz deste poste, ou servir para cozinhar.",
              action: "O biogás é perigoso fora da usina; só especialistas mexem nele.",
              agency: "A cidade precisa fazer"
            }
          ],
          quiz: {
            title: "Desafio da usina",
            questions: [
              {
                id: "biodigestor",
                question: "O que acontece com os restos de comida dentro do biodigestor?",
                options: [
                  { id: "microrganismos", label: "Microrganismos transformam os restos em biogás", correct: true,
                    feedback: "Isso mesmo! O biogás pode virar luz ou calor para cozinhar." },
                  { id: "parados", label: "Os restos ficam guardados para sempre", correct: false,
                    feedback: "Eles não ficam parados: são transformados por seres vivos bem pequenos." },
                  { id: "plastico", label: "Os restos são transformados em plástico novo", correct: false,
                    feedback: "Restos de comida não viram plástico aqui. Eles viram biogás e adubo." }
                ]
              },
              {
                id: "quem-faz",
                question: "Quem precisa fazer a usina funcionar?",
                options: [
                  { id: "criancas", label: "Só as crianças, levando os restos sozinhas", correct: false,
                    feedback: "A usina depende da cidade e de profissionais. As crianças ajudam separando os restos em casa." },
                  { id: "ninguem", label: "Ninguém, porque a usina funciona sozinha", correct: false,
                    feedback: "Uma usina precisa de coleta, manutenção e pessoas preparadas." },
                  { id: "cidade", label: "A cidade, com coleta separada e profissionais", correct: true,
                    feedback: "Muito bem! Cada pessoa separa os restos, mas a coleta e a usina são trabalho da cidade." }
                ]
              }
            ]
          }
        })
      }
    }
  };
})();
