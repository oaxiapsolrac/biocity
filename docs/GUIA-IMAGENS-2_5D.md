# BioCity — especificação para imagens 2.5D dos cômodos

## 1. Decisão de arquitetura

Os cômodos serão ilustrados como imagens 2D com sensação de profundidade 3D, também chamada de **2.5D**. A imagem será responsável pelo cenário, móveis, perspectiva, iluminação e sombras. O código continuará responsável por:

- áreas clicáveis;
- brilho pulsante;
- etiquetas;
- badges de conclusão;
- painel de descobertas;
- perguntas e respostas;
- responsividade;
- progresso e acessibilidade.

Não inserir esses elementos de interface dentro da arte.

## 2. Tamanho obrigatório

### Arquivo final de cada cômodo

- **Largura:** 1920 px
- **Altura:** 1080 px
- **Proporção:** 16:9
- **Espaço de cor:** sRGB
- **Profundidade:** 8 bits por canal
- **Orientação:** horizontal

Todos os arquivos de um mesmo cômodo precisam ter exatamente `1920 × 1080 px`.

### Arquivo de trabalho recomendado

Se o editor permitir, produzir o original em:

- **3840 × 2160 px**, mantendo 16:9;
- exportar a entrega em **1920 × 1080 px**.

Se a ferramenta gerar outra resolução, ajustar com corte proporcional para 16:9. Não redimensionar largura e altura independentemente.

## 3. Enquadramento e áreas seguras

A aplicação amplia a imagem proporcionalmente. Dependendo da tela, alguns pixels das bordas podem ser cortados. Usar estas regiões:

| Região | Coordenadas no arquivo de 1920 × 1080 | Uso |
|---|---:|---|
| Margem de possível corte | 0–96 px nas laterais; 0–65 px no topo e na base | Apenas parede, piso e elementos dispensáveis |
| Área visual segura | x: 96–1824; y: 65–1015 | Móveis e decoração importantes |
| Área principal de interação | x: 120–1300; y: 120–980 | Todos os objetos clicáveis e suas etiquetas |
| Área reservada ao painel | x: 1440–1890; y: 30–1050 | Somente fundo e decoração não essencial |
| Faixa de transição | x: 1300–1440 | Evitar objetos clicáveis; em telas de 1024 px o painel começa perto de x = 1360 |

Quando objetos importantes precisam ficar à direita, o ambiente pode usar `panelPlacement: "bottom"` em `content/house.pt-BR.js`, como na cozinha. Nesse caso, em telas a partir de 1024 px o painel ocupa uma faixa na base da tela, e a área reservada passa a ser **y: 650–1080**, em toda a largura (medido nos testes: o painel começa entre y = 661, em 1280 × 720, e y = 802, em 1920 × 1080). Escolha uma das duas opções por ambiente antes de gerar a imagem.

O painel é translúcido, portanto a imagem continua aparecendo atrás dele. Mesmo assim, nenhum hotspot, rosto, texto ou objeto indispensável deve ficar nessa região.

O arquivo `assets/templates/gabarito-comodo-1920x1080.svg` mostra essas áreas e pode ser importado no editor como camada-guia. Essa camada não deve aparecer na exportação final.

## 4. Perspectiva 2.5D

Usar o mesmo sistema em todos os cômodos:

- câmera frontal em três quartos;
- linhas verticais retas;
- horizonte entre `y = 330` e `y = 430`;
- ponto de fuga principal próximo de `x = 960`, `y = 390`;
- lente visual moderada, sem olho de peixe;
- piso, parede de fundo e pelo menos uma parede lateral visíveis;
- móveis sobre o mesmo plano do piso;
- objetos sobre bancadas encostando claramente na superfície;
- sombras de contato diretamente sob móveis e objetos;
- sombras projetadas para baixo e para a direita;
- luz principal quente vindo do alto à esquerda.

Evitar misturar perspectiva frontal, isométrica e perspectiva fotográfica na mesma cena.

## 5. Estilo visual

Direção recomendada:

- ilustração infantil 2.5D;
- formas arredondadas;
- volumes simples;
- cores alegres sem saturação excessiva;
- contornos discretos e consistentes;
- materiais reconhecíveis;
- sombras macias;
- detalhes suficientes para exploração, sem excesso de ruído;
- aparência acolhedora e segura;
- leitura clara para crianças de 7 a 11 anos.

Não copiar personagens, móveis ou interfaces de jogos comerciais. A referência é apenas o nível de legibilidade e acolhimento.

### Espessuras sugeridas em 1920 × 1080

- contorno principal: 4–7 px;
- contorno de detalhe: 2–4 px;
- raio de cantos de móveis: 12–30 px;
- sombra de contato: opacidade de 18–30%;
- sombra projetada: desfoque visual de 12–24 px.

## 6. Paleta-base do BioCity

| Função | Cor |
|---|---|
| Verde principal | `#6F9D58` |
| Verde escuro | `#496B4C` |
| Coral | `#E77B62` |
| Amarelo de descoberta | `#F0BF5C` |
| Turquesa | `#12B8A7` |
| Creme | `#F7EAD2` |
| Texto/contorno escuro | `#38443F` |

Cada cômodo pode acrescentar cores próprias, mas deve conservar pelo menos duas cores da paleta-base.

### Cozinha

- parede coral/terracota;
- armários turquesa;
- bancadas creme ou madeira clara;
- piso azul-acinzentado;
- detalhes verdes e amarelos.

### Sala

- parede verde-pistácio;
- cortinas rosa-salmão;
- poltronas laranja;
- estantes creme e madeira;
- tapete rosa-claro ou lilás suave;
- plantas verdes.

## 7. Entrega obrigatória por cômodo

Cada cômodo será entregue como **uma única imagem completa**:

```text
nome-do-comodo/
├── nome-do-comodo-1920x1080.png
└── NOTAS.txt
```

### Imagem completa

- cenário e todos os objetos no mesmo arquivo;
- exatamente 1920 × 1080 px;
- sem interface, rótulos, círculos, brilho ou badges;
- sem transparência obrigatória;
- sem camadas adicionais;
- sem marca-d'água ou texto incorporado.

O aplicativo usará áreas clicáveis transparentes posicionadas sobre os objetos. Como os objetos fazem parte da imagem achatada, o brilho não poderá seguir exatamente cada silhueta. A descoberta será indicada por um pequeno marcador pulsante, etiqueta e badge verde posicionados pelo código.

### `NOTAS.txt`

Informar:

- nome do cômodo;
- nome e posição aproximada dos quatro hotspots;
- ferramenta e modelo utilizados (até agora: ChatGPT, GPT-6);
- prompt utilizado;
- se alguma imagem ou textura externa foi usada;
- licença e endereço da fonte, quando aplicável;
- observações de posicionamento.

## 8. Objetos interativos

Cada hotspot deve seguir estas regras:

- caixa visual mínima de `110 × 110 px`;
- tamanho recomendado entre `140 × 140` e `300 × 300 px`;
- distância mínima de 80 px entre caixas clicáveis;
- contraste claro em relação ao fundo;
- silhueta reconhecível sem texto;
- base ou sombra em contato com uma superfície;
- nenhum objeto pode parecer flutuar;
- nenhum objeto pode ficar atrás do painel lateral;
- evitar que um objeto cubra portas, puxadores ou outro item necessário para compreender o cômodo;
- deixar pelo menos 38 px livres sob o objeto para a etiqueta programática.

O marcador amarelo, a animação, a etiqueta e o badge verde serão adicionados pelo código sobre a imagem única.

Cada hotspot é configurado em `content/house.pt-BR.js` com coordenadas em porcentagem da imagem inteira:

- `bounds: { x, y, width, height }` define a área de toque transparente;
- `marker: { x, y }` define onde ficam o ponto luminoso, a etiqueta (logo abaixo) e o ✓ verde; sem `marker`, o centro da área é usado.

As áreas de toque não devem se sobrepor. Exemplo: x = 1260 px corresponde a 65,6%.

## 9. Ordem visual no aplicativo

A composição será montada nesta ordem:

1. imagem completa do cômodo;
2. áreas clicáveis transparentes;
3. marcadores luminosos discretos;
4. etiquetas e badges;
5. painel translúcido de descobertas e perguntas.

Não serão usadas imagens separadas para móveis ou hotspots.

## 10. Especificação da cozinha

**Situação:** implementada com `cozinha/cozinha_com_oleo_composteira_agua_1920x1080.png`. A imagem final pôs a pia e os alimentos à direita, por isso a cozinha usa o painel na base. A especificação abaixo foi a usada para pedir a imagem.

### Composição

- fogão aproximadamente no centro;
- coifa alinhada ao fogão;
- geladeira alta à direita;
- pia visível à direita do fogão;
- armários superiores e inferiores proporcionais;
- corredor central livre;
- tapete fora das portas dos armários;
- painel reservado no quarto direito da imagem.

### Hotspots obrigatórios

| Hotspot | Objeto | Local recomendado |
|---|---|---|
| Alimentos | Fruteira ou tigela de alimentos | Bancada esquerda |
| Óleo | Garrafa fechada com óleo âmbar | Bancada, à esquerda do fogão |
| Pia | Cuba, torneira, gota pequena e bucha vegetal | Bancada, à direita do fogão |
| Composteira | Composteira verde com tampa | Piso, fora do tapete e antes da área do painel |

### Restrições

- a gota não pode cobrir a pia;
- alimentos não podem cobrir o fogão;
- óleo não pode parecer garrafa de água;
- composteira não pode parecer cesto de roupas;
- micro-ondas deve ficar em nicho ou prateleira;
- nenhuma luminária pode parecer estar atrás de um armário;
- a bancada lateral precisa ter tampo e espessura visíveis.

## 11. Especificação da sala

**Situação:** implementada com `sala/sala_1920x1080.png`.

### Composição

- janela ampla no lado esquerdo;
- cortinas rosa-salmão;
- aparador sob a janela;
- estante com livros na parede direita;
- duas poltronas laranja orientadas para o centro;
- tapete central claro;
- mesa baixa ou pufe central;
- luminária de piso;
- três pendentes em alturas diferentes;
- plantas integradas aos móveis;
- centro de circulação livre.

### Hotspots obrigatórios

| Hotspot | Objeto | Local recomendado |
|---|---|---|
| Livros | Pilha de livros | Sobre o aparador, sem se confundir com a estante |
| Madeira | Móvel/aparador de madeira | Parede esquerda ou central |
| Tapete | Tapete de fibras | Centro, sem ficar totalmente coberto pelas poltronas |
| Planta | Planta em vaso | Sobre o aparador ou ao lado da estante |

## 12. Quarto

**Situação:** implementado com `quarto/quarto_1920x1080.png`. Hotspots: livro aberto, escrivaninha de madeira, roupa de cama (tecidos) e brinquedo.

## 13. Banheiro

**Situação:** implementado com `banheiro/banheiro_1920x1080.png`. Hotspots: água do chuveiro, papel higiênico, toalhas e sabonete.

## 13A. Casa em corte e demais lugares

A casa em corte (`casa/casa_corte_1920x1080.png`) segue as mesmas regras de tamanho, mas não tem objetos: cada cômodo inteiro vira um botão. As imagens dos demais lugares da cidade têm um prompt em cada pasta `assets/lugares/<lugar>/<ambiente>/PROMPT.md`; o conteúdo de bioeconomia de cada objeto está em `docs/PLANO-IMAGENS-LUGARES.md`.

## 14. O que não deve aparecer na imagem

- títulos ou instruções;
- nomes de objetos;
- botões;
- painéis de pergunta;
- círculos em volta dos objetos;
- badges de check;
- cursores;
- marcas d'água;
- logotipos;
- textos ilegíveis gerados por IA;
- personagens de franquias;
- objetos perigosos ao alcance infantil sem contexto;
- elementos fotográficos misturados com ilustração vetorial.

## 15. Prompt-base para geração assistida

Adaptar os objetos e as cores para cada cômodo:

> Ilustração 2.5D horizontal de um cômodo acolhedor para jogo educativo infantil, câmera frontal em três quartos, perspectiva consistente, linhas verticais retas, formas arredondadas, móveis proporcionais, cores alegres e harmoniosas, materiais reconhecíveis, luz quente vindo do alto à esquerda, sombras macias de contato, circulação livre no centro, aparência de animação 3D renderizada em 2D, alta legibilidade para crianças de 7 a 11 anos, composição panorâmica 16:9, sem pessoas, sem interface e sem texto.

### Prompt negativo

> Sem fotografia, sem realismo excessivo, sem olho de peixe, sem perspectiva isométrica, sem objetos flutuando, sem móveis deformados, sem duplicações, sem texto, sem letras, sem logotipo, sem marca d'água, sem círculos de destaque, sem botões, sem painel, sem personagens conhecidos, sem objetos cortados nas bordas.

Se a ferramenta permitir, usar a mesma referência de estilo, seed e parâmetros para todos os cômodos.

## 16. Processo recomendado

1. Produzir uma imagem completa do cômodo em 1920 × 1080.
2. Enviar para revisão visual.
3. Corrigir perspectiva, escala, posições e estilo, se necessário.
4. Salvar o arquivo original na pasta do projeto.
5. Mapear no código as quatro áreas clicáveis transparentes.
6. Adicionar marcadores, etiquetas, badges e painel sem alterar a imagem.
7. Validar em desktop, tablet e celular.
8. Somente depois repetir o processo para o cômodo seguinte.

Não é necessário exportar objetos ou móveis separadamente. Não produzir todos os cômodos de uma vez; aprovar um cômodo reduz o risco de repetir problemas de estilo e perspectiva.

## 17. Checklist antes de enviar

- [ ] Arquivo com exatamente 1920 × 1080 px.
- [ ] Proporção 16:9.
- [ ] Perfil sRGB.
- [ ] Nada importante nas margens de corte.
- [ ] Nenhum hotspot atrás da área reservada ao painel.
- [ ] Móveis seguem a mesma perspectiva.
- [ ] Verticais permanecem verticais.
- [ ] Todos os objetos possuem sombra de contato.
- [ ] Nenhum objeto parece flutuar.
- [ ] Não há colisões entre objetos.
- [ ] Não há texto ou marca d'água.
- [ ] Os quatro hotspots estão claramente visíveis na imagem única.
- [ ] Há espaço para etiquetas abaixo ou ao lado dos hotspots.
- [ ] Nenhum hotspot depende de uma camada separada.
- [ ] As bordas e sombras dos objetos não estão cortadas.
- [ ] A origem e a licença de recursos externos estão documentadas.
