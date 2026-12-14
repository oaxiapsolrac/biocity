# Registro de geração das imagens dos cômodos

## Procedência declarada

Todas as imagens abaixo foram fornecidas pelo autor do projeto e, segundo declaração do autor, geradas com o **ChatGPT, modelo GPT-6** (OpenAI). Não houve uso de imagens ou texturas externas.

| Arquivo | Uso no BioCity | Data do arquivo recebido |
|---|---|---|
| `casa/casa_corte_1920x1080.png` (original `comodos_recriados_estilo_claro_1920x1080.png`) | casa em corte usada na escolha dos cômodos | 3 nov. 2026 |
| `cozinha/cozinha_com_oleo_composteira_agua_1920x1080.png` | cozinha explorável | 3 nov. 2026 |
| `sala/sala_1920x1080.png` | sala explorável | 3 nov. 2026 |
| `quarto/quarto_1920x1080.png` | quarto explorável | 3 nov. 2026 |
| `banheiro/banheiro_1920x1080.png` | banheiro explorável | 3 nov. 2026 |

A data é a de modificação dos arquivos no computador do autor. Ela indica quando a imagem foi salva no projeto, não necessariamente quando foi gerada.

## Imagens dos demais lugares (4 nov. 2026)

As 25 imagens de `assets/lugares/` também foram geradas pelo autor com o **ChatGPT, modelo GPT-6**, a partir do `PROMPT.md` de cada pasta, e salvas no projeto em 4 nov. 2026 (00:01–00:43). Três delas foram regeradas no mesmo dia para incluir objetos que faltavam: `mercado/01-hortifruti`, `praca/03-jardim-de-chuva` e `praca/04-jardim-dos-polinizadores`.

| Lugar | Visão geral e ambientes |
|---|---|
| Escola | visão geral, sala de aula, refeitório, horta no terraço, pátio |
| Mercado | visão geral, hortifrúti, padaria, estoque e doações, caixa |
| Biblioteca | visão geral, acervo, oficina de reparo, cantinho do papel, sala de leitura |
| Praça Bio | visão geral, árvores e folhas, composteira e viveiro, jardim de chuva, jardim dos polinizadores |
| Meu Bairro | visão geral, ecoponto, feira livre, oficina de conserto, usina de compostagem e biogás |

**Tratamento posterior:**

- 22 imagens chegaram com 1672 × 941 px e 1 com 1671 × 941. Elas foram ampliadas para 1920 × 1080 px (Lanczos), sem alterar o conteúdo; as 3 da biblioteca que já tinham 1920 × 1080 px só foram renomeadas.
- Cada pasta guarda o PNG de 1920 × 1080 px e uma cópia WebP (qualidade 82), que é a usada pelo aplicativo: são 4,7 MB no total, contra 57,5 MB em PNG.
- Os arquivos originais, com os nomes dados pelo ChatGPT, estão em `Jogo/backups/imagens-originais-chatgpt-2026-11-04/` e `Jogo/backups/imagens-refeitas-chatgpt-2026-11-04/`.

## Mapa da cidade (5 nov. 2026)

O mapa da tela inicial passou a ser uma imagem única, também gerada pelo autor com o **ChatGPT, modelo GPT-6**. Ela substituiu o mapa desenhado em SVG com ícones Fluent Emoji.

| Arquivo no app | Original | Data do arquivo recebido |
|---|---|---|
| `assets/mapa/mapa_cidade_1920x1080.png` e cópia `.webp` (qualidade 82), usada pelo app | `mapa_bairro_com_populacao_1920x1080.png` | 5 nov. 2026, 02:33 |

- A imagem mostra a casa, a escola, o mercado, a biblioteca, a praça e o bairro (ecoponto, feira, oficina e usina), além de um parquinho decorativo.
- **Por decisão do autor, o mapa tem pessoas** (crianças brincando, de bicicleta e lendo, e adultos no mercado e no bairro). As imagens dos cômodos e ambientes continuam sem pessoas.
- Uma primeira versão, sem pessoas (`mapa_cidade_bairro_sustentavel_1920x1080.png`, 5 nov. 2026, 02:08), foi substituída pelo autor no mesmo dia.
- Os dois originais estão em `Jogo/backups/imagens-originais-chatgpt-2026-11-05/mapa/`. Os ícones Fluent Emoji do mapa antigo foram guardados em `Jogo/backups/biocity-v34-antes-mapa-imagem/assets/fluent-emoji/`.

## Especificação técnica verificada

- resolução: 1920 × 1080 px;
- proporção: 16:9;
- formato: PNG;
- espaço de cor informado pelo sistema: RGB.

## Uso no BioCity

Cada arquivo é utilizado como uma imagem única de fundo. Na casa em corte, cada cômodo da imagem é coberto por um botão transparente que abre o cômodo correspondente. As áreas clicáveis, marcadores, etiquetas, badges, painéis e perguntas são criados pelo código do aplicativo e não alteram os pixels das imagens.

## Informação ainda recomendada para o registro acadêmico

- prompt utilizado em cada imagem;
- alterações manuais posteriores, se houver;
- confirmação dos termos de uso aplicáveis à conta que gerou as imagens.
