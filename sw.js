const CACHE_NAME = "biocity-v36";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./js/app.js",
  "./content/pt-BR.js",
  "./content/house.pt-BR.js",
  "./content/places.pt-BR.js",
  "./manifest.webmanifest",
  "./assets/mapa/mapa_cidade_1920x1080.webp",
  "./assets/icon.svg",
  "./assets/rooms/banheiro/banheiro_1920x1080.png",
  "./assets/rooms/casa/casa_corte_1920x1080.png",
  "./assets/rooms/cozinha/cozinha_com_oleo_composteira_agua_1920x1080.png",
  "./assets/rooms/quarto/quarto_1920x1080.png",
  "./assets/rooms/sala/sala_1920x1080.png",
  "./assets/lugares/bairro/00-visao-geral/bairro_visao_geral_1920x1080.webp",
  "./assets/lugares/bairro/01-ecoponto/ecoponto_1920x1080.webp",
  "./assets/lugares/bairro/02-feira-livre/feira_1920x1080.webp",
  "./assets/lugares/bairro/03-oficina-de-conserto/oficina_conserto_1920x1080.webp",
  "./assets/lugares/bairro/04-usina-de-compostagem-e-biogas/usina_1920x1080.webp",
  "./assets/lugares/biblioteca/00-visao-geral/biblioteca_visao_geral_1920x1080.webp",
  "./assets/lugares/biblioteca/01-acervo-e-emprestimo/acervo_1920x1080.webp",
  "./assets/lugares/biblioteca/02-oficina-de-reparo/oficina_reparo_1920x1080.webp",
  "./assets/lugares/biblioteca/03-cantinho-do-papel/cantinho_papel_1920x1080.webp",
  "./assets/lugares/biblioteca/04-sala-de-leitura/sala_leitura_1920x1080.webp",
  "./assets/lugares/escola/00-visao-geral/escola_visao_geral_1920x1080.webp",
  "./assets/lugares/escola/01-sala-de-aula/sala_de_aula_1920x1080.webp",
  "./assets/lugares/escola/02-refeitorio/refeitorio_1920x1080.webp",
  "./assets/lugares/escola/03-horta-no-terraco/horta_no_terraco_1920x1080.webp",
  "./assets/lugares/escola/04-patio/patio_1920x1080.webp",
  "./assets/lugares/mercado/00-visao-geral/mercado_visao_geral_1920x1080.webp",
  "./assets/lugares/mercado/01-hortifruti/hortifruti_1920x1080.webp",
  "./assets/lugares/mercado/02-padaria/padaria_1920x1080.webp",
  "./assets/lugares/mercado/03-estoque-e-doacoes/estoque_doacoes_1920x1080.webp",
  "./assets/lugares/mercado/04-caixa/caixa_1920x1080.webp",
  "./assets/lugares/praca/00-visao-geral/praca_visao_geral_1920x1080.webp",
  "./assets/lugares/praca/01-arvores-e-folhas/arvores_folhas_1920x1080.webp",
  "./assets/lugares/praca/02-composteira-e-viveiro/composteira_viveiro_1920x1080.webp",
  "./assets/lugares/praca/03-jardim-de-chuva/jardim_chuva_1920x1080.webp",
  "./assets/lugares/praca/04-jardim-dos-polinizadores/polinizadores_1920x1080.webp"
];

// "reload" ignora o cache HTTP do navegador: o cache novo nunca é montado com arquivos de uma versão anterior.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(APP_SHELL.map((url) => new Request(url, { cache: "reload" })))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

function saveCopy(request, response) {
  if (!response || response.status !== 200 || response.type === "opaque") return response;
  const copy = response.clone();
  caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
  return response;
}

// Página, código e conteúdo: primeiro a rede (mostra sempre a versão atual); sem conexão, usa o cache.
// Imagens e ícones: primeiro o cache, que mantém o jogo leve e funcionando off-line.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isCode = request.mode === "navigate" || /\.(html|css|js|webmanifest|json)$/.test(url.pathname);

  if (sameOrigin && isCode) {
    event.respondWith(
      fetch(request, { cache: "no-cache" })
        .then((response) => saveCopy(request, response))
        .catch(() => caches.match(request, { ignoreSearch: true }).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => saveCopy(request, response)))
  );
});
