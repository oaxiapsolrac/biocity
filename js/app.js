(() => {
  "use strict";

  const content = window.BIOCITY_CONTENT;
  const interiors = window.BIOCITY_INTERIORS;
  const otherPlaces = window.BIOCITY_PLACES || {};

  if (!content || !Array.isArray(content.places) || !interiors?.house) {
    document.body.innerHTML = '<p class="fatal-error">Não foi possível carregar o conteúdo do BioCity.</p>';
    return;
  }

  const STORAGE_KEY = "biocity-progress-v1";
  const MAX_SCORE = 10;
  const HOUSE_ID = "casa";
  const houseContent = interiors.house;

  // Cada lugar com interior tem uma visão geral (imagem única com quatro áreas clicáveis)
  // e quatro ambientes exploráveis. A casa mantém os ids históricos para não perder o progresso salvo.
  const placeInteriorConfigs = {
    [HOUSE_ID]: {
      stateKey: "house",
      name: houseContent.name,
      eyebrow: houseContent.eyebrow,
      description: houseContent.description,
      areaNoun: "cômodo",
      enterLabel: "Entrar na casa",
      backLabel: "Voltar aos cômodos",
      progressLabel: "Cômodos concluídos",
      stageChip: "Etapa 1 · Explore a casa",
      overviewHeading: "Em qual cômodo você quer entrar?",
      overviewText: "Observe a casa por dentro e toque em um dos cômodos iluminados.",
      overviewTip: "Os quatro cômodos estão disponíveis. Escolha onde deseja explorar.",
      overviewImage: "assets/rooms/casa/casa_corte_1920x1080.png",
      overviewAlt: "Casa em corte frontal: quarto e banheiro em cima, sala e cozinha embaixo",
      overviewRegionLabel: "Casa em corte frontal com quarto, banheiro, sala e cozinha; em telas pequenas, arraste para os lados",
      areas: [
        { envId: "bedroom", slug: "quarto", name: "Quarto", buttonId: "room-bedroom", className: "house-room-bedroom", bounds: { top: 18.4, left: 8.4, width: 40.9, height: 36.1 } },
        { envId: "bathroom", slug: "banheiro", name: "Banheiro", buttonId: "room-bathroom", className: "house-room-bathroom", bounds: { top: 18.4, left: 50.7, width: 41.4, height: 36.1 } },
        { envId: "living", slug: "sala", name: "Sala", buttonId: "room-living", className: "house-room-living", bounds: { top: 56.8, left: 8.4, width: 40.9, height: 33.8 } },
        { envId: "kitchen", slug: "cozinha", name: "Cozinha", buttonId: "room-kitchen", className: "house-room-kitchen", bounds: { top: 56.8, left: 50.7, width: 41.4, height: 33.8 } }
      ]
    }
  };
  const imageRoomConfigs = {
    kitchen: { placeId: HOUSE_ID, content: houseContent.kitchen, quiz: houseContent.quiz },
    living: { placeId: HOUSE_ID, content: houseContent.living, quiz: houseContent.livingQuiz },
    bedroom: { placeId: HOUSE_ID, content: houseContent.bedroom, quiz: houseContent.bedroomQuiz },
    bathroom: { placeId: HOUSE_ID, content: houseContent.bathroom, quiz: houseContent.bathroomQuiz }
  };

  Object.entries(otherPlaces).forEach(([placeId, place]) => {
    if (!content.places.some((mapPlace) => mapPlace.id === placeId)) return;
    const areas = (place.areas || []).filter((area) => place.environments?.[area.envId]);
    if (areas.length === 0) return;
    placeInteriorConfigs[placeId] = { ...place, stateKey: placeId, areas };
    areas.forEach((area) => {
      const environmentContent = place.environments[area.envId];
      imageRoomConfigs[area.envId] = { placeId, content: environmentContent, quiz: environmentContent.quiz };
    });
  });

  function buildInitialExploration() {
    return Object.fromEntries(
      Object.values(placeInteriorConfigs).map((place) => [
        place.stateKey,
        { ...Object.fromEntries(place.areas.map((area) => [area.envId, []])), completedRooms: [] }
      ])
    );
  }

  const initialState = {
    completed: [],
    scores: { nature: 4, community: 4, resources: 4 },
    exploration: buildInitialExploration()
  };

  const elements = {
    placeLayer: document.querySelector("#place-layer"),
    selectionCard: document.querySelector("#selection-card"),
    selectionNumber: document.querySelector("#selection-number"),
    selectionType: document.querySelector("#selection-type"),
    selectionTitle: document.querySelector("#selection-title"),
    selectionDescription: document.querySelector("#selection-description"),
    startMission: document.querySelector("#start-mission"),
    progressLabel: document.querySelector("#progress-label"),
    missionCount: document.querySelector("#mission-count"),
    resetProgress: document.querySelector("#reset-progress"),

    interiorDialog: document.querySelector("#interior-dialog"),
    closeInterior: document.querySelector("#close-interior"),
    interiorBack: document.querySelector("#interior-back"),
    interiorEyebrow: document.querySelector("#interior-eyebrow"),
    interiorTitle: document.querySelector("#interior-title"),
    interiorDescription: document.querySelector("#interior-description"),
    houseOverview: document.querySelector("#house-overview"),
    houseProgressChip: document.querySelector("#house-progress-chip"),
    overviewStageChip: document.querySelector("#overview-stage-chip"),
    overviewHeading: document.querySelector("#overview-heading"),
    overviewText: document.querySelector("#overview-text"),
    overviewTip: document.querySelector("#overview-tip"),
    overviewScroller: document.querySelector("#overview-scroller"),
    overviewScene: document.querySelector("#overview-scene"),
    overviewArt: document.querySelector("#overview-art"),
    imageRoomView: document.querySelector("#image-room-view"),

    imageRoomGuide: document.querySelector("#image-room-guide"),
    imageRoomScroller: document.querySelector("#image-room-scroller"),
    singleImageRoomScene: document.querySelector("#single-image-room-scene"),
    imageRoomArt: document.querySelector("#image-room-art"),
    imageRoomHotspots: document.querySelector("#image-room-hotspots"),
    imageRoomDiscoveryCount: document.querySelector("#image-room-discovery-count"),
    imageRoomDiscoveryMeter: document.querySelector("#image-room-discovery-meter"),
    imageRoomDiscoveryMeterFill: document.querySelector("#image-room-discovery-meter-fill"),
    imageRoomDiscoveryMessage: document.querySelector("#image-room-discovery-message"),
    imageRoomDiscoveryAgency: document.querySelector("#image-room-discovery-agency"),
    imageRoomDiscoveryTitle: document.querySelector("#image-room-discovery-title"),
    imageRoomDiscoveryExplanation: document.querySelector("#image-room-discovery-explanation"),
    imageRoomDiscoveryAction: document.querySelector("#image-room-discovery-action"),
    imageRoomDiscoveryAdult: document.querySelector("#image-room-discovery-adult"),
    imageRoomDiscoveryList: document.querySelector("#image-room-discovery-list"),
    imageRoomDiscoveryPanel: document.querySelector("#image-room-discovery-panel"),
    imageRoomExplorationPanel: document.querySelector("#image-room-exploration-panel"),
    imageRoomPanelToggle: document.querySelector("#image-room-panel-toggle"),
    openImageRoomQuiz: document.querySelector("#open-image-room-quiz"),
    imageRoomInlineQuiz: document.querySelector("#image-room-inline-quiz"),
    imageRoomBackToDiscoveries: document.querySelector("#image-room-back-to-discoveries"),
    imageRoomQuestionProgress: document.querySelector("#image-room-question-progress"),
    imageRoomQuizLabel: document.querySelector("#image-room-quiz-label"),
    imageRoomQuestion: document.querySelector("#image-room-question"),
    imageRoomChoiceList: document.querySelector("#image-room-choice-list"),
    imageRoomQuizFeedback: document.querySelector("#image-room-quiz-feedback"),
    imageRoomQuizFeedbackTitle: document.querySelector("#image-room-quiz-feedback-title"),
    imageRoomQuizFeedbackCopy: document.querySelector("#image-room-quiz-feedback-copy"),
    imageRoomQuizImpactChips: document.querySelector("#image-room-quiz-impact-chips"),
    imageRoomQuizRetry: document.querySelector("#image-room-quiz-retry"),
    imageRoomQuizNext: document.querySelector("#image-room-quiz-next"),

    missionDialog: document.querySelector("#mission-dialog"),
    closeMission: document.querySelector("#close-mission"),
    missionLocation: document.querySelector("#mission-location"),
    missionTitle: document.querySelector("#mission-title"),
    missionIntro: document.querySelector("#mission-intro"),
    missionConcept: document.querySelector("#mission-concept"),
    challengeLabel: document.querySelector("#challenge-label"),
    challengeQuestion: document.querySelector("#challenge-question"),
    choiceList: document.querySelector("#choice-list"),
    feedbackPanel: document.querySelector("#feedback-panel"),
    feedbackTitle: document.querySelector("#feedback-title"),
    feedbackCopy: document.querySelector("#feedback-copy"),
    impactChips: document.querySelector("#impact-chips"),
    tryAgain: document.querySelector("#try-again"),
    finishMission: document.querySelector("#finish-mission"),

    helpButton: document.querySelector("#help-button"),
    helpDialog: document.querySelector("#help-dialog"),
    closeHelp: document.querySelector("#close-help"),
    understoodHelp: document.querySelector("#understood-help")
  };

  let state = loadState();
  let selectedPlaceId = null;
  let activeMissionId = null;
  let activeQuiz = null;
  let activeQuestionIndex = 0;
  let activeImageRoomId = "kitchen";
  let activePlaceId = HOUSE_ID;
  let renderedOverviewPlaceId = null;
  let imageRoomQuestionIndex = 0;

  function cloneInitialState() {
    return JSON.parse(JSON.stringify(initialState));
  }

  function loadState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!stored || !Array.isArray(stored.completed) || !stored.scores) {
        return cloneInitialState();
      }

      const storedCompletedPlaces = stored.completed.filter((id) => content.places.some((place) => place.id === id));
      const exploration = {};
      // Lugares sem interior continuam concluídos pela missão de pergunta única.
      const completedPlaces = storedCompletedPlaces.filter((id) => !placeInteriorConfigs[id]);

      Object.entries(placeInteriorConfigs).forEach(([placeId, place]) => {
        const storedPlace = stored.exploration?.[place.stateKey];
        const environmentIds = place.areas.map((area) => area.envId);
        const progress = {};

        environmentIds.forEach((environmentId) => {
          const validHotspots = imageRoomConfigs[environmentId].content.requiredHotspots;
          const storedDiscoveries = storedPlace?.[environmentId];
          const discoveries = Array.isArray(storedDiscoveries)
            ? storedDiscoveries.filter((id) => validHotspots.includes(id))
            : [];
          progress[environmentId] = [...new Set(discoveries)];
        });

        let completedRooms = Array.isArray(storedPlace?.completedRooms)
          ? storedPlace.completedRooms.filter((id) => environmentIds.includes(id))
          : [];
        // Versões antigas registravam só a casa inteira, concluída pela cozinha.
        if (placeId === HOUSE_ID && !Array.isArray(storedPlace?.completedRooms) && storedCompletedPlaces.includes(HOUSE_ID)) {
          completedRooms = ["kitchen"];
        }
        progress.completedRooms = [...new Set(completedRooms)];
        exploration[place.stateKey] = progress;

        if (environmentIds.every((environmentId) => progress.completedRooms.includes(environmentId))) {
          completedPlaces.push(placeId);
        }
      });

      return {
        completed: completedPlaces,
        scores: {
          nature: clampScore(stored.scores.nature),
          community: clampScore(stored.scores.community),
          resources: clampScore(stored.scores.resources)
        },
        exploration
      };
    } catch (_error) {
      return cloneInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_error) {
      // O jogo continua funcionando mesmo se o navegador bloquear o armazenamento local.
    }
  }

  function clampScore(value) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(MAX_SCORE, Math.max(0, number)) : 4;
  }

  function getPlace(id) {
    return content.places.find((place) => place.id === id);
  }

  function getInteriorPlace(placeId = activePlaceId) {
    return placeInteriorConfigs[placeId];
  }

  function getPlaceProgress(placeId = activePlaceId) {
    return state.exploration[getInteriorPlace(placeId).stateKey];
  }

  function getImageRoomDiscoveries(roomId = activeImageRoomId) {
    return getPlaceProgress(imageRoomConfigs[roomId].placeId)[roomId];
  }

  function getCompletedEnvironments(placeId = activePlaceId) {
    return getPlaceProgress(placeId).completedRooms;
  }

  // Mapa em imagem única: cada lugar é uma área transparente sobre a construção desenhada na imagem.
  function renderPlaces() {
    elements.placeLayer.replaceChildren();

    content.places.forEach((place) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "place-button";
      button.dataset.placeId = place.id;
      button.dataset.placeKind = place.icon;
      button.dataset.complete = String(state.completed.includes(place.id));
      const { top, left, width, height } = place.bounds;
      Object.assign(button.style, { top: `${top}%`, left: `${left}%`, width: `${width}%`, height: `${height}%` });
      button.setAttribute("aria-label", `${place.name}: ${place.shortDescription}`);
      button.setAttribute("aria-pressed", String(selectedPlaceId === place.id));

      const label = document.createElement("span");
      label.className = "place-label";

      const marker = document.createElement("span");
      marker.className = "place-marker";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = state.completed.includes(place.id) ? "✓" : "●";

      const text = document.createElement("span");
      text.textContent = place.name;

      label.append(marker, text);
      button.append(label);
      button.addEventListener("click", () => activatePlace(place.id));
      elements.placeLayer.append(button);
    });
  }

  function activatePlace(id) {
    selectPlace(id);
    if (placeInteriorConfigs[id]) openPlaceInterior(id);
  }

  function selectPlace(id) {
    const place = getPlace(id);
    if (!place) return;

    selectedPlaceId = id;
    const completed = state.completed.includes(id);
    elements.selectionNumber.textContent = completed ? "✓" : String(place.number);
    elements.selectionType.textContent = place.type;
    elements.selectionTitle.textContent = place.name;
    elements.selectionDescription.textContent = place.shortDescription;
    elements.startMission.textContent = placeInteriorConfigs[id]
      ? placeInteriorConfigs[id].enterLabel
      : completed ? "Jogar novamente" : "Começar missão";
    elements.startMission.classList.remove("is-hidden");
    elements.progressLabel.textContent = `${place.name} selecionado`;

    document.querySelectorAll(".place-button").forEach((button) => {
      const selected = button.dataset.placeId === id;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    elements.selectionCard.classList.add("has-selection");
    elements.selectionCard.classList.remove("card-pop");
    requestAnimationFrame(() => {
      elements.selectionCard.classList.add("card-pop");
      fitMapToScreen(); // o cartão na barra do título pode mudar a altura que sobra para o mapa
    });
  }

  function openPlaceInterior(placeId = activePlaceId) {
    if (!placeInteriorConfigs[placeId]) return;
    activePlaceId = placeId;
    showPlaceOverview();
    openDialog(elements.interiorDialog);
  }

  // Monta a visão geral do lugar ativo: imagem única e um botão transparente por ambiente.
  function renderPlaceOverview() {
    if (renderedOverviewPlaceId === activePlaceId) return;
    const place = getInteriorPlace();

    elements.overviewArt.src = place.overviewImage;
    elements.overviewArt.alt = place.overviewAlt;
    elements.overviewScroller.style.setProperty("--room-image", `url("${place.overviewImage}")`);
    elements.overviewScroller.setAttribute("aria-label", place.overviewRegionLabel);
    elements.overviewStageChip.textContent = place.stageChip;
    elements.overviewHeading.textContent = place.overviewHeading;
    elements.overviewText.textContent = place.overviewText;
    elements.overviewTip.textContent = place.overviewTip;
    elements.interiorBack.innerHTML = `<span aria-hidden="true">←</span> ${place.backLabel}`;

    elements.overviewScene.querySelectorAll(".house-room-hotspot").forEach((button) => button.remove());
    place.areas.forEach((area) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = ["house-room-hotspot", area.className].filter(Boolean).join(" ");
      if (area.buttonId) button.id = area.buttonId;
      button.dataset.environmentId = area.envId;
      button.style.top = `${area.bounds.top}%`;
      button.style.left = `${area.bounds.left}%`;
      button.style.width = `${area.bounds.width}%`;
      button.style.height = `${area.bounds.height}%`;

      const name = document.createElement("span");
      name.className = "house-room-name";
      name.textContent = area.name;

      const action = document.createElement("span");
      action.className = "room-action";
      action.innerHTML = 'Entrar <span aria-hidden="true">→</span>';

      button.append(name, action);
      button.addEventListener("click", () => showImageRoom(area.envId));
      elements.overviewScene.append(button);
    });

    renderedOverviewPlaceId = activePlaceId;
  }

  function showPlaceOverview() {
    const place = getInteriorPlace();
    renderPlaceOverview();
    elements.houseOverview.hidden = false;
    elements.imageRoomView.hidden = true;
    elements.interiorBack.hidden = true;
    elements.interiorEyebrow.textContent = place.eyebrow;
    elements.interiorTitle.textContent = place.name;
    elements.interiorDescription.textContent = place.description;
    updateImageRoomOverviewStates();
    updatePlaceProgress();
  }

  function updatePlaceProgress() {
    const place = getInteriorPlace();
    const environmentIds = place.areas.map((area) => area.envId);
    const completed = getCompletedEnvironments().filter((id) => environmentIds.includes(id)).length;
    elements.houseProgressChip.textContent = `${place.progressLabel}: ${completed}/${environmentIds.length}`;
  }

  function getImageRoomConfig(roomId = activeImageRoomId) {
    return imageRoomConfigs[roomId];
  }

  function renderImageRoomHotspots() {
    const { content: room } = getImageRoomConfig();
    elements.imageRoomHotspots.replaceChildren();

    room.hotspots.forEach((hotspot) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "flat-image-hotspot";
      button.dataset.imageRoomHotspot = hotspot.id;
      button.style.left = `${hotspot.bounds.x}%`;
      button.style.top = `${hotspot.bounds.y}%`;
      button.style.width = `${hotspot.bounds.width}%`;
      button.style.height = `${hotspot.bounds.height}%`;
      // marker: ponto (em % da imagem inteira) onde o marcador, o rótulo e o ✓ ficam; padrão = centro da área.
      const markerPoint = hotspot.marker || {
        x: hotspot.bounds.x + hotspot.bounds.width / 2,
        y: hotspot.bounds.y + hotspot.bounds.height / 2
      };
      button.style.setProperty("--marker-x", `${((markerPoint.x - hotspot.bounds.x) / hotspot.bounds.width) * 100}%`);
      button.style.setProperty("--marker-y", `${((markerPoint.y - hotspot.bounds.y) / hotspot.bounds.height) * 100}%`);
      // Perto das bordas (ou do painel, com labelAlign), a etiqueta se alinha para dentro e não é cortada.
      const labelAlign = hotspot.labelAlign || (markerPoint.x < 18 ? "start" : markerPoint.x > 82 ? "end" : null);
      if (labelAlign) button.dataset.labelAlign = labelAlign;
      // O nome acessível começa pelo texto visível (WCAG 2.5.3, rótulo no nome).
      const detail = hotspot.ariaLabel
        ? hotspot.ariaLabel.charAt(0).toLowerCase() + hotspot.ariaLabel.slice(1)
        : `investigar ${hotspot.label.toLowerCase()}`;
      button.setAttribute("aria-label", `${hotspot.label}: ${detail}`);

      const marker = document.createElement("span");
      marker.className = "flat-hotspot-marker";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = "✦";

      const label = document.createElement("span");
      label.className = "hotspot-label";
      label.textContent = hotspot.label;

      const check = document.createElement("span");
      check.className = "hotspot-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = "✓";

      button.append(marker, label, check);
      button.addEventListener("click", () => discoverImageRoomHotspot(hotspot.id));
      elements.imageRoomHotspots.append(button);
    });
  }

  function renderImageRoomDiscoveryList() {
    const { content: room } = getImageRoomConfig();
    elements.imageRoomDiscoveryList.replaceChildren();

    room.hotspots.forEach((hotspot) => {
      const item = document.createElement("li");
      item.dataset.imageRoomDiscovery = hotspot.id;
      const marker = document.createElement("span");
      marker.textContent = "○";
      marker.setAttribute("aria-hidden", "true");
      item.append(marker, document.createTextNode(` ${hotspot.label}`));
      elements.imageRoomDiscoveryList.append(item);
    });
  }

  function showImageRoom(roomId) {
    const config = imageRoomConfigs[roomId];
    if (!config) return;

    activeImageRoomId = roomId;
    activePlaceId = config.placeId;
    renderPlaceOverview();
    const { content: room } = config;
    const noun = getInteriorPlace().areaNoun || "ambiente";
    const article = noun === "área" ? "da" : "do";
    elements.houseOverview.hidden = true;
    elements.imageRoomView.hidden = false;
    // O painel translúcido fica sobre a imagem: à direita (padrão), à esquerda ou na base,
    // conforme o lado que cobre menos objetos em cada ilustração.
    elements.imageRoomView.classList.toggle("panel-bottom", room.panelPlacement === "bottom");
    elements.imageRoomView.classList.toggle("panel-left", room.panelPlacement === "left");
    elements.interiorBack.hidden = false;
    elements.interiorEyebrow.textContent = room.eyebrow;
    elements.interiorTitle.textContent = room.title;
    elements.interiorDescription.textContent = room.description;
    elements.imageRoomGuide.textContent = room.guide;
    elements.imageRoomArt.src = room.image;
    elements.imageRoomScroller.style.setProperty("--room-image", `url("${room.image}")`);
    elements.imageRoomArt.alt = `Ilustração ${article} ${noun} ${room.title}`;
    elements.imageRoomScroller.setAttribute("aria-label", `${room.title} interativo; em telas pequenas, arraste para os lados`);
    elements.singleImageRoomScene.setAttribute("aria-label", `Objetos interativos ${article} ${noun} ${room.title}`);
    elements.imageRoomDiscoveryPanel.setAttribute("aria-label", `Painel interativo ${article} ${noun} ${room.title}`);
    elements.imageRoomDiscoveryList.setAttribute("aria-label", `Lista de objetos encontrados ${article} ${noun} ${room.title}`);
    elements.imageRoomDiscoveryMeter.setAttribute("aria-label", `Objetos descobertos ${article} ${noun} ${room.title}`);
    renderImageRoomHotspots();
    renderImageRoomDiscoveryList();
    showImageRoomExplorationMode();
    setImageRoomPanelCollapsed(false);
    updateImageRoomExploration();

    const discoveries = getImageRoomDiscoveries();
    if (discoveries.length > 0) {
      showImageRoomHotspotInformation(discoveries[discoveries.length - 1], false);
    } else {
      showImageRoomDiscoveryIntroduction();
    }
  }

  // Em telas amplas o painel fica sobre a imagem; recolhê-lo deixa o cômodo inteiro visível.
  function setImageRoomPanelCollapsed(collapsed) {
    elements.imageRoomDiscoveryPanel.classList.toggle("is-collapsed", collapsed);
    elements.imageRoomPanelToggle.setAttribute("aria-expanded", String(!collapsed));
    elements.imageRoomPanelToggle.innerHTML = collapsed
      ? '<span aria-hidden="true">‹</span> Mostrar painel'
      : 'Ocultar painel <span aria-hidden="true">›</span>';
  }

  function toggleImageRoomPanel() {
    setImageRoomPanelCollapsed(!elements.imageRoomDiscoveryPanel.classList.contains("is-collapsed"));
  }

  function showImageRoomDiscoveryIntroduction() {
    const { content: room } = getImageRoomConfig();
    elements.imageRoomDiscoveryAgency.textContent = "Comece a investigar";
    elements.imageRoomDiscoveryTitle.textContent = room.introTitle;
    elements.imageRoomDiscoveryExplanation.textContent = room.introExplanation;
    elements.imageRoomDiscoveryAction.textContent = "Explore os quatro pontos antes de responder ao desafio.";
    elements.imageRoomDiscoveryAdult.hidden = true;
  }

  // Leva um botão para a área visível do painel (ou da tela, no celular) sem a criança precisar rolar.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function revealButton(button) {
    if (!button || button.hidden) return;
    const smooth = !reducedMotion.matches;
    button.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "nearest" });
    // A rolagem suave pode não terminar no lugar certo quando o painel é alto; confere de novo sem animação.
    if (smooth) window.setTimeout(() => {
      if (!button.hidden) button.scrollIntoView({ block: "nearest" });
    }, 600);
  }

  function isImageRoomExplorationComplete() {
    const { content: room } = getImageRoomConfig();
    const discoveries = getImageRoomDiscoveries();
    return room.requiredHotspots.every((item) => discoveries.includes(item));
  }

  function discoverImageRoomHotspot(id) {
    const { content: room } = getImageRoomConfig();
    const hotspot = room.hotspots.find((item) => item.id === id);
    if (!hotspot) return;

    const wasComplete = isImageRoomExplorationComplete();
    const discoveries = getImageRoomDiscoveries();
    if (!discoveries.includes(id)) {
      discoveries.push(id);
      saveState();
    }

    setImageRoomPanelCollapsed(false);
    showImageRoomHotspotInformation(id, true);
    updateImageRoomExploration();
    if (!wasComplete && isImageRoomExplorationComplete()) revealButton(elements.openImageRoomQuiz);
  }

  function showImageRoomHotspotInformation(id, moveFocus = true) {
    const { content: room } = getImageRoomConfig();
    const hotspot = room.hotspots.find((item) => item.id === id);
    if (!hotspot) return;

    elements.imageRoomDiscoveryAgency.textContent = hotspot.agency;
    elements.imageRoomDiscoveryTitle.textContent = hotspot.title;
    elements.imageRoomDiscoveryExplanation.textContent = hotspot.explanation;
    elements.imageRoomDiscoveryAction.textContent = hotspot.action;
    elements.imageRoomDiscoveryAdult.hidden = !hotspot.withAdult;

    if (moveFocus) elements.imageRoomDiscoveryMessage.focus({ preventScroll: true });
  }

  function updateImageRoomOverviewStates() {
    elements.overviewScene.querySelectorAll("[data-environment-id]").forEach((button) => {
      const roomId = button.dataset.environmentId;
      const config = imageRoomConfigs[roomId];
      if (!config) return;
      const completed = getCompletedEnvironments(config.placeId).includes(roomId);
      const discoveries = getImageRoomDiscoveries(roomId);
      const total = config.content.requiredHotspots.length;
      const explorationComplete = discoveries.length === total;
      button.classList.toggle("room-complete", completed);
      const action = button.querySelector(".room-action");
      if (action) action.innerHTML = completed
        ? 'Entrar novamente <span aria-hidden="true">→</span>'
        : explorationComplete
          ? 'Concluir desafio <span aria-hidden="true">→</span>'
          : 'Entrar <span aria-hidden="true">→</span>';
    });
  }

  function updateImageRoomExploration() {
    const { content: room } = getImageRoomConfig();
    const discoveries = getImageRoomDiscoveries();
    const total = room.requiredHotspots.length;
    const found = room.requiredHotspots.filter((id) => discoveries.includes(id)).length;
    const explorationComplete = found === total;

    elements.imageRoomDiscoveryCount.textContent = `${found}/${total}`;
    elements.imageRoomDiscoveryMeterFill.style.width = `${(found / total) * 100}%`;
    elements.imageRoomDiscoveryMeter.setAttribute("aria-valuenow", String(found));

    elements.imageRoomHotspots.querySelectorAll("[data-image-room-hotspot]").forEach((button) => {
      const discovered = discoveries.includes(button.dataset.imageRoomHotspot);
      button.classList.toggle("is-discovered", discovered);
      button.setAttribute("aria-pressed", String(discovered));
    });

    elements.imageRoomDiscoveryList.querySelectorAll("[data-image-room-discovery]").forEach((item) => {
      const discovered = discoveries.includes(item.dataset.imageRoomDiscovery);
      item.classList.toggle("is-discovered", discovered);
      const marker = item.querySelector("span");
      if (marker) marker.textContent = discovered ? "✓" : "○";
    });

    updateImageRoomOverviewStates();
    elements.openImageRoomQuiz.disabled = !explorationComplete;
    elements.openImageRoomQuiz.textContent = explorationComplete
      ? room.challengeLabel || `Responder ao desafio: ${room.title}`
      : `Explore ${total - found} ${total - found === 1 ? "objeto" : "objetos"} para liberar`;
    updatePlaceProgress();
  }

  function showImageRoomExplorationMode() {
    elements.imageRoomExplorationPanel.hidden = false;
    elements.imageRoomInlineQuiz.hidden = true;
    elements.imageRoomDiscoveryPanel.classList.remove("is-question-mode");
  }

  function startImageRoomInlineQuiz() {
    const { content: room } = getImageRoomConfig();
    const complete = room.requiredHotspots.every((id) => getImageRoomDiscoveries().includes(id));
    if (!complete) return;

    imageRoomQuestionIndex = 0;
    setImageRoomPanelCollapsed(false);
    elements.imageRoomExplorationPanel.hidden = true;
    elements.imageRoomInlineQuiz.hidden = false;
    elements.imageRoomDiscoveryPanel.classList.add("is-question-mode");
    renderImageRoomQuestion();
    elements.imageRoomDiscoveryPanel.scrollTop = 0;
  }

  function renderImageRoomQuestion() {
    const { content: room, quiz } = getImageRoomConfig();
    const question = quiz.questions[imageRoomQuestionIndex];
    if (!question) return;

    elements.imageRoomQuestionProgress.textContent = `Pergunta ${imageRoomQuestionIndex + 1} de ${quiz.questions.length}`;
    elements.imageRoomQuizLabel.textContent = quiz.title;
    elements.imageRoomQuestion.textContent = question.question;
    elements.imageRoomChoiceList.replaceChildren();
    resetImageRoomQuizFeedback();

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "inline-choice-button";
      button.dataset.optionId = option.id;

      const letter = document.createElement("span");
      letter.className = "inline-choice-letter";
      letter.textContent = String.fromCharCode(65 + index);
      letter.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.textContent = option.label;

      button.append(letter, label);
      button.addEventListener("click", () => evaluateImageRoomChoice(option, button));
      elements.imageRoomChoiceList.append(button);
    });

    elements.imageRoomQuizNext.setAttribute("aria-label", `Continuar no desafio do cômodo ${room.title}`);
  }

  function evaluateImageRoomChoice(option, selectedButton) {
    const { content: room, quiz } = getImageRoomConfig();
    elements.imageRoomChoiceList.querySelectorAll(".inline-choice-button").forEach((button) => {
      button.classList.remove("is-correct", "is-incomplete");
      button.disabled = option.correct;
    });

    selectedButton.classList.add(option.correct ? "is-correct" : "is-incomplete");
    elements.imageRoomQuizFeedback.hidden = false;
    elements.imageRoomQuizFeedback.className = `inline-quiz-feedback ${option.correct ? "feedback-success" : "feedback-reflect"}`;
    elements.imageRoomQuizFeedbackCopy.textContent = option.feedback;
    elements.imageRoomQuizImpactChips.replaceChildren();

    if (option.correct) {
      const lastQuestion = imageRoomQuestionIndex === quiz.questions.length - 1;
      elements.imageRoomQuizFeedbackTitle.textContent = lastQuestion ? "Desafio concluído!" : "Boa escolha!";
      elements.imageRoomQuizRetry.hidden = true;
      elements.imageRoomQuizNext.hidden = false;
      elements.imageRoomQuizNext.textContent = lastQuestion ? room.returnLabel || "Continuar explorando" : "Próxima pergunta";

      if (lastQuestion) {
        addImpactChips(quiz.completionImpacts, elements.imageRoomQuizImpactChips);
        completeEnvironment(activeImageRoomId, quiz.completionImpacts);
      }
    } else {
      elements.imageRoomQuizFeedbackTitle.textContent = "Observe essa consequência";
      elements.imageRoomQuizRetry.hidden = false;
      elements.imageRoomQuizNext.hidden = true;
    }

    elements.imageRoomQuizFeedback.focus({ preventScroll: true });
    // O feedback fica logo acima do botão; mostrar o botão inteiro mostra também o feedback.
    revealButton(option.correct ? elements.imageRoomQuizNext : elements.imageRoomQuizRetry);
  }

  function resetImageRoomQuizFeedback() {
    elements.imageRoomQuizFeedback.hidden = true;
    elements.imageRoomQuizFeedback.className = "inline-quiz-feedback";
    elements.imageRoomQuizFeedbackTitle.textContent = "";
    elements.imageRoomQuizFeedbackCopy.textContent = "";
    elements.imageRoomQuizImpactChips.replaceChildren();
    elements.imageRoomQuizRetry.hidden = true;
    elements.imageRoomQuizNext.hidden = true;
  }

  function continueImageRoomQuiz() {
    const { quiz } = getImageRoomConfig();
    if (imageRoomQuestionIndex < quiz.questions.length - 1) {
      imageRoomQuestionIndex += 1;
      renderImageRoomQuestion();
      elements.imageRoomDiscoveryPanel.scrollTop = 0;
      elements.imageRoomQuestionProgress.scrollIntoView({ block: "nearest" });
      elements.imageRoomQuestion.focus?.({ preventScroll: true });
      return;
    }

    showImageRoomExplorationMode();
    const discoveries = getImageRoomDiscoveries();
    if (discoveries.length > 0) showImageRoomHotspotInformation(discoveries[discoveries.length - 1], false);
  }

  function retryImageRoomQuestion() {
    renderImageRoomQuestion();
    elements.imageRoomChoiceList.querySelector("button")?.focus();
  }

  function normalizePlaceQuiz(mission) {
    const correctOption = mission.options.find((option) => option.correct);
    return {
      location: `${mission.name} · ${mission.agency}`,
      title: mission.title,
      intro: mission.intro,
      concept: mission.concept,
      completionImpacts: correctOption?.impacts || {},
      questions: [
        {
          id: `${mission.id}-question`,
          question: mission.question,
          options: mission.options
        }
      ]
    };
  }

  function openMission(id, quizOverride = null) {
    const mission = getPlace(id);
    if (!mission) return;

    activeMissionId = id;
    activeQuiz = quizOverride || normalizePlaceQuiz(mission);
    activeQuestionIndex = 0;

    elements.missionLocation.textContent = activeQuiz.location;
    elements.missionTitle.textContent = activeQuiz.title;
    elements.missionIntro.textContent = activeQuiz.intro;
    elements.missionConcept.textContent = activeQuiz.concept;
    renderActiveQuestion();
    openDialog(elements.missionDialog);
  }

  function renderActiveQuestion() {
    const question = activeQuiz?.questions[activeQuestionIndex];
    if (!question) return;

    const total = activeQuiz.questions.length;
    elements.challengeLabel.textContent = total > 1
      ? `Pergunta ${activeQuestionIndex + 1} de ${total}`
      : "Sua decisão";
    elements.challengeQuestion.textContent = question.question;
    elements.finishMission.textContent = activeQuestionIndex < total - 1
      ? "Próxima pergunta"
      : "Voltar à cidade";
    resetMissionFeedback();
    renderChoices(question);
  }

  function renderChoices(question) {
    elements.choiceList.replaceChildren();

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-button";
      button.dataset.optionId = option.id;

      const letter = document.createElement("span");
      letter.className = "choice-letter";
      letter.textContent = String.fromCharCode(65 + index);
      letter.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.textContent = option.label;

      button.append(letter, label);
      button.addEventListener("click", () => evaluateChoice(option, button));
      elements.choiceList.append(button);
    });
  }

  function evaluateChoice(option, selectedButton) {
    document.querySelectorAll(".choice-button").forEach((button) => {
      button.classList.remove("was-selected", "is-correct", "is-incomplete");
      button.disabled = option.correct;
    });

    selectedButton.classList.add("was-selected", option.correct ? "is-correct" : "is-incomplete");
    elements.feedbackPanel.hidden = false;
    elements.feedbackPanel.className = `feedback-panel ${option.correct ? "feedback-success" : "feedback-reflect"}`;
    elements.feedbackCopy.textContent = option.feedback;
    elements.impactChips.replaceChildren();

    if (option.correct) {
      const lastQuestion = activeQuestionIndex === activeQuiz.questions.length - 1;
      elements.feedbackTitle.textContent = lastQuestion ? "Missão concluída!" : "Boa escolha!";

      if (lastQuestion) {
        addImpactChips(activeQuiz.completionImpacts);
        completeMission(activeMissionId, activeQuiz.completionImpacts);
      }

      elements.tryAgain.hidden = true;
      elements.finishMission.hidden = false;
    } else {
      elements.feedbackTitle.textContent = "Vamos observar essa consequência";
      elements.tryAgain.hidden = false;
      elements.finishMission.hidden = true;
    }

    elements.feedbackPanel.focus({ preventScroll: true });
    elements.feedbackPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function addImpactChips(impacts = {}, container = elements.impactChips) {
    const labels = {
      nature: ["🌿", "Natureza"],
      community: ["🤝", "Comunidade"],
      resources: ["↻", "Recursos"]
    };

    Object.entries(impacts).forEach(([key, value]) => {
      if (!value || !labels[key]) return;
      const chip = document.createElement("span");
      chip.textContent = `${labels[key][0]} +${value} ${labels[key][1]}`;
      container.append(chip);
    });
  }

  function applyImpacts(impacts = {}) {
    Object.entries(impacts).forEach(([key, value]) => {
      if (Object.hasOwn(state.scores, key)) {
        state.scores[key] = clampScore(state.scores[key] + Number(value || 0));
      }
    });
  }

  // O lugar só conta como concluído quando os quatro ambientes estiverem concluídos.
  function completeEnvironment(roomId, impacts = {}) {
    const { placeId } = imageRoomConfigs[roomId];
    const completedRooms = getCompletedEnvironments(placeId);
    if (!completedRooms.includes(roomId)) {
      completedRooms.push(roomId);
      applyImpacts(impacts);
    }

    const placeComplete = getInteriorPlace(placeId).areas.every((area) => completedRooms.includes(area.envId));
    state.completed = state.completed.filter((id) => id !== placeId);
    if (placeComplete) state.completed.push(placeId);
    saveState();

    renderPlaces();
    updateDashboard();
    updateImageRoomOverviewStates();
    updatePlaceProgress();
  }

  function completeMission(id, impacts = {}) {
    if (!state.completed.includes(id)) {
      state.completed.push(id);
      applyImpacts(impacts);
      saveState();
    }

    renderPlaces();
    updateDashboard();
  }

  function resetMissionFeedback() {
    elements.feedbackPanel.hidden = true;
    elements.feedbackPanel.className = "feedback-panel";
    elements.feedbackTitle.textContent = "";
    elements.feedbackCopy.textContent = "";
    elements.impactChips.replaceChildren();
    elements.tryAgain.hidden = true;
    elements.finishMission.hidden = true;
  }

  function updateDashboard() {
    const completed = state.completed.length;
    const total = content.places.length;
    elements.missionCount.textContent = `${completed} de ${total} ${completed === 1 ? "lugar concluído" : "lugares concluídos"}`;

    if (completed === total) {
      elements.progressLabel.textContent = "BioCity completa — você conectou toda a cidade!";
    } else if (completed > 0) {
      elements.progressLabel.textContent = `${completed}/${total} lugares concluídos`;
    }

    updateMeter("nature", state.scores.nature);
    updateMeter("community", state.scores.community);
    updateMeter("resources", state.scores.resources);
  }

  function updateMeter(key, value) {
    const meterFill = document.querySelector(`#${key}-meter`);
    const valueLabel = document.querySelector(`#${key}-value`);
    const meter = meterFill?.parentElement;
    if (!meterFill || !valueLabel || !meter) return;

    meterFill.style.width = `${(value / MAX_SCORE) * 100}%`;
    valueLabel.textContent = `${value}/${MAX_SCORE}`;
    meter.setAttribute("aria-valuenow", String(value));
  }

  function resetAdventure() {
    const confirmed = window.confirm("Deseja apagar o progresso salvo neste dispositivo e recomeçar a aventura?");
    if (!confirmed) return;

    state = cloneInitialState();
    selectedPlaceId = null;
    saveState();
    renderPlaces();
    updateDashboard();
    activeImageRoomId = "kitchen";
    activePlaceId = HOUSE_ID;
    renderImageRoomHotspots();
    renderImageRoomDiscoveryList();
    showImageRoomExplorationMode();
    updateImageRoomExploration();
    showImageRoomDiscoveryIntroduction();

    elements.selectionCard.classList.remove("has-selection");
    requestAnimationFrame(fitMapToScreen);
    elements.selectionNumber.textContent = "✦";
    elements.selectionType.textContent = "Sua aventura começa aqui";
    elements.selectionTitle.textContent = "Explore a BioCity";
    elements.selectionDescription.textContent = "Escolha uma construção para descobrir como a bioeconomia aparece no cotidiano.";
    elements.startMission.classList.add("is-hidden");
    elements.progressLabel.textContent = "Escolha um lugar para visitar";
  }

  function openDialog(dialog) {
    if (dialog.open) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialog(dialog) {
    if (!dialog.open) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  // Rotas: #<lugar> abre a visão geral; #<lugar>/<ambiente> abre o ambiente (ex.: #escola/refeitorio).
  function openRouteFromHash() {
    const [placeId, environmentSlug] = window.location.hash.toLowerCase().replace(/^#/, "").split("/");
    const place = placeInteriorConfigs[placeId];
    if (!place) return;
    const area = environmentSlug ? place.areas.find((item) => item.slug === environmentSlug) : null;
    if (environmentSlug && !area) return;

    selectPlace(placeId);
    openPlaceInterior(placeId);
    if (area) showImageRoom(area.envId);
  }

  elements.startMission.addEventListener("click", () => {
    if (!selectedPlaceId) return;
    if (placeInteriorConfigs[selectedPlaceId]) {
      openPlaceInterior(selectedPlaceId);
    } else {
      openMission(selectedPlaceId);
    }
  });

  elements.closeInterior.addEventListener("click", () => closeDialog(elements.interiorDialog));
  elements.interiorBack.addEventListener("click", showPlaceOverview);

  elements.openImageRoomQuiz.addEventListener("click", startImageRoomInlineQuiz);
  elements.imageRoomPanelToggle.addEventListener("click", toggleImageRoomPanel);
  elements.imageRoomBackToDiscoveries.addEventListener("click", showImageRoomExplorationMode);
  elements.imageRoomQuizRetry.addEventListener("click", retryImageRoomQuestion);
  elements.imageRoomQuizNext.addEventListener("click", continueImageRoomQuiz);

  elements.closeMission.addEventListener("click", () => closeDialog(elements.missionDialog));
  elements.finishMission.addEventListener("click", () => {
    if (activeQuiz && activeQuestionIndex < activeQuiz.questions.length - 1) {
      activeQuestionIndex += 1;
      renderActiveQuestion();
      elements.challengeQuestion.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    closeDialog(elements.missionDialog);
    if (activeMissionId) selectPlace(activeMissionId);
  });
  elements.tryAgain.addEventListener("click", () => {
    const question = activeQuiz?.questions[activeQuestionIndex];
    if (!question) return;
    resetMissionFeedback();
    renderChoices(question);
    elements.choiceList.querySelector("button")?.focus();
  });

  elements.helpButton.addEventListener("click", () => openDialog(elements.helpDialog));
  elements.closeHelp.addEventListener("click", () => closeDialog(elements.helpDialog));
  elements.understoodHelp.addEventListener("click", () => closeDialog(elements.helpDialog));
  elements.resetProgress.addEventListener("click", resetAdventure);

  [elements.interiorDialog, elements.missionDialog, elements.helpDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
  });

  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // O modo on-line continua disponível caso o cache off-line falhe.
      });
    });
  }

  // O mapa ocupa a altura que sobra na tela, deixando o título e o rodapé do mapa visíveis.
  // Em telas de até 860 px, o mapa rola na horizontal e a altura vem só da proporção 16:9.
  const mapViewport = document.querySelector("#mapa-da-cidade");
  const mapFooter = document.querySelector(".map-footer");
  function fitMapToScreen() {
    if (!mapViewport || !mapFooter) return;
    if (window.innerWidth <= 860) {
      mapViewport.style.removeProperty("--map-chrome");
      return;
    }
    const top = mapViewport.getBoundingClientRect().top + window.scrollY;
    const below = mapFooter.getBoundingClientRect().height + 3 + 12; // borda do painel e um respiro
    mapViewport.style.setProperty("--map-chrome", `${Math.ceil(top + below)}px`);
  }
  window.addEventListener("resize", fitMapToScreen);

  renderPlaces();
  updateDashboard();
  fitMapToScreen();
  renderPlaceOverview();
  updateImageRoomOverviewStates();
  updatePlaceProgress();
  openRouteFromHash();
})();
