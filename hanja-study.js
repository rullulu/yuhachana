import { getHanjaStudyPack } from "./hanja-study-data.js?v=65";
import { buildInteractiveDiagramCard } from "./diagram-viewer.js?v=34";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseNoteTokens(text) {
  const parts = [];
  const regex = /\[\[([^\]]+)\]\]/g;
  let lastIdx = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push({ type: "text", value: text.slice(lastIdx, match.index) });
    }
    parts.push({ type: "blank", value: match[1] });
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < text.length) {
    parts.push({ type: "text", value: text.slice(lastIdx) });
  }
  return parts;
}

const sessionStore = {
  notes: new Map(),
  trace: new Map(),
  ox: new Map(),
  context: new Map()
};

let activeWriterCleanup = null;

function cleanupActiveWriter() {
  if (typeof activeWriterCleanup === "function") {
    try {
      activeWriterCleanup();
    } catch {
      // ignore cleanup errors from detached nodes
    }
    activeWriterCleanup = null;
  }
}

export function resetHanjaSessionForLesson(lessonId) {
  cleanupActiveWriter();
  sessionStore.notes.delete(lessonId);
  sessionStore.trace.delete(lessonId);
  sessionStore.ox.delete(lessonId);
  sessionStore.context.delete(lessonId);
}

// ============================================================================
// Local Lazy Loaders: HanziWriter v3.5 + Bundled 115-char Stroke Data
// ============================================================================
let hanziWriterPromise = null;
let strokeMapPromise = null;

function ensureHanziWriter() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("Browser environment required"));
  }
  if (window.HanziWriter && typeof window.HanziWriter.create === "function") {
    return Promise.resolve(window.HanziWriter);
  }
  if (hanziWriterPromise) return hanziWriterPromise;

  hanziWriterPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-hanzi-writer="true"]');
    if (existing) {
      existing.addEventListener("load", () => {
        if (window.HanziWriter) resolve(window.HanziWriter);
        else reject(new Error("HanziWriter unavailable after load"));
      });
      existing.addEventListener("error", () => {
        hanziWriterPromise = null;
        reject(new Error("Failed to load HanziWriter script"));
      });
      return;
    }

    const script = document.createElement("script");
    script.src = "./vendor/hanzi-writer.min.js?v=65";
    script.async = true;
    script.dataset.hanziWriter = "true";
    script.onload = () => {
      if (window.HanziWriter && typeof window.HanziWriter.create === "function") {
        resolve(window.HanziWriter);
      } else {
        hanziWriterPromise = null;
        reject(new Error("HanziWriter global missing"));
      }
    };
    script.onerror = () => {
      hanziWriterPromise = null;
      reject(new Error("Failed to load local hanzi-writer.min.js"));
    };
    document.head.appendChild(script);
  });

  return hanziWriterPromise;
}

function loadStrokeMap() {
  if (strokeMapPromise) return strokeMapPromise;
  strokeMapPromise = fetch("./assets/hanja-strokes.json?v=65")
    .then((res) => {
      if (!res.ok) throw new Error(`Stroke JSON HTTP ${res.status}`);
      return res.json();
    })
    .catch((err) => {
      strokeMapPromise = null;
      throw err;
    });
  return strokeMapPromise;
}

// ============================================================================
// Diagram SVG (5-tile Hanja Overview)
// ============================================================================
export function renderHanjaDiagramSvg(lessonId) {
  const pack = getHanjaStudyPack(lessonId);
  const chars = pack && Array.isArray(pack.characters) ? pack.characters.slice(0, 5) : [];
  if (chars.length === 0) {
    return `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="200" rx="16" fill="#eef2ff"/><text x="320" y="106" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="20" font-weight="700" fill="#312e81">한자 핵심 도식</text></svg>`;
  }

  const n = chars.length;
  const padX = 20;
  const gap = 12;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 62;
  const cardH = 158;
  const tileAccents = [
    { bg: "#eef2ff", border: "#c7d2fe", badge: "#4338ca", glyph: "#1e1b4b" },
    { bg: "#f5f3ff", border: "#ddd6fe", badge: "#5b21b6", glyph: "#2e1065" },
    { bg: "#eff6ff", border: "#bfdbfe", badge: "#1d4ed8", glyph: "#1e3a8a" },
    { bg: "#f0f9ff", border: "#bae6fd", badge: "#0369a1", glyph: "#0c4a6e" },
    { bg: "#eef2ff", border: "#a5b4fc", badge: "#3730a3", glyph: "#1e1b4b" }
  ];

  const tilesSvg = chars
    .map((c, idx) => {
      const x = padX + idx * (cardW + gap);
      const cx = x + cardW / 2;
      const pal = tileAccents[idx % tileAccents.length];
      const hunEum = `${c.hun || ""} ${c.eum || ""}`.trim();
      const radicalText = `부수 ${c.radical || ""}`;
      const strokesText = `총 ${c.strokes || 0}획`;

      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.8" />
          <rect x="${(cx - 26).toFixed(1)}" y="${cardY + 11}" width="52" height="20" rx="10" fill="${pal.badge}" />
          <text x="${cx.toFixed(1)}" y="${cardY + 25}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">${escapeXml(strokesText)}</text>
          <text x="${cx.toFixed(1)}" y="${cardY + 86}" text-anchor="middle" font-family="Georgia, 'Noto Serif KR', 'AppleMyungjo', serif" font-size="46" font-weight="700" fill="${pal.glyph}">${escapeXml(c.char || "")}</text>
          <text x="${cx.toFixed(1)}" y="${cardY + 118}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="14" font-weight="700" fill="${pal.glyph}">${escapeXml(hunEum)}</text>
          <text x="${cx.toFixed(1)}" y="${cardY + 140}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11.5" font-weight="500" fill="#475569">${escapeXml(radicalText)}</text>
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="오늘의 핵심 한자 5자">
    <defs>
      <linearGradient id="hanjaBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8faff" />
        <stop offset="100%" stop-color="#eef2ff" />
      </linearGradient>
    </defs>
    <rect width="640" height="240" rx="18" fill="url(#hanjaBgGrad)" stroke="#c7d2fe" stroke-width="1.5" />
    <text x="320" y="29" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="700" fill="#312e81">한눈에 보는 핵심 한자 5자</text>
    <text x="320" y="49" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="500" fill="#64748b">글자 · 훈음 · 부수 · 획수를 묶어서 익히고 2단계에서 직접 써 보세요</text>
    ${tilesSvg}
  </svg>`;
}

// ============================================================================
// STEP 1: 한자 핵심 도식 & 유래 노트 (빈칸 가리기 복습)
// ============================================================================
export function renderHanjaNotesStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  cleanupActiveWriter();
  const pack = getHanjaStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.characters)) return;

  const allBlankKeys = [];
  pack.characters.forEach((ch, nIdx) => {
    let bIdx = 0;
    parseNoteTokens(ch.story || "").forEach((tok) => {
      if (tok.type === "blank") {
        allBlankKeys.push(`${nIdx}-${bIdx}`);
        bIdx += 1;
      }
    });
  });

  if (!sessionStore.notes.has(lesson.id)) {
    sessionStore.notes.set(lesson.id, {
      hideMode: !stepState.flashcardsDone,
      revealed: new Set(stepState.flashcardsDone ? allBlankKeys : []),
      glossaryOpen: false
    });
  }
  const s = sessionStore.notes.get(lesson.id);
  const totalBlanks = allBlankKeys.length;
  const revealedCount = allBlankKeys.filter((k) => s.revealed.has(k)).length;
  const isDone = Boolean(stepState.flashcardsDone) || revealedCount >= totalBlanks;

  const rerender = () =>
    renderHanjaNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-hanja";

  const diagCard = buildInteractiveDiagramCard({
    kicker: "STEP 1 · 한자 핵심 도식 & 유래 노트",
    title: `한눈에 보는 ${lesson.number}단원 핵심 한자`,
    svgMarkup: renderHanjaDiagramSvg(lesson.id),
    caption: pack.diagramCaption
  });

  const notesCard = document.createElement("section");
  notesCard.className = "social-notes-card";

  const notesTop = document.createElement("div");
  notesTop.className = "social-notes-toolbar";

  const notesTitleWrap = document.createElement("div");
  const notesHeading = document.createElement("h3");
  notesHeading.className = "social-section-title";
  notesHeading.textContent = "글자 유래·훈음 노트 · 빈칸 가리기 복습";
  const notesSub = document.createElement("p");
  notesSub.className = "social-section-sub";
  notesSub.textContent = s.hideMode
    ? "가려진 핵심 뜻을 떠올린 뒤 눌러서 모두 확인하면 1단계가 완료돼요!"
    : "글자 유래를 눈으로 읽은 뒤, '빈칸 가리기 복습'으로 스스로 점검해 보세요.";
  notesTitleWrap.append(notesHeading, notesSub);

  const modeControls = document.createElement("div");
  modeControls.className = "social-notes-controls";

  const progressBadge = document.createElement("span");
  progressBadge.className = `social-progress-pill${isDone ? " is-done" : ""}`;
  progressBadge.textContent = isDone
    ? `✓ 노트 확인 완료 (${totalBlanks}/${totalBlanks})`
    : `핵심어 확인 ${revealedCount} / ${totalBlanks}`;

  const toggleHideBtn = document.createElement("button");
  toggleHideBtn.type = "button";
  toggleHideBtn.className = `social-toggle-btn${s.hideMode ? " is-active" : ""}`;
  toggleHideBtn.textContent = s.hideMode ? "👀 전체 보기" : "🧠 빈칸 가리기 복습";
  toggleHideBtn.addEventListener("click", () => {
    if (s.hideMode) {
      s.hideMode = false;
    } else {
      s.hideMode = true;
      if (s.revealed.size >= totalBlanks) {
        s.revealed.clear();
      }
    }
    rerender();
  });

  modeControls.append(progressBadge, toggleHideBtn);
  notesTop.append(notesTitleWrap, modeControls);

  const notesList = document.createElement("div");
  notesList.className = "social-notes-list";

  pack.characters.forEach((ch, nIdx) => {
    const itemCard = document.createElement("article");
    itemCard.className = "social-note-item";

    const headRow = document.createElement("div");
    headRow.className = "hanja-note-head";

    const glyphEl = document.createElement("span");
    glyphEl.className = "hanja-note-glyph";
    glyphEl.textContent = ch.char;

    const metaCol = document.createElement("div");
    metaCol.className = "hanja-note-meta";

    const h4 = document.createElement("h4");
    h4.className = "social-note-item-title";
    h4.textContent = `${nIdx + 1}. ${ch.hun} ${ch.eum}`;

    const infoLine = document.createElement("p");
    infoLine.className = "hanja-note-sub";
    infoLine.textContent = `부수: ${ch.radical}(${ch.radicalName}) · 총 ${ch.strokes}획`;

    metaCol.append(h4, infoLine);
    headRow.append(glyphEl, metaCol);

    const p = document.createElement("p");
    p.className = "social-note-item-text";

    let bIdx = 0;
    parseNoteTokens(ch.story || "").forEach((tok) => {
      if (tok.type === "text") {
        p.append(document.createTextNode(tok.value));
        return;
      }
      const key = `${nIdx}-${bIdx}`;
      bIdx += 1;
      const isRevealed = !s.hideMode || s.revealed.has(key);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `social-blank-chip${isRevealed ? " is-revealed" : " is-hidden"}`;
      btn.dataset.blankKey = key;
      btn.textContent = isRevealed ? tok.value : "???";
      btn.setAttribute("aria-label", isRevealed ? tok.value : "가려진 핵심 뜻 확인하기");
      btn.addEventListener("click", () => {
        if (s.hideMode) {
          if (s.revealed.has(key)) {
            s.revealed.delete(key);
          } else {
            s.revealed.add(key);
            if (s.revealed.size >= totalBlanks && !stepState.flashcardsDone) {
              if (typeof onCompleteStep === "function") {
                onCompleteStep(lesson);
              }
              return;
            }
          }
        } else {
          s.revealed.add(key);
        }
        rerender();
      });
      p.append(btn);
    });

    itemCard.append(headRow, p);

    if (Array.isArray(ch.words) && ch.words.length > 0) {
      const chipRow = document.createElement("div");
      chipRow.className = "hanja-word-chips";
      ch.words.forEach((w) => {
        const chip = document.createElement("span");
        chip.className = "hanja-word-chip";
        chip.textContent = w;
        chipRow.append(chip);
      });
      itemCard.append(chipRow);
    }

    notesList.append(itemCard);
  });

  const footerRow = document.createElement("div");
  footerRow.className = "social-step-footer";

  if (isDone) {
    const doneNote = document.createElement("span");
    doneNote.className = "social-done-msg";
    doneNote.textContent = "✅ 1단계 한자 노트를 완료했어요!";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "2단계: 획순 따라쓰기 하러 가기 →";
    nextBtn.addEventListener("click", () => onGoNextStep?.());

    footerRow.append(doneNote, nextBtn);
  } else {
    const hintText = document.createElement("span");
    hintText.className = "social-footer-hint";
    hintText.textContent = `남은 핵심어 ${Math.max(0, totalBlanks - revealedCount)}개를 모두 눌러 확인하거나 아래 버튼으로 완료하세요.`;

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "social-primary-btn";
    completeBtn.textContent = "모든 빈칸 열어 보기 (완료)";
    completeBtn.addEventListener("click", () => {
      allBlankKeys.forEach((k) => s.revealed.add(k));
      if (typeof onCompleteStep === "function") {
        onCompleteStep(lesson);
      }
      rerender();
    });

    footerRow.append(hintText, completeBtn);
  }

  notesCard.append(notesTop, notesList, footerRow);

  // Separate Glossary Card
  const glossaryCard = document.createElement("section");
  glossaryCard.className = "social-glossary-card";

  const glossaryToggle = document.createElement("button");
  glossaryToggle.type = "button";
  glossaryToggle.className = "social-glossary-toggle";
  glossaryToggle.setAttribute("aria-expanded", String(s.glossaryOpen));
  glossaryToggle.textContent = s.glossaryOpen
    ? `📚 이 단원 한자·한자어 사전 접기 (${lesson.items.length}개)`
    : `📚 이 단원 한자·한자어 사전 펼쳐 보기 (${lesson.items.length}개)`;
  glossaryToggle.addEventListener("click", () => {
    s.glossaryOpen = !s.glossaryOpen;
    rerender();
  });
  glossaryCard.append(glossaryToggle);

  if (s.glossaryOpen) {
    const grid = document.createElement("div");
    grid.className = "social-glossary-grid";
    lesson.items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "social-glossary-item";

      const termDiv = document.createElement("div");
      termDiv.className = "social-glossary-term";
      const termStrong = document.createElement("strong");
      termStrong.textContent = item.en;
      termDiv.append(document.createTextNode(`${item.emoji || "漢"} `), termStrong);

      const defP = document.createElement("p");
      defP.className = "social-glossary-def";
      defP.textContent = item.ko;

      card.append(termDiv, defP);
      if (item.tip) {
        const tipP = document.createElement("p");
        tipP.className = "social-glossary-tip";
        tipP.textContent = `💡 ${item.tip}`;
        card.append(tipP);
      }
      grid.append(card);
    });
    glossaryCard.append(grid);
  }

  shell.append(diagCard, notesCard, glossaryCard);
  container.append(shell);
}

// ============================================================================
// STEP 2: 모바일 손가락 획순 따라쓰기 (HanziWriter + 전(田)자 연습칸)
// ============================================================================
function buildPracticeGridSvg() {
  return `<svg class="hanja-pad-grid" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
    <line x1="120" y1="0" x2="120" y2="240" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="6 5" />
    <line x1="0" y1="120" x2="240" y2="120" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="6 5" />
    <line x1="0" y1="0" x2="240" y2="240" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4 6" />
    <line x1="240" y1="0" x2="0" y2="240" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4 6" />
  </svg>`;
}

function mountCanvasFallback({ targetEl, char, onManualComplete }) {
  targetEl.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "hanja-fallback-wrap";

  const guide = document.createElement("span");
  guide.className = "hanja-fallback-guide";
  guide.textContent = char;

  const canvas = document.createElement("canvas");
  canvas.className = "hanja-fallback-canvas";
  canvas.width = 240;
  canvas.height = 240;
  const ctx = canvas.getContext("2d");
  ctx.strokeStyle = "#4338ca";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let drawing = false;
  let lastPt = null;
  let strokeCount = 0;

  const getPt = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    drawing = true;
    lastPt = getPt(e);
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing || !lastPt) return;
    e.preventDefault();
    const pt = getPt(e);
    ctx.beginPath();
    ctx.moveTo(lastPt.x, lastPt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPt = pt;
  });
  const endDraw = () => {
    if (drawing) {
      drawing = false;
      lastPt = null;
      strokeCount += 1;
      if (strokeCount >= 1 && typeof onManualComplete === "function") {
        onManualComplete();
      }
    }
  };
  canvas.addEventListener("pointerup", endDraw);
  canvas.addEventListener("pointercancel", endDraw);

  wrap.append(guide, canvas);
  targetEl.append(wrap);

  return {
    clear: () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokeCount = 0;
    }
  };
}

export function renderHanjaTraceStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  cleanupActiveWriter();
  const pack = getHanjaStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.characters) || pack.characters.length === 0) return;

  const chars = pack.characters;
  if (!sessionStore.trace.has(lesson.id)) {
    sessionStore.trace.set(lesson.id, {
      activeIndex: 0,
      completedChars: new Set(stepState.listDone ? chars.map((c) => c.char) : []),
      feedbackText: "",
      feedbackTone: ""
    });
  }
  const s = sessionStore.trace.get(lesson.id);
  if (s.activeIndex >= chars.length) s.activeIndex = 0;

  const activeCharObj = chars[s.activeIndex];
  const allDone = Boolean(stepState.listDone) || s.completedChars.size >= chars.length;

  const rerender = () =>
    renderHanjaTraceStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-hanja";

  // Top Banner
  const statusCard = document.createElement("div");
  statusCard.className = `social-activity-banner${allDone ? " is-done" : ""}`;
  const bannerInfo = document.createElement("div");
  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 2 · 손가락 획순 따라쓰기";
  const bannerText = document.createElement("p");
  bannerText.className = "social-banner-text";
  bannerText.textContent = allDone
    ? "✅ 오늘의 한자 5자를 모두 따라 썼어요!"
    : "전(田)자 칸 안의 연한 글씨를 손가락으로 획순에 맞춰 따라 써 보세요!";
  bannerInfo.append(kicker, bannerText);

  const bannerPill = document.createElement("span");
  bannerPill.className = `social-progress-pill${allDone ? " is-done" : ""}`;
  bannerPill.textContent = `완료 ${s.completedChars.size} / ${chars.length}`;
  statusCard.append(bannerInfo, bannerPill);

  // Main Activity Card
  const card = document.createElement("section");
  card.className = "social-activity-card";

  // 5 Character Tabs
  const tabsWrap = document.createElement("div");
  tabsWrap.className = "hanja-char-tabs";
  tabsWrap.setAttribute("role", "tablist");
  tabsWrap.setAttribute("aria-label", "따라 쓸 한자 선택");

  chars.forEach((c, idx) => {
    const isActive = idx === s.activeIndex;
    const isCharDone = s.completedChars.has(c.char);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.setAttribute("aria-selected", String(isActive));
    btn.className = `hanja-char-tab${isActive ? " is-active" : ""}${isCharDone ? " is-done" : ""}`;
    btn.dataset.hanjaChar = c.char;

    const glyphSpan = document.createElement("span");
    glyphSpan.className = "hanja-char-tab-glyph";
    glyphSpan.textContent = c.char;

    const subSpan = document.createElement("span");
    subSpan.className = "hanja-char-tab-eum";
    subSpan.textContent = isCharDone ? `${c.eum} ✓` : c.eum;

    btn.append(glyphSpan, subSpan);
    btn.addEventListener("click", () => {
      if (s.activeIndex === idx) return;
      s.activeIndex = idx;
      s.feedbackText = "";
      s.feedbackTone = "";
      rerender();
    });
    tabsWrap.append(btn);
  });

  // Active Character Header
  const activeHead = document.createElement("div");
  activeHead.className = "hanja-active-head";

  const headLeft = document.createElement("div");
  const charTitle = document.createElement("h3");
  charTitle.className = "social-section-title";
  charTitle.textContent = `${activeCharObj.hun} ${activeCharObj.eum} (${activeCharObj.char})`;
  const charMeta = document.createElement("p");
  charMeta.className = "social-section-sub";
  charMeta.textContent = `부수: ${activeCharObj.radical}(${activeCharObj.radicalName}) · 총 ${activeCharObj.strokes}획`;
  headLeft.append(charTitle, charMeta);

  const isActiveDone = s.completedChars.has(activeCharObj.char);
  const strokePill = document.createElement("span");
  strokePill.className = `hanja-stroke-pill${isActiveDone ? " is-done" : ""}`;
  strokePill.id = "hanja-stroke-pill";
  strokePill.textContent = isActiveDone
    ? `✓ ${activeCharObj.strokes} / ${activeCharObj.strokes}획 완료`
    : `획 0 / ${activeCharObj.strokes}`;

  activeHead.append(headLeft, strokePill);

  // Practice Stage (전(田)자 Box)
  const stageWrap = document.createElement("div");
  stageWrap.className = "hanja-pad-stage-wrap";

  const stage = document.createElement("div");
  stage.className = "hanja-pad-stage";
  stage.innerHTML = buildPracticeGridSvg();

  const targetEl = document.createElement("div");
  targetEl.className = "hanja-writer-target";
  targetEl.setAttribute("aria-label", `${activeCharObj.char} 따라쓰기 칸`);
  stage.append(targetEl);
  stageWrap.append(stage);

  // Live Feedback Bar
  const feedbackEl = document.createElement("p");
  feedbackEl.className = `social-inline-feedback${s.feedbackTone ? ` is-${s.feedbackTone}` : ""}`;
  feedbackEl.textContent =
    s.feedbackText ||
    (isActiveDone
      ? `‘${activeCharObj.char}(${activeCharObj.hun} ${activeCharObj.eum})’ 쓰기 완료! 다시 연습하거나 다음 글자를 눌러 보세요.`
      : "첫 번째 획부터 손가락(또는 마우스)으로 천천히 그어 보세요.");

  // Controls
  const controls = document.createElement("div");
  controls.className = "hanja-pad-controls";

  const animateBtn = document.createElement("button");
  animateBtn.type = "button";
  animateBtn.className = "hanja-pad-btn";
  animateBtn.textContent = "▶ 획순 보기";

  const hintBtn = document.createElement("button");
  hintBtn.type = "button";
  hintBtn.className = "hanja-pad-btn";
  hintBtn.textContent = "💡 다음 획 힌트";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "hanja-pad-btn";
  resetBtn.textContent = "↺ 다시 쓰기";

  controls.append(animateBtn, hintBtn, resetBtn);

  // Next char / Next step footer
  const footerRow = document.createElement("div");
  footerRow.className = "social-step-footer";

  const updateFooterUI = () => {
    footerRow.innerHTML = "";
    const curDone = s.completedChars.has(activeCharObj.char);
    const totalDone = s.completedChars.size;
    const completedAll = Boolean(stepState.listDone) || totalDone >= chars.length;

    bannerPill.textContent = `완료 ${totalDone} / ${chars.length}`;
    bannerPill.classList.toggle("is-done", completedAll);
    statusCard.classList.toggle("is-done", completedAll);

    if (completedAll) {
      bannerText.textContent = "✅ 오늘의 한자 5자를 모두 따라 썼어요!";
      const doneMsg = document.createElement("span");
      doneMsg.className = "social-done-msg";
      doneMsg.textContent = "✅ 2단계 획순 따라쓰기를 완료했어요!";

      const nextStepBtn = document.createElement("button");
      nextStepBtn.type = "button";
      nextStepBtn.className = "social-primary-btn";
      nextStepBtn.textContent = "3단계: OX 판별 하러 가기 →";
      nextStepBtn.addEventListener("click", () => onGoNextStep?.());

      footerRow.append(doneMsg, nextStepBtn);
    } else if (curDone) {
      const nextIdx = chars.findIndex((c) => !s.completedChars.has(c.char));
      const msg = document.createElement("span");
      msg.className = "social-done-msg";
      msg.textContent = `👏 ‘${activeCharObj.char}’ 완료! 남은 한자 ${chars.length - totalDone}자`;

      const nextCharBtn = document.createElement("button");
      nextCharBtn.type = "button";
      nextCharBtn.className = "social-primary-btn";
      nextCharBtn.textContent = `다음 한자(${chars[nextIdx].char}) 쓰기 →`;
      nextCharBtn.addEventListener("click", () => {
        s.activeIndex = nextIdx;
        s.feedbackText = "";
        s.feedbackTone = "";
        rerender();
      });

      footerRow.append(msg, nextCharBtn);
    } else {
      const hint = document.createElement("span");
      hint.className = "social-footer-hint";
      hint.textContent = `한자 5자를 모두 따라 쓰면 3단계(OX 판별)가 열려요. (${totalDone}/${chars.length})`;
      footerRow.append(hint);
    }
  };

  updateFooterUI();

  card.append(tabsWrap, activeHead, stageWrap, feedbackEl, controls, footerRow);
  shell.append(statusCard, card);
  container.append(shell);

  // Mount HanziWriter asynchronously with local bundled assets
  let disposed = false;
  let writer = null;
  let fallbackPad = null;
  let currentStroke = 0;
  let totalStrokes = activeCharObj.strokes || 1;
  let mistakesOnStroke = 0;
  let quizActive = false;

  const setFeedback = (text, tone = "") => {
    if (disposed) return;
    s.feedbackText = text;
    s.feedbackTone = tone;
    feedbackEl.textContent = text;
    feedbackEl.className = `social-inline-feedback${tone ? ` is-${tone}` : ""}`;
  };

  const setStrokePill = (doneCount, finished = false) => {
    if (disposed) return;
    strokePill.textContent = finished
      ? `✓ ${totalStrokes} / ${totalStrokes}획 완료`
      : `획 ${doneCount} / ${totalStrokes}`;
    strokePill.classList.toggle("is-done", finished);
  };

  const markCurrentCharComplete = () => {
    if (disposed) return;
    const wasAllDone = s.completedChars.size >= chars.length;
    s.completedChars.add(activeCharObj.char);

    const activeTab = tabsWrap.querySelector(`.hanja-char-tab[data-hanja-char="${activeCharObj.char}"]`);
    if (activeTab) {
      activeTab.classList.add("is-done");
      const eumEl = activeTab.querySelector(".hanja-char-tab-eum");
      if (eumEl) eumEl.textContent = `${activeCharObj.eum} ✓`;
    }

    setStrokePill(totalStrokes, true);
    setFeedback(
      `훌륭해요! ‘${activeCharObj.hun} ${activeCharObj.eum}(${activeCharObj.char})’을 바른 획순으로 완성했어요!`,
      "correct"
    );

    if (!wasAllDone && s.completedChars.size >= chars.length && !stepState.listDone) {
      if (typeof onCompleteStep === "function") {
        onCompleteStep(lesson);
        return;
      }
    }
    updateFooterUI();
  };

  const startQuiz = () => {
    if (disposed || !writer) return;
    quizActive = true;
    currentStroke = 0;
    mistakesOnStroke = 0;
    if (!s.completedChars.has(activeCharObj.char)) {
      setStrokePill(0, false);
    }
    try {
      writer.quiz({
        onMistake: (strokeData) => {
          if (disposed) return;
          mistakesOnStroke += 1;
          const strokeNum = (strokeData?.strokeNum ?? currentStroke) + 1;
          if (mistakesOnStroke >= 2) {
            setFeedback(
              `${strokeNum}번째 획의 반짝이는 방향을 따라 다시 그어 보세요!`,
              "wrong"
            );
          } else {
            setFeedback(
              `${strokeNum}번째 획 순서와 방향이 조금 달라요. 다시 시도해 볼까요?`,
              "wrong"
            );
          }
        },
        onCorrectStroke: (strokeData) => {
          if (disposed) return;
          mistakesOnStroke = 0;
          currentStroke = (strokeData?.strokeNum ?? currentStroke) + 1;
          if (!s.completedChars.has(activeCharObj.char)) {
            setStrokePill(currentStroke, false);
          }
          setFeedback(
            `좋아요! ${currentStroke} / ${totalStrokes}획 성공! 다음 획을 이어서 그어 보세요.`,
            "correct"
          );
        },
        onComplete: () => {
          if (disposed) return;
          quizActive = false;
          currentStroke = totalStrokes;
          markCurrentCharComplete();
        }
      });
    } catch {
      // ignore if cancelled mid-frame
    }
  };

  animateBtn.addEventListener("click", () => {
    if (disposed) return;
    if (writer) {
      try {
        writer.cancelQuiz();
      } catch {
        // ignore
      }
      quizActive = false;
      setFeedback(`‘${activeCharObj.char}’의 바른 획순을 잘 보고 따라 써 보세요.`, "");
      writer.animateCharacter({
        onComplete: () => {
          if (disposed) return;
          if (!s.completedChars.has(activeCharObj.char)) {
            writer.hideCharacter({ duration: 150 });
          }
          startQuiz();
        }
      });
    }
  });

  hintBtn.addEventListener("click", () => {
    if (disposed || !writer) return;
    const hintIdx = Math.min(Math.max(0, currentStroke), Math.max(0, totalStrokes - 1));
    try {
      writer.highlightStroke(hintIdx);
      setFeedback(`${hintIdx + 1}번째 획이 주황색으로 표시됐어요. 그대로 따라 그어 보세요!`, "");
      if (!quizActive) startQuiz();
    } catch {
      // ignore
    }
  });

  resetBtn.addEventListener("click", () => {
    if (disposed) return;
    if (fallbackPad) {
      fallbackPad.clear();
      setFeedback("지웠어요! 다시 한 번 손가락으로 써 보세요.", "");
      return;
    }
    if (writer) {
      try {
        writer.cancelQuiz();
        writer.hideCharacter({ duration: 0 });
      } catch {
        // ignore
      }
      currentStroke = 0;
      mistakesOnStroke = 0;
      setStrokePill(0, false);
      setFeedback("처음부터 다시 써 볼까요? 첫 번째 획부터 그어 보세요.", "");
      startQuiz();
    }
  });

  activeWriterCleanup = () => {
    disposed = true;
    if (writer) {
      try {
        writer.cancelQuiz();
      } catch {
        // ignore
      }
      writer = null;
    }
    targetEl.innerHTML = "";
  };

  setStrokePill(isActiveDone ? totalStrokes : 0, isActiveDone);

  Promise.all([ensureHanziWriter(), loadStrokeMap()])
    .then(([HanziWriterLib, strokeMap]) => {
      if (disposed) return;
      const charData = strokeMap && strokeMap[activeCharObj.char];
      if (!charData || !Array.isArray(charData.strokes) || charData.strokes.length === 0) {
        throw new Error(`Missing stroke data for ${activeCharObj.char}`);
      }
      totalStrokes = charData.strokes.length;
      setStrokePill(isActiveDone ? totalStrokes : 0, isActiveDone);

      targetEl.innerHTML = "";
      writer = HanziWriterLib.create(targetEl, activeCharObj.char, {
        charDataLoader: (ch, onComplete, onError) => {
          const data = strokeMap[ch];
          if (data) onComplete(data);
          else if (typeof onError === "function") onError(new Error(`No stroke data for ${ch}`));
        },
        width: 240,
        height: 240,
        padding: 14,
        showOutline: true,
        showCharacter: isActiveDone,
        showHintAfterMisses: 2,
        leniency: 1.4,
        drawingWidth: 20,
        strokeColor: "#1e293b",
        outlineColor: "#cbd5e1",
        drawingColor: "#4338ca",
        highlightColor: "#f59e0b"
      });

      startQuiz();
    })
    .catch(() => {
      if (disposed) return;
      animateBtn.disabled = true;
      hintBtn.disabled = true;
      fallbackPad = mountCanvasFallback({
        targetEl,
        char: activeCharObj.char,
        onManualComplete: () => {
          if (disposed) return;
          setFeedback("잘 따라 썼어요! 완료 버튼이 없어도 한 번 더 쓰면 체크돼요.", "correct");
        }
      });
      const manualBtn = document.createElement("button");
      manualBtn.type = "button";
      manualBtn.className = "hanja-pad-btn is-primary";
      manualBtn.textContent = "✓ 쓰기 완료";
      manualBtn.addEventListener("click", () => markCurrentCharComplete());
      controls.append(manualBtn);
      setFeedback("기본 쓰기 모드로 열렸어요. 글씨 위에 따라 쓰고 ‘쓰기 완료’를 눌러 주세요.", "");
    });
}

// ============================================================================
// STEP 3: 훈음·한자어 OX 판별 (단원당 6문제)
// ============================================================================
function createHanjaOxSession(pack, questionList = null) {
  const src = questionList || pack.oxQuestions || [];
  return {
    questions: shuffle(src),
    index: 0,
    score: 0,
    picked: null,
    missed: [],
    finished: false,
    isRetryRound: Boolean(questionList)
  };
}

export function renderHanjaOxStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  cleanupActiveWriter();
  const pack = getHanjaStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.oxQuestions) || pack.oxQuestions.length === 0) return;

  if (!sessionStore.ox.has(lesson.id)) {
    sessionStore.ox.set(lesson.id, createHanjaOxSession(pack));
  }
  const ox = sessionStore.ox.get(lesson.id);
  const total = ox.questions.length;
  const rerender = () =>
    renderHanjaOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-hanja";
  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (ox.finished) {
    const passed = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= total - 1);
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent =
      ox.missed.length === 0
        ? `🎉 OX 완벽 통과! (${ox.score} / ${total})`
        : passed
        ? `👍 잘했어요! (${ox.score} / ${total}) — 3단계 완료!`
        : `조금만 더! (${ox.score} / ${total}) — 틀린 문제를 다시 확인해 볼까요?`;

    const desc = document.createElement("p");
    desc.textContent =
      ox.missed.length === 0
        ? "훈음과 한자어 뜻을 모두 정확히 판별했어요! 이제 4단계 한자어 문맥 퀴즈가 열렸어요."
        : passed
        ? "4단계 한자어 문맥 퀴즈가 열렸어요. 틀린 문제도 한 번 더 복습하면 완벽해요!"
        : `틀린 ${ox.missed.length}문제만 다시 맞히면 바로 3단계가 완료돼요!`;

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    if (ox.missed.length > 0) {
      const retryMissed = document.createElement("button");
      retryMissed.type = "button";
      retryMissed.className = "social-primary-btn";
      retryMissed.textContent = `틀린 ${ox.missed.length}문제만 다시 풀기`;
      retryMissed.addEventListener("click", () => {
        sessionStore.ox.set(lesson.id, createHanjaOxSession(pack, [...ox.missed]));
        rerender();
      });
      actions.append(retryMissed);
    }

    if (passed || stepState.sentencesDone) {
      const next = document.createElement("button");
      next.type = "button";
      next.className = ox.missed.length === 0 ? "social-primary-btn" : "secondary-btn";
      next.textContent = "다음 단계(한자어 문맥 퀴즈) →";
      next.addEventListener("click", () => onGoNextStep?.());
      actions.append(next);
    }

    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "secondary-btn";
    restart.textContent = "6문제 전체 다시 풀기";
    restart.addEventListener("click", () => {
      sessionStore.ox.set(lesson.id, createHanjaOxSession(pack));
      rerender();
    });
    actions.append(restart);

    res.append(h3, desc, actions);
    card.append(res);
    shell.append(card);
    container.append(shell);
    return;
  }

  const q = ox.questions[ox.index];
  const answered = ox.picked !== null;
  const isCorrect = answered && ox.picked === q.answer;

  const head = document.createElement("div");
  head.className = "quiz-header";
  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `${ox.isRetryRound ? "오답 재도전 " : "OX 문제 "}${ox.index + 1} / ${total}`;
  const scorePill = document.createElement("span");
  scorePill.className = "quiz-score-pill";
  scorePill.textContent = `맞힌 수: ${ox.score}`;
  head.append(prog, scorePill);

  const promptBox = document.createElement("div");
  promptBox.className = "social-ox-prompt";
  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 3 · 훈음·한자어 OX 판별";
  const stmt = document.createElement("p");
  stmt.className = "social-ox-statement";
  stmt.textContent = q.statement;
  promptBox.append(kicker, stmt);

  const choices = document.createElement("div");
  choices.className = "social-ox-choices";

  [
    { val: "O", icon: "⭕", sub: "맞는 설명이에요" },
    { val: "X", icon: "❌", sub: "틀린(함정) 설명이에요" }
  ].forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `social-ox-btn is-${choice.val.toLowerCase()}`;
    btn.dataset.oxValue = choice.val;
    btn.disabled = answered;

    if (answered) {
      if (choice.val === q.answer) btn.classList.add("is-correct");
      else if (choice.val === ox.picked) btn.classList.add("is-wrong");
    }

    const sym = document.createElement("span");
    sym.className = "social-ox-symbol";
    sym.textContent = choice.icon;
    const label = document.createElement("span");
    label.className = "social-ox-label";
    label.textContent = choice.sub;
    btn.append(sym, label);

    btn.addEventListener("click", () => {
      if (ox.picked !== null) return;
      ox.picked = choice.val;
      if (choice.val === q.answer) {
        ox.score += 1;
      } else {
        ox.missed.push(q);
      }
      const isLast = ox.index + 1 >= total;
      if (isLast) {
        const passedNow = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= total - 1);
        if (passedNow && !stepState.sentencesDone && typeof onCompleteStep === "function") {
          onCompleteStep(lesson, ox.score, total);
        }
      }
      rerender();
    });

    choices.append(btn);
  });

  card.append(head, promptBox, choices);

  if (answered) {
    const fb = document.createElement("div");
    fb.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

    const wrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = isCorrect
      ? `정답이에요! (${q.answer})`
      : `아쉬워요! 정답은 "${q.answer}"예요.`;
    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;
    wrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = ox.index < total - 1 ? "다음 OX" : "완료하기";
    nextBtn.addEventListener("click", () => {
      if (ox.index < total - 1) {
        ox.index += 1;
        ox.picked = null;
      } else {
        ox.finished = true;
      }
      rerender();
    });

    fb.append(wrap, nextBtn);
    card.append(fb);
  }

  shell.append(card);
  container.append(shell);
}

// ============================================================================
// STEP 4: 한자어 문맥 퀴즈 (단원당 4문제, 선택 후 정답 확인)
// ============================================================================
export function renderHanjaContextStep({
  container,
  lesson,
  stepState,
  onRecordProgress,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  cleanupActiveWriter();
  const pack = getHanjaStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.sourceQuestions) || pack.sourceQuestions.length === 0) return;

  if (!sessionStore.context.has(lesson.id)) {
    sessionStore.context.set(lesson.id, {
      questions: pack.sourceQuestions.map((q) => ({
        ...q,
        shuffledOptions: shuffle(q.options)
      })),
      index: 0,
      score: 0,
      pickedOption: null,
      pendingOption: null,
      finalized: false,
      finished: false
    });
  }
  const s = sessionStore.context.get(lesson.id);
  const total = s.questions.length;
  const rerender = () =>
    renderHanjaContextStep({
      container,
      lesson,
      stepState,
      onRecordProgress,
      onCompleteStep,
      onGoNextStep
    });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-hanja";
  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (s.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent = `한자어 문맥 퀴즈 완료! (${s.score} / ${total})`;

    const p = document.createElement("p");
    p.textContent =
      "4단계 한자 학습을 모두 마쳤어요! 이제 숙제 확인 10문제를 풀고 +5별과 다음 단원을 열어 보세요.";

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "secondary-btn";
    retry.textContent = "문맥 퀴즈 다시 풀기";
    retry.addEventListener("click", () => {
      sessionStore.context.delete(lesson.id);
      rerender();
    });

    const next = document.createElement("button");
    next.type = "button";
    next.className = "social-primary-btn";
    next.textContent = "숙제 확인으로 이동 →";
    next.addEventListener("click", () => onGoNextStep?.());

    actions.append(retry, next);
    res.append(h3, p, actions);
    card.append(res);
    shell.append(card);
    container.append(shell);
    return;
  }

  const q = s.questions[s.index];
  const answered = s.pickedOption !== null;
  const correct = answered && s.pickedOption === q.answer;

  const header = document.createElement("div");
  header.className = "quiz-header";
  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `문맥 ${s.index + 1} / ${total}`;
  const pill = document.createElement("span");
  pill.className = "quiz-score-pill";
  pill.textContent = `맞힌 수: ${s.score}`;
  header.append(prog, pill);

  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 4 · 한자어 문맥 퀴즈";

  const sourceWrap = document.createElement("div");
  sourceWrap.className = "social-source-box";
  const srcTag = document.createElement("span");
  srcTag.className = "social-source-tag";
  srcTag.textContent = q.sourceTag || "漢 한자어 문맥";
  const srcText = document.createElement("p");
  srcText.className = "social-source-text";
  srcText.textContent = q.sourceBox;
  sourceWrap.append(srcTag, srcText);

  const qTitle = document.createElement("p");
  qTitle.className = "social-source-question";
  qTitle.textContent = q.question;

  const optsWrap = document.createElement("div");
  optsWrap.className = "quiz-options";
  q.shuffledOptions.forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "quiz-option-btn";
    b.disabled = answered;
    b.textContent = opt;
    if (!answered && s.pendingOption === opt) {
      b.classList.add("is-selected");
    }
    if (answered) {
      if (opt === q.answer) b.classList.add("is-correct");
      else if (opt === s.pickedOption) b.classList.add("is-wrong");
    }
    b.addEventListener("click", () => {
      if (answered) return;
      s.pendingOption = opt;
      rerender();
    });
    optsWrap.append(b);
  });

  card.append(header, kicker, sourceWrap, qTitle, optsWrap);

  if (!answered) {
    const confirmRow = document.createElement("div");
    confirmRow.className = "mc-confirm-row";
    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "quiz-next-btn mc-confirm-btn";
    confirmBtn.disabled = !s.pendingOption;
    confirmBtn.textContent = s.pendingOption ? "정답 확인" : "보기를 먼저 골라 주세요";
    confirmBtn.addEventListener("click", () => {
      if (!s.pendingOption) return;
      s.pickedOption = s.pendingOption;
      if (s.pickedOption === q.answer) s.score += 1;
      const answeredCount = s.index + 1;
      const isLast = answeredCount >= total;
      if (typeof onRecordProgress === "function") {
        onRecordProgress({
          score: s.score,
          total,
          answeredCount,
          isLast,
          firstFinalize: isLast && !s.finalized
        });
      }
      if (isLast && !s.finalized) {
        s.finalized = true;
        if (typeof onCompleteStep === "function") {
          onCompleteStep(lesson, s.score, total);
        }
      }
      rerender();
    });
    confirmRow.append(confirmBtn);
    card.append(confirmRow);
  }

  if (answered) {
    const fb = document.createElement("div");
    fb.className = `quiz-feedback ${correct ? "is-correct" : "is-wrong"}`;
    const wrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = correct
      ? "정답이에요!"
      : `아쉬워요! 정답은 "${q.answer}"예요.`;
    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;
    wrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = s.index < total - 1 ? "다음 문제" : "완료하기";
    nextBtn.addEventListener("click", () => {
      if (s.index < total - 1) {
        s.index += 1;
        s.pickedOption = null;
        s.pendingOption = null;
        rerender();
      } else {
        s.finished = true;
        if (!s.finalized && typeof onCompleteStep === "function") {
          s.finalized = true;
          onCompleteStep(lesson, s.score, total);
        }
        rerender();
      }
    });
    fb.append(wrap, nextBtn);
    card.append(fb);
  }

  shell.append(card);
  container.append(shell);
}
