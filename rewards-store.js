export const REWARD_POINTS = {
  HOMEWORK_PASS: 5,
  MINI_PASS: 10,
  MAJOR_PASS: 30,
  PERFECT_BONUS: 10,
  LEVEL_COMPLETE_BONUS: 50,
  OTHER_LEVEL_COMPLETE_BONUS: 30
};

export const DEFAULT_REWARD_CATALOG = [
  { id: "item-snack", emoji: "🍦", title: "원하는 간식 1개", cost: 20, order: 1, active: true },
  { id: "item-screen", emoji: "🎮", title: "자유시간 30분 추가", cost: 30, order: 2, active: true },
  { id: "item-book", emoji: "📚", title: "사고 싶은 책·문구 1개", cost: 60, order: 3, active: true },
  { id: "item-dinner", emoji: "🍕", title: "주말 외식·배달 메뉴 고르기", cost: 100, order: 4, active: true },
  { id: "item-wish", emoji: "🎁", title: "특별 소원권 (부모님과 약속)", cost: 150, order: 5, active: true }
];

const EMOJI_PRESETS = ["🎁", "🍦", "🎮", "📚", "🍕", "🎬", "🧸", "🍰", "🎡"];

export function getRewardChildKey(student) {
  return student && String(student.id || "").startsWith("chana") ? "chana" : "yuha";
}

export function getRewardChildName(student) {
  return getRewardChildKey(student) === "chana" ? "찬하" : "유하";
}

export function getRewardFirebaseNamespace(student) {
  return getRewardChildKey(student) === "chana" ? "chana_eng3_s1/rewards" : "eng5_s1/rewards";
}

export function sanitizeRewardsKey(raw) {
  return String(raw || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "_");
}

function normalizeDbUrl(rawUrl) {
  let trimmed = String(rawUrl || "").trim();
  if (!trimmed) return "";
  trimmed = trimmed.replace(/\/+$/, "");
  trimmed = trimmed.replace(/\/eng5_s1\.json$/i, "");
  trimmed = trimmed.replace(/\.json$/i, "");
  return trimmed.replace(/\/+$/, "");
}

function clampInt(val, min, max, fallback = 0) {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function formatShortTime(iso) {
  if (!iso) return "";
  const d = iso instanceof Date ? iso : new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${mm}/${dd} ${hh}:${min}`;
}

function cloneJson(obj) {
  return obj && typeof obj === "object" ? JSON.parse(JSON.stringify(obj)) : {};
}

function setAtPath(obj, segments, value) {
  if (segments.length === 0) {
    return value && typeof value === "object" ? value : {};
  }
  const [head, ...rest] = segments;
  if (rest.length === 0) {
    if (value === null || value === undefined) {
      delete obj[head];
    } else {
      obj[head] = value;
    }
    return obj;
  }
  if (!obj[head] || typeof obj[head] !== "object") {
    if (value === null || value === undefined) return obj;
    obj[head] = {};
  }
  setAtPath(obj[head], rest, value);
  if (Object.keys(obj[head]).length === 0 && (value === null || value === undefined)) {
    delete obj[head];
  }
  return obj;
}

export const SHARED_CATALOG_NAMESPACE = "eng5_s1/rewards";
export const SHARED_CATALOG_STORAGE_KEY = "yuhachana_shared_reward_catalog_v1";

export function createEmptyRewardsTree() {
  return {
    catalog: {},
    ledger: {},
    requests: {},
    catalogInitialized: false,
    updatedAt: null
  };
}

export function sanitizeCatalogMap(rawCatalog) {
  const catalog = {};
  if (!rawCatalog || typeof rawCatalog !== "object") return catalog;
  Object.entries(rawCatalog).forEach(([key, item]) => {
    if (!item || typeof item !== "object") return;
    const safeKey = sanitizeRewardsKey(item.id || key);
    if (!safeKey) return;
    const title = String(item.title || "").trim().slice(0, 60);
    if (!title) return;
    const cost = clampInt(item.cost, 1, 9999, 10);
    const order = clampInt(item.order, 0, 9999, 99);
    const emoji = String(item.emoji || "🎁").trim().slice(0, 8) || "🎁";
    catalog[safeKey] = {
      id: safeKey,
      emoji,
      title,
      cost,
      order,
      active: item.active !== false
    };
  });
  return catalog;
}

export function sanitizeRewardsTree(raw) {
  const tree = createEmptyRewardsTree();
  if (!raw || typeof raw !== "object") return tree;

  tree.catalog = sanitizeCatalogMap(raw.catalog);

  if (raw.ledger && typeof raw.ledger === "object") {
    Object.entries(raw.ledger).forEach(([key, entry]) => {
      if (!entry || typeof entry !== "object") return;
      const safeKey = sanitizeRewardsKey(entry.id || key);
      if (!safeKey) return;
      const amount = Math.round(Number(entry.amount));
      if (!Number.isFinite(amount) || amount === 0) return;
      tree.ledger[safeKey] = {
        id: safeKey,
        amount: Math.max(-9999, Math.min(9999, amount)),
        kind: typeof entry.kind === "string" ? entry.kind : "exam",
        reason: String(entry.reason || "별 적립").trim().slice(0, 120),
        subjectKind: typeof entry.subjectKind === "string" ? entry.subjectKind : "",
        courseId: typeof entry.courseId === "string" ? entry.courseId : "",
        examId: typeof entry.examId === "string" ? entry.examId : "",
        createdAt: typeof entry.createdAt === "string" ? entry.createdAt : null
      };
    });
  }

  if (raw.requests && typeof raw.requests === "object") {
    Object.entries(raw.requests).forEach(([key, req]) => {
      if (!req || typeof req !== "object") return;
      const safeKey = sanitizeRewardsKey(req.id || key);
      if (!safeKey) return;
      const cost = clampInt(req.cost, 1, 9999, 1);
      const status =
        req.status === "fulfilled" || req.status === "cancelled" ? req.status : "pending";
      tree.requests[safeKey] = {
        id: safeKey,
        itemId: typeof req.itemId === "string" ? req.itemId : "",
        emoji: String(req.emoji || "🎁").trim().slice(0, 8) || "🎁",
        title: String(req.title || "보상").trim().slice(0, 60),
        cost,
        status,
        requestedAt: typeof req.requestedAt === "string" ? req.requestedAt : null,
        fulfilledAt: typeof req.fulfilledAt === "string" ? req.fulfilledAt : null,
        cancelledAt: typeof req.cancelledAt === "string" ? req.cancelledAt : null
      };
    });
  }

  tree.catalogInitialized = Boolean(raw.catalogInitialized);
  tree.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : null;
  return tree;
}

export function applyCatalogStreamEvent(currentCatalog, eventType, path, data) {
  const baseSegments = String(path || "/")
    .split("/")
    .filter(Boolean);

  let nextRaw;
  if (eventType === "put") {
    if (baseSegments.length === 0) {
      nextRaw = data && typeof data === "object" ? cloneJson(data) : {};
    } else {
      nextRaw = cloneJson(currentCatalog);
      setAtPath(nextRaw, baseSegments, data);
    }
  } else if (eventType === "patch") {
    nextRaw = cloneJson(currentCatalog);
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([key, val]) => {
        const keySegments = String(key)
          .split("/")
          .filter(Boolean);
        setAtPath(nextRaw, baseSegments.concat(keySegments), val);
      });
    }
  } else {
    nextRaw = cloneJson(currentCatalog);
  }

  return sanitizeCatalogMap(nextRaw);
}

export function applyRewardsStreamEvent(currentRaw, eventType, path, data) {
  const baseSegments = String(path || "/")
    .split("/")
    .filter(Boolean);

  let nextRaw;
  if (eventType === "put") {
    if (baseSegments.length === 0) {
      nextRaw = data && typeof data === "object" ? cloneJson(data) : {};
    } else {
      nextRaw = cloneJson(currentRaw);
      setAtPath(nextRaw, baseSegments, data);
    }
  } else if (eventType === "patch") {
    nextRaw = cloneJson(currentRaw);
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([key, val]) => {
        const keySegments = String(key)
          .split("/")
          .filter(Boolean);
        setAtPath(nextRaw, baseSegments.concat(keySegments), val);
      });
    }
  } else {
    nextRaw = cloneJson(currentRaw);
  }

  return sanitizeRewardsTree(nextRaw);
}

export function getEffectiveCatalog(tree) {
  const safeTree = tree || createEmptyRewardsTree();
  const entries = Object.values(safeTree.catalog || {});
  if (!safeTree.catalogInitialized && entries.length === 0) {
    return DEFAULT_REWARD_CATALOG.map((item) => ({ ...item }));
  }
  return entries
    .filter((item) => item && item.active !== false)
    .sort((a, b) => a.order - b.order || a.cost - b.cost);
}

export function computeRewardStats(tree) {
  const safeTree = tree || createEmptyRewardsTree();
  let totalEarned = 0;
  let totalManualDeduct = 0;

  Object.values(safeTree.ledger || {}).forEach((entry) => {
    if (!entry) return;
    if (entry.amount > 0) {
      totalEarned += entry.amount;
    } else if (entry.amount < 0) {
      totalManualDeduct += Math.abs(entry.amount);
    }
  });

  let pendingCount = 0;
  let pendingCost = 0;
  let fulfilledCount = 0;
  let totalSpent = 0;

  Object.values(safeTree.requests || {}).forEach((req) => {
    if (!req) return;
    if (req.status === "pending") {
      pendingCount += 1;
      pendingCost += req.cost;
      totalSpent += req.cost;
    } else if (req.status === "fulfilled") {
      fulfilledCount += 1;
      totalSpent += req.cost;
    }
  });

  const balance = Math.max(0, totalEarned - totalManualDeduct - totalSpent);
  return {
    balance,
    totalEarned,
    totalManualDeduct,
    totalSpent,
    pendingCount,
    pendingCost,
    fulfilledCount
  };
}

export function buildExamPassAwardEntries(
  tree,
  {
    subjectKind = "english",
    subjectName = "영어",
    courseId = "level-1",
    courseBadge = "Level 1",
    examId = "final-exam",
    examTitle = "종합 시험",
    examKind = "comprehensive",
    pct = 0,
    isFirstAttempt = true,
    isLevelCompleted = false,
    alreadyPassedBefore = false,
    wasCourseAlreadyPassed = false,
    nowIso = new Date().toISOString()
  } = {}
) {
  const ledger = (tree && tree.ledger) || {};
  const entriesToAdd = {};
  const breakdown = [];
  let totalAdded = 0;

  const passKey = sanitizeRewardsKey(`earn__${subjectKind}__${courseId}__${examId}__pass`);
  const perfectKey = sanitizeRewardsKey(`earn__${subjectKind}__${courseId}__${examId}__perfect`);
  const levelKey = sanitizeRewardsKey(`earn__${subjectKind}__${courseId}__level_complete`);

  const alreadyAwarded =
    Boolean(ledger[passKey]) ||
    Boolean(ledger[perfectKey]) ||
    Boolean(alreadyPassedBefore);

  if (alreadyAwarded) {
    return {
      entriesToAdd: {},
      breakdown: [],
      totalAdded: 0,
      alreadyAwarded: true
    };
  }

  const passAmount = examKind === "mini" ? REWARD_POINTS.MINI_PASS : REWARD_POINTS.MAJOR_PASS;
  const passReason = `${subjectName} ${courseBadge} · ${examTitle} 통과`;
  entriesToAdd[passKey] = {
    id: passKey,
    amount: passAmount,
    kind: examKind === "mini" ? "mini-pass" : "major-pass",
    reason: passReason,
    subjectKind,
    courseId,
    examId,
    createdAt: nowIso
  };
  breakdown.push({
    label: examKind === "mini" ? "쪽지시험 통과" : `${examTitle} 통과`,
    amount: passAmount
  });
  totalAdded += passAmount;

  if (Number(pct) === 100 && isFirstAttempt === true && !ledger[perfectKey]) {
    const reason = `${subjectName} ${courseBadge} · ${examTitle} 첫 응시 100점 보너스`;
    entriesToAdd[perfectKey] = {
      id: perfectKey,
      amount: REWARD_POINTS.PERFECT_BONUS,
      kind: "perfect-bonus",
      reason,
      subjectKind,
      courseId,
      examId,
      createdAt: nowIso
    };
    breakdown.push({
      label: "첫 응시 100점 보너스",
      amount: REWARD_POINTS.PERFECT_BONUS
    });
    totalAdded += REWARD_POINTS.PERFECT_BONUS;
  }

  const levelBonusAmount =
    subjectKind === "english"
      ? REWARD_POINTS.LEVEL_COMPLETE_BONUS
      : REWARD_POINTS.OTHER_LEVEL_COMPLETE_BONUS;
  if (isLevelCompleted === true && !wasCourseAlreadyPassed && !ledger[levelKey] && levelBonusAmount > 0) {
    const reason = `${subjectName} ${courseBadge} 레벨 완성 보너스`;
    entriesToAdd[levelKey] = {
      id: levelKey,
      amount: levelBonusAmount,
      kind: "level-complete",
      reason,
      subjectKind,
      courseId,
      examId: "",
      createdAt: nowIso
    };
    breakdown.push({
      label: "레벨 완성 보너스",
      amount: levelBonusAmount
    });
    totalAdded += levelBonusAmount;
  }

  return {
    entriesToAdd,
    breakdown,
    totalAdded,
    alreadyAwarded: false
  };
}

export function buildHomeworkPassAwardEntries(
  tree,
  {
    subjectKind = "english",
    subjectName = "영어",
    courseId = "level-1",
    courseBadge = "Level 1",
    lessonId = "lesson-1",
    unitLabel = "1단원",
    alreadyPassedBefore = false,
    nowIso = new Date().toISOString()
  } = {}
) {
  const ledger = (tree && tree.ledger) || {};
  const hwKey = sanitizeRewardsKey(`earn__${subjectKind}__${courseId}__${lessonId}__homework`);
  const alreadyAwarded = Boolean(ledger[hwKey]) || Boolean(alreadyPassedBefore);

  if (alreadyAwarded) {
    return {
      entriesToAdd: {},
      breakdown: [],
      totalAdded: 0,
      alreadyAwarded: true
    };
  }

  const amount = REWARD_POINTS.HOMEWORK_PASS;
  const reason = `${subjectName} ${courseBadge} · ${unitLabel} 숙제 완료`;
  const entriesToAdd = {
    [hwKey]: {
      id: hwKey,
      amount,
      kind: "homework-pass",
      reason,
      subjectKind,
      courseId,
      examId: lessonId,
      createdAt: nowIso
    }
  };

  return {
    entriesToAdd,
    breakdown: [
      {
        label: "숙제 완료",
        amount
      }
    ],
    totalAdded: amount,
    alreadyAwarded: false
  };
}

function getStorageKey(childKey) {
  return `yuhachana_rewards_${childKey}_v1`;
}

function loadLocalRewards(childKey) {
  try {
    const raw = window.localStorage.getItem(getStorageKey(childKey));
    if (!raw) return createEmptyRewardsTree();
    return sanitizeRewardsTree(JSON.parse(raw));
  } catch {
    return createEmptyRewardsTree();
  }
}

function loadLocalSharedCatalog() {
  try {
    const raw = window.localStorage.getItem(SHARED_CATALOG_STORAGE_KEY);
    if (!raw) return { catalog: {}, catalogInitialized: false, updatedAt: null };
    const parsed = JSON.parse(raw);
    const catalog = sanitizeCatalogMap(parsed && parsed.catalog);
    return {
      catalog,
      catalogInitialized: Boolean(parsed && parsed.catalogInitialized) || Object.keys(catalog).length > 0,
      updatedAt: parsed && typeof parsed.updatedAt === "string" ? parsed.updatedAt : null
    };
  } catch {
    return { catalog: {}, catalogInitialized: false, updatedAt: null };
  }
}

function saveLocalSharedCatalog(shared) {
  try {
    window.localStorage.setItem(
      SHARED_CATALOG_STORAGE_KEY,
      JSON.stringify({
        catalog: sanitizeCatalogMap(shared && shared.catalog),
        catalogInitialized: Boolean(shared && shared.catalogInitialized),
        updatedAt: shared && typeof shared.updatedAt === "string" ? shared.updatedAt : null
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function saveLocalRewards(childKey, tree) {
  try {
    window.localStorage.setItem(getStorageKey(childKey), JSON.stringify(tree));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLocalChildRewardSummary(targetChildKey) {
  const key = targetChildKey === "chana" ? "chana" : "yuha";
  const localTree = loadLocalRewards(key);
  return {
    childKey: key,
    ...computeRewardStats(localTree)
  };
}

export async function fetchChildRewardSummary({ childKey: targetChildKey, dbUrl } = {}) {
  const key = targetChildKey === "chana" ? "chana" : "yuha";
  const base = normalizeDbUrl(dbUrl);
  if (!base) {
    return getLocalChildRewardSummary(key);
  }
  const ns = key === "chana" ? "chana_eng3_s1/rewards" : "eng5_s1/rewards";
  const response = await fetch(`${base}/${ns}.json`, {
    method: "GET",
    cache: "no-store"
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const raw = await response.json();
  const remoteTree = sanitizeRewardsTree(raw);
  return {
    childKey: key,
    ...computeRewardStats(remoteTree)
  };
}

export function createRewardsController({
  password = "3031",
  getActiveStudent,
  getActiveSyncUrl,
  getSharedCatalogSyncUrl,
  onUpdate,
  onClose
} = {}) {
  let childKey = "yuha";
  let childName = "유하";
  let activeNamespace = "eng5_s1/rewards";
  let connectedUrl = "";
  let connectedCatalogUrl = "";
  let tree = createEmptyRewardsTree();
  let sharedCatalog = { catalog: {}, catalogInitialized: false, updatedAt: null };
  let eventSource = null;
  let catalogEventSource = null;
  let writeQueue = Promise.resolve();
  let catalogWriteQueue = Promise.resolve();
  let inFlightMutations = 0;
  let catalogInFlightMutations = 0;
  let mutationSeq = 0;
  let catalogMutationSeq = 0;
  let modalOpen = false;
  let activeTab = "shop";
  let parentUnlocked = false;
  let focusCatalogOnUnlock = false;
  let noticeText = "";
  let noticeType = "info";
  let noticeTimer = null;
  let modalEls = null;
  let boundEvents = false;
  let addDraft = { emoji: "🎁", title: "", cost: "20" };

  function getEndpoint(dbUrl) {
    const base = normalizeDbUrl(dbUrl);
    if (!base) return "";
    return `${base}/${activeNamespace}.json`;
  }

  function getSharedCatalogBaseUrl() {
    const rawUrl =
      typeof getSharedCatalogSyncUrl === "function"
        ? getSharedCatalogSyncUrl()
        : typeof getActiveSyncUrl === "function"
        ? getActiveSyncUrl()
        : "";
    const base = normalizeDbUrl(rawUrl);
    if (!base) return "";
    return `${base}/${SHARED_CATALOG_NAMESPACE}`;
  }

  function isUsingUnifiedEndpoint(dbUrl) {
    const sharedBase = getSharedCatalogBaseUrl();
    const walletEndpoint = getEndpoint(dbUrl);
    return Boolean(sharedBase && walletEndpoint && walletEndpoint === `${sharedBase}.json`);
  }

  function syncCatalogIntoTree() {
    tree.catalog = sanitizeCatalogMap(sharedCatalog.catalog);
    tree.catalogInitialized = Boolean(sharedCatalog.catalogInitialized);
  }

  function notifyUpdate() {
    if (typeof onUpdate === "function") {
      onUpdate(getSummary());
    }
    if (modalOpen) {
      renderModal();
    }
  }

  function showNotice(text, type = "info") {
    noticeText = text;
    noticeType = type;
    if (noticeTimer) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    if (modalOpen) {
      renderModal();
    }
    if (text) {
      noticeTimer = window.setTimeout(() => {
        noticeText = "";
        if (modalOpen) renderModal();
      }, 4000);
    }
  }

  function closeStream() {
    if (eventSource) {
      eventSource.close();
      eventSource = null;
    }
    connectedUrl = "";
  }

  function closeCatalogStream() {
    if (catalogEventSource) {
      catalogEventSource.close();
      catalogEventSource = null;
    }
    connectedCatalogUrl = "";
  }

  function closeAllStreams() {
    closeStream();
    closeCatalogStream();
  }

  async function requestGet(dbUrl) {
    const endpoint = getEndpoint(dbUrl);
    if (!endpoint) return null;
    const response = await fetch(endpoint, {
      method: "GET",
      cache: "no-store"
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const raw = await response.json();
    return sanitizeRewardsTree(raw);
  }

  async function requestGetSharedCatalog() {
    const sharedBase = getSharedCatalogBaseUrl();
    if (!sharedBase) return null;
    const [catRes, initRes] = await Promise.all([
      fetch(`${sharedBase}/catalog.json`, { method: "GET", cache: "no-store" }),
      fetch(`${sharedBase}/catalogInitialized.json`, { method: "GET", cache: "no-store" })
    ]);
    if (!catRes.ok) {
      throw new Error(`HTTP ${catRes.status}`);
    }
    const rawCat = await catRes.json();
    const rawInit = initRes.ok ? await initRes.json() : false;
    const catalog = sanitizeCatalogMap(rawCat);
    return {
      catalog,
      catalogInitialized: Boolean(rawInit) || Object.keys(catalog).length > 0,
      updatedAt: new Date().toISOString()
    };
  }

  async function requestPatch(endpoint, patchObj) {
    if (!endpoint) return null;
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(patchObj)
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  function sendPatch(patchObj) {
    const dbUrl = typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "";
    if (!dbUrl || !patchObj || Object.keys(patchObj).length === 0) {
      return Promise.resolve(false);
    }
    mutationSeq += 1;
    inFlightMutations += 1;
    const payload = {
      ...patchObj,
      updatedAt: new Date().toISOString()
    };

    const targetChildKey = childKey;
    const targetNamespace = activeNamespace;
    const endpoint = getEndpoint(dbUrl);

    writeQueue = writeQueue
      .catch(() => {})
      .then(async () => {
        try {
          if (targetNamespace !== activeNamespace) {
            return false;
          }
          await requestPatch(endpoint, payload);
          return true;
        } catch (err) {
          if (modalOpen && /HTTP (401|403)/.test(String(err && err.message))) {
            showNotice("Firebase 규칙 권한을 확인해 주세요. (이 기기에는 저장됨)", "error");
          }
          return false;
        } finally {
          if (targetChildKey === childKey) {
            inFlightMutations = Math.max(0, inFlightMutations - 1);
          }
        }
      });

    return writeQueue;
  }

  function sendSharedCatalogPatch(patchObj) {
    const sharedBase = getSharedCatalogBaseUrl();
    if (!sharedBase || !patchObj || Object.keys(patchObj).length === 0) {
      return Promise.resolve(false);
    }
    catalogMutationSeq += 1;
    catalogInFlightMutations += 1;
    const payload = {
      ...patchObj,
      updatedAt: new Date().toISOString()
    };
    const endpoint = `${sharedBase}.json`;

    catalogWriteQueue = catalogWriteQueue
      .catch(() => {})
      .then(async () => {
        try {
          await requestPatch(endpoint, payload);
          return true;
        } catch (err) {
          if (modalOpen && /HTTP (401|403)/.test(String(err && err.message))) {
            showNotice("공통 상품 저장 권한을 확인해 주세요. (이 기기에는 저장됨)", "error");
          }
          return false;
        } finally {
          catalogInFlightMutations = Math.max(0, catalogInFlightMutations - 1);
        }
      });

    return catalogWriteQueue;
  }

  function connectStream() {
    const dbUrl = typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "";
    if (!dbUrl || typeof window.EventSource !== "function") {
      closeStream();
      return;
    }
    const endpoint = getEndpoint(dbUrl);
    if (eventSource && connectedUrl === endpoint) {
      return;
    }
    closeStream();
    connectedUrl = endpoint;
    const unified = isUsingUnifiedEndpoint(dbUrl);
    const es = new window.EventSource(endpoint);
    eventSource = es;

    const handleData = (eventType, rawData) => {
      if (eventSource !== es) return;
      try {
        const parsed = JSON.parse(rawData);
        const path = parsed && typeof parsed.path === "string" ? parsed.path : "/";
        const data = parsed ? parsed.data : null;
        if (inFlightMutations > 0) return;
        const nextTree = applyRewardsStreamEvent(tree, eventType, path, data);
        if (unified) {
          if (catalogInFlightMutations === 0) {
            sharedCatalog = {
              catalog: nextTree.catalog,
              catalogInitialized: nextTree.catalogInitialized,
              updatedAt: nextTree.updatedAt
            };
            saveLocalSharedCatalog(sharedCatalog);
          }
          tree = nextTree;
          syncCatalogIntoTree();
        } else {
          tree.ledger = nextTree.ledger;
          tree.requests = nextTree.requests;
          tree.updatedAt = nextTree.updatedAt;
          syncCatalogIntoTree();
        }
        saveLocalRewards(childKey, tree);
        notifyUpdate();
      } catch {
        // Ignore malformed SSE payload
      }
    };

    es.addEventListener("put", (e) => handleData("put", e.data));
    es.addEventListener("patch", (e) => handleData("patch", e.data));
    es.onerror = () => {
      if (eventSource !== es) return;
      if (es.readyState === window.EventSource.CLOSED) {
        closeStream();
      }
    };
  }

  function connectCatalogStream() {
    const dbUrl = typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "";
    const sharedBase = getSharedCatalogBaseUrl();
    if (
      !sharedBase ||
      typeof window.EventSource !== "function" ||
      isUsingUnifiedEndpoint(dbUrl)
    ) {
      closeCatalogStream();
      return;
    }
    const endpoint = `${sharedBase}/catalog.json`;
    if (catalogEventSource && connectedCatalogUrl === endpoint) {
      return;
    }
    closeCatalogStream();
    connectedCatalogUrl = endpoint;
    const es = new window.EventSource(endpoint);
    catalogEventSource = es;

    const handleData = (eventType, rawData) => {
      if (catalogEventSource !== es) return;
      try {
        const parsed = JSON.parse(rawData);
        const path = parsed && typeof parsed.path === "string" ? parsed.path : "/";
        const data = parsed ? parsed.data : null;
        if (catalogInFlightMutations > 0) return;
        const nextCatalog = applyCatalogStreamEvent(sharedCatalog.catalog, eventType, path, data);
        sharedCatalog = {
          catalog: nextCatalog,
          catalogInitialized:
            sharedCatalog.catalogInitialized || Object.keys(nextCatalog).length > 0,
          updatedAt: new Date().toISOString()
        };
        saveLocalSharedCatalog(sharedCatalog);
        syncCatalogIntoTree();
        notifyUpdate();
      } catch {
        // Ignore malformed SSE payload
      }
    };

    es.addEventListener("put", (e) => handleData("put", e.data));
    es.addEventListener("patch", (e) => handleData("patch", e.data));
    es.onerror = () => {
      if (catalogEventSource !== es) return;
      if (es.readyState === window.EventSource.CLOSED) {
        closeCatalogStream();
      }
    };
  }

  async function refresh({ silent = true } = {}) {
    const dbUrl = typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "";
    const sharedBase = getSharedCatalogBaseUrl();
    if (!dbUrl && !sharedBase) return false;

    const unified = isUsingUnifiedEndpoint(dbUrl);
    const seqBefore = mutationSeq;
    const catSeqBefore = catalogMutationSeq;
    const expectedChild = childKey;

    const tasks = [];
    let walletOk = false;

    if (dbUrl && inFlightMutations === 0) {
      tasks.push(
        requestGet(dbUrl).then((remote) => {
          if (seqBefore !== mutationSeq || inFlightMutations > 0 || expectedChild !== childKey) {
            return;
          }
          if (remote) {
            if (unified) {
              if (catSeqBefore === catalogMutationSeq && catalogInFlightMutations === 0) {
                sharedCatalog = {
                  catalog: remote.catalog,
                  catalogInitialized: remote.catalogInitialized,
                  updatedAt: remote.updatedAt
                };
                saveLocalSharedCatalog(sharedCatalog);
              }
              tree = remote;
              syncCatalogIntoTree();
            } else {
              tree.ledger = remote.ledger;
              tree.requests = remote.requests;
              tree.updatedAt = remote.updatedAt;
              syncCatalogIntoTree();
            }
            saveLocalRewards(childKey, tree);
            walletOk = true;
          }
        })
      );
    }

    if (!unified && sharedBase && catalogInFlightMutations === 0) {
      tasks.push(
        requestGetSharedCatalog().then((remoteCat) => {
          if (catSeqBefore !== catalogMutationSeq || catalogInFlightMutations > 0) {
            return;
          }
          if (remoteCat) {
            sharedCatalog = remoteCat;
            saveLocalSharedCatalog(sharedCatalog);
            syncCatalogIntoTree();
            walletOk = true;
          }
        })
      );
    }

    if (tasks.length === 0) return false;

    try {
      await Promise.all(tasks);
      if (walletOk) {
        notifyUpdate();
      }
      return true;
    } catch {
      if (!silent) {
        showNotice("별 포인트 동기화에 실패했어요. 잠시 후 다시 시도해 주세요.", "error");
      }
      return false;
    }
  }

  function setStudent(student, { connect = true } = {}) {
    const targetStudent =
      student || (typeof getActiveStudent === "function" ? getActiveStudent() : null);
    const nextKey = getRewardChildKey(targetStudent);
    const nextName = getRewardChildName(targetStudent);
    const nextNs = getRewardFirebaseNamespace(targetStudent);
    const dbUrl = typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "";
    const changedChild = nextKey !== childKey || nextNs !== activeNamespace;

    childKey = nextKey;
    childName = nextName;
    activeNamespace = nextNs;

    if (
      !sharedCatalog.catalogInitialized &&
      Object.keys(sharedCatalog.catalog || {}).length === 0
    ) {
      sharedCatalog = loadLocalSharedCatalog();
    }

    if (changedChild) {
      closeAllStreams();
      inFlightMutations = 0;
      mutationSeq += 1;
      parentUnlocked = false;
      noticeText = "";
      tree = loadLocalRewards(childKey);
    } else if (Object.keys(tree.ledger).length === 0 && Object.keys(tree.requests).length === 0) {
      tree = loadLocalRewards(childKey);
    }

    syncCatalogIntoTree();
    notifyUpdate();

    if (connect && (dbUrl || getSharedCatalogBaseUrl())) {
      const expectedEndpoint = getEndpoint(dbUrl);
      const sharedBase = getSharedCatalogBaseUrl();
      const expectedCatEndpoint =
        sharedBase && !isUsingUnifiedEndpoint(dbUrl) ? `${sharedBase}/catalog.json` : "";
      if (
        changedChild ||
        connectedUrl !== expectedEndpoint ||
        connectedCatalogUrl !== expectedCatEndpoint
      ) {
        refresh({ silent: true }).then(() => {
          connectStream();
          connectCatalogStream();
        });
      }
    } else if (!connect || (!dbUrl && !getSharedCatalogBaseUrl())) {
      closeAllStreams();
    }
  }

  function getSummary() {
    return {
      childKey,
      childName,
      ...computeRewardStats(tree)
    };
  }

  function hasExamReward({ subjectKind = "english", courseId = "", examId = "" } = {}) {
    if (!examId) return false;
    const ledger = (tree && tree.ledger) || {};
    const passKey = sanitizeRewardsKey(`earn__${subjectKind}__${courseId}__${examId}__pass`);
    const perfectKey = sanitizeRewardsKey(`earn__${subjectKind}__${courseId}__${examId}__perfect`);
    return Boolean(ledger[passKey] || ledger[perfectKey]);
  }

  function awardForExamPass(params) {
    const nowIso = new Date().toISOString();
    const res = buildExamPassAwardEntries(tree, { ...params, nowIso });
    const patch = {};
    Object.entries(res.entriesToAdd).forEach(([key, entry]) => {
      tree.ledger[key] = entry;
      patch[`ledger/${key}`] = entry;
    });
    if (res.totalAdded > 0) {
      tree.updatedAt = nowIso;
      saveLocalRewards(childKey, tree);
      notifyUpdate();
      sendPatch(patch);
    }
    const stats = computeRewardStats(tree);
    return {
      totalAdded: res.totalAdded,
      breakdown: res.breakdown,
      alreadyAwarded: res.alreadyAwarded,
      newBalance: stats.balance
    };
  }

  function awardForHomeworkPass(params) {
    const nowIso = new Date().toISOString();
    const res = buildHomeworkPassAwardEntries(tree, { ...params, nowIso });
    const patch = {};
    Object.entries(res.entriesToAdd).forEach(([key, entry]) => {
      tree.ledger[key] = entry;
      patch[`ledger/${key}`] = entry;
    });
    if (res.totalAdded > 0) {
      tree.updatedAt = nowIso;
      saveLocalRewards(childKey, tree);
      notifyUpdate();
      sendPatch(patch);
    }
    const stats = computeRewardStats(tree);
    return {
      totalAdded: res.totalAdded,
      breakdown: res.breakdown,
      alreadyAwarded: res.alreadyAwarded,
      newBalance: stats.balance
    };
  }

  function seedCatalogIfNeeded(patch) {
    if (sharedCatalog.catalogInitialized) return;
    sharedCatalog.catalogInitialized = true;
    patch.catalogInitialized = true;
    if (Object.keys(sharedCatalog.catalog).length === 0) {
      DEFAULT_REWARD_CATALOG.forEach((item) => {
        sharedCatalog.catalog[item.id] = { ...item };
        patch[`catalog/${item.id}`] = { ...item };
      });
    }
    syncCatalogIntoTree();
  }

  function handleRequestReward(item) {
    const stats = computeRewardStats(tree);
    if (stats.balance < item.cost) {
      showNotice(`별이 ${item.cost - stats.balance}개 더 필요해요.`, "error");
      return;
    }
    const ok = window.confirm(
      `${item.emoji} "${item.title}" 보상을 ⭐ ${item.cost}별로 신청할까요?\n(신청 즉시 별 ${item.cost}개가 예약되며, 부모님이 확인 후 지급해 주세요.)`
    );
    if (!ok) return;

    const nowIso = new Date().toISOString();
    const reqId = `req-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const reqEntry = {
      id: reqId,
      itemId: item.id,
      emoji: item.emoji,
      title: item.title,
      cost: item.cost,
      status: "pending",
      requestedAt: nowIso,
      fulfilledAt: null,
      cancelledAt: null
    };
    tree.requests[reqId] = reqEntry;
    tree.updatedAt = nowIso;
    saveLocalRewards(childKey, tree);
    showNotice(`"${item.title}" 보상을 신청했어요! 부모님께 알려드려요 🎉`, "success");
    notifyUpdate();
    sendPatch({ [`requests/${reqId}`]: reqEntry });
  }

  function handleCancelRequest(req, byParent = false) {
    if (!req || req.status !== "pending") return;
    const msg = byParent
      ? `"${req.title}" 신청을 취소하고 ⭐ ${req.cost}별을 ${childName}에게 돌려줄까요?`
      : `"${req.title}" 신청을 취소하고 ⭐ ${req.cost}별을 되돌릴까요?`;
    if (!window.confirm(msg)) return;
    const nowIso = new Date().toISOString();
    req.status = "cancelled";
    req.cancelledAt = nowIso;
    tree.updatedAt = nowIso;
    saveLocalRewards(childKey, tree);
    showNotice(`"${req.title}" 신청이 취소되어 ⭐ ${req.cost}별이 돌아왔어요.`, "info");
    notifyUpdate();
    sendPatch({
      [`requests/${req.id}/status`]: "cancelled",
      [`requests/${req.id}/cancelledAt`]: nowIso
    });
  }

  function handleFulfillRequest(req) {
    if (!req || req.status !== "pending") return;
    const nowIso = new Date().toISOString();
    req.status = "fulfilled";
    req.fulfilledAt = nowIso;
    tree.updatedAt = nowIso;
    saveLocalRewards(childKey, tree);
    showNotice(`"${req.title}" 보상 지급 완료로 표시했어요! ✅`, "success");
    notifyUpdate();
    sendPatch({
      [`requests/${req.id}/status`]: "fulfilled",
      [`requests/${req.id}/fulfilledAt`]: nowIso
    });
  }

  function handleAddCatalogItem({ emoji, title, cost }) {
    const cleanTitle = String(title || "").trim().slice(0, 60);
    const cleanEmoji = String(emoji || "🎁").trim().slice(0, 8) || "🎁";
    const numCost = clampInt(cost, 1, 9999, 0);
    if (!cleanTitle) {
      showNotice("보상 이름을 입력해 주세요.", "error");
      return;
    }
    if (numCost <= 0) {
      showNotice("필요 별 개수를 1 이상으로 입력해 주세요.", "error");
      return;
    }
    const patch = {};
    seedCatalogIfNeeded(patch);
    const maxOrder = Object.values(sharedCatalog.catalog).reduce(
      (max, it) => Math.max(max, it ? Number(it.order) || 0 : 0),
      0
    );
    const nowIso = new Date().toISOString();
    const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const newItem = {
      id,
      emoji: cleanEmoji,
      title: cleanTitle,
      cost: numCost,
      order: maxOrder + 1,
      active: true
    };
    sharedCatalog.catalog[id] = newItem;
    sharedCatalog.updatedAt = nowIso;
    patch[`catalog/${id}`] = newItem;
    syncCatalogIntoTree();
    tree.updatedAt = nowIso;
    addDraft = { emoji: "🎁", title: "", cost: "20" };
    saveLocalSharedCatalog(sharedCatalog);
    if (isUsingUnifiedEndpoint(typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "")) {
      saveLocalRewards(childKey, tree);
    }
    showNotice(`"${cleanTitle}" 상품을 추가했어요! (유하·찬하 공통 반영)`, "success");
    notifyUpdate();
    sendSharedCatalogPatch(patch);
  }

  function handleSaveCatalogItem(itemId, { emoji, title, cost }) {
    const cleanTitle = String(title || "").trim().slice(0, 60);
    const cleanEmoji = String(emoji || "🎁").trim().slice(0, 8) || "🎁";
    const numCost = clampInt(cost, 1, 9999, 0);
    if (!cleanTitle || numCost <= 0) {
      showNotice("보상 이름과 별 개수(1 이상)를 확인해 주세요.", "error");
      return;
    }
    const patch = {};
    seedCatalogIfNeeded(patch);
    const existing = sharedCatalog.catalog[itemId];
    if (!existing) return;
    const nowIso = new Date().toISOString();
    const updated = {
      ...existing,
      emoji: cleanEmoji,
      title: cleanTitle,
      cost: numCost,
      active: true
    };
    sharedCatalog.catalog[itemId] = updated;
    sharedCatalog.updatedAt = nowIso;
    patch[`catalog/${itemId}`] = updated;
    syncCatalogIntoTree();
    tree.updatedAt = nowIso;
    saveLocalSharedCatalog(sharedCatalog);
    if (isUsingUnifiedEndpoint(typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "")) {
      saveLocalRewards(childKey, tree);
    }
    showNotice(`"${cleanTitle}" 항목을 저장했어요. (유하·찬하 공통 반영)`, "success");
    notifyUpdate();
    sendSharedCatalogPatch(patch);
  }

  function handleDeleteCatalogItem(itemId) {
    const currentList = getEffectiveCatalog(tree);
    const target = currentList.find((it) => it.id === itemId);
    if (!target) return;
    if (!window.confirm(`"${target.title}" 상품을 삭제할까요? (유하·찬하 상점 모두에서 사라져요)`)) return;
    const patch = {};
    seedCatalogIfNeeded(patch);
    if (sharedCatalog.catalog[itemId]) {
      delete sharedCatalog.catalog[itemId];
      patch[`catalog/${itemId}`] = null;
    }
    const nowIso = new Date().toISOString();
    sharedCatalog.updatedAt = nowIso;
    syncCatalogIntoTree();
    tree.updatedAt = nowIso;
    saveLocalSharedCatalog(sharedCatalog);
    if (isUsingUnifiedEndpoint(typeof getActiveSyncUrl === "function" ? getActiveSyncUrl() : "")) {
      saveLocalRewards(childKey, tree);
    }
    showNotice(`"${target.title}" 항목을 삭제했어요. (유하·찬하 공통 반영)`, "info");
    notifyUpdate();
    sendSharedCatalogPatch(patch);
  }

  function handleManualAdjust(rawAmount, memo) {
    const amount = Math.round(Number(rawAmount));
    if (!Number.isFinite(amount) || amount === 0) {
      showNotice("지급(+) 또는 차감(-)할 별 개수를 입력해 주세요.", "error");
      return;
    }
    const safeAmount = Math.max(-9999, Math.min(9999, amount));
    const stats = computeRewardStats(tree);
    if (safeAmount < 0 && Math.abs(safeAmount) > stats.balance) {
      showNotice(`현재 보유 별(${stats.balance}별)보다 많이 차감할 수 없어요.`, "error");
      return;
    }
    const reason =
      String(memo || "").trim().slice(0, 120) ||
      (safeAmount > 0 ? "부모님 칭찬 보너스" : "부모님 별 조정");
    const nowIso = new Date().toISOString();
    const id = `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const entry = {
      id,
      amount: safeAmount,
      kind: safeAmount > 0 ? "manual-bonus" : "manual-deduct",
      reason,
      subjectKind: "",
      courseId: "",
      examId: "",
      createdAt: nowIso
    };
    tree.ledger[id] = entry;
    tree.updatedAt = nowIso;
    saveLocalRewards(childKey, tree);
    const label = safeAmount > 0 ? `+${safeAmount}별` : `${safeAmount}별`;
    showNotice(`${childName}에게 ${label} 반영했어요!`, "success");
    notifyUpdate();
    sendPatch({ [`ledger/${id}`]: entry });
  }

  function buildHistoryEntries() {
    const items = [];
    Object.values(tree.ledger || {}).forEach((entry) => {
      if (!entry) return;
      items.push({
        type: "ledger",
        ts: entry.createdAt || "",
        amount: entry.amount,
        title: entry.reason,
        badge:
          entry.kind === "homework-pass"
            ? "숙제"
            : entry.kind === "mini-pass"
            ? "쪽지시험"
            : entry.kind === "major-pass"
            ? "정기시험"
            : entry.kind === "perfect-bonus"
            ? "100점"
            : entry.kind === "level-complete"
            ? "레벨완성"
            : entry.kind === "manual-bonus"
            ? "보너스"
            : entry.kind === "manual-deduct"
            ? "별 조정"
            : "적립"
      });
    });
    Object.values(tree.requests || {}).forEach((req) => {
      if (!req) return;
      const statusLabel =
        req.status === "fulfilled"
          ? "✅ 지급 완료"
          : req.status === "cancelled"
          ? "↩️ 취소·환불"
          : "⏳ 대기 중";
      items.push({
        type: "request",
        status: req.status,
        ts: req.fulfilledAt || req.cancelledAt || req.requestedAt || "",
        amount: req.status === "cancelled" ? 0 : -req.cost,
        cost: req.cost,
        title: `${req.emoji} ${req.title}`,
        badge: statusLabel
      });
    });
    items.sort((a, b) => String(b.ts).localeCompare(String(a.ts)));
    return items.slice(0, 50);
  }

  function renderShopPanel(container, stats) {
    const pendingList = Object.values(tree.requests || {})
      .filter((r) => r && r.status === "pending")
      .sort((a, b) => String(b.requestedAt || "").localeCompare(String(a.requestedAt || "")));

    if (pendingList.length > 0) {
      const pendingBox = document.createElement("div");
      pendingBox.className = "rewards-pending-box";

      const pHead = document.createElement("h3");
      pHead.className = "rewards-section-heading";
      pHead.textContent = `⏳ 부모님 확인 대기 중 (${pendingList.length}건)`;
      pendingBox.append(pHead);

      pendingList.forEach((req) => {
        const row = document.createElement("div");
        row.className = "rewards-pending-row";

        const info = document.createElement("div");
        info.className = "rewards-pending-info";
        const name = document.createElement("strong");
        name.textContent = `${req.emoji} ${req.title}`;
        const meta = document.createElement("span");
        meta.className = "rewards-muted-meta";
        meta.textContent = `⭐ ${req.cost}별 예약 · ${formatShortTime(req.requestedAt)}`;
        info.append(name, meta);

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "rewards-mini-btn is-muted";
        cancelBtn.textContent = "신청 취소";
        cancelBtn.addEventListener("click", () => handleCancelRequest(req, false));

        row.append(info, cancelBtn);
        pendingBox.append(row);
      });

      container.append(pendingBox);
    }

    const catalog = getEffectiveCatalog(tree);
    const shopToolbar = document.createElement("div");
    shopToolbar.className = "rewards-shop-toolbar";

    const shopHeading = document.createElement("h3");
    shopHeading.className = "rewards-shop-toolbar-title";
    shopHeading.textContent = `🛍️ 보상 상품 (${catalog.length}개)`;

    const manageBtn = document.createElement("button");
    manageBtn.type = "button";
    manageBtn.id = "btn-shop-manage-items";
    manageBtn.className = "rewards-manage-shortcut-btn";
    manageBtn.textContent = parentUnlocked ? "🛠️ 상품 추가·삭제" : "🔐 상품 추가·삭제";
    manageBtn.addEventListener("click", () => {
      activeTab = "parent";
      focusCatalogOnUnlock = true;
      renderModal();
      if (parentUnlocked) {
        focusCatalogOnUnlock = false;
        const sec = document.getElementById("rewards-catalog-section");
        if (sec && typeof sec.scrollIntoView === "function") {
          sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        const pwEl = document.getElementById("input-rewards-parent-pw");
        if (pwEl && typeof pwEl.focus === "function") {
          pwEl.focus();
        }
      }
    });

    shopToolbar.append(shopHeading, manageBtn);
    container.append(shopToolbar);

    if (catalog.length === 0) {
      const empty = document.createElement("p");
      empty.className = "rewards-empty-note";
      empty.textContent = "등록된 상품이 없어요. 오른쪽 위 '상품 추가·삭제' 버튼에서 추가해 주세요!";
      container.append(empty);
      return;
    }

    const grid = document.createElement("div");
    grid.className = "rewards-shop-grid";

    catalog.forEach((item) => {
      const card = document.createElement("div");
      const canAfford = stats.balance >= item.cost;
      card.className = `rewards-item-card${canAfford ? " is-affordable" : ""}`;

      const top = document.createElement("div");
      top.className = "rewards-item-top";
      const emoji = document.createElement("span");
      emoji.className = "rewards-item-emoji";
      emoji.textContent = item.emoji;
      const costBadge = document.createElement("span");
      costBadge.className = "rewards-cost-badge";
      costBadge.textContent = `⭐ ${item.cost}별`;
      top.append(emoji, costBadge);

      const title = document.createElement("strong");
      title.className = "rewards-item-title";
      title.textContent = item.title;

      card.append(top, title);

      if (!canAfford) {
        const pct = Math.max(0, Math.min(100, Math.round((stats.balance / item.cost) * 100)));
        const progTrack = document.createElement("div");
        progTrack.className = "rewards-progress-mini";
        const progFill = document.createElement("div");
        progFill.className = "rewards-progress-mini-fill";
        progFill.style.width = `${pct}%`;
        progTrack.append(progFill);
        card.append(progTrack);
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `rewards-buy-btn${canAfford ? " is-ready" : ""}`;
      if (canAfford) {
        btn.textContent = "보상 신청";
        btn.addEventListener("click", () => handleRequestReward(item));
      } else {
        btn.disabled = true;
        btn.textContent = `⭐ ${item.cost - stats.balance}별 더 모아요`;
      }
      card.append(btn);
      grid.append(card);
    });

    container.append(grid);
  }

  function renderHistoryPanel(container) {
    const entries = buildHistoryEntries();
    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "rewards-empty-note";
      empty.textContent = "아직 별 적립·사용 내역이 없어요. 숙제 완료나 쪽지·중간·기말시험에 합격하면 자동으로 쌓여요!";
      container.append(empty);
      return;
    }

    const list = document.createElement("div");
    list.className = "rewards-history-list";

    entries.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "rewards-history-row";

      const left = document.createElement("div");
      left.className = "rewards-history-left";

      const titleLine = document.createElement("div");
      titleLine.className = "rewards-history-title-line";
      const badge = document.createElement("span");
      badge.className = `rewards-history-badge${
        entry.type === "request"
          ? entry.status === "fulfilled"
            ? " is-fulfilled"
            : entry.status === "cancelled"
            ? " is-cancelled"
            : " is-pending"
          : entry.amount < 0
          ? " is-deduct"
          : " is-earn"
      }`;
      badge.textContent = entry.badge;
      const title = document.createElement("strong");
      title.textContent = entry.title;
      titleLine.append(badge, title);

      const time = document.createElement("span");
      time.className = "rewards-muted-meta";
      time.textContent = formatShortTime(entry.ts);
      left.append(titleLine, time);

      const amount = document.createElement("span");
      amount.className = `rewards-history-amount${
        entry.type === "request" && entry.status === "cancelled"
          ? " is-refund"
          : entry.amount > 0
          ? " is-plus"
          : " is-minus"
      }`;
      if (entry.type === "request" && entry.status === "cancelled") {
        amount.textContent = `${entry.cost}별 환불`;
      } else if (entry.amount > 0) {
        amount.textContent = `+${entry.amount}별`;
      } else {
        amount.textContent = `${entry.amount}별`;
      }

      row.append(left, amount);
      list.append(row);
    });

    container.append(list);
  }

  function renderParentPanel(container) {
    if (!parentUnlocked) {
      const lockCard = document.createElement("div");
      lockCard.className = "rewards-lock-card";

      const desc = document.createElement("p");
      desc.className = "rewards-lock-desc";
      desc.textContent = "상점 상품 추가·수정·삭제, 보상 신청 처리, 보너스 별 지급은 부모님 비밀번호로 보호돼요.";

      const form = document.createElement("form");
      form.className = "rewards-pw-form";

      const pwInput = document.createElement("input");
      pwInput.type = "password";
      pwInput.id = "input-rewards-parent-pw";
      pwInput.className = "sync-url-input rewards-pw-input";
      pwInput.inputMode = "numeric";
      pwInput.placeholder = "부모님 비밀번호 입력 (4자리)";
      pwInput.autocomplete = "off";

      const submitBtn = document.createElement("button");
      submitBtn.type = "submit";
      submitBtn.id = "btn-unlock-rewards-parent";
      submitBtn.className = "sync-primary-btn rewards-pw-submit";
      submitBtn.textContent = "관리 열기";

      const errorEl = document.createElement("p");
      errorEl.id = "rewards-parent-error";
      errorEl.className = "rewards-error-text";
      errorEl.hidden = true;
      errorEl.setAttribute("role", "alert");

      form.append(pwInput, submitBtn);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (pwInput.value.trim() !== password) {
          errorEl.textContent = "비밀번호가 맞지 않아요. 다시 확인해 주세요.";
          errorEl.hidden = false;
          pwInput.focus();
          pwInput.select();
          return;
        }
        parentUnlocked = true;
        const shouldScrollCatalog = focusCatalogOnUnlock;
        focusCatalogOnUnlock = false;
        renderModal();
        if (shouldScrollCatalog) {
          const sec = document.getElementById("rewards-catalog-section");
          if (sec && typeof sec.scrollIntoView === "function") {
            sec.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });

      lockCard.append(desc, form, errorEl);
      container.append(lockCard);
      return;
    }

    // 1) Pending requests processing
    const reqSection = document.createElement("section");
    reqSection.className = "rewards-parent-section";
    const reqTitle = document.createElement("h3");
    reqTitle.className = "rewards-section-heading";
    const pendingList = Object.values(tree.requests || {})
      .filter((r) => r && r.status === "pending")
      .sort((a, b) => String(a.requestedAt || "").localeCompare(String(b.requestedAt || "")));
    reqTitle.textContent = `⏳ 보상 신청 처리 (${pendingList.length}건)`;
    reqSection.append(reqTitle);

    if (pendingList.length === 0) {
      const none = document.createElement("p");
      none.className = "rewards-empty-note is-compact";
      none.textContent = "현재 대기 중인 보상 신청이 없어요.";
      reqSection.append(none);
    } else {
      pendingList.forEach((req) => {
        const row = document.createElement("div");
        row.className = "rewards-pending-row is-parent";

        const info = document.createElement("div");
        info.className = "rewards-pending-info";
        const name = document.createElement("strong");
        name.textContent = `${req.emoji} ${req.title}`;
        const meta = document.createElement("span");
        meta.className = "rewards-muted-meta";
        meta.textContent = `⭐ ${req.cost}별 · ${formatShortTime(req.requestedAt)}`;
        info.append(name, meta);

        const btns = document.createElement("div");
        btns.className = "rewards-action-group";

        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "rewards-mini-btn is-confirm";
        doneBtn.textContent = "✅ 지급 완료";
        doneBtn.addEventListener("click", () => handleFulfillRequest(req));

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "rewards-mini-btn is-danger";
        cancelBtn.textContent = "↩️ 취소·환불";
        cancelBtn.addEventListener("click", () => handleCancelRequest(req, true));

        btns.append(doneBtn, cancelBtn);
        row.append(info, btns);
        reqSection.append(row);
      });
    }
    // 2) Catalog management (add / edit / delete)
    const catSection = document.createElement("section");
    catSection.id = "rewards-catalog-section";
    catSection.className = "rewards-parent-section";
    const catTitle = document.createElement("h3");
    catTitle.className = "rewards-section-heading";
    catTitle.textContent = "🛍️ 상점 상품 추가 · 수정 · 삭제";
    const sharedNote = document.createElement("p");
    sharedNote.className = "rewards-shared-note";
    sharedNote.textContent = "유하·찬하 공통 상품 목록이에요. 한 곳에서 수정하면 둘 다 바로 반영돼요!";
    catSection.append(catTitle, sharedNote);

    const addForm = document.createElement("form");
    addForm.className = "rewards-parent-form";

    const emojiInput = document.createElement("input");
    emojiInput.type = "text";
    emojiInput.className = "rewards-input is-emoji";
    emojiInput.value = addDraft.emoji;
    emojiInput.maxLength = 6;
    emojiInput.setAttribute("aria-label", "이모지");
    emojiInput.addEventListener("input", () => {
      addDraft.emoji = emojiInput.value;
    });

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.className = "rewards-input is-title";
    titleInput.value = addDraft.title;
    titleInput.maxLength = 60;
    titleInput.placeholder = "새 상품 이름 (예: 보드게임 한 판)";
    titleInput.setAttribute("aria-label", "새 상품 이름");
    titleInput.addEventListener("input", () => {
      addDraft.title = titleInput.value;
    });

    const costInput = document.createElement("input");
    costInput.type = "number";
    costInput.className = "rewards-input is-cost";
    costInput.min = "1";
    costInput.max = "9999";
    costInput.value = addDraft.cost;
    costInput.placeholder = "별";
    costInput.setAttribute("aria-label", "필요 별 개수");
    costInput.addEventListener("input", () => {
      addDraft.cost = costInput.value;
    });

    const addBtn = document.createElement("button");
    addBtn.type = "submit";
    addBtn.className = "rewards-mini-btn is-primary";
    addBtn.textContent = "+ 상품 추가";

    addForm.append(emojiInput, titleInput, costInput, addBtn);
    addForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleAddCatalogItem({
        emoji: emojiInput.value,
        title: titleInput.value,
        cost: costInput.value
      });
    });

    const presets = document.createElement("div");
    presets.className = "rewards-emoji-presets";
    EMOJI_PRESETS.forEach((em) => {
      const pBtn = document.createElement("button");
      pBtn.type = "button";
      pBtn.className = "rewards-emoji-chip";
      pBtn.textContent = em;
      pBtn.setAttribute("aria-label", `이모지 ${em} 선택`);
      pBtn.addEventListener("click", () => {
        emojiInput.value = em;
        addDraft.emoji = em;
      });
      presets.append(pBtn);
    });

    catSection.append(addForm, presets);

    const catalogList = getEffectiveCatalog(tree);
    const editWrap = document.createElement("div");
    editWrap.className = "rewards-catalog-edit-list";
    catalogList.forEach((item) => {
      const row = document.createElement("div");
      row.className = "rewards-catalog-edit-row";

      const emIn = document.createElement("input");
      emIn.type = "text";
      emIn.className = "rewards-input is-emoji";
      emIn.value = item.emoji;
      emIn.maxLength = 6;
      emIn.setAttribute("aria-label", `${item.title} 이모지`);

      const tIn = document.createElement("input");
      tIn.type = "text";
      tIn.className = "rewards-input is-title";
      tIn.value = item.title;
      tIn.maxLength = 60;
      tIn.setAttribute("aria-label", `${item.title} 이름`);

      const cIn = document.createElement("input");
      cIn.type = "number";
      cIn.className = "rewards-input is-cost";
      cIn.min = "1";
      cIn.max = "9999";
      cIn.value = String(item.cost);
      cIn.setAttribute("aria-label", `${item.title} 필요 별`);

      const btnGroup = document.createElement("div");
      btnGroup.className = "rewards-action-group";

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "rewards-mini-btn is-confirm";
      saveBtn.textContent = "저장";
      saveBtn.addEventListener("click", () =>
        handleSaveCatalogItem(item.id, {
          emoji: emIn.value,
          title: tIn.value,
          cost: cIn.value
        })
      );

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "rewards-mini-btn is-danger";
      delBtn.textContent = "삭제";
      delBtn.addEventListener("click", () => handleDeleteCatalogItem(item.id));

      btnGroup.append(saveBtn, delBtn);
      row.append(emIn, tIn, cIn, btnGroup);
      editWrap.append(row);
    });
    catSection.append(editWrap);

    // 3) Manual bonus / deduction
    const bonusSection = document.createElement("section");
    bonusSection.className = "rewards-parent-section";
    const bonusTitle = document.createElement("h3");
    bonusTitle.className = "rewards-section-heading";
    bonusTitle.textContent = `⭐ 보너스 별 지급 / 차감 (${childName})`;
    bonusSection.append(bonusTitle);

    const bonusForm = document.createElement("form");
    bonusForm.className = "rewards-bonus-form";

    const amtInput = document.createElement("input");
    amtInput.type = "number";
    amtInput.className = "rewards-input is-amount";
    amtInput.placeholder = "+10 또는 -10";
    amtInput.min = "-9999";
    amtInput.max = "9999";
    amtInput.setAttribute("aria-label", "지급 또는 차감할 별 개수");

    const memoInput = document.createElement("input");
    memoInput.type = "text";
    memoInput.className = "rewards-input is-memo";
    memoInput.maxLength = 120;
    memoInput.placeholder = "예: 이전 시험 통과 보너스, 스스로 복습 칭찬";
    memoInput.setAttribute("aria-label", "사유 메모");

    const applyBtn = document.createElement("button");
    applyBtn.type = "submit";
    applyBtn.className = "rewards-mini-btn is-primary";
    applyBtn.textContent = "반영하기";

    bonusForm.append(amtInput, memoInput, applyBtn);
    bonusForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleManualAdjust(amtInput.value, memoInput.value);
      amtInput.value = "";
      memoInput.value = "";
    });

    const quickRow = document.createElement("div");
    quickRow.className = "rewards-quick-bonus-row";
    [10, 30, 50].forEach((val) => {
      const qBtn = document.createElement("button");
      qBtn.type = "button";
      qBtn.className = "rewards-quick-chip";
      qBtn.textContent = `+${val}별`;
      qBtn.addEventListener("click", () => {
        amtInput.value = String(val);
        memoInput.focus();
      });
      quickRow.append(qBtn);
    });

    bonusSection.append(quickRow, bonusForm);
    if (pendingList.length > 0) {
      container.append(reqSection, catSection, bonusSection);
    } else {
      container.append(catSection, bonusSection, reqSection);
    }
  }

  function renderModal() {
    if (!modalEls || !modalEls.body) return;
    if (modalEls.title) {
      modalEls.title.textContent = `⭐ ${childName}의 보상 상점`;
    }
    if (modalEls.kicker) {
      modalEls.kicker.textContent = `${childName} 통합 별 포인트 지갑 (영어·사회·과학)`;
    }

    const stats = computeRewardStats(tree);
    const body = modalEls.body;
    body.innerHTML = "";

    // Hero wallet card
    const hero = document.createElement("div");
    hero.className = "rewards-wallet-hero";

    const mainRow = document.createElement("div");
    mainRow.className = "rewards-wallet-main";
    const label = document.createElement("span");
    label.className = "rewards-wallet-label";
    label.textContent = "현재 사용 가능한 별";
    const bigVal = document.createElement("strong");
    bigVal.className = "rewards-wallet-balance";
    bigVal.textContent = `⭐ ${stats.balance} 별`;
    mainRow.append(label, bigVal);

    const chips = document.createElement("div");
    chips.className = "rewards-wallet-chips";
    [
      `누적 획득 ${stats.totalEarned}별`,
      `신청 대기 ${stats.pendingCount}건`,
      `지급 완료 ${stats.fulfilledCount}건`
    ].forEach((txt) => {
      const chip = document.createElement("span");
      chip.className = "rewards-stat-chip";
      chip.textContent = txt;
      chips.append(chip);
    });

    const ruleBar = document.createElement("p");
    ruleBar.className = "rewards-rule-bar";
    ruleBar.textContent = "숙제 +5별 · 쪽지 +10별 · 중간/기말 +30별 · 첫 응시 100점 +10별 · 레벨 완성(영어 +50 / 그 외 +30별) · 최초 1회";

    hero.append(mainRow, chips, ruleBar);
    body.append(hero);

    if (noticeText) {
      const notice = document.createElement("div");
      notice.className = `rewards-notice is-${noticeType}`;
      notice.setAttribute("role", "status");
      notice.textContent = noticeText;
      body.append(notice);
    }

    // Tabs
    const tabs = document.createElement("div");
    tabs.className = "rewards-tabs";
    tabs.setAttribute("role", "tablist");

    const tabDefs = [
      { id: "shop", label: "🎁 보상 상점" },
      { id: "history", label: "📜 적립·사용 내역" },
      { id: "parent", label: "🔐 부모님 관리", pendingBadge: stats.pendingCount }
    ];

    tabDefs.forEach((def) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `rewards-tab-btn${activeTab === def.id ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activeTab === def.id ? "true" : "false");
      btn.dataset.rewardsTab = def.id;

      const textSpan = document.createElement("span");
      textSpan.textContent = def.label;
      btn.append(textSpan);

      if (def.pendingBadge > 0) {
        const dot = document.createElement("span");
        dot.className = "rewards-tab-badge";
        dot.textContent = String(def.pendingBadge);
        btn.append(dot);
      }

      btn.addEventListener("click", () => {
        activeTab = def.id;
        renderModal();
      });
      tabs.append(btn);
    });
    body.append(tabs);

    const panel = document.createElement("div");
    panel.className = "rewards-tab-panel";
    if (activeTab === "shop") {
      renderShopPanel(panel, stats);
    } else if (activeTab === "history") {
      renderHistoryPanel(panel);
    } else {
      renderParentPanel(panel);
    }
    body.append(panel);
  }

  function bindModalDom(elements) {
    modalEls = elements;
    if (boundEvents || !modalEls) return;
    boundEvents = true;

    if (modalEls.closeBtn) {
      modalEls.closeBtn.addEventListener("click", () => closeModal());
    }
    if (modalEls.modal) {
      modalEls.modal.addEventListener("click", (event) => {
        if (event.target === modalEls.modal) {
          closeModal();
        }
      });
    }
  }

  function openModal(initialTab = "shop") {
    if (!modalEls || !modalEls.modal) return;
    activeTab = initialTab;
    parentUnlocked = false;
    focusCatalogOnUnlock = false;
    noticeText = "";
    modalOpen = true;
    modalEls.modal.hidden = false;
    renderModal();
    refresh({ silent: true });
  }

  function closeModal() {
    const wasOpen = modalOpen;
    modalOpen = false;
    parentUnlocked = false;
    focusCatalogOnUnlock = false;
    noticeText = "";
    if (noticeTimer) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    if (modalEls && modalEls.modal) {
      modalEls.modal.hidden = true;
    }
    if (wasOpen && typeof onClose === "function") {
      onClose();
    }
  }

  function isModalOpen() {
    return modalOpen;
  }

  return {
    setStudent,
    disconnect: closeAllStreams,
    refresh,
    getSummary,
    hasExamReward,
    awardForExamPass,
    awardForHomeworkPass,
    bindModalDom,
    openModal,
    closeModal,
    isModalOpen
  };
}
