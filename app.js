import { LESSONS } from "./data.js";
import { DEFAULT_SYNC_URL } from "./sync-config.js";

const STORAGE_KEY = "yuhachana_eng5_s1_v1";
const POLL_INTERVAL_MS = 15000;

const DEFAULT_PERSISTED = {
  masteredIds: [],
  reviewIds: [],
  quizPassedUnits: [],
  homeworkChecks: {},
  syncUrl: "",
  rate: 1,
  repeatTwice: false,
  activeLessonId: LESSONS[0].id
};

function sanitizeHomeworkChecks(raw) {
  const result = {};
  if (!raw || typeof raw !== "object") return result;
  Object.keys(raw).forEach((lessonId) => {
    const entry = raw[lessonId];
    if (entry && typeof entry === "object" && entry.checked) {
      result[lessonId] = {
        checked: true,
        checkedAt: typeof entry.checkedAt === "string" ? entry.checkedAt : null,
        by: typeof entry.by === "string" ? entry.by : "직접 체크"
      };
    }
  });
  return result;
}

function isValidSyncUrl(rawUrl) {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    if (
      url.protocol === "https:" &&
      (url.href.startsWith("https://script.google.com/macros/s/") ||
        url.href.startsWith("https://script.googleusercontent.com/"))
    ) {
      return true;
    }
    const host = window.location.hostname;
    if (
      (host === "localhost" || host === "127.0.0.1") &&
      url.protocol === "http:" &&
      (url.hostname === "127.0.0.1" || url.hostname === "localhost")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function consumeQuerySyncUrl() {
  try {
    const currentUrl = new URL(window.location.href);
    const param = currentUrl.searchParams.get("sync");
    if (!param) return null;
    const trimmed = param.trim();
    if (!isValidSyncUrl(trimmed)) return null;
    currentUrl.searchParams.delete("sync");
    const cleanSearch = currentUrl.searchParams.toString();
    const cleanHref = `${currentUrl.pathname}${cleanSearch ? `?${cleanSearch}` : ""}${currentUrl.hash}`;
    window.history.replaceState({}, "", cleanHref);
    return trimmed;
  } catch {
    return null;
  }
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PERSISTED };
    const parsed = JSON.parse(raw);
    const validLesson = LESSONS.some((l) => l.id === parsed.activeLessonId)
      ? parsed.activeLessonId
      : LESSONS[0].id;
    return {
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      reviewIds: Array.isArray(parsed.reviewIds) ? parsed.reviewIds : [],
      quizPassedUnits: Array.isArray(parsed.quizPassedUnits) ? parsed.quizPassedUnits : [],
      homeworkChecks: sanitizeHomeworkChecks(parsed.homeworkChecks),
      syncUrl: typeof parsed.syncUrl === "string" && isValidSyncUrl(parsed.syncUrl) ? parsed.syncUrl.trim() : "",
      rate: parsed.rate === 0.75 ? 0.75 : 1,
      repeatTwice: Boolean(parsed.repeatTwice),
      activeLessonId: validLesson
    };
  } catch {
    return { ...DEFAULT_PERSISTED };
  }
}

const persisted = loadState();
const querySyncUrl = consumeQuerySyncUrl();

const state = {
  activeLessonId: persisted.activeLessonId,
  activeMode: "flashcards", // "flashcards" | "list" | "quiz"
  filter: "all", // "all" | "expression" | "word" | "review"
  cardOrderIds: [],
  cardIndex: 0,
  isFlipped: false,
  masteredSet: new Set(persisted.masteredIds),
  reviewSet: new Set(persisted.reviewIds),
  quizPassedSet: new Set(persisted.quizPassedUnits),
  homeworkChecks: persisted.homeworkChecks,
  syncUrl: querySyncUrl || persisted.syncUrl,
  syncStatus: "idle", // "idle" | "syncing" | "synced" | "error"
  syncMessage: "",
  lastSyncedAt: null,
  mutationSeq: 0,
  inFlightMutations: 0,
  rate: persisted.rate,
  repeatTwice: persisted.repeatTwice,
  speakingTargetId: null,
  isAutoplaying: false,
  autoplayToken: 0,
  quiz: null
};

function saveState() {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        masteredIds: Array.from(state.masteredSet),
        reviewIds: Array.from(state.reviewSet),
        quizPassedUnits: Array.from(state.quizPassedSet),
        homeworkChecks: state.homeworkChecks,
        syncUrl: state.syncUrl,
        rate: state.rate,
        repeatTwice: state.repeatTwice,
        activeLessonId: state.activeLessonId
      })
    );
  } catch {
    // Ignore storage quota or private mode errors
  }
}

if (querySyncUrl) {
  saveState();
}

// DOM References
const els = {
  totalCheckedText: document.getElementById("total-checked-text"),
  totalMasteredText: document.getElementById("total-mastered-text"),
  totalProgressFill: document.getElementById("total-progress-fill"),
  btnRateSlow: document.getElementById("btn-rate-slow"),
  btnRateNormal: document.getElementById("btn-rate-normal"),
  syncStatusDot: document.getElementById("sync-status-dot"),
  syncStatusText: document.getElementById("sync-status-text"),
  btnSyncNow: document.getElementById("btn-sync-now"),
  btnSyncSettings: document.getElementById("btn-sync-settings"),
  ttsNotice: document.getElementById("tts-notice"),
  lessonNav: document.getElementById("lesson-nav"),
  unitNumberTag: document.getElementById("unit-number-tag"),
  unitStampBadge: document.getElementById("unit-stamp-badge"),
  unitTitleEn: document.getElementById("unit-title-en"),
  unitSubtitle: document.getElementById("unit-subtitle"),
  btnHomeworkCheck: document.getElementById("btn-homework-check"),
  homeworkCheckLabel: document.getElementById("homework-check-label"),
  homeworkCheckMeta: document.getElementById("homework-check-meta"),
  unitProgressText: document.getElementById("unit-progress-text"),
  unitProgressFill: document.getElementById("unit-progress-fill"),
  btnResetUnit: document.getElementById("btn-reset-unit"),
  tabFlashcards: document.getElementById("tab-flashcards"),
  tabList: document.getElementById("tab-list"),
  tabQuiz: document.getElementById("tab-quiz"),
  panelFlashcards: document.getElementById("panel-flashcards"),
  panelList: document.getElementById("panel-list"),
  panelQuiz: document.getElementById("panel-quiz"),
  filterPills: Array.from(document.querySelectorAll(".filter-pill")),
  btnShuffle: document.getElementById("btn-shuffle"),
  flashcardEmpty: document.getElementById("flashcard-empty"),
  emptyStateTitle: document.getElementById("empty-state-title"),
  btnShowAllCards: document.getElementById("btn-show-all-cards"),
  flashcardStageWrap: document.getElementById("flashcard-stage-wrap"),
  flashcard: document.getElementById("flashcard"),
  cardTypeFront: document.getElementById("card-type-front"),
  cardStatusFront: document.getElementById("card-status-front"),
  cardEnglishFront: document.getElementById("card-english-front"),
  btnSpeakFront: document.getElementById("btn-speak-front"),
  cardTypeBack: document.getElementById("card-type-back"),
  btnSpeakBackWord: document.getElementById("btn-speak-back-word"),
  cardEnglishBack: document.getElementById("card-english-back"),
  cardKoreanBack: document.getElementById("card-korean-back"),
  btnSpeakExample: document.getElementById("btn-speak-example"),
  cardExampleEn: document.getElementById("card-example-en"),
  cardExampleKo: document.getElementById("card-example-ko"),
  cardTip: document.getElementById("card-tip"),
  btnPrevCard: document.getElementById("btn-prev-card"),
  cardCounter: document.getElementById("card-counter"),
  btnNextCard: document.getElementById("btn-next-card"),
  btnMarkReview: document.getElementById("btn-mark-review"),
  btnMarkMastered: document.getElementById("btn-mark-mastered"),
  btnAutoplay: document.getElementById("btn-autoplay"),
  autoplayLabel: document.getElementById("autoplay-label"),
  toggleRepeat: document.getElementById("toggle-repeat"),
  autoplayStatus: document.getElementById("autoplay-status"),
  checklistBoardSummary: document.getElementById("checklist-board-summary"),
  homeworkChecklistBoard: document.getElementById("homework-checklist-board"),
  quizBox: document.getElementById("quiz-box"),
  syncModal: document.getElementById("sync-modal"),
  btnCloseSyncModal: document.getElementById("btn-close-sync-modal"),
  inputSyncUrl: document.getElementById("input-sync-url"),
  syncModalFeedback: document.getElementById("sync-modal-feedback"),
  btnSaveSync: document.getElementById("btn-save-sync"),
  btnCopySyncLink: document.getElementById("btn-copy-sync-link"),
  btnClearSync: document.getElementById("btn-clear-sync")
};

// Sync Helpers
let writeQueue = Promise.resolve();
let pollTimerId = null;

function getActiveSyncUrl() {
  if (state.syncUrl && isValidSyncUrl(state.syncUrl)) {
    return state.syncUrl;
  }
  if (DEFAULT_SYNC_URL && isValidSyncUrl(DEFAULT_SYNC_URL)) {
    return DEFAULT_SYNC_URL.trim();
  }
  return "";
}

function hasAnyLocalProgress() {
  const hasChecks = Object.keys(state.homeworkChecks).some(
    (k) => state.homeworkChecks[k] && state.homeworkChecks[k].checked
  );
  return (
    hasChecks ||
    state.masteredSet.size > 0 ||
    state.reviewSet.size > 0 ||
    state.quizPassedSet.size > 0
  );
}

function isRemoteStateEmpty(remote) {
  if (!remote || typeof remote !== "object") return true;
  const checks = remote.homeworkChecks || {};
  const hasChecks = Object.keys(checks).some((k) => checks[k] && checks[k].checked);
  const m = Array.isArray(remote.masteredIds) ? remote.masteredIds.length : 0;
  const r = Array.isArray(remote.reviewIds) ? remote.reviewIds.length : 0;
  const q = Array.isArray(remote.quizPassedUnits) ? remote.quizPassedUnits.length : 0;
  return !hasChecks && m === 0 && r === 0 && q === 0;
}

function formatShortTime(isoOrDate) {
  if (!isoOrDate) return "";
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return "";
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${mm}/${dd} ${hh}:${min}`;
}

function applyRemoteState(remote) {
  if (!remote || typeof remote !== "object") return;
  state.masteredSet = new Set(Array.isArray(remote.masteredIds) ? remote.masteredIds : []);
  state.reviewSet = new Set(Array.isArray(remote.reviewIds) ? remote.reviewIds : []);
  state.quizPassedSet = new Set(
    Array.isArray(remote.quizPassedUnits) ? remote.quizPassedUnits : []
  );
  state.homeworkChecks = sanitizeHomeworkChecks(remote.homeworkChecks);
  saveState();
  renderAll();
}

function renderSyncBar() {
  const syncUrl = getActiveSyncUrl();
  els.syncStatusDot.classList.remove("is-synced", "is-syncing", "is-error");

  if (!syncUrl) {
    els.syncStatusText.textContent =
      "기기 내 저장 중 · 공유 동기화를 연결하면 아이·부모님 화면에서 체크를 함께 볼 수 있어요";
    els.btnSyncNow.hidden = true;
    els.btnSyncSettings.textContent = "공유 동기화 연결";
    return;
  }

  els.btnSyncNow.hidden = false;
  els.btnSyncSettings.textContent = "동기화 설정";

  if (state.syncStatus === "syncing") {
    els.syncStatusDot.classList.add("is-syncing");
    els.syncStatusText.textContent = state.syncMessage || "Google 시트와 동기화하는 중...";
  } else if (state.syncStatus === "error") {
    els.syncStatusDot.classList.add("is-error");
    els.syncStatusText.textContent =
      state.syncMessage || "동기화 연결에 실패해 이 기기에만 임시 저장되었어요";
  } else {
    els.syncStatusDot.classList.add("is-synced");
    const timeLabel = state.lastSyncedAt ? formatShortTime(state.lastSyncedAt) : "";
    els.syncStatusText.textContent = timeLabel
      ? `가족 공유 동기화 켜짐 · 마지막 확인 ${timeLabel}`
      : "가족 공유 동기화 켜짐 · 모든 화면과 체크 공유 중";
  }
}

async function requestSyncGet(syncUrl) {
  const sep = syncUrl.includes("?") ? "&" : "?";
  const url = `${syncUrl}${sep}_t=${Date.now()}`;
  const response = await fetch(url, {
    method: "GET",
    redirect: "follow",
    cache: "no-store"
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = await response.json();
  if (!data || data.ok === false) {
    throw new Error((data && data.error) || "Sync response error");
  }
  return data.state || {};
}

async function requestSyncPost(syncUrl, action, payload) {
  const response = await fetch(syncUrl, {
    method: "POST",
    redirect: "follow",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({ action, payload })
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = await response.json();
  if (!data || data.ok === false) {
    throw new Error((data && data.error) || "Sync post error");
  }
  return data.state || {};
}

async function fetchRemoteState({ mergeIfRemoteEmpty = false, silent = true } = {}) {
  const syncUrl = getActiveSyncUrl();
  if (!syncUrl) return false;
  if (state.inFlightMutations > 0) return false;

  const seqBefore = state.mutationSeq;
  if (!silent) {
    state.syncStatus = "syncing";
    state.syncMessage = "최신 체크 현황을 불러오는 중...";
    renderSyncBar();
  }

  try {
    let remote = await requestSyncGet(syncUrl);

    if (seqBefore !== state.mutationSeq || state.inFlightMutations > 0) {
      return false;
    }

    if (mergeIfRemoteEmpty && isRemoteStateEmpty(remote) && hasAnyLocalProgress()) {
      remote = await requestSyncPost(syncUrl, "syncMerge", {
        homeworkChecks: state.homeworkChecks,
        masteredIds: Array.from(state.masteredSet),
        reviewIds: Array.from(state.reviewSet),
        quizPassedUnits: Array.from(state.quizPassedSet)
      });
    }

    if (seqBefore !== state.mutationSeq || state.inFlightMutations > 0) {
      return false;
    }

    state.syncStatus = "synced";
    state.syncMessage = "";
    state.lastSyncedAt = new Date();
    applyRemoteState(remote);
    return true;
  } catch {
    if (!silent || state.syncStatus !== "error") {
      state.syncStatus = "error";
      state.syncMessage = "공유 시트 연결에 실패했어요 · 새로고침하거나 URL을 확인해 주세요";
      renderSyncBar();
    }
    return false;
  }
}

function sendSyncAction(action, payload) {
  const syncUrl = getActiveSyncUrl();
  if (!syncUrl) return Promise.resolve();

  state.mutationSeq += 1;
  state.inFlightMutations += 1;
  state.syncStatus = "syncing";
  state.syncMessage = "체크 기록을 공유 시트에 저장 중...";
  renderSyncBar();

  const mySeq = state.mutationSeq;

  writeQueue = writeQueue
    .catch(() => {})
    .then(async () => {
      try {
        const remote = await requestSyncPost(syncUrl, action, payload);
        state.inFlightMutations = Math.max(0, state.inFlightMutations - 1);
        state.syncStatus = "synced";
        state.syncMessage = "";
        state.lastSyncedAt = new Date();
        if (mySeq === state.mutationSeq && state.inFlightMutations === 0) {
          applyRemoteState(remote);
        } else {
          renderSyncBar();
        }
      } catch {
        state.inFlightMutations = Math.max(0, state.inFlightMutations - 1);
        state.syncStatus = "error";
        state.syncMessage = "공유 저장 실패 · 이 기기에는 저장되었어요";
        renderSyncBar();
      }
    });

  return writeQueue;
}

function startPollingLoop() {
  if (pollTimerId !== null) {
    window.clearInterval(pollTimerId);
    pollTimerId = null;
  }
  if (!getActiveSyncUrl()) return;

  pollTimerId = window.setInterval(() => {
    if (document.visibilityState === "visible" && getActiveSyncUrl()) {
      fetchRemoteState({ silent: true });
    }
  }, POLL_INTERVAL_MS);
}

// Web Speech API Helper
const supportsTTS =
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  typeof window.SpeechSynthesisUtterance === "function";

let cachedVoice = null;

function pickEnglishVoice() {
  if (!supportsTTS) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred =
    voices.find((v) => v.lang === "en-US" && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));

  cachedVoice = preferred || null;
  return cachedVoice;
}

if (supportsTTS) {
  pickEnglishVoice();
  window.speechSynthesis.addEventListener("voiceschanged", pickEnglishVoice);
} else if (els.ttsNotice) {
  els.ttsNotice.hidden = false;
}

function setSpeakingHighlight(targetId) {
  state.speakingTargetId = targetId;
  els.btnSpeakFront.classList.toggle("is-speaking", targetId === "card-front");
  els.btnSpeakBackWord.classList.toggle("is-speaking", targetId === "card-back-word");
  els.btnSpeakExample.classList.toggle("is-speaking", targetId === "card-example");

  document.querySelectorAll("[data-speak-id]").forEach((node) => {
    node.classList.toggle("is-speaking", node.dataset.speakId === targetId);
  });
  document.querySelectorAll("[data-row-id]").forEach((row) => {
    row.classList.toggle("is-speaking-row", `row-${row.dataset.rowId}` === targetId);
  });
}

function stopSpeech() {
  state.autoplayToken += 1;
  state.isAutoplaying = false;
  if (supportsTTS) {
    window.speechSynthesis.cancel();
  }
  setSpeakingHighlight(null);
  updateAutoplayUI();
}

function speakOnce(text, targetId, token) {
  return new Promise((resolve) => {
    if (!supportsTTS) {
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = cachedVoice || pickEnglishVoice();
    if (voice) {
      utterance.voice = voice;
    }
    utterance.lang = (voice && voice.lang) || "en-US";
    utterance.rate = state.rate;
    utterance.pitch = 1;

    setSpeakingHighlight(targetId);

    const finish = () => {
      if (token === undefined || token === state.autoplayToken) {
        if (state.speakingTargetId === targetId) {
          setSpeakingHighlight(null);
        }
      }
      resolve();
    };

    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.speak(utterance);
  });
}

function speakSingle(text, targetId) {
  stopSpeech();
  if (!supportsTTS) return;
  speakOnce(text, targetId);
}

function waitMs(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function startAutoplay() {
  if (!supportsTTS) return;
  const lesson = getActiveLesson();
  stopSpeech();

  const token = state.autoplayToken;
  state.isAutoplaying = true;
  updateAutoplayUI();

  const repeatCount = state.repeatTwice ? 2 : 1;

  for (let i = 0; i < lesson.items.length; i += 1) {
    if (token !== state.autoplayToken) return;
    const item = lesson.items[i];
    els.autoplayStatus.textContent = `재생 중 (${i + 1} / ${lesson.items.length}): ${item.en}`;

    for (let r = 0; r < repeatCount; r += 1) {
      if (token !== state.autoplayToken) return;
      await speakOnce(item.en, `row-${item.id}`, token);
      if (token !== state.autoplayToken) return;
      await waitMs(r === 0 && repeatCount === 2 ? 450 : 650);
    }
  }

  if (token === state.autoplayToken) {
    state.isAutoplaying = false;
    setSpeakingHighlight(null);
    updateAutoplayUI("단원 전체 듣기를 마쳤어요.");
  }
}

function updateAutoplayUI(customMessage = "") {
  els.btnAutoplay.classList.toggle("is-playing", state.isAutoplaying);
  els.autoplayLabel.textContent = state.isAutoplaying ? "듣기 멈추기" : "전체 이어 듣기";
  if (!state.isAutoplaying) {
    els.autoplayStatus.textContent = customMessage;
  }
}

// Helpers
function getActiveLesson() {
  return LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
}

function getAllItemsCount() {
  return LESSONS.reduce((sum, lesson) => sum + lesson.items.length, 0);
}

function isHomeworkChecked(lessonId) {
  const entry = state.homeworkChecks[lessonId];
  return Boolean(entry && entry.checked);
}

function getCheckedLessonsCount() {
  return LESSONS.filter((lesson) => isHomeworkChecked(lesson.id)).length;
}

function getFilteredBaseItems(lesson) {
  if (state.filter === "expression") {
    return lesson.items.filter((item) => item.type === "expression");
  }
  if (state.filter === "word") {
    return lesson.items.filter((item) => item.type === "word");
  }
  if (state.filter === "review") {
    return lesson.items.filter((item) => state.reviewSet.has(item.id));
  }
  return lesson.items;
}

function resetCardOrderForLesson(shuffle = false) {
  const lesson = getActiveLesson();
  const base = getFilteredBaseItems(lesson).map((item) => item.id);
  if (shuffle) {
    for (let i = base.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
  }
  state.cardOrderIds = base;
  state.cardIndex = 0;
  state.isFlipped = false;
}

function getOrderedCards() {
  const lesson = getActiveLesson();
  const itemMap = new Map(lesson.items.map((item) => [item.id, item]));
  const allowedIds = new Set(getFilteredBaseItems(lesson).map((item) => item.id));
  return state.cardOrderIds
    .filter((id) => allowedIds.has(id))
    .map((id) => itemMap.get(id))
    .filter(Boolean);
}

function applyUnitTheme(lesson) {
  const root = document.documentElement.style;
  root.setProperty("--unit-accent", lesson.accent);
  root.setProperty("--unit-accent-soft", lesson.accentSoft);
  root.setProperty("--unit-accent-ink", lesson.accentInk);
}

// Rendering
function renderHeaderAndNav() {
  const totalItems = getAllItemsCount();
  const totalMastered = state.masteredSet.size;
  const totalPct = totalItems > 0 ? Math.round((totalMastered / totalItems) * 100) : 0;
  const checkedCount = getCheckedLessonsCount();

  els.totalCheckedText.textContent = `${checkedCount} / ${LESSONS.length} 단원`;
  els.totalMasteredText.textContent = `${totalMastered} / ${totalItems}`;
  els.totalProgressFill.style.width = `${totalPct}%`;

  els.btnRateSlow.classList.toggle("is-active", state.rate === 0.75);
  els.btnRateNormal.classList.toggle("is-active", state.rate === 1);
  els.toggleRepeat.checked = state.repeatTwice;

  renderSyncBar();

  els.lessonNav.innerHTML = "";
  LESSONS.forEach((lesson) => {
    const masteredInLesson = lesson.items.filter((item) => state.masteredSet.has(item.id)).length;
    const isChecked = isHomeworkChecked(lesson.id);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lesson-btn";
    if (lesson.id === state.activeLessonId) {
      btn.classList.add("is-active");
    }
    btn.dataset.lessonId = lesson.id;

    const top = document.createElement("div");
    top.className = "lesson-btn-top";

    const num = document.createElement("span");
    num.className = "lesson-btn-num";
    num.textContent = `Lesson ${lesson.number}`;

    top.append(num);
    if (isChecked) {
      const checkBadge = document.createElement("span");
      checkBadge.className = "lesson-btn-check";
      checkBadge.textContent = "✓";
      checkBadge.title = "숙제 확인 체크 완료";
      checkBadge.setAttribute("aria-label", "숙제 확인 완료");
      top.append(checkBadge);
    } else {
      const rightMeta = document.createElement("span");
      rightMeta.className = "lesson-btn-count";
      rightMeta.textContent = `${masteredInLesson}/${lesson.items.length}`;
      top.append(rightMeta);
    }

    const title = document.createElement("span");
    title.className = "lesson-btn-title";
    title.textContent = lesson.titleKo;

    btn.append(top, title);
    btn.addEventListener("click", () => selectLesson(lesson.id));
    els.lessonNav.append(btn);
  });
}

function renderUnitBanner() {
  const lesson = getActiveLesson();
  applyUnitTheme(lesson);

  const masteredInUnit = lesson.items.filter((item) => state.masteredSet.has(item.id)).length;
  const pct = Math.round((masteredInUnit / lesson.items.length) * 100);
  const checkEntry = state.homeworkChecks[lesson.id];
  const isChecked = Boolean(checkEntry && checkEntry.checked);

  els.unitNumberTag.textContent = `Lesson ${lesson.number}`;
  els.unitStampBadge.hidden = !state.quizPassedSet.has(lesson.id);
  els.unitTitleEn.textContent = lesson.titleEn;
  els.unitSubtitle.textContent = `${lesson.titleKo} · ${lesson.topic}`;
  els.unitProgressText.textContent = `${masteredInUnit} / ${lesson.items.length}`;
  els.unitProgressFill.style.width = `${pct}%`;

  els.btnHomeworkCheck.classList.toggle("is-checked", isChecked);
  els.btnHomeworkCheck.setAttribute("aria-pressed", String(isChecked));
  els.homeworkCheckLabel.textContent = isChecked ? "숙제 확인 완료!" : "숙제 확인 체크";

  if (isChecked) {
    const timeStr = checkEntry.checkedAt ? formatShortTime(checkEntry.checkedAt) : "";
    const byStr = checkEntry.by || "직접 체크";
    els.homeworkCheckMeta.textContent = timeStr
      ? `${timeStr} · ${byStr} (누르면 해제)`
      : `${byStr} (누르면 해제)`;
  } else {
    els.homeworkCheckMeta.textContent = getActiveSyncUrl()
      ? "체크하면 아이·부모님 화면에 함께 표시돼요"
      : "체크하면 이 단원에 완료 표시가 남아요";
  }
}

function renderModeTabs() {
  const tabs = [
    { key: "flashcards", tab: els.tabFlashcards, panel: els.panelFlashcards },
    { key: "list", tab: els.tabList, panel: els.panelList },
    { key: "quiz", tab: els.tabQuiz, panel: els.panelQuiz }
  ];

  tabs.forEach(({ key, tab, panel }) => {
    const active = state.activeMode === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    panel.hidden = !active;
  });
}

function renderFlashcards() {
  els.filterPills.forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.filter === state.filter);
  });

  const cards = getOrderedCards();
  if (cards.length === 0) {
    els.flashcardEmpty.hidden = false;
    els.flashcardStageWrap.hidden = true;
    els.emptyStateTitle.textContent =
      state.filter === "review"
        ? "복습할 카드가 아직 없어요."
        : "선택한 조건에 맞는 카드가 없어요.";
    return;
  }

  els.flashcardEmpty.hidden = true;
  els.flashcardStageWrap.hidden = false;

  if (state.cardIndex >= cards.length) {
    state.cardIndex = cards.length - 1;
  }
  const item = cards[state.cardIndex];
  const typeText = item.type === "expression" ? "핵심 표현" : "핵심 단어";
  const isMastered = state.masteredSet.has(item.id);
  const isReview = state.reviewSet.has(item.id);

  els.flashcard.classList.toggle("is-flipped", state.isFlipped);
  els.flashcard.setAttribute("aria-pressed", String(state.isFlipped));

  els.cardTypeFront.textContent = typeText;
  els.cardTypeBack.textContent = typeText;
  els.cardEnglishFront.textContent = item.en;
  els.cardEnglishBack.textContent = item.en;
  els.cardKoreanBack.textContent = item.ko;
  els.cardExampleEn.textContent = item.exampleEn;
  els.cardExampleKo.textContent = item.exampleKo;
  els.cardTip.textContent = `학습 팁: ${item.tip}`;

  if (isMastered) {
    els.cardStatusFront.hidden = false;
    els.cardStatusFront.textContent = "외웠어요";
    els.cardStatusFront.classList.remove("is-review");
  } else if (isReview) {
    els.cardStatusFront.hidden = false;
    els.cardStatusFront.textContent = "복습 필요";
    els.cardStatusFront.classList.add("is-review");
  } else {
    els.cardStatusFront.hidden = true;
  }

  els.cardCounter.textContent = `${state.cardIndex + 1} / ${cards.length}`;
  els.btnPrevCard.disabled = state.cardIndex === 0;
  els.btnNextCard.disabled = state.cardIndex >= cards.length - 1;

  els.btnMarkReview.classList.toggle("is-active", isReview);
  els.btnMarkMastered.classList.toggle("is-active", isMastered);
}

function createListRow(item) {
  const row = document.createElement("article");
  row.className = "list-row";
  row.dataset.rowId = item.id;
  if (`row-${item.id}` === state.speakingTargetId) {
    row.classList.add("is-speaking-row");
  }

  const main = document.createElement("div");
  main.className = "list-row-main";

  const top = document.createElement("div");
  top.className = "list-row-top";

  const en = document.createElement("span");
  en.className = "list-en";
  en.textContent = item.en;

  const ko = document.createElement("span");
  ko.className = "list-ko";
  ko.textContent = item.ko;

  top.append(en, ko);

  const exWrap = document.createElement("div");
  exWrap.className = "list-example-wrap";

  const exEn = document.createElement("span");
  exEn.className = "list-example-en";
  exEn.textContent = item.exampleEn;

  const exKo = document.createElement("span");
  exKo.textContent = item.exampleKo;

  const exSpeakBtn = document.createElement("button");
  exSpeakBtn.type = "button";
  exSpeakBtn.className = "mini-speak-btn";
  exSpeakBtn.dataset.speakId = `ex-${item.id}`;
  exSpeakBtn.textContent = "예문 듣기";
  exSpeakBtn.addEventListener("click", () => {
    speakSingle(item.exampleEn, `ex-${item.id}`);
  });

  exWrap.append(exEn, exKo, exSpeakBtn);

  const tip = document.createElement("p");
  tip.className = "list-tip-text";
  tip.textContent = item.tip;

  main.append(top, exWrap, tip);

  const actions = document.createElement("div");
  actions.className = "list-row-actions";

  const speakBtn = document.createElement("button");
  speakBtn.type = "button";
  speakBtn.className = "row-speak-btn";
  speakBtn.dataset.speakId = `row-${item.id}`;
  speakBtn.setAttribute("aria-label", `${item.en} 발음 듣기`);
  speakBtn.innerHTML =
    '<svg class="speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5zm4.5 2.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  speakBtn.addEventListener("click", () => {
    speakSingle(item.en, `row-${item.id}`);
  });

  const masterBtn = document.createElement("button");
  masterBtn.type = "button";
  masterBtn.className = "row-master-btn";
  const isMastered = state.masteredSet.has(item.id);
  masterBtn.classList.toggle("is-mastered", isMastered);
  masterBtn.textContent = isMastered ? "외움 ✓" : "외웠어요";
  masterBtn.addEventListener("click", () => {
    toggleMasteredFromList(item.id);
  });

  actions.append(speakBtn, masterBtn);
  row.append(main, actions);
  return row;
}

function renderListPanel() {
  const lesson = getActiveLesson();
  els.listExpressions.innerHTML = "";
  els.listWords.innerHTML = "";

  lesson.items
    .filter((item) => item.type === "expression")
    .forEach((item) => els.listExpressions.append(createListRow(item)));

  lesson.items
    .filter((item) => item.type === "word")
    .forEach((item) => els.listWords.append(createListRow(item)));

  updateAutoplayUI();
}

function renderHomeworkChecklistBoard() {
  const checkedCount = getCheckedLessonsCount();
  els.checklistBoardSummary.textContent = `${checkedCount} / ${LESSONS.length} 완료`;

  els.homeworkChecklistBoard.innerHTML = "";
  LESSONS.forEach((lesson) => {
    const isChecked = isHomeworkChecked(lesson.id);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "checklist-chip";
    chip.classList.toggle("is-checked", isChecked);
    chip.setAttribute("aria-pressed", String(isChecked));
    chip.dataset.checklistLessonId = lesson.id;

    const box = document.createElement("span");
    box.className = "checklist-chip-box";
    box.setAttribute("aria-hidden", "true");
    box.textContent = "✓";

    const textWrap = document.createElement("span");
    textWrap.className = "checklist-chip-text";

    const num = document.createElement("span");
    num.className = "checklist-chip-num";
    num.textContent = `${lesson.number}단원`;

    const title = document.createElement("span");
    title.className = "checklist-chip-title";
    title.textContent = lesson.titleKo;

    textWrap.append(num, title);
    chip.append(box, textWrap);
    chip.addEventListener("click", () => toggleHomeworkCheck(lesson.id, "체크표 직접 체크"));
    els.homeworkChecklistBoard.append(chip);
  });
}

// Quiz Builder & Renderer
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizForLesson(lesson) {
  const selected = shuffleArray(lesson.items).slice(0, 6);
  const questions = selected.map((target, idx) => {
    const mode = idx % 2 === 0 ? "en-to-ko" : "ko-to-en";
    const sameTypeOthers = lesson.items.filter(
      (candidate) => candidate.id !== target.id && candidate.type === target.type
    );
    const fallbackOthers = lesson.items.filter((candidate) => candidate.id !== target.id);
    const pool = sameTypeOthers.length >= 3 ? sameTypeOthers : fallbackOthers;
    const distractors = shuffleArray(pool).slice(0, 3);
    const options = shuffleArray([target, ...distractors]).map((opt) => ({
      id: opt.id,
      label: mode === "en-to-ko" ? opt.ko : opt.en
    }));

    return {
      target,
      mode,
      options
    };
  });

  return {
    lessonId: lesson.id,
    questions,
    index: 0,
    score: 0,
    selectedOptionId: null,
    finished: false,
    syncedPass: false
  };
}

function renderQuizPanel() {
  renderHomeworkChecklistBoard();

  const lesson = getActiveLesson();
  if (!state.quiz || state.quiz.lessonId !== lesson.id) {
    state.quiz = buildQuizForLesson(lesson);
  }

  const quiz = state.quiz;
  els.quizBox.innerHTML = "";

  if (quiz.finished) {
    const result = document.createElement("div");
    result.className = "quiz-result";

    const passed = quiz.score >= 5;
    if (passed && !quiz.syncedPass) {
      quiz.syncedPass = true;
      state.quizPassedSet.add(lesson.id);
      if (!isHomeworkChecked(lesson.id)) {
        state.homeworkChecks[lesson.id] = {
          checked: true,
          checkedAt: new Date().toISOString(),
          by: "퀴즈 통과"
        };
      }
      saveState();
      renderHeaderAndNav();
      renderUnitBanner();
      renderHomeworkChecklistBoard();
      sendSyncAction("markQuizPassed", {
        lessonId: lesson.id,
        autoCheckHomework: true
      });
    }

    const title = document.createElement("h3");
    title.textContent = passed
      ? `축하해요! ${quiz.score} / ${quiz.questions.length}점 — 숙제 완료 체크 & 도장 획득!`
      : `이번 점수는 ${quiz.score} / ${quiz.questions.length}점이에요.`;

    const desc = document.createElement("p");
    desc.textContent = passed
      ? `Lesson ${lesson.number} (${lesson.titleKo}) 숙제 확인 체크표에 완료 표시가 자동으로 켜졌어요.`
      : "5문제 이상 맞히면 이 단원의 퀴즈 도장과 숙제 확인 체크가 자동으로 완료돼요.";

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "quiz-restart-btn";
    retryBtn.textContent = "새 문제로 다시 풀기";
    retryBtn.addEventListener("click", () => {
      state.quiz = buildQuizForLesson(lesson);
      renderQuizPanel();
    });

    result.append(title, desc, retryBtn);
    els.quizBox.append(result);
    return;
  }

  const q = quiz.questions[quiz.index];

  const header = document.createElement("div");
  header.className = "quiz-header";

  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `문제 ${quiz.index + 1} / ${quiz.questions.length}`;

  const scorePill = document.createElement("span");
  scorePill.className = "quiz-score-pill";
  scorePill.textContent = `현재 맞힌 개수: ${quiz.score}`;

  header.append(prog, scorePill);

  const promptCard = document.createElement("div");
  promptCard.className = "quiz-prompt-card";

  const kindLabel = document.createElement("p");
  kindLabel.className = "quiz-kind-label";
  kindLabel.textContent =
    q.mode === "en-to-ko"
      ? "영어를 보고(또는 듣고) 알맞은 우리말 뜻을 고르세요"
      : "우리말 뜻을 보고 알맞은 영어 표현·단어를 고르세요";

  const promptText = document.createElement("p");
  promptText.className = "quiz-prompt-text";
  if (q.mode === "en-to-ko") {
    promptText.classList.add("is-english");
    promptText.textContent = q.target.en;
  } else {
    promptText.textContent = q.target.ko;
  }

  const speakPromptBtn = document.createElement("button");
  speakPromptBtn.type = "button";
  speakPromptBtn.className = "mini-speak-btn";
  speakPromptBtn.dataset.speakId = "quiz-prompt";
  speakPromptBtn.textContent = q.mode === "en-to-ko" ? "영어 발음 듣기" : "정답 힌트 발음 듣기";
  speakPromptBtn.addEventListener("click", () => {
    speakSingle(q.target.en, "quiz-prompt");
  });

  promptCard.append(kindLabel, promptText, speakPromptBtn);

  const optionsGrid = document.createElement("div");
  optionsGrid.className = "quiz-options";

  const answered = quiz.selectedOptionId !== null;
  const isCorrect = quiz.selectedOptionId === q.target.id;

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    if (q.mode === "ko-to-en") {
      btn.classList.add("is-english");
    }
    btn.textContent = opt.label;
    btn.disabled = answered;

    if (answered) {
      if (opt.id === q.target.id) {
        btn.classList.add("is-correct");
      } else if (opt.id === quiz.selectedOptionId) {
        btn.classList.add("is-wrong");
      }
    }

    btn.addEventListener("click", () => {
      if (quiz.selectedOptionId !== null) return;
      quiz.selectedOptionId = opt.id;
      if (opt.id === q.target.id) {
        quiz.score += 1;
      } else {
        state.reviewSet.add(q.target.id);
        state.masteredSet.delete(q.target.id);
        saveState();
        sendSyncAction("setCardStatus", { itemId: q.target.id, status: "review" });
      }
      speakSingle(q.target.en, "quiz-prompt");
      renderQuizPanel();
    });

    optionsGrid.append(btn);
  });

  els.quizBox.append(header, promptCard, optionsGrid);

  if (answered) {
    const feedback = document.createElement("div");
    feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

    const msg = document.createElement("span");
    msg.textContent = isCorrect
      ? `정답이에요! (${q.target.en} = ${q.target.ko})`
      : `아쉬워요! 정답은 "${q.mode === "en-to-ko" ? q.target.ko : q.target.en}"예요. 복습할 카드에 담아 두었어요.`;

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent =
      quiz.index < quiz.questions.length - 1 ? "다음 문제" : "결과 보기";
    nextBtn.addEventListener("click", () => {
      if (quiz.index < quiz.questions.length - 1) {
        quiz.index += 1;
        quiz.selectedOptionId = null;
      } else {
        quiz.finished = true;
      }
      renderQuizPanel();
    });

    feedback.append(msg, nextBtn);
    els.quizBox.append(feedback);
  }
}

function renderAll() {
  renderHeaderAndNav();
  renderUnitBanner();
  renderModeTabs();
  renderFlashcards();
  renderListPanel();
  if (state.activeMode === "quiz") {
    renderQuizPanel();
  }
}

// Actions
function selectLesson(lessonId) {
  if (state.activeLessonId === lessonId) return;
  stopSpeech();
  state.activeLessonId = lessonId;
  state.filter = "all";
  state.quiz = null;
  resetCardOrderForLesson(false);
  saveState();
  renderAll();
}

function switchMode(mode) {
  if (state.activeMode === mode) return;
  stopSpeech();
  state.activeMode = mode;
  renderModeTabs();
  if (mode === "flashcards") {
    renderFlashcards();
  } else if (mode === "list") {
    renderListPanel();
  } else if (mode === "quiz") {
    renderQuizPanel();
  }
}

function flipFlashcard() {
  const cards = getOrderedCards();
  if (!cards.length) return;
  state.isFlipped = !state.isFlipped;
  els.flashcard.classList.toggle("is-flipped", state.isFlipped);
  els.flashcard.setAttribute("aria-pressed", String(state.isFlipped));
}

function moveCard(delta) {
  const cards = getOrderedCards();
  if (!cards.length) return;
  const nextIndex = state.cardIndex + delta;
  if (nextIndex < 0 || nextIndex >= cards.length) return;
  stopSpeech();
  state.cardIndex = nextIndex;
  state.isFlipped = false;
  renderFlashcards();
}

function toggleHomeworkCheck(lessonId, source = "직접 체크") {
  const currentlyChecked = isHomeworkChecked(lessonId);
  const nextChecked = !currentlyChecked;

  if (nextChecked) {
    state.homeworkChecks[lessonId] = {
      checked: true,
      checkedAt: new Date().toISOString(),
      by: source
    };
  } else {
    delete state.homeworkChecks[lessonId];
  }

  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  if (state.activeMode === "quiz") {
    renderHomeworkChecklistBoard();
  }

  sendSyncAction("toggleHomeworkCheck", {
    lessonId,
    checked: nextChecked,
    by: source
  });
}

function markCurrentCard(status) {
  const cards = getOrderedCards();
  const item = cards[state.cardIndex];
  if (!item) return;

  let nextStatus = "none";
  if (status === "mastered") {
    if (state.masteredSet.has(item.id)) {
      state.masteredSet.delete(item.id);
    } else {
      state.masteredSet.add(item.id);
      state.reviewSet.delete(item.id);
      nextStatus = "mastered";
    }
  } else if (status === "review") {
    if (state.reviewSet.has(item.id)) {
      state.reviewSet.delete(item.id);
    } else {
      state.reviewSet.add(item.id);
      state.masteredSet.delete(item.id);
      nextStatus = "review";
    }
  }

  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  renderFlashcards();
  renderListPanel();
  sendSyncAction("setCardStatus", { itemId: item.id, status: nextStatus });
}

function toggleMasteredFromList(itemId) {
  let nextStatus = "none";
  if (state.masteredSet.has(itemId)) {
    state.masteredSet.delete(itemId);
  } else {
    state.masteredSet.add(itemId);
    state.reviewSet.delete(itemId);
    nextStatus = "mastered";
  }
  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  renderFlashcards();
  renderListPanel();
  sendSyncAction("setCardStatus", { itemId, status: nextStatus });
}

// Sync Modal Logic
function setModalFeedback(message, tone = "info") {
  if (!message) {
    els.syncModalFeedback.hidden = true;
    els.syncModalFeedback.textContent = "";
    els.syncModalFeedback.classList.remove("is-success", "is-error", "is-info");
    return;
  }
  els.syncModalFeedback.hidden = false;
  els.syncModalFeedback.textContent = message;
  els.syncModalFeedback.classList.remove("is-success", "is-error", "is-info");
  els.syncModalFeedback.classList.add(`is-${tone}`);
}

function openSyncModal() {
  const activeUrl = getActiveSyncUrl();
  els.inputSyncUrl.value = activeUrl;
  els.btnCopySyncLink.hidden = !activeUrl;
  els.btnClearSync.hidden = !state.syncUrl;
  setModalFeedback("");
  els.syncModal.hidden = false;
  els.inputSyncUrl.focus();
}

function closeSyncModal() {
  els.syncModal.hidden = true;
}

async function handleSaveSyncUrl() {
  const candidate = els.inputSyncUrl.value.trim();
  if (!isValidSyncUrl(candidate)) {
    setModalFeedback(
      "https://script.google.com/macros/s/.../exec 형식의 올바른 웹 앱 URL을 입력해 주세요.",
      "error"
    );
    return;
  }

  els.btnSaveSync.disabled = true;
  setModalFeedback("Google 시트와 연결을 확인하고 있어요...", "info");

  try {
    let remote = await requestSyncGet(candidate);
    if (isRemoteStateEmpty(remote) && hasAnyLocalProgress()) {
      remote = await requestSyncPost(candidate, "syncMerge", {
        homeworkChecks: state.homeworkChecks,
        masteredIds: Array.from(state.masteredSet),
        reviewIds: Array.from(state.reviewSet),
        quizPassedUnits: Array.from(state.quizPassedSet)
      });
    }

    state.syncUrl = candidate;
    state.syncStatus = "synced";
    state.syncMessage = "";
    state.lastSyncedAt = new Date();
    saveState();
    applyRemoteState(remote);
    startPollingLoop();

    els.btnCopySyncLink.hidden = false;
    els.btnClearSync.hidden = false;
    setModalFeedback(
      "연결되었어요! 아래 '다른 기기 연결 링크 복사'로 가족에게 보내면 같은 화면을 볼 수 있습니다.",
      "success"
    );
  } catch {
    setModalFeedback(
      "연결에 실패했어요. 배포 권한이 '모든 사용자'로 되어 있는지 확인해 주세요.",
      "error"
    );
  } finally {
    els.btnSaveSync.disabled = false;
  }
}

async function handleCopySyncLink() {
  const syncUrl = getActiveSyncUrl();
  if (!syncUrl) return;
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set("sync", syncUrl);
  const textToCopy = shareUrl.toString();

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(textToCopy);
      setModalFeedback("연결 링크를 복사했어요! 가족 카톡방에 붙여넣기 하세요.", "success");
      return;
    }
  } catch {
    // Fall through to prompt fallback
  }

  window.prompt("아래 링크를 복사해서 가족 기기에서 열어 주세요:", textToCopy);
}

function handleClearSync() {
  state.syncUrl = "";
  state.syncStatus = "idle";
  state.syncMessage = "";
  state.lastSyncedAt = null;
  saveState();
  startPollingLoop();
  renderSyncBar();
  renderUnitBanner();
  els.inputSyncUrl.value = getActiveSyncUrl();
  els.btnCopySyncLink.hidden = !getActiveSyncUrl();
  els.btnClearSync.hidden = true;
  setModalFeedback("이 기기의 공유 연결을 해제했어요. (기록은 기기에 남아 있습니다)", "info");
}

// Event Listeners
els.btnRateSlow.addEventListener("click", () => {
  state.rate = 0.75;
  saveState();
  renderHeaderAndNav();
});

els.btnRateNormal.addEventListener("click", () => {
  state.rate = 1;
  saveState();
  renderHeaderAndNav();
});

els.btnSyncNow.addEventListener("click", () => {
  fetchRemoteState({ silent: false });
});

els.btnSyncSettings.addEventListener("click", openSyncModal);
els.btnCloseSyncModal.addEventListener("click", closeSyncModal);
els.btnSaveSync.addEventListener("click", handleSaveSyncUrl);
els.btnCopySyncLink.addEventListener("click", handleCopySyncLink);
els.btnClearSync.addEventListener("click", handleClearSync);

els.syncModal.addEventListener("click", (event) => {
  if (event.target === els.syncModal) {
    closeSyncModal();
  }
});

els.btnHomeworkCheck.addEventListener("click", () => {
  const lesson = getActiveLesson();
  toggleHomeworkCheck(lesson.id, "직접 체크");
});

els.btnResetUnit.addEventListener("click", () => {
  const lesson = getActiveLesson();
  const confirmed = window.confirm(
    `Lesson ${lesson.number} (${lesson.titleKo})의 숙제 체크와 외운 카드 기록을 초기화할까요?`
  );
  if (!confirmed) return;

  stopSpeech();
  const itemIds = lesson.items.map((item) => item.id);
  itemIds.forEach((id) => {
    state.masteredSet.delete(id);
    state.reviewSet.delete(id);
  });
  state.quizPassedSet.delete(lesson.id);
  delete state.homeworkChecks[lesson.id];
  state.quiz = null;
  resetCardOrderForLesson(false);
  saveState();
  renderAll();
  sendSyncAction("resetUnit", { lessonId: lesson.id, itemIds });
});

els.tabFlashcards.addEventListener("click", () => switchMode("flashcards"));
els.tabList.addEventListener("click", () => switchMode("list"));
els.tabQuiz.addEventListener("click", () => switchMode("quiz"));

els.filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    stopSpeech();
    state.filter = pill.dataset.filter;
    resetCardOrderForLesson(false);
    renderFlashcards();
  });
});

els.btnShuffle.addEventListener("click", () => {
  stopSpeech();
  resetCardOrderForLesson(true);
  renderFlashcards();
});

els.btnShowAllCards.addEventListener("click", () => {
  state.filter = "all";
  resetCardOrderForLesson(false);
  renderFlashcards();
});

els.flashcard.addEventListener("click", () => {
  flipFlashcard();
});

els.flashcard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    flipFlashcard();
  }
});

els.btnSpeakFront.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.en, "card-front");
});

els.btnSpeakBackWord.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.en, "card-back-word");
});

els.btnSpeakExample.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.exampleEn, "card-example");
});

els.btnPrevCard.addEventListener("click", () => moveCard(-1));
els.btnNextCard.addEventListener("click", () => moveCard(1));
els.btnMarkReview.addEventListener("click", () => markCurrentCard("review"));
els.btnMarkMastered.addEventListener("click", () => markCurrentCard("mastered"));

els.btnAutoplay.addEventListener("click", () => {
  if (state.isAutoplaying) {
    stopSpeech();
  } else {
    startAutoplay();
  }
});

els.toggleRepeat.addEventListener("change", () => {
  state.repeatTwice = els.toggleRepeat.checked;
  saveState();
});

document.addEventListener("keydown", (event) => {
  if (!els.syncModal.hidden) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeSyncModal();
    }
    return;
  }

  if (state.activeMode !== "flashcards") return;
  const tag = event.target && event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (event.target && event.target.closest("button")) return;

  if (event.key === " " || event.code === "Space") {
    if (document.activeElement !== els.flashcard) {
      event.preventDefault();
      flipFlashcard();
    }
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveCard(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveCard(1);
  } else if (event.key === "s" || event.key === "S") {
    const item = getOrderedCards()[state.cardIndex];
    if (item) {
      event.preventDefault();
      speakSingle(item.en, state.isFlipped ? "card-back-word" : "card-front");
    }
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && getActiveSyncUrl()) {
    fetchRemoteState({ silent: true });
  }
});

window.addEventListener("focus", () => {
  if (getActiveSyncUrl()) {
    fetchRemoteState({ silent: true });
  }
});

// Initialize
resetCardOrderForLesson(false);
renderAll();

if (getActiveSyncUrl()) {
  fetchRemoteState({ mergeIfRemoteEmpty: true, silent: false });
  startPollingLoop();
}
