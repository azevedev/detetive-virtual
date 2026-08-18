// messages and SoundFX are loaded via script tags in HTML

// DOM elements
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

// Game state
let score = 0;
let lives = 5;
let timerId;
let timeLeft = 30;
let timerDuration = 30; 
let phase = "classification";
let currentMessage = null;
let foundSuspects = new Set();
let clickedFalsePositives = new Set();
let gameState = "active"; 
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

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getBestScore() {
  if (!historyData.length) return 0;
  return Math.max(...historyData.map(entry => entry.score));
}

function getBestAccuracy() {
  if (!historyData.length) return 0;
  return Math.max(...historyData.map(entry => entry.accuracy));
}

function calculateTrend(currentIndex) {
  if (currentIndex >= historyData.length - 1 || historyData.length < 2) {
    return null;
  }
  const current = historyData[currentIndex];
  const previous = historyData[currentIndex + 1];
  const scoreDiff = current.score - previous.score;
  const percentDiff = previous.score !== 0 ? (scoreDiff / Math.abs(previous.score)) * 100 : 0;
  
  if (Math.abs(percentDiff) < 5) {
    return { direction: "neutral", value: 0 };
  } else if (scoreDiff > 0) {
    return { direction: "up", value: scoreDiff };
  } else {
    return { direction: "down", value: Math.abs(scoreDiff) };
  }
}

function getStreak() {
  if (!historyData.length) return { wins: 0, type: "none" };
  
  let wins = 0;
  let losses = 0;
  
  for (let i = 0; i < historyData.length; i++) {
    if (historyData[i].outcome === "won") {
      wins++;
    } else {
      break;
    }
  }
  
  for (let i = 0; i < historyData.length; i++) {
    if (historyData[i].outcome === "lost") {
      losses++;
    } else {
      break;
    }
  }
  
  if (wins > 0) {
    return { wins, type: "win" };
  } else if (losses > 0) {
    return { wins: losses, type: "loss" };
  } else {
    return { wins: 0, type: "none" };
  }
}

function renderHistory() {
  const summaryEl = document.getElementById("leaderboard-summary");
  
  if (!historyData.length) {
    if (summaryEl) summaryEl.innerHTML = "";
    historyListEl.innerHTML =
      '<li class="empty">Nenhuma partida registrada ainda.</li>';
    return;
  }

  const bestScore = getBestScore();
  const bestAccuracy = getBestAccuracy();
  const streak = getStreak();
  
  const streakText = streak.type === "win" 
    ? `${streak.wins} vitória${streak.wins !== 1 ? 's' : ''}`
    : streak.type === "loss"
    ? `${streak.wins} derrota${streak.wins !== 1 ? 's' : ''}`
    : "Sem sequência";
  
  const streakClass = streak.type === "win" ? "positive" : streak.type === "loss" ? "negative" : "neutral";
  
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="summary-grid">
        <div class="summary-card best-score">
          <div class="summary-label">MELHOR PONTUAÇÃO</div>
          <div class="summary-value">${bestScore}</div>
          <div class="summary-icon">🏆</div>
        </div>
        <div class="summary-card best-accuracy">
          <div class="summary-label">MELHOR PRECISÃO</div>
          <div class="summary-value">${bestAccuracy}%</div>
          <div class="summary-icon">🎯</div>
        </div>
        <div class="summary-card streak ${streakClass}">
          <div class="summary-label">SEQUÊNCIA</div>
          <div class="summary-value">${streakText}</div>
          <div class="summary-icon">${streak.type === "win" ? "🔥" : streak.type === "loss" ? "⚠️" : "—"}</div>
        </div>
      </div>
    `;
  }

  historyListEl.innerHTML = historyData
    .map((entry, index) => {
      const trend = calculateTrend(index);
      const isBestScore = entry.score === bestScore;
      const isBestAccuracy = entry.accuracy === bestAccuracy;
      
      let trendIcon = "";
      let trendClass = "";
      if (trend) {
        if (trend.direction === "up") {
          trendIcon = "↑";
          trendClass = "trend-up";
        } else if (trend.direction === "down") {
          trendIcon = "↓";
          trendClass = "trend-down";
        } else {
          trendIcon = "→";
          trendClass = "trend-neutral";
        }
      }
      
      const outcomeClass = entry.outcome === "won" ? "outcome-won" : "outcome-lost";
      const bestBadge = isBestScore ? '<span class="best-badge">MELHOR</span>' : '';
      
      return `
        <li class="leaderboard-card ${outcomeClass} ${isBestScore ? 'is-best-score' : ''} ${isBestAccuracy ? 'is-best-accuracy' : ''}">
          <div class="card-rank">#${index + 1}</div>
          <div class="card-main">
            <div class="card-header">
              <div class="card-score">
                <span class="score-value">${entry.score}</span>
                <span class="score-label">pts</span>
                ${bestBadge}
              </div>
              ${trend ? `<div class="card-trend ${trendClass}">${trendIcon}</div>` : ''}
            </div>
            <div class="card-metrics">
              <div class="metric-item">
                <span class="metric-label">Precisão</span>
                <div class="accuracy-bar">
                  <div class="accuracy-fill" style="width: ${entry.accuracy}%"></div>
                  <span class="accuracy-value">${entry.accuracy}%</span>
                </div>
              </div>
              <div class="metric-item">
                <span class="metric-label">Rodadas</span>
                <span class="metric-value">${entry.rounds}</span>
              </div>
            </div>
            <div class="card-footer">
              <span class="card-outcome ${outcomeClass}">${entry.outcome === "won" ? "✓ CONCLUÍDO" : "✗ PERDIDO"}</span>
              <span class="card-date">${formatDate(entry.date)}</span>
            </div>
          </div>
        </li>
      `;
    })
    .join("");
}

function openEndModal(summary) {
  modalTitleEl.textContent =
    summary.outcome === "won" ? "MISSÃO CONCLUÍDA" : "SESSÃO FINALIZADA";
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
  const totalBatteries = 3;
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

function resetTimerDisplay() {
  timerEl.classList.remove("timer-warning");
  timerEl.style.color = "";
  timerEl.style.textShadow = "";
  if (timeLeft > 0) {
    timerEl.textContent = `${timeLeft}s`;
  }
}

function startTimer(duration = 30) {
  clearInterval(timerId);
  timeLeft = duration;
  timerDuration = duration;
  
  timerEl.classList.remove("timer-warning");
  timerEl.style.color = "";
  timerEl.style.textShadow = "";
  
  updateTimerDisplay();
  
  timerId = setInterval(() => {
    timeLeft -= 1;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerDisplay() {
  if (timeLeft <= 0) {
    timerEl.textContent = "ESGOTADO";
    timerEl.classList.add("timer-warning");
    timerEl.style.setProperty("color", "#ff0000", "important");
    timerEl.style.setProperty("text-shadow", "0 0 20px #ff0000", "important");
    return;
  }
  
  timerEl.textContent = `${timeLeft}s`;
  
  const timeRemaining = timeLeft / timerDuration;
  
  let r, g, b;
  
  if (timeRemaining > 0.5) {
    const t = (timeRemaining - 0.5) * 2;
    r = Math.round(0 + (255 - 0) * (1 - t));
    g = Math.round(243 + (170 - 243) * (1 - t));
    b = Math.round(255 + (0 - 255) * (1 - t));
  } else {
    const t = timeRemaining * 2;
    r = Math.round(255 + (255 - 255) * (1 - t));
    g = Math.round(170 + (42 - 170) * (1 - t));
    b = Math.round(0 + (42 - 0) * (1 - t));
  }
  
  const color = `rgb(${r}, ${g}, ${b})`;
  timerEl.style.color = color;
  timerEl.style.textShadow = `0 0 15px ${color}`;
  
  if (timeLeft <= 5) {
    timerEl.classList.add("timer-warning");
    SoundFX.tick();
  } else {
    timerEl.classList.remove("timer-warning");
  }
}

function handleTimeOut() {
  SoundFX.error();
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
    applyBonus: false,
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

/**
 * Draw a company logo into an avatar slot, falling back to initials.
 *
 * Built with DOM calls rather than an innerHTML string carrying an onerror=""
 * attribute. An inline handler is inline script as far as the policy is
 * concerned, so under script-src 'self' the old version silently did nothing
 * and a logo that failed to load left an empty circle instead of the initials.
 * Clearbit going down, an ad blocker, or a plane with no wifi all hit that path.
 *
 * It also stops interpolating initials and colours into an HTML attribute,
 * which would have broken the markup the moment a name contained a quote.
 */
function renderAvatar(host, logoUrl, altText, initials, bgColor) {
  const showInitials = () => {
    host.textContent = initials;
    if (bgColor) host.style.background = bgColor;
  };

  if (!logoUrl) {
    showInitials();
    return;
  }

  const img = document.createElement("img");
  img.alt = altText;
  img.className = "avatar-logo";
  img.addEventListener("error", showInitials, { once: true });
  img.src = logoUrl;

  host.replaceChildren(img);
  host.style.background = "white";
}

function getCompanyLogoUrl(companyName) {
  if (!companyName) return null;
  
  const logoMap = {
    "Americanas": "https://logo.clearbit.com/americanas.com.br",
    "Nubank": "https://logo.clearbit.com/nubank.com.br",
    "Google": "https://logo.clearbit.com/google.com",
    "GitHub": "https://logo.clearbit.com/github.com",
    "iFood": "https://logo.clearbit.com/ifood.com.br",
    "Magalu": "https://logo.clearbit.com/magazineluiza.com.br",
    "Netflix": "https://logo.clearbit.com/netflix.com",
    "Serviço de Streaming": "https://logo.clearbit.com/netflix.com",
  };
  
  if (logoMap[companyName]) {
    return logoMap[companyName];
  }
  
  for (const [key, url] of Object.entries(logoMap)) {
    if (companyName.includes(key)) {
      return url;
    }
  }
  
  return null;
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
  const logoUrl = getCompanyLogoUrl(data.contact);
  
  renderAvatar(
    avatarEl,
    logoUrl,
    data.contact ?? "",
    (data.avatar?.text ?? data.contact?.slice(0, 2) ?? "?").toUpperCase(),
    data.avatar?.color ?? (logoUrl ? "#54656f" : null)
  );

  const list = template.querySelector(".whatsapp-messages");
  data.messages.forEach((msg) => {
    const bubble = document.createElement("div");
    bubble.className = `whatsapp-bubble ${msg.from || "other"}`;
    bubble.innerHTML = msg.html ?? msg.text ?? "";
    list.appendChild(bubble);
  });

  messageContentEl.innerHTML = "";
  messageContentEl.appendChild(template);
  
  markLinksAsLinks();
}

function renderEmail(data) {
  const template = document
    .getElementById("email-template")
    .content.cloneNode(true);

  const avatar = template.querySelector(".email-avatar");
  const logoUrl = getCompanyLogoUrl(data.sender?.name);
  
  renderAvatar(
    avatar,
    logoUrl,
    data.sender?.name ?? "Remetente",
    data.avatarText ?? data.sender?.name?.slice(0, 2)?.toUpperCase() ?? "?",
    data.avatarColor ?? (logoUrl ? "#5f6368" : null)
  );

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
  if (data.attachments?.length && currentMessage) {
    const messageId = currentMessage.id;
    const suspiciousElements = currentMessage.suspiciousElements || [];
    const falsePositives = currentMessage.falsePositives || [];
    
    attachmentRow.innerHTML = data.attachments
      .map((file, index) => {
        const attachmentId = `${messageId}-attachment-${index}`;
        
        const isSuspicious = suspiciousElements.some(el => el.id === attachmentId);
        const isFalsePositive = falsePositives.some(el => el.id === attachmentId);
        
        let className, dataAttr;
        if (isSuspicious) {
          className = "suspect";
          dataAttr = "data-suspect";
        } else if (isFalsePositive) {
          className = "false-positive";
          dataAttr = "data-false-positive";
        } else {
          className = currentMessage.isPhishing ? "suspect" : "false-positive";
          dataAttr = currentMessage.isPhishing ? "data-suspect" : "data-false-positive";
        }
        
        return `<span class="attachment-chip ${className}" ${dataAttr}="${attachmentId}">${file}</span>`;
      })
      .join("");
  } else {
    attachmentRow.remove();
  }

  messageContentEl.innerHTML = "";
  messageContentEl.appendChild(template);
  
  markLinksAsLinks();
}

function isUrl(text) {
  const urlPattern = /([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?/;
  return urlPattern.test(text);
}

function markLinksAsLinks() {
  document.querySelectorAll(".suspect").forEach((span) => {
    const text = span.textContent || span.innerText || "";
    if (isUrl(text) || span.dataset.suspect?.includes("link") || span.dataset.suspect?.includes("url")) {
      span.classList.add("is-link");
    }
  });
  
  document.querySelectorAll(".false-positive").forEach((span) => {
    const text = span.textContent || span.innerText || "";
    if (isUrl(text) || span.dataset.falsePositive?.includes("link") || span.dataset.falsePositive?.includes("url")) {
      span.classList.add("is-link");
    }
  });
}

function enterClassificationPhase() {
  phase = "classification";
  classificationActions.classList.remove("hidden");
  suspectActions.style.setProperty("display", "none", "important");
  feedbackPanel.classList.add("hidden");
  statusLabel.textContent = "Classifique a mensagem";
  enableSuspects(false);
  document.querySelectorAll(".suspect").forEach((span) => {
    span.style.pointerEvents = "";
    span.style.cursor = "";
  });
}

function enterSuspectPhase() {
  if (phase === "completed") {
    return;
  }
  
  phase = "suspect";
  clickedFalsePositives = new Set();
  foundSuspects = new Set();
  
  classificationActions.classList.add("hidden");
  suspectActions.style.setProperty("display", "block", "important");
  statusLabel.textContent =
    "Acertou! Agora aponte os elementos suspeitos desta mensagem.";
  enableSuspects(true);
  document.querySelectorAll(".suspect, .false-positive").forEach((span) => {
    span.style.pointerEvents = "auto";
    span.style.cursor = "pointer";
  });
  startTimer(Math.max(timeLeft, 15));
}

function enableSuspects(active) {
  document.querySelectorAll(".suspect").forEach((span) => {
    if (!active) {
      span.classList.remove("review-selected");
      span.classList.remove("visible");
      span.classList.remove("disabled");
      span.classList.remove("suspect-correct", "suspect-missed");
    } else {
      span.classList.add("visible");
      const text = span.textContent || span.innerText || "";
      if (isUrl(text) || span.dataset.suspect?.includes("link") || span.dataset.suspect?.includes("url")) {
        span.classList.add("is-link");
      }
      const alreadyFound = foundSuspects.has(span.dataset.suspect);
      span.classList.toggle("review-selected", alreadyFound);
      span.classList.toggle("disabled", alreadyFound);
    }
  });
  
  document.querySelectorAll(".false-positive").forEach((span) => {
    if (!active) {
      span.classList.remove("review-selected");
      span.classList.remove("visible");
      span.classList.remove("disabled");
      span.classList.remove("false-positive-wrong", "false-positive-avoided");
    } else {
      span.classList.add("visible");
      const text = span.textContent || span.innerText || "";
      if (isUrl(text) || span.dataset.falsePositive?.includes("link") || span.dataset.falsePositive?.includes("url")) {
        span.classList.add("is-link");
      }
      const alreadyClicked = clickedFalsePositives.has(span.dataset.falsePositive);
      span.classList.toggle("review-selected", alreadyClicked);
      span.classList.toggle("disabled", alreadyClicked);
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
  if (progressFillEl) {
    const maxScore = 1000;
    const progress = Math.max(0, Math.min((score / maxScore) * 100, 100));
    progressFillEl.style.width = `${progress}%`;
  }
}

function endRound(success, feedback, options = {}) {
  clearInterval(timerId);
  resetTimerDisplay();
  if (options.applyBonus === true) {
    applyTimeBonus();
  }
  updateScoreBoard();
  showFeedback(feedback ?? buildDefaultFeedback(success), {
    success,
    headline: options.headline,
    subtext: options.subtext,
    endState: gameState,
    scoringSummary: options.scoringSummary,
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
    scoringSummary,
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

  let scoringSummaryMarkup = "";
  if (scoringSummary) {
    const { classificationPoints, timeBonus, suspiciousElementsCount, suspiciousElementsPoints, missingElementsCount, missingElementsPoints, falsePositivesCount, falsePositivesPoints, netPoints } = scoringSummary;
    const netSign = netPoints >= 0 ? "+" : "";
    const netClass = netPoints >= 0 ? "positive" : "negative";
    
    scoringSummaryMarkup = `
      <div class="scoring-summary">
        ${classificationPoints !== undefined ? `
        <div class="scoring-row positive">
          <span>Classificação correta</span>
          <strong>+${classificationPoints} pts</strong>
        </div>
        ` : ''}
        ${timeBonus !== undefined && timeBonus > 0 ? `
        <div class="scoring-row positive">
          <span>Bônus de tempo</span>
          <strong>+${timeBonus} pts</strong>
        </div>
        ` : ''}
        ${suspiciousElementsCount > 0 ? `
        <div class="scoring-row positive">
          <span>${suspiciousElementsCount} elemento${suspiciousElementsCount !== 1 ? 's' : ''} suspeito${suspiciousElementsCount !== 1 ? 's' : ''} correto${suspiciousElementsCount !== 1 ? 's' : ''}</span>
          <strong>+${suspiciousElementsPoints} pts</strong>
        </div>
        `: ''}
        ${missingElementsCount > 0 ? `
        <div class="scoring-row negative">
          <span>${missingElementsCount} elemento${missingElementsCount !== 1 ? 's' : ''} suspeito${missingElementsCount !== 1 ? 's' : ''} não encontrado${missingElementsCount !== 1 ? 's' : ''}</span>
          <strong>-${missingElementsPoints} pts</strong>
        </div>
        ` : ''}
        ${falsePositivesCount > 0 ? `
        <div class="scoring-row negative">
          <span>${falsePositivesCount} falso${falsePositivesCount !== 1 ? 's' : ''} positivo${falsePositivesCount !== 1 ? 's' : ''}</span>
          <strong>-${falsePositivesPoints} pts</strong>
        </div>
        ` : ''}
        <div class="scoring-row total ${netClass}">
          <span>Total</span>
          <strong>${netSign}${netPoints} pts</strong>
        </div>
      </div>
    `;
  }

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
    ${scoringSummaryMarkup}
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
  return remainingMessages.findIndex((msg) => msg.id === id);
}

function getRandomEmailIndex() {
  const emailIndexes = remainingMessages
    .map((msg, idx) => (msg.email ? idx : -1))
    .filter(idx => idx !== -1);

  if (emailIndexes.length === 0) {
    console.log('huh!!')
    return Math.floor(Math.random() * remainingMessages.length);
  }

  const randomIdx = Math.floor(Math.random() * emailIndexes.length);
  return emailIndexes[randomIdx];
}

function getRandomWppIndex() {
  const wppIndexes = remainingMessages
    .map((msg, idx) => (msg.whatsapp ? idx : -1))
    .filter(idx => idx !== -1);

  if (wppIndexes.length === 0) {
    return Math.floor(Math.random() * remainingMessages.length);
  }

  const randomIdx = Math.floor(Math.random() * wppIndexes.length);
  return wppIndexes[randomIdx];
}

function prepareNextRound() {
  if (gameState !== "active") {
    return;
  }
  if (remainingMessages.length === 0) {
    handleVictory();
    return;
  }
  phase = "classification";
  foundSuspects = new Set();
  suspectActions.style.setProperty("display", "none", "important");
  
  const randomIndex = Math.floor(Math.random() * remainingMessages.length);
  currentMessage = remainingMessages.splice(randomIndex, 1)[0];
  
  renderMessage(currentMessage);
  enterClassificationPhase();
  startTimer(30);
}

function handleVictory() {
  clearInterval(timerId);
  resetTimerDisplay();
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
  lives = 3;
  gameState = "active";
  phase = "classification";
  closeEndModal();
  clearInterval(timerId);
  resetTimerDisplay();
  initializeDeck();
  resetSessionStats();
  renderLives();
  updateScoreBoard();
  foundSuspects = new Set();
  clickedFalsePositives = new Set();
  currentMessage = null;
  suspectActions.style.setProperty("display", "none", "important");
  statusLabel.textContent = "Novo jogo iniciado! Foco total nas mensagens.";
  prepareNextRound();
}

function handleClassification(choiceIsPhishing) {
  if (phase !== "classification") return;
  if (!currentMessage) return;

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
    const classificationPoints = 50;
    score += classificationPoints;
    updateScoreBoard();
    SoundFX.success();
    
    if (currentMessage.isPhishing) {
      foundSuspects = new Set();
      enterSuspectPhase();
    } else {
      const timeBonus = Math.max(0, timeLeft) * 2;
      score += timeBonus;
      updateScoreBoard();
      
      const totalPoints = classificationPoints + timeBonus;
      
      endRound(true, buildDefaultFeedback(true), {
        headline: "Boa leitura!",
        subtext: "Você reconheceu uma comunicação legítima sem gerar alarmes falsos.",
        applyBonus: false,
        scoringSummary: {
          classificationPoints: classificationPoints,
          timeBonus: timeBonus,
          netPoints: totalPoints,
        },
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
      applyBonus: false,
    });
  }
}

function handleSuspectClick(event) {
  if (phase !== "suspect" || phase === "completed") return;

  const falsePositiveTarget = event.target.closest(".false-positive");
  if (falsePositiveTarget) {
    const falsePositiveId = falsePositiveTarget.dataset.falsePositive;
    
    const isFalsePositive = currentMessage.falsePositives?.some(
      (item) => item.id === falsePositiveId
    );
    
    if (isFalsePositive) {
      if (clickedFalsePositives.has(falsePositiveId)) {
        clickedFalsePositives.delete(falsePositiveId);
        falsePositiveTarget.classList.remove("review-selected");
        falsePositiveTarget.classList.remove("disabled");
        SoundFX.ping();
      } else {
        SoundFX.ping();
        clickedFalsePositives.add(falsePositiveId);
        falsePositiveTarget.classList.add("review-selected");
        falsePositiveTarget.classList.add("disabled");
      }
      return;
    }
  }

  const target = event.target.closest(".suspect");
  if (!target) {
    sessionStats.wrongClicks += 1;
    return;
  }

  const suspectId = target.dataset.suspect;
  
  const valid = currentMessage.suspiciousElements?.some(
    (item) => item.id === suspectId
  );
  
  if (!valid) {
    sessionStats.wrongClicks += 1;
    return;
  }

  if (foundSuspects.has(suspectId)) {
    foundSuspects.delete(suspectId);
    target.classList.remove("review-selected");
    target.classList.remove("disabled");
    SoundFX.ping();
  } else {
    SoundFX.ping();
    foundSuspects.add(suspectId);
    target.classList.add("review-selected");
    target.classList.add("disabled");
  }
}

function concludeSuspectPhase() {
  if (phase === "completed") return;
  SoundFX.click();
  
  suspectActions.style.setProperty("display", "none", "important");
  
  phase = "completed";
  
  statusLabel.textContent = "Análise concluída!";
  
  document.querySelectorAll(".suspect, .false-positive").forEach((span) => {
    span.style.pointerEvents = "none";
    span.style.cursor = "default";
  });
  
  document.querySelectorAll(".suspect, .false-positive").forEach((span) => {
    span.classList.remove("review-selected");
  });
  
  const totalSuspects = currentMessage.suspiciousElements?.length || 0;
  const selectedCount = foundSuspects.size;
  const missingCount = totalSuspects - selectedCount;
  
  currentMessage.suspiciousElements?.forEach((element) => {
    const elementSpan = document.querySelector(`[data-suspect="${element.id}"]`);
    if (elementSpan) {
      if (foundSuspects.has(element.id)) {
        elementSpan.classList.add("suspect-correct");
      } else {
        elementSpan.classList.add("suspect-missed");
      }
    }
  });
  
  const falsePositiveCount = clickedFalsePositives.size;
  
  currentMessage.falsePositives?.forEach((element) => {
    const elementSpan = document.querySelector(`[data-false-positive="${element.id}"]`);
    if (elementSpan) {
      if (clickedFalsePositives.has(element.id)) {
        elementSpan.classList.add("false-positive-wrong");
      } else {
        elementSpan.classList.add("false-positive-avoided");
      }
    }
  });
  
  const suspectScore = (selectedCount * 25) - (missingCount * 10);
  const falsePositivesPoints = falsePositiveCount * 30;
  
  score += suspectScore;
  score -= falsePositivesPoints;
  
  const falsePositiveItems = [];
  if (falsePositiveCount > 0) {
    sessionStats.falsePositives += falsePositiveCount;
    
    clickedFalsePositives.forEach((fpId) => {
      const fpData = currentMessage.falsePositives?.find((item) => item.id === fpId);
      if (fpData) {
        falsePositiveItems.push({
          title: `Falso positivo: ${fpData.label}`,
          detail: fpData.explanation,
        });
      }
    });
  }
  
  sessionStats.suspectHits = selectedCount;
  sessionStats.suspectMisses = missingCount;
  
  if (sessionStats.wrongClicks > 0) {
    score -= (sessionStats.wrongClicks * 15);
  }
  
  updateScoreBoard();
  
  const classificationPoints = 50;
  const timeBonus = Math.max(0, timeLeft) * 2;
  const suspiciousElementsPoints = selectedCount * 25;
  const missingElementsPoints = missingCount * 10;
  const suspectPhaseNetPoints = suspectScore - falsePositivesPoints;
  const totalNetPoints = classificationPoints + timeBonus + suspectPhaseNetPoints;
  
  const defaultFeedback = buildDefaultFeedback(true);
  const feedbackItems = [...(defaultFeedback.items || [])];
  
  if (falsePositiveItems.length > 0) {
    feedbackItems.push(...falsePositiveItems);
  }
  
  const success = falsePositiveCount === 0 && missingCount === 0;
  
  endRound(success, {
    summary: defaultFeedback.summary,
    items: feedbackItems,
  }, {
    headline: "Análise concluída",
    subtext:
      falsePositiveCount > 0
        ? `Você marcou ${falsePositiveCount} elemento(s) que não são suspeitos. Veja abaixo por que eles não são suspeitos.`
        : missingCount === 0
        ? "Você identificou todos os elementos suspeitos."
        : "Alguns sinais passaram despercebidos. Veja quais abaixo.",
    applyBonus: true,
    scoringSummary: {
      classificationPoints: classificationPoints,
      timeBonus: timeBonus,
      suspiciousElementsCount: selectedCount,
      suspiciousElementsPoints: suspiciousElementsPoints,
      missingElementsCount: missingCount,
      missingElementsPoints: missingElementsPoints,
      falsePositivesCount: falsePositiveCount,
      falsePositivesPoints: falsePositivesPoints,
      netPoints: totalNetPoints,
    },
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
    suspectActions.style.setProperty("display", "none", "important");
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

  // Wired here rather than with onclick/onmouseenter in the markup. Inline
  // handlers are inline script as far as the Content-Security-Policy is
  // concerned, and keeping them would have forced script-src 'unsafe-inline',
  // which is most of what the policy is there to prevent.
  document.getElementById("toggle-music")?.addEventListener("click", toggleMusic);

  // One delegated listener instead of ten. mouseover bubbles where mouseenter
  // does not, so the sound is gated on the button actually changing — without
  // that guard, moving between a button and the <span> inside it retriggers.
  let lastHovered = null;
  document.addEventListener("mouseover", (event) => {
    const button = event.target.closest?.(".hud-btn, .action-btn, .text-btn");
    if (button === lastHovered) return;
    lastHovered = button;
    if (button) SoundFX.hover();
  });

  renderLives();
  initializeDeck();
  resetSessionStats();
  loadHistory();
  if (!tutorialStartBtn) {
    prepareNextRound();
  }

  let wasPlayingBeforeBlur = false;
  const music = document.getElementById('bgMusic');
  if (music) {
    music.volume = 0.05;
    // Don't autoplay - wait for user interaction
  }
  document.addEventListener('visibilitychange', () => {
    if (!music) return;
    
    if (document.hidden) {
      wasPlayingBeforeBlur = !music.paused;
      if (wasPlayingBeforeBlur) {
        music.pause();
      }
    } else {
      if (wasPlayingBeforeBlur && music.paused) {
        music.play().catch(e => console.log("Could not resume music:", e));
      }
    }
  });
}

init();
