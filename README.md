# BioCity — protótipo web

Protótipo codificado do mapa interativo do BioCity, criado como aplicação web sem dependências de execução. Os recursos visuais utilizados pelo mapa ficam armazenados localmente no projeto.

## O que está implementado

- mapa da cidade em imagem única de 1920 × 1080 px (`assets/mapa/`, gerada com ChatGPT GPT-6), do tamanho da tela, com a mesma regra das visões gerais: 16:9, corte máximo de 3% nas laterais e 4% em cima e embaixo, e sobras preenchidas com a própria imagem desfocada;
- seis lugares clicáveis: áreas transparentes sobre as construções da imagem, com o nome embaixo. As áreas ficam em `bounds` (em % da imagem) em `content/pt-BR.js`;
- o cartão do lugar escolhido aparece na barra do título do mapa, fora da imagem, só depois que um lugar foi visitado;
- casa em corte como imagem única de 1920 × 1080 px, com quatro botões transparentes sobre quarto, banheiro, sala e cozinha e o contador "Cômodos concluídos";
- casa e os quatro cômodos abertos em tela cheia, sem o mapa visível ao fundo;
- fluxos exploratórios `mapa → casa ilustrada → cômodo → objetos → perguntas`;
- cozinha, sala, quarto e banheiro como imagens únicas de 1920 × 1080 px geradas com ChatGPT (GPT-6), exibidas por um único motor de cômodos (origem em `assets/rooms/NOTAS-GERACAO.md`);
- áreas clicáveis transparentes configuradas em `content/house.pt-BR.js`: `bounds` define a área de toque e `marker` posiciona o ponto luminoso, a etiqueta e o ✓ sobre o objeto;
- quatro descobertas por cômodo: cozinha (óleo usado, composteira, alimentos, pia e água), sala (livros, móvel de madeira, tapete de fibras, planta), quarto (livro aberto, escrivaninha, roupa de cama, brinquedo) e banheiro (água do chuveiro, papel higiênico, toalhas, sabonete);
- a casa só conta como concluída depois dos quatro cômodos;
- perguntas dos cômodos liberadas somente depois da exploração, no mesmo ambiente;
- painel de descobertas e respostas translúcido, permitindo visualizar o cômodo ao fundo; em telas a partir de 1024 px ele pode ser recolhido, e entre 861 e 1023 px fica ao lado da imagem para não cobrir objetos;
- na cozinha o painel fica na parte inferior (`panelPlacement: "bottom"`), porque a pia e os alimentos estão à direita, onde ficaria o painel lateral;
- a imagem mantém sempre a proporção 16:9; as faixas que sobram na tela são preenchidas por uma cópia desfocada da própria imagem;
- escola, mercado, biblioteca, praça e bairro com a mesma estrutura da casa: visão geral em imagem única, com quatro áreas clicáveis, e quatro ambientes com quatro objetos e duas perguntas cada (conteúdo em `content/places.pt-BR.js`);
- ao todo, 6 lugares, 24 ambientes, 96 objetos e 48 perguntas; cada lugar só conta como concluído depois dos seus quatro ambientes;
- nesses cinco lugares a imagem ocupa quase a tela inteira, como na casa, e o painel translúcido fica por cima dela: à direita, à esquerda (`panelPlacement: "left"`) ou na base (`"bottom"`), conforme o lado que cobre menos objetos; os marcadores foram posicionados para que nenhum objeto fique sob o painel a partir de 1024 px;
- as 25 ilustrações desses lugares são usadas em WebP (4,7 MB no total), e o PNG de 1920 × 1080 px fica guardado na mesma pasta;
- rotas diretas por lugar e ambiente, por exemplo `#escola`, `#escola/refeitorio` e `#praca/jardim-de-chuva`;
- cada objeto mostra uma de 3 escalas de ação ("Eu posso fazer", "Podemos fazer juntos" ou "A cidade precisa fazer"); os que pedem um adulto ganham a etiqueta separada "Com um adulto" (`withAdult: true` no conteúdo);
- depois de cada resposta, o painel rola sozinho até o botão de avançar, para que ele não fique escondido em telas baixas;
- em telas de até 860 px, um aviso indica que a cena pode ser arrastada para os lados;
- feedback imediato sem punição ou cronômetro;
- indicadores de natureza, comunidade e uso dos recursos;
- progresso salvo somente no navegador;
- layout adaptável, com rolagem horizontal do mapa em telas de até 860 px (o mapa tem 900 px de largura);
- navegação por teclado e respeito à preferência por movimento reduzido;
- manifesto e service worker para evolução como PWA;
- conteúdo em arquivo separado para facilitar futuras traduções.

## Como abrir

A página pode ser aberta diretamente pelo arquivo `index.html`. Nesse modo, o mapa e os lugares funcionam, mas a instalação e o cache off-line da PWA ficam desativados pelas regras dos navegadores.

Para testar todos os recursos, abra um terminal nesta pasta e execute:

```bash
python3 -m http.server 8080
```

Depois acesse:

```text
http://localhost:8080
```

Encerre o servidor com `Ctrl+C`.

## Estrutura

```text
biocity/
├── assets/
│   ├── rooms/{casa,cozinha,sala,quarto,banheiro}/*_1920x1080.png
│   ├── rooms/NOTAS-GERACAO.md
│   ├── lugares/<lugar>/<ambiente>/   (PROMPT.md, imagem PNG e cópia WebP usada pelo app)
│   ├── mapa/mapa_cidade_1920x1080.{png,webp}   (o app usa a WebP)
│   ├── templates/gabarito-comodo-1920x1080.svg
│   └── icon.svg
├── docs/{GUIA-IMAGENS-2_5D.md,PLANO-IMAGENS-LUGARES.md}
├── content/
│   ├── house.pt-BR.js     casa e seus quatro cômodos
│   ├── places.pt-BR.js    escola, mercado, biblioteca, praça e bairro
│   └── pt-BR.js           mapa e os seis lugares
├── js/app.js
├── index.html
├── manifest.webmanifest
├── styles.css
├── sw.js
├── THIRD_PARTY_NOTICES.md
└── README.md
```

## Recursos visuais e licença

Até a v34, o mapa usava ícones do projeto [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (licença MIT). Desde a v35 ele é uma imagem única, e os ícones foram guardados em `../backups/biocity-v34-antes-mapa-imagem/assets/fluent-emoji/` (ver `THIRD_PARTY_NOTICES.md`).

O mapa, a casa em corte, os quatro cômodos e as 25 ilustrações dos demais lugares são imagens fornecidas pelo autor e geradas com o ChatGPT (GPT-6). A cozinha desenhada em SVG, a casa de bonecas montada em código e os ícones Fluent Emoji que só ela usava foram retirados do aplicativo e guardados em `../backups/biocity-v28-antes-cozinha-imagem/`.

Depois de atualizar os arquivos, recarregue a página com Cmd+Shift+R (ou Ctrl+Shift+R) para que o service worker troque o cache.

## Privacidade

O protótipo não possui cadastro, anúncios, ferramentas analíticas ou comunicação com servidor. A única informação persistida é o progresso (objetos descobertos, ambientes e lugares concluídos) e os três indicadores, salvos localmente no dispositivo, na chave `biocity-progress-v1`.

## Versão

v36 (5 nov. 2026), `CACHE_NAME = "biocity-v36"` em `sw.js`. A v35 e a v36 trocaram o mapa SVG pela imagem única; o resto do app é o da v34, avaliado em `../06-avaliacao-formativa-interna.md`. O teste do mapa é `../ferramentas/biocity_mapa_cdp.py`.

## Próximos passos

Detalhados em `../04-arquitetura-pedagogica.md`, seções 6 a 10:

1. modo "Frases curtas" e narração em áudio para 7–8 anos;
2. indicadores que mudam por ambiente e não saturam;
3. atividade "Monte o ciclo" em 4 ambientes;
4. tela final de síntese com as 3 escalas de ação;
5. conteúdo em espanhol;
6. testes com crianças somente em estudo futuro autorizado;
7. ícones rasterizados para ampliar a compatibilidade de instalação da PWA.
