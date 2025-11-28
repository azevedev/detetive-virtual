import { messages } from "./data/messages.js";
import { SoundFX, toggleMusic } from "./sounds.js"; // <--- IMPORT THIS

// Expose these to the window so HTML onmouseenter and onclick work
window.SoundFX = SoundFX; 
window.toggleMusic = toggleMusic;

const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const livesCountEl = document.getElementById("lives-count");
const timerEl = document.getElementById("timer");
const progressFillEl = document.getElementById("progress-fill");
const channelIndicator = document.getElementById("channel-indicator");
const messageContentEl = document.getElementById("message-content");
const statusLabel = document.getElementById("status-label");
const classificationActions = document.getElementById("classification-actions");
const suspectActions = document.getElementById("suspect-actions");
const feedbackPanel = document.getElementById("feedback-panel");
const feedbackText = document.getElementById("feedback-text");
const nextRoundBtn = document.getElementById("next-round");
const suspectDoneBtn = document.getElementById("finalizar-suspeita");
const historyListEl = document.getElementById("history-list");
const modalEl = document.getElementById("endgame-modal");
const modalTitleEl = document.getElementById("modal-title");
const modalSummaryEl = document.getElementById("modal-summary");
const modalStatsEl = document.getElementById("modal-stats");
const modalCloseBtn = document.getElementById("close-modal");
const modalRetryBtn = document.getElementById("retry-modal");
const modalOverlay = document.getElementById("modal-overlay");
const historyFab = document.getElementById("open-history");
const historyModal = document.getElementById("history-modal");
const historyOverlay = document.getElementById("history-overlay");
const historyCloseBtn = document.getElementById("close-history");
const clearHistoryBtn = document.getElementById("clear-history");
const tutorialOverlay = document.getElementById("tutorial-overlay");
const tutorialStartBtn = document.getElementById("tutorial-start");
const roundProgressEl = document.getElementById("round-progress");

let score = 0;
let lives = 5;
let timerId;
let timeLeft = 30;
let phase = "classification";
let currentMessage = null;
let foundSuspects = new Set();
let gameState = "active"; // active | lost | won
let remainingMessages = [];
let sessionStats;
let sessionEnded = false;
let historyData = [];

const HISTORY_KEY = "detetiveVirtualHistoryV1";

function shuffle(input) {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function initializeDeck() {
  remainingMessages = shuffle(messages);
}

function resetSessionStats() {
  sessionStats = {
    rounds: 0,
    correct: 0,
    phishingCaught: 0,
    safeConfirmed: 0,
    falsePositives: 0,
    phishingMissed: 0,
    timeouts: 0,
    suspectHits: 0,
    suspectMisses: 0,
    wrongClicks: 0,
  };
  sessionEnded = false;
}

function loadHistory() {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    historyData = stored ? JSON.parse(stored) : [];
  } catch {
    historyData = [];
  }
  renderHistory();
}

function saveHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData));
  } catch {
    // ignore storage errors
  }
}

function renderHistory() {
  if (!historyData.length) {
    historyListEl.innerHTML =
      '<li class="empty">Nenhuma partida registrada ainda.</li>';
    return;
  }

  historyListEl.innerHTML = historyData
    .map(
      (entry) => `
      <li>
        <div class="meta">
          <strong>${entry.score} pts</strong>
          <small>${formatDate(entry.date)} • ${entry.outcome === "won" ? "Concluiu" : "Perdeu"}</small>
        </div>
        <span>${entry.accuracy}%</span>
      </li>`
    )
    .join("");
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function openEndModal(summary) {
  modalTitleEl.textContent =
    summary.outcome === "won" ? "Missão concluída!" : "Fim de jogo";
  modalSummaryEl.textContent = `Você fez ${summary.score} pontos com ${summary.lives} vidas restantes em ${summary.rounds} mensagens.`;
  modalStatsEl.innerHTML = `
    <li><span>Precisão</span><strong>${summary.accuracy}%</strong></li>
    <li><span>Phishings detectados</span><strong>${summary.phishingCaught}</strong></li>
    <li><span>Falsos positivos</span><strong>${summary.falsePositives}</strong></li>
    <li><span>Suspeitas corretas</span><strong>${summary.suspectHits}</strong></li>
  `;
  modalEl.classList.remove("hidden");
}

function closeEndModal() {
  modalEl.classList.add("hidden");
}

function finalizeSession(outcome) {
  if (sessionEnded) return;
  sessionEnded = true;

  const accuracy =
    sessionStats.rounds > 0
      ? Math.round((sessionStats.correct / sessionStats.rounds) * 100)
      : 0;
  const summary = {
    id: Date.now(),
    date: new Date().toISOString(),
    outcome,
    score,
    lives,
    rounds: sessionStats.rounds,
    accuracy,
    phishingCaught: sessionStats.phishingCaught,
    falsePositives: sessionStats.falsePositives,
    suspectHits: sessionStats.suspectHits,
  };

  historyData = [summary, ...historyData].slice(0, 8);
  saveHistory();
  renderHistory();
  openEndModal(summary);
}

function renderLives() {
  livesEl.innerHTML = "";
  const totalBatteries = 5;
  const fullBatteries = lives;
  
  if (livesCountEl) {
    livesCountEl.textContent = lives;
  }
  
  for (let i = 0; i < totalBatteries; i++) {
    const battery = document.createElement("div");
    battery.classList.add("battery");
    if (i >= fullBatteries) {
      battery.classList.add("empty");
    }
    
    const isFull = i < fullBatteries;
    const fillColor = isFull ? "#22c55e" : "rgba(100, 100, 100, 0.2)";
    const borderColor = isFull ? "rgba(34, 197, 94, 0.8)" : "rgba(100, 100, 100, 0.4)";
    const terminalColor = isFull ? "rgba(34, 197, 94, 0.8)" : "rgba(100, 100, 100, 0.4)";
    
    battery.innerHTML = `
      <svg viewBox="0 0 24 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="18" height="32" rx="3" class="battery-border" stroke="${borderColor}" stroke-width="2" fill="none"/>
        <rect x="5" y="7" width="12" height="26" rx="1" class="battery-fill" fill="${fillColor}"/>
        <rect x="20" y="12" width="3" height="16" rx="1" class="battery-terminal" fill="${terminalColor}"/>
      </svg>
    `;
    
    livesEl.appendChild(battery);
  }
}

function startTimer(duration = 30) {
  clearInterval(timerId);
  timeLeft = duration;
  timerEl.textContent = `${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      handleTimeOut();
    }
  }, 1000);
}

function handleTimeOut() {
  SoundFX.error(); // <--- ERROR SOUND (Time out)
  sessionStats.rounds += 1;
  sessionStats.timeouts += 1;
  if (currentMessage?.isPhishing) {
    sessionStats.phishingMissed += 1;
  }
  loseLife("Tempo esgotado! Preste atenção nos detalhes.");
  endRound(false, {
    summary:
      "O tempo acabou antes da decisão. Analise rapidamente, mas sem clicar em links duvidosos.",
  }, {
    headline: "Tempo esgotado",
    subtext: "Você perdeu uma vida por não decidir a tempo.",
  });
}

function loseLife(reason) {
  lives = Math.max(0, lives - 1);
  renderLives();
  statusLabel.textContent = reason;
  if (lives === 0) {
    gameState = "lost";
  }
}

function renderMessage(msg) {
  channelIndicator.textContent = msg.channel;
  if (msg.whatsapp) {
    renderWhatsApp(msg.whatsapp);
  } else if (msg.email) {
    renderEmail(msg.email);
  }
}

function renderWhatsApp(data) {
  const template = document
    .getElementById("whatsapp-template")
    .content.cloneNode(true);
  template.querySelector(".contact-name").textContent = data.contact;
  template.querySelector(".contact-status").textContent = data.status ?? "";
  template.querySelector(".chat-time").textContent = data.time ?? "";

  const avatarEl = template.querySelector(".contact-avatar");
  const initials = data.avatar?.text ?? data.contact?.slice(0, 2) ?? "?";
  avatarEl.textContent = initials.toUpperCase();
  if (data.avatar?.color) {
    avatarEl.style.background = data.avatar.color;
  }

  const tagsWrap = template.querySelector(".chat-tags");
  if (data.tags?.length) {
    tagsWrap.innerHTML = data.tags
      .map((tag) => `<span class="chat-tag">${tag}</span>`)
      .join("");
  } else {
    tagsWrap.remove();
  }

  const list = template.querySelector(".whatsapp-messages");
  data.messages.forEach((msg) => {
    const bubble = document.createElement("div");
    bubble.className = `whatsapp-bubble ${msg.from || "other"}`;
    bubble.innerHTML = msg.html ?? msg.text ?? "";
    list.appendChild(bubble);
  });

  messageContentEl.innerHTML = "";
  messageContentEl.appendChild(template);
  
  // Marcar links automaticamente após renderizar
  markLinksAsLinks();
}

function renderEmail(data) {
  const template = document
    .getElementById("email-template")
    .content.cloneNode(true);

  const avatar = template.querySelector(".email-avatar");
  avatar.textContent =
    data.avatarText ??
    data.sender?.name?.slice(0, 2)?.toUpperCase() ??
    "?";
  if (data.avatarColor) {
    avatar.style.background = data.avatarColor;
  }

  template.querySelector(".sender-name").textContent =
    data.sender?.name ?? "Remetente";
  template.querySelector(".email-time").textContent = data.time ?? "";
  template.querySelector(".sender-address").innerHTML =
    data.sender?.emailHtml ?? data.sender?.email ?? "";
  template.querySelector(".email-meta").textContent =
    data.meta ?? `para ${data.to ?? "você"}`;

  template.querySelector(".email-subject").innerHTML =
    data.subjectHtml ?? data.subject;

  const tagsRow = template.querySelector(".email-tags");
  if (data.tags?.length) {
    tagsRow.innerHTML = data.tags
      .map((tag) => `<span class="email-tag">${tag}</span>`)
      .join("");
  } else {
    tagsRow.remove();
  }

  template.querySelector(".email-body").innerHTML = data.bodyHtml ?? "";

  const attachmentRow = template.querySelector(".email-attachments");
  if (data.attachments?.length) {
    attachmentRow.innerHTML = data.attachments
      .map((file) => `<span class="attachment-chip">${file}</span>`)
      .join("");
  } else {
    attachmentRow.remove();
  }

  messageContentEl.innerHTML = "";
  messageContentEl.appendChild(template);
  
  // Marcar links automaticamente após renderizar
  markLinksAsLinks();
}

function enterClassificationPhase() {
  phase = "classification";
  classificationActions.classList.remove("hidden");
  suspectActions.style.setProperty("display", "none", "important");
  feedbackPanel.classList.add("hidden");
  statusLabel.textContent = "Classifique a mensagem";
  enableSuspects(false);
  // Reabilita interação com elementos (será desabilitado novamente quando necessário)
  document.querySelectorAll(".suspect").forEach((span) => {
    span.style.pointerEvents = "";
    span.style.cursor = "";
  });
}

function enterSuspectPhase() {
  // Proteção: não entra na fase de suspeitos se já estiver completada
  if (phase === "completed") {
    return;
  }
  
  phase = "suspect";
  classificationActions.classList.add("hidden");
  // Mostra o painel apenas se a fase for "suspect" (não "completed")
  suspectActions.style.setProperty("display", "block", "important");
  statusLabel.textContent =
    "Acertou! Agora aponte os elementos suspeitos desta mensagem.";
  enableSuspects(true);
  // Reabilita interação com elementos suspeitos
  document.querySelectorAll(".suspect").forEach((span) => {
    span.style.pointerEvents = "auto";
    span.style.cursor = "pointer";
  });
  startTimer(Math.max(timeLeft, 15));
}

function isUrl(text) {
  // Detecta padrões de URL (domínios com .com, .br, .io, etc.)
  const urlPattern = /([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?/;
  return urlPattern.test(text);
}

function markLinksAsLinks() {
  // Marca todos os elementos suspect que contêm URLs como links
  document.querySelectorAll(".suspect").forEach((span) => {
    const text = span.textContent || span.innerText || "";
    if (isUrl(text) || span.dataset.suspect?.includes("link") || span.dataset.suspect?.includes("url")) {
      span.classList.add("is-link");
    }
  });
}

function enableSuspects(active) {
  document.querySelectorAll(".suspect").forEach((span) => {
    if (!active) {
      span.classList.remove("active");
      span.classList.remove("visible"); // Remove destaque visual
      span.classList.remove("disabled"); // Remove disabled para permitir interação
      // NÃO remove is-link aqui - links devem permanecer estilizados como links
    } else {
      span.classList.add("visible"); // Adiciona destaque visual apenas na fase de suspeitos
      // Garante que links continuem marcados (já devem estar marcados por markLinksAsLinks)
      const text = span.textContent || span.innerText || "";
      if (isUrl(text) || span.dataset.suspect?.includes("link") || span.dataset.suspect?.includes("url")) {
        span.classList.add("is-link");
      }
      // Aplica disabled apenas se já estiver selecionado (para feedback visual)
      const alreadyFound = foundSuspects.has(span.dataset.suspect);
      span.classList.toggle("disabled", alreadyFound);
      // Mas mantém clicável mesmo se disabled (para permitir des-seleção)
    }
  });
}

function applyTimeBonus() {
  const bonus = Math.max(0, timeLeft) * 2;
  if (bonus > 0) {
    score += bonus;
  }
}

function updateScoreBoard() {
  scoreEl.textContent = score;
  if (roundProgressEl) {
    const answered = sessionStats.rounds;
    const total = messages.length;
    roundProgressEl.textContent = `${Math.min(answered, total)}/${total}`;
  }
  // Update progress bar (max 1000 points for full bar)
  if (progressFillEl) {
    const maxScore = 1000;
    const progress = Math.min((score / maxScore) * 100, 100);
    progressFillEl.style.width = `${progress}%`;
  }
}

function endRound(success, feedback, options = {}) {
  clearInterval(timerId);
  applyTimeBonus();
  updateScoreBoard();
  showFeedback(feedback ?? buildDefaultFeedback(success), {
    success,
    headline: options.headline,
    subtext: options.subtext,
    endState: gameState,
  });
}

function buildDefaultFeedback(success) {
  if (!currentMessage) return {};
  if (currentMessage.isPhishing) {
    return {
      summary:
        currentMessage.feedback.phishSummary ||
        "Golpe detectado envolvendo PIX.",
      items: (currentMessage.suspiciousElements || []).map((element) => ({
        title: element.label,
        detail: element.explanation,
      })),
    };
  }
  return {
    summary:
      currentMessage.feedback.safeSummary || "Nenhum elemento suspeito encontrado.",
    items: (currentMessage.feedback.tips || []).map((tip, index) => ({
      title: `Dica ${index + 1}`,
      detail: tip,
    })),
  };
}

function showFeedback({ summary, items }, options = {}) {
  const {
    success = true,
    headline,
    subtext,
    endState = "active",
  } = options;

  const isLost = endState === "lost";
  const isWon = endState === "won";
  const isGameFinished = isLost || isWon;

  const stateClass = isWon
    ? "victory"
    : isLost
    ? "game-over"
    : success
    ? "success"
    : "error";
  const resolvedHeadline =
    headline ??
    (isWon
      ? "Parabéns!"
      : isLost
      ? "Fim de jogo"
      : success
      ? "Você acertou!"
      : "Você errou");
  const resolvedSubtext =
    subtext ??
    (isWon
      ? "Você completou todos os cenários disponíveis."
      : isLost
      ? "Suas vidas acabaram. Reveja os sinais e tente novamente."
      : success
      ? "Excelente leitura! Continue atento aos próximos desafios."
      : "Revise os pontos abaixo para melhorar sua identificação.");

  const itemsMarkup = items
    ? items
        .map(
          (item) => `
        <div class="feedback-card">
          <strong>${item.title}</strong>
          <p>${item.detail}</p>
        </div>`
        )
        .join("")
    : "";

  feedbackText.innerHTML = `
    <div class="round-result ${stateClass}">
      <strong>${resolvedHeadline}</strong>
      <span>${resolvedSubtext}</span>
    </div>
    <p>${summary ?? "Continue atento!"}</p>
    ${itemsMarkup}
  `;
  feedbackPanel.classList.remove("hidden");
  classificationActions.classList.add("hidden");
  suspectActions.style.setProperty("display", "none", "important");
  nextRoundBtn.textContent = isGameFinished
    ? "Recomeçar jogo"
    : "Próxima mensagem";
  statusLabel.textContent = isLost
    ? "Você ficou sem vidas. Revise o feedback e recomece o treinamento."
    : isWon
    ? "Você analisou todas as mensagens disponíveis. Clique em Recomeçar para jogar novamente."
    : "Estude o feedback antes da próxima rodada.";

  if (isGameFinished) {
    finalizeSession(endState);
  }
}

function getIndexFromId(id){
  // Procura o índice da mensagem no array remainingMessages pelo id
  return remainingMessages.findIndex((msg) => msg.id === id);
}

function prepareNextRound() {
  if (gameState !== "active") {
    return;
  }
  if (remainingMessages.length === 0) {
    handleVictory();
    return;
  }
  // Reset explícito da fase e limpeza de estado
  phase = "classification";
  foundSuspects = new Set();
  // Garante que o painel de suspeitos esteja escondido
  suspectActions.style.setProperty("display", "none", "important");
  
  // Randomly select a message from remaining messages
  // const randomIndex = Math.floor(Math.random() * remainingMessages.length);
  const randomIndex = getIndexFromId('wa-reembolso-pix');
  currentMessage = remainingMessages.splice(randomIndex, 1)[0];
  
  renderMessage(currentMessage);
  enterClassificationPhase();
  startTimer(30);
}

function handleVictory() {
  clearInterval(timerId);
  gameState = "won";
  showFeedback(
    {
      summary: `Você identificou todas as ${messages.length} mensagens disponíveis.`,
      items: [
        {
          title: "Pontos finais",
          detail: `${score} pts`,
        },
        {
          title: "Vidas restantes",
          detail: `${lives} de 5`,
        },
        {
          title: "Taxa de conclusão",
          detail: "100% dos cenários analisados nesta rodada.",
        },
      ],
    },
    {
      success: true,
      endState: "won",
      headline: "Parabéns! Você venceu o treinamento",
      subtext: "Todos os cenários foram concluídos sem repetições.",
    }
  );
}

function resetGame() {
  score = 0;
  lives = 5;
  gameState = "active";
  phase = "classification"; // Reset explícito da fase
  closeEndModal();
  clearInterval(timerId);
  initializeDeck();
  resetSessionStats();
  renderLives();
  updateScoreBoard();
  foundSuspects = new Set();
  currentMessage = null;
  // Garante que o painel de suspeitos esteja escondido
  suspectActions.style.setProperty("display", "none", "important");
  statusLabel.textContent = "Novo jogo iniciado! Foco total nas mensagens.";
  prepareNextRound();
}

function handleClassification(choiceIsPhishing) {
  if (phase !== "classification") return;
  if (!currentMessage) return;

  // SoundFX.click();

  const correct = choiceIsPhishing === currentMessage.isPhishing;
  sessionStats.rounds += 1;
  if (correct) {
    sessionStats.correct += 1;
    if (currentMessage.isPhishing) {
      sessionStats.phishingCaught += 1;
    } else {
      sessionStats.safeConfirmed += 1;
    }
  } else {
    if (choiceIsPhishing) {
      sessionStats.falsePositives += 1;
    } else if (currentMessage.isPhishing) {
      sessionStats.phishingMissed += 1;
    }
  }

  if (correct) {
    score += 50;
    updateScoreBoard();
    SoundFX.success();
    if (currentMessage.isPhishing) {
      
      foundSuspects = new Set();
      enterSuspectPhase();
    } else {
      endRound(true, buildDefaultFeedback(true), {
        headline: "Boa leitura!",
        subtext: "Você reconheceu uma comunicação legítima sem gerar alarmes falsos.",
      });
    }
  } else {
    SoundFX.error();
    loseLife(
      choiceIsPhishing
        ? "Era seguro! Verifique sinais reais antes de acusar."
        : "Golpe passou batido! Redobre atenção."
    );
    endRound(false, buildDefaultFeedback(false), {
      headline: choiceIsPhishing
        ? "Falso positivo"
        : "Golpe não identificado",
      subtext: choiceIsPhishing
        ? "A mensagem era segura. Observe remetente e contexto antes de acusar."
        : "Esta mensagem era maliciosa. Veja abaixo os sinais que você perdeu.",
    });
  }
}

function handleSuspectClick(event) {
  if (phase !== "suspect" || phase === "completed") return;

  const target = event.target.closest(".suspect");
  if (!target) {
    sessionStats.wrongClicks += 1;
    return;
  }

  const suspectId = target.dataset.suspect;
  
  // Check if it's a false positive first
  const isFalsePositive = currentMessage.falsePositives?.some(
    (item) => item.id === suspectId
  );
  
  if (isFalsePositive) {
    // User clicked on a false positive - they lose a life
    const falsePositiveData = currentMessage.falsePositives.find(
      (item) => item.id === suspectId
    );
    
    loseLife("Falso positivo! Esse elemento não é suspeito.");
    
    // Mark it visually as wrong
    target.classList.add("false-positive");
    target.style.pointerEvents = "none";
    
    // End the suspect phase and show feedback
    phase = "completed";
    suspectActions.style.setProperty("display", "none", "important");
    document.querySelectorAll(".suspect").forEach((span) => {
      span.style.pointerEvents = "none";
      span.style.cursor = "default";
    });
    
    endRound(false, {
      summary: falsePositiveData?.explanation || "Você marcou um elemento que não é suspeito. Preste mais atenção aos detalhes.",
      items: [
        {
          title: "Falso positivo",
          detail: falsePositiveData?.explanation || "Nem tudo que parece suspeito realmente é. Analise cuidadosamente antes de marcar.",
        },
      ],
    }, {
      headline: "Falso positivo",
      subtext: "Você perdeu uma vida por marcar um elemento que não é suspeito.",
    });
    
    return;
  }
  
  const valid = currentMessage.suspiciousElements?.some(
    (item) => item.id === suspectId
  );
  
  if (!valid) {
    // Clicou em elemento que não é suspeito nem false positive
    sessionStats.wrongClicks += 1;
    // Não atualiza pontuação aqui - só ao concluir análise
    // Não mostra mensagem de erro
    return;
  }

  // Toggle: se já está selecionado, des-seleciona
  if (foundSuspects.has(suspectId)) {
    foundSuspects.delete(suspectId);
    target.classList.remove("active");
    target.classList.remove("disabled");
    // Não mostra mensagem
  } else {
    // Seleciona o elemento
    SoundFX.ping();
    foundSuspects.add(suspectId);
    target.classList.add("active");
    target.classList.add("disabled");
    // Não mostra mensagem
  }
}

function concludeSuspectPhase() {
  // Previne múltiplas execuções
  if (phase === "completed") return;
  SoundFX.click(); // <--- CLICK SOUND on button press
  
  // Esconde o painel imediatamente para prevenir múltiplos cliques
  suspectActions.style.setProperty("display", "none", "important");
  
  // Muda a fase para prevenir interações adicionais (antes de qualquer outra operação)
  phase = "completed";
  
  // Muda o label para "Análise concluída!"
  statusLabel.textContent = "Análise concluída!";
  
  // Desabilita interação com elementos suspeitos
  document.querySelectorAll(".suspect").forEach((span) => {
    span.style.pointerEvents = "none";
    span.style.cursor = "default";
  });
  
  // Calcula pontuação baseada nos elementos selecionados
  const totalSuspects = currentMessage.suspiciousElements?.length || 0;
  const selectedCount = foundSuspects.size;
  const missingCount = totalSuspects - selectedCount;
  
  // Pontuação: +25 por cada elemento correto selecionado, -10 por cada elemento não selecionado
  const suspectScore = (selectedCount * 25) - (missingCount * 10);
  score += Math.max(0, suspectScore);
  
  // Atualiza estatísticas
  sessionStats.suspectHits = selectedCount;
  sessionStats.suspectMisses = missingCount;
  
  // Penaliza cliques errados
  if (sessionStats.wrongClicks > 0) {
    score = Math.max(0, score - (sessionStats.wrongClicks * 15));
  }
  
  updateScoreBoard();
  
  endRound(true, buildDefaultFeedback(true), {
    headline:
      missingCount === 0
        ? "Phishing desvendado!"
        : "Análise concluída",
    subtext:
      missingCount === 0
        ? "Você identificou todos os elementos suspeitos."
        : "Alguns sinais passaram despercebidos. Veja quais abaixo.",
  });
}

function init() {
  document
    .getElementById("safe-btn")
    .addEventListener("click", () => handleClassification(false));
  document
    .getElementById("phish-btn")
    .addEventListener("click", () => handleClassification(true));
  messageContentEl.addEventListener("click", handleSuspectClick);
  nextRoundBtn.addEventListener("click", () => {
    if (gameState !== "active") {
      resetGame();
    } else {
      prepareNextRound();
    }
  });
  suspectDoneBtn.addEventListener("click", () => {
    // Esconde o botão imediatamente para prevenir múltiplos cliques
    suspectActions.style.setProperty("display", "none", "important");
    // Chama a função de conclusão
    concludeSuspectPhase();
  });

  const openHistory = () => historyModal.classList.remove("hidden");
  const closeHistory = () => historyModal.classList.add("hidden");
  historyFab?.addEventListener("click", openHistory);
  historyOverlay?.addEventListener("click", closeHistory);
  historyCloseBtn?.addEventListener("click", closeHistory);

  clearHistoryBtn?.addEventListener("click", () => {
    historyData = [];
    saveHistory();
    renderHistory();
  });
  modalCloseBtn.addEventListener("click", closeEndModal);
  modalOverlay.addEventListener("click", closeEndModal);
  modalRetryBtn.addEventListener("click", () => {
    closeEndModal();
    resetGame();
  });

  if (tutorialStartBtn) {
    tutorialStartBtn.addEventListener("click", () => {
      tutorialOverlay.classList.add("hidden");
      resetGame();
    });
  }

  renderLives();
  initializeDeck();
  resetSessionStats();
  loadHistory();
  if (!tutorialStartBtn) {
    prepareNextRound();
  }
}

init();

