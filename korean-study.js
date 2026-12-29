import { getKoreanStudyPack } from "./korean-study-data.js?v=60";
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

const sessionStore = {
  notes: new Map(),
  activity: new Map(),
  ox: new Map(),
  reading: new Map()
};

export function resetKoreanSessionForLesson(lessonId) {
  sessionStore.notes.delete(lessonId);
  sessionStore.activity.delete(lessonId);
  sessionStore.ox.delete(lessonId);
  sessionStore.reading.delete(lessonId);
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

const TONE_PALETTE = {
  rose: { bg: "#fdf2f8", border: "#f9a8d4", badge: "#be185d", text: "#831843" },
  plum: { bg: "#faf5ff", border: "#d8b4fe", badge: "#7e22ce", text: "#581c87" },
  amber: { bg: "#fffbeb", border: "#fcd34d", badge: "#b45309", text: "#78350f" },
  teal: { bg: "#f0fdfa", border: "#5eead4", badge: "#0f766e", text: "#115e59" },
  sky: { bg: "#f0f9ff", border: "#7dd3fc", badge: "#0369a1", text: "#0c4a6e" }
};

export function renderKoreanDiagramSvg(lessonId) {
  const pack = getKoreanStudyPack(lessonId);
  const diag = pack && pack.diagram;
  if (!diag || !Array.isArray(diag.columns) || diag.columns.length === 0) {
    return `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="200" rx="16" fill="#fdf2f8"/><text x="320" y="106" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="20" font-weight="700" fill="#831843">국어 핵심 도식</text></svg>`;
  }

  const cols = diag.columns.slice(0, 4);
  const n = cols.length;
  const padX = 22;
  const gap = 14;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 66;
  const cardH = 152;
  const toneKeys = ["rose", "plum", "sky", "teal"];

  const colSvg = cols
    .map((col, idx) => {
      const x = padX + idx * (cardW + gap);
      const pal = TONE_PALETTE[col.tone] || TONE_PALETTE[toneKeys[idx % toneKeys.length]];
      const lines = Array.isArray(col.lines) ? col.lines.slice(0, 3) : [];
      const lineSvg = lines
        .map(
          (line, lIdx) =>
            `<text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 86 + lIdx * 23}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="${n >= 4 ? "12" : "13.5"}" font-weight="500" fill="#334155">${escapeXml(line)}</text>`
        )
        .join("");

      const badgeW = Math.min(cardW - 18, Math.max(58, String(col.badge || "").length * 12 + 20));
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.8" />
          <rect x="${(x + (cardW - badgeW) / 2).toFixed(1)}" y="${cardY + 14}" width="${badgeW.toFixed(1)}" height="24" rx="12" fill="${pal.badge}" />
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 30}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${escapeXml(col.badge || "")}</text>
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 61}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="${n >= 4 ? "14" : "15.5"}" font-weight="700" fill="${pal.text}">${escapeXml(col.heading || "")}</text>
          ${lineSvg}
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(diag.title || "국어 핵심 도식")}">
    <defs>
      <linearGradient id="korBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff5f9" />
        <stop offset="100%" stop-color="#f8f4ff" />
      </linearGradient>
    </defs>
    <rect width="640" height="240" rx="18" fill="url(#korBgGrad)" stroke="#fbcfe8" stroke-width="1.5" />
    <text x="320" y="30" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="700" fill="#831843">${escapeXml(diag.title || "")}</text>
    <text x="320" y="51" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12.5" font-weight="500" fill="#64748b">${escapeXml(diag.subtitle || "")}</text>
    ${colSvg}
  </svg>`;
}

// ============================================================================
// STEP 1: 어휘 · 문법 노트 (핵심어 가리기 복습 + 도식 카드)
// ============================================================================
export function renderKoreanNotesStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getKoreanStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  const allBlankKeys = [];
  pack.notes.forEach((note, nIdx) => {
    let bIdx = 0;
    parseNoteTokens(note.text).forEach((tok) => {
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

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-korean";

  const diagCard = buildInteractiveDiagramCard({
    kicker: "STEP 1 · 국어 핵심 도식 & 어휘·문법 노트",
    title: `한눈에 보는 ${lesson.number}단원 핵심 정리`,
    svgMarkup: renderKoreanDiagramSvg(lesson.id),
    caption: pack.diagramCaption
  });

  const notesCard = document.createElement("section");
  notesCard.className = "social-notes-card";

  const notesTop = document.createElement("div");
  notesTop.className = "social-notes-toolbar";

  const notesTitleWrap = document.createElement("div");
  const notesHeading = document.createElement("h3");
  notesHeading.className = "social-section-title";
  notesHeading.textContent = "어휘·문법 노트 · 빈칸 가리기 복습";
  const notesSub = document.createElement("p");
  notesSub.className = "social-section-sub";
  notesSub.textContent = s.hideMode
    ? "가려진 핵심어를 머릿속으로 떠올린 뒤 눌러서 모두 확인하면 1단계가 완료돼요!"
    : "핵심어를 눈으로 읽은 뒤, '빈칸 가리기'로 바꿔 스스로 점검해 보세요.";
  notesTitleWrap.append(notesHeading, notesSub);

  const modeControls = document.createElement("div");
  modeControls.className = "social-notes-controls";

  const progressBadge = document.createElement("span");
  progressBadge.className = `social-progress-pill${isDone ? " is-done" : ""}`;
  progressBadge.textContent = isDone
    ? `✓ 노트 확인 완료 (${totalBlanks}/${totalBlanks})`
    : `확인한 빈칸 ${revealedCount} / ${totalBlanks}`;

  const toggleHideBtn = document.createElement("button");
  toggleHideBtn.type = "button";
  toggleHideBtn.className = `social-mode-btn${s.hideMode ? " is-active" : ""}`;
  toggleHideBtn.textContent = s.hideMode ? "전체 보기" : "빈칸 가리기";
  toggleHideBtn.addEventListener("click", () => {
    s.hideMode = !s.hideMode;
    renderKoreanNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  });

  modeControls.append(progressBadge, toggleHideBtn);
  notesTop.append(notesTitleWrap, modeControls);

  const notesList = document.createElement("div");
  notesList.className = "social-notes-list";

  pack.notes.forEach((note, nIdx) => {
    const row = document.createElement("article");
    row.className = "social-note-item";

    const rowTitle = document.createElement("h4");
    rowTitle.className = "social-note-title";
    rowTitle.textContent = `${nIdx + 1}. ${note.title}`;

    const rowBody = document.createElement("p");
    rowBody.className = "social-note-text";

    let bIdx = 0;
    parseNoteTokens(note.text).forEach((tok) => {
      if (tok.type === "text") {
        rowBody.append(document.createTextNode(tok.value));
        return;
      }
      const key = `${nIdx}-${bIdx}`;
      bIdx += 1;
      const revealed = !s.hideMode || s.revealed.has(key);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `social-blank-chip${revealed ? " is-revealed" : " is-hidden"}`;
      btn.textContent = revealed ? tok.value : "터치해서 확인";
      btn.setAttribute("aria-label", revealed ? tok.value : "가려진 핵심어 확인하기");
      btn.addEventListener("click", () => {
        if (!s.hideMode) return;
        s.revealed.add(key);
        const nowDone = allBlankKeys.every((k) => s.revealed.has(k));
        if (nowDone && !stepState.flashcardsDone && typeof onCompleteStep === "function") {
          onCompleteStep(lesson);
        } else {
          renderKoreanNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
        }
      });
      rowBody.append(btn);
    });

    row.append(rowTitle, rowBody);
    notesList.append(row);
  });

  const actionRow = document.createElement("div");
  actionRow.className = "social-step-footer";

  const glossaryBtn = document.createElement("button");
  glossaryBtn.type = "button";
  glossaryBtn.className = "secondary-btn";
  glossaryBtn.textContent = s.glossaryOpen ? "핵심 어휘 사전 닫기" : `핵심 어휘 사전 (${lesson.items.length})`;
  glossaryBtn.addEventListener("click", () => {
    s.glossaryOpen = !s.glossaryOpen;
    renderKoreanNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  });

  const primaryAction = document.createElement("button");
  primaryAction.type = "button";
  primaryAction.className = "primary-btn";
  if (isDone) {
    primaryAction.textContent = "다음 단계(분류·짝짓기) →";
    primaryAction.addEventListener("click", () => onGoNextStep?.());
  } else {
    primaryAction.textContent = "모든 빈칸 열어 보기 (완료)";
    primaryAction.addEventListener("click", () => {
      allBlankKeys.forEach((k) => s.revealed.add(k));
      s.hideMode = true;
      if (typeof onCompleteStep === "function") {
        onCompleteStep(lesson);
      }
    });
  }

  actionRow.append(glossaryBtn, primaryAction);
  notesCard.append(notesTop, notesList, actionRow);

  if (s.glossaryOpen) {
    const gloss = document.createElement("div");
    gloss.className = "social-glossary-grid";
    lesson.items.forEach((item) => {
      const g = document.createElement("div");
      g.className = "social-glossary-card";
      const term = document.createElement("strong");
      term.textContent = `${item.emoji || "📖"} ${item.en}`;
      const mean = document.createElement("p");
      mean.textContent = item.ko;
      const tip = document.createElement("span");
      tip.textContent = item.tip || "";
      g.append(term, mean, tip);
      gloss.append(g);
    });
    notesCard.append(gloss);
  }

  shell.append(diagCard, notesCard);
  container.append(shell);
}

// ============================================================================
// STEP 2: 분류 · 짝짓기 활동
// ============================================================================
export function renderKoreanActivityStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getKoreanStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !pack.activity) return;

  const { partA, partB } = pack.activity;
  if (!sessionStore.activity.has(lesson.id)) {
    sessionStore.activity.set(lesson.id, {
      sorted: {},
      selectedCardId: null,
      sortHint: "",
      sortHintOk: false,
      shuffledCards: shuffle(partA.cards),
      matchLeftOrder: shuffle(partB.pairs),
      matchRightOrder: shuffle(partB.pairs),
      selectedLeftId: null,
      matchedIds: new Set(),
      matchHint: "",
      matchHintOk: false
    });
  }
  const s = sessionStore.activity.get(lesson.id);
  const partADone = partA.cards.every((c) => s.sorted[c.id] === c.bin);
  const partBDone = partB.pairs.every((p) => s.matchedIds.has(p.id));
  const allDone = Boolean(stepState.listDone) || (partADone && partBDone);

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-korean";

  const head = document.createElement("div");
  head.className = "social-activity-banner";
  const headText = document.createElement("div");
  const headKicker = document.createElement("p");
  headKicker.className = "social-kicker";
  headKicker.textContent = "STEP 2 · 국어 어휘·맞춤법 분류 & 짝짓기";
  const headTitle = document.createElement("h3");
  headTitle.className = "social-section-title";
  headTitle.textContent = `${lesson.number}단원 표현 익히기 활동`;
  headText.append(headKicker, headTitle);

  const donePill = document.createElement("span");
  donePill.className = `social-progress-pill${allDone ? " is-done" : ""}`;
  donePill.textContent = allDone
    ? "✓ 2단계 완료!"
    : `분류 ${Object.keys(s.sorted).length}/${partA.cards.length} · 짝짓기 ${s.matchedIds.size}/${partB.pairs.length}`;
  head.append(headText, donePill);
  shell.append(head);

  // Part A: Sort
  const cardA = document.createElement("section");
  cardA.className = "social-notes-card";
  const aTitle = document.createElement("h4");
  aTitle.className = "social-part-title";
  aTitle.textContent = partADone ? `✓ ${partA.title}` : partA.title;
  const aSub = document.createElement("p");
  aSub.className = "social-section-sub";
  aSub.textContent = "카드를 먼저 고른 뒤, 알맞은 바구니를 눌러 분류해 보세요.";
  cardA.append(aTitle, aSub);

  const remaining = s.shuffledCards.filter((c) => !s.sorted[c.id]);
  if (remaining.length > 0) {
    const pool = document.createElement("div");
    pool.className = "social-chip-pool";
    remaining.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `social-sort-card${s.selectedCardId === c.id ? " is-selected" : ""}`;
      btn.textContent = c.text;
      btn.addEventListener("click", () => {
        s.selectedCardId = s.selectedCardId === c.id ? null : c.id;
        s.sortHint = "";
        renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
      });
      pool.append(btn);
    });
    cardA.append(pool);
  }

  const binsWrap = document.createElement("div");
  binsWrap.className = `social-bins-grid cols-${partA.bins.length}`;
  partA.bins.forEach((bin) => {
    const binBtn = document.createElement("div");
    binBtn.className = `social-bin-box${s.selectedCardId ? " is-targetable" : ""}`;
    binBtn.setAttribute("role", "button");
    binBtn.setAttribute("tabindex", "0");

    const binLabel = document.createElement("strong");
    binLabel.className = "social-bin-label";
    binLabel.textContent = bin.label;

    const placedWrap = document.createElement("div");
    placedWrap.className = "social-bin-items";
    partA.cards
      .filter((c) => s.sorted[c.id] === bin.id)
      .forEach((c) => {
        const tag = document.createElement("span");
        tag.className = "social-bin-item";
        tag.textContent = `✓ ${c.text}`;
        placedWrap.append(tag);
      });

    const handlePlace = () => {
      if (!s.selectedCardId) return;
      const cardObj = partA.cards.find((c) => c.id === s.selectedCardId);
      if (!cardObj) return;
      if (cardObj.bin === bin.id) {
        s.sorted[cardObj.id] = bin.id;
        s.selectedCardId = null;
        s.sortHint = `정답! ${cardObj.hint}`;
        s.sortHintOk = true;
        const nextADone = partA.cards.every((c) => s.sorted[c.id] === c.bin);
        if (nextADone && partBDone && !stepState.listDone) {
          onCompleteStep?.(lesson);
          return;
        }
      } else {
        s.sortHint = `다시 생각해 봐요! 힌트: ${cardObj.hint}`;
        s.sortHintOk = false;
      }
      renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
    };

    binBtn.addEventListener("click", handlePlace);
    binBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handlePlace();
      }
    });

    binBtn.append(binLabel, placedWrap);
    binsWrap.append(binBtn);
  });
  cardA.append(binsWrap);

  if (s.sortHint) {
    const hintEl = document.createElement("p");
    hintEl.className = `social-inline-feedback${s.sortHintOk ? " is-ok" : " is-warn"}`;
    hintEl.textContent = s.sortHint;
    cardA.append(hintEl);
  }
  shell.append(cardA);

  // Part B: Match
  const cardB = document.createElement("section");
  cardB.className = "social-notes-card";
  const bTitle = document.createElement("h4");
  bTitle.className = "social-part-title";
  bTitle.textContent = partBDone ? `✓ ${partB.title}` : partB.title;
  const bSub = document.createElement("p");
  bSub.className = "social-section-sub";
  bSub.textContent = partB.instruction;
  cardB.append(bTitle, bSub);

  const matchGrid = document.createElement("div");
  matchGrid.className = "social-match-grid";

  const leftCol = document.createElement("div");
  leftCol.className = "social-match-col";
  s.matchLeftOrder.forEach((pair) => {
    const matched = s.matchedIds.has(pair.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `social-match-btn${matched ? " is-matched" : ""}${s.selectedLeftId === pair.id ? " is-selected" : ""}`;
    btn.disabled = matched;
    btn.textContent = matched ? `✓ ${pair.left}` : pair.left;
    btn.addEventListener("click", () => {
      s.selectedLeftId = s.selectedLeftId === pair.id ? null : pair.id;
      s.matchHint = "";
      renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
    });
    leftCol.append(btn);
  });

  const rightCol = document.createElement("div");
  rightCol.className = "social-match-col";
  s.matchRightOrder.forEach((pair) => {
    const matched = s.matchedIds.has(pair.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `social-match-btn is-right${matched ? " is-matched" : ""}`;
    btn.disabled = matched;
    btn.textContent = matched ? `✓ ${pair.right}` : pair.right;
    btn.addEventListener("click", () => {
      if (!s.selectedLeftId) {
        s.matchHint = "먼저 왼쪽 낱말을 눌러 주세요!";
        s.matchHintOk = false;
        renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
        return;
      }
      if (s.selectedLeftId === pair.id) {
        s.matchedIds.add(pair.id);
        s.selectedLeftId = null;
        s.matchHint = `짝꿍 성공! ${pair.left} ↔ ${pair.right}`;
        s.matchHintOk = true;
        const nextBDone = partB.pairs.every((p) => s.matchedIds.has(p.id));
        if (partADone && nextBDone && !stepState.listDone) {
          onCompleteStep?.(lesson);
          return;
        }
      } else {
        s.matchHint = "서로 다른 짝이에요. 뜻을 다시 비교해 보세요!";
        s.matchHintOk = false;
      }
      renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
    });
    rightCol.append(btn);
  });

  matchGrid.append(leftCol, rightCol);
  cardB.append(matchGrid);

  if (s.matchHint) {
    const mh = document.createElement("p");
    mh.className = `social-inline-feedback${s.matchHintOk ? " is-ok" : " is-warn"}`;
    mh.textContent = s.matchHint;
    cardB.append(mh);
  }
  shell.append(cardB);

  const footer = document.createElement("div");
  footer.className = "social-step-footer";
  const resetActBtn = document.createElement("button");
  resetActBtn.type = "button";
  resetActBtn.className = "secondary-btn";
  resetActBtn.textContent = "활동 다시 풀기";
  resetActBtn.addEventListener("click", () => {
    sessionStore.activity.delete(lesson.id);
    renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  });

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "primary-btn";
  nextBtn.disabled = !allDone;
  nextBtn.textContent = allDone ? "다음 단계(맞춤법·어휘 OX) →" : "분류·짝짓기를 모두 완료해 주세요";
  nextBtn.addEventListener("click", () => onGoNextStep?.());
  footer.append(resetActBtn, nextBtn);
  shell.append(footer);

  container.append(shell);
}

// ============================================================================
// STEP 3: 맞춤법 · 어휘 OX 깨기
// ============================================================================
export function renderKoreanOxStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getKoreanStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.oxQuestions) || pack.oxQuestions.length === 0) return;

  if (!sessionStore.ox.has(lesson.id)) {
    sessionStore.ox.set(lesson.id, {
      questions: pack.oxQuestions,
      index: 0,
      score: 0,
      picked: null,
      finished: false
    });
  }
  const s = sessionStore.ox.get(lesson.id);
  const total = s.questions.length;

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-korean";

  const card = document.createElement("div");
  card.className = "social-notes-card social-quiz-card";

  if (s.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";
    const h3 = document.createElement("h3");
    h3.textContent = `맞춤법·어휘 OX 완료! ${s.score} / ${total}`;
    const p = document.createElement("p");
    p.textContent =
      "헷갈리기 쉬운 표현을 OX로 확실히 점검했어요. 이제 미니 문해력 독해로 넘어가 볼까요?";
    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "secondary-btn";
    retry.textContent = "OX 다시 풀기";
    retry.addEventListener("click", () => {
      sessionStore.ox.delete(lesson.id);
      renderKoreanOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
    });

    const next = document.createElement("button");
    next.type = "button";
    next.className = "primary-btn";
    next.textContent = "다음 단계(미니 문해력 독해) →";
    next.addEventListener("click", () => onGoNextStep?.());

    actions.append(retry, next);
    res.append(h3, p, actions);
    card.append(res);
    shell.append(card);
    container.append(shell);
    return;
  }

  const q = s.questions[s.index];
  const answered = s.picked !== null;
  const correct = answered && s.picked === q.answer;

  const header = document.createElement("div");
  header.className = "quiz-header";
  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `OX ${s.index + 1} / ${total}`;
  const pill = document.createElement("span");
  pill.className = "quiz-score-pill";
  pill.textContent = `맞힌 수: ${s.score}`;
  header.append(prog, pill);

  const kicker = document.createElement("p");
  kicker.className = "social-kicker";
  kicker.textContent = "STEP 3 · 문장이 바르면 O, 틀리면 X를 눌러 보세요";

  const stmt = document.createElement("p");
  stmt.className = "social-ox-statement";
  stmt.textContent = q.statement;

  const btnRow = document.createElement("div");
  btnRow.className = "social-ox-btn-row";

  [
    { id: "O", symbol: "O", label: "맞아요" },
    { id: "X", symbol: "X", label: "틀려요" }
  ].forEach((choice) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `social-ox-btn is-${choice.id.toLowerCase()}`;
    b.disabled = answered;
    if (answered) {
      if (choice.id === q.answer) b.classList.add("is-correct");
      else if (choice.id === s.picked) b.classList.add("is-wrong");
    }
    const sym = document.createElement("span");
    sym.className = "social-ox-symbol";
    sym.textContent = choice.symbol;
    const lbl = document.createElement("span");
    lbl.textContent = choice.label;
    b.append(sym, lbl);
    b.addEventListener("click", () => {
      if (answered) return;
      s.picked = choice.id;
      if (choice.id === q.answer) s.score += 1;
      renderKoreanOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
    });
    btnRow.append(b);
  });

  card.append(header, kicker, stmt, btnRow);

  if (answered) {
    const fb = document.createElement("div");
    fb.className = `quiz-feedback ${correct ? "is-correct" : "is-wrong"}`;
    const wrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = correct
      ? `정답이에요! (${q.answer})`
      : `아쉬워요! 정답은 "${q.answer}"예요.`;
    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;
    wrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = s.index < total - 1 ? "다음 OX" : "완료하기";
    nextBtn.addEventListener("click", () => {
      if (s.index < total - 1) {
        s.index += 1;
        s.picked = null;
        renderKoreanOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
      } else {
        s.finished = true;
        if (!stepState.sentencesDone && typeof onCompleteStep === "function") {
          onCompleteStep(lesson, s.score, total);
        } else {
          renderKoreanOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
        }
      }
    });
    fb.append(wrap, nextBtn);
    card.append(fb);
  }

  shell.append(card);
  container.append(shell);
}

// ============================================================================
// STEP 4: 미니 문해력 독해 (지문 읽기 + 보기 선택 후 정답 확인)
// ============================================================================
export function renderKoreanReadingStep({
  container,
  lesson,
  stepState,
  onRecordProgress,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getKoreanStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.sourceQuestions) || pack.sourceQuestions.length === 0) return;

  if (!sessionStore.reading.has(lesson.id)) {
    sessionStore.reading.set(lesson.id, {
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
  const s = sessionStore.reading.get(lesson.id);
  const total = s.questions.length;
  const rerender = () =>
    renderKoreanReadingStep({
      container,
      lesson,
      stepState,
      onRecordProgress,
      onCompleteStep,
      onGoNextStep
    });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-korean";
  const card = document.createElement("div");
  card.className = "social-notes-card social-quiz-card";

  if (s.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";
    const h3 = document.createElement("h3");
    h3.textContent = `미니 문해력 독해 완료! ${s.score} / ${total}`;
    const p = document.createElement("p");
    p.textContent =
      "4단계 학습을 모두 마쳤어요! 이제 숙제 확인 10문제를 풀고 +5별과 다음 단원을 열어 보세요.";
    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "secondary-btn";
    retry.textContent = "독해 다시 풀기";
    retry.addEventListener("click", () => {
      sessionStore.reading.delete(lesson.id);
      rerender();
    });

    const next = document.createElement("button");
    next.type = "button";
    next.className = "primary-btn";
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
  prog.textContent = `독해 ${s.index + 1} / ${total}`;
  const pill = document.createElement("span");
  pill.className = "quiz-score-pill";
  pill.textContent = `맞힌 수: ${s.score}`;
  header.append(prog, pill);

  const sourceWrap = document.createElement("div");
  sourceWrap.className = "social-source-box";
  const srcTag = document.createElement("span");
  srcTag.className = "social-source-tag";
  srcTag.textContent = q.sourceTag || "📖 지문 읽기";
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

  card.append(header, sourceWrap, qTitle, optsWrap);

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
    nextBtn.textContent = s.index < total - 1 ? "다음 지문" : "완료하기";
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
