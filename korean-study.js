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

  const rerender = () =>
    renderKoreanNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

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
    : "핵심어를 눈으로 읽은 뒤, '빈칸 가리기 복습'으로 바꿔 스스로 점검해 보세요.";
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

  pack.notes.forEach((note, nIdx) => {
    const itemCard = document.createElement("article");
    itemCard.className = "social-note-item";

    const h4 = document.createElement("h4");
    h4.className = "social-note-item-title";
    h4.textContent = `${nIdx + 1}. ${note.title}`;

    const p = document.createElement("p");
    p.className = "social-note-item-text";

    let bIdx = 0;
    parseNoteTokens(note.text).forEach((tok) => {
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
      btn.setAttribute("aria-label", isRevealed ? tok.value : "가려진 핵심어 확인하기");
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

    itemCard.append(h4, p);
    notesList.append(itemCard);
  });

  const footerRow = document.createElement("div");
  footerRow.className = "social-step-footer";

  if (isDone) {
    const doneNote = document.createElement("span");
    doneNote.className = "social-done-msg";
    doneNote.textContent = "✅ 1단계 개념·구조 노트를 완료했어요!";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "2단계: 분류·짝짓기 하러 가기 →";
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

  // Separate Glossary Card (matches social-study.js)
  const glossaryCard = document.createElement("section");
  glossaryCard.className = "social-glossary-card";

  const glossaryToggle = document.createElement("button");
  glossaryToggle.type = "button";
  glossaryToggle.className = "social-glossary-toggle";
  glossaryToggle.setAttribute("aria-expanded", String(s.glossaryOpen));
  glossaryToggle.textContent = s.glossaryOpen
    ? `📚 이 단원 핵심 어휘 사전 접기 (${lesson.items.length}개)`
    : `📚 이 단원 핵심 어휘 사전 펼쳐 보기 (${lesson.items.length}개)`;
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
      termDiv.append(document.createTextNode(`${item.emoji || "📖"} `), termStrong);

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
// STEP 2: 분류 · 짝짓기 활동 (1카드씩 분류 바구니 + 4쌍 짝짓기)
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
      partA: {
        queue: shuffle(partA.cards),
        placed: {},
        feedback: null,
        done: false
      },
      partB: {
        leftItems: shuffle(partB.pairs.map((p) => ({ id: p.id, text: p.left }))),
        rightItems: shuffle(partB.pairs.map((p) => ({ id: p.id, text: p.right }))),
        selectedLeftId: null,
        matchedIds: new Set(),
        wrongFlash: null,
        feedback: null,
        done: false
      }
    });
  }
  const sess = sessionStore.activity.get(lesson.id);
  const sA = sess.partA;
  const sB = sess.partB;

  const rerender = () =>
    renderKoreanActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const allDone = Boolean(stepState.listDone) || (sA.done && sB.done);

  const checkBothComplete = () => {
    if (sA.done && sB.done && !stepState.listDone && typeof onCompleteStep === "function") {
      onCompleteStep(lesson);
      return true;
    }
    return false;
  };

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-korean";

  // Status banner
  const statusCard = document.createElement("div");
  statusCard.className = `social-activity-banner${allDone ? " is-done" : ""}`;
  const doneParts = (sA.done ? 1 : 0) + (sB.done ? 1 : 0);

  const bannerInfo = document.createElement("div");
  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 2 · 국어 어휘·맞춤법 분류 & 짝짓기";
  const bannerText = document.createElement("p");
  bannerText.className = "social-banner-text";
  bannerText.textContent = allDone
    ? "✅ 활동 1과 활동 2를 모두 완료했어요!"
    : `활동 1과 활동 2를 모두 완성하면 3단계(OX 국어 판별)가 열려요. (진행: ${doneParts} / 2)`;
  bannerInfo.append(kicker, bannerText);
  statusCard.append(bannerInfo);

  if (allDone) {
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "3단계: OX 국어 판별 →";
    nextBtn.addEventListener("click", () => onGoNextStep?.());
    statusCard.append(nextBtn);
  }
  shell.append(statusCard);

  // ---------------- PART A: SORT (1 active card -> tap bin) ----------------
  const cardA = document.createElement("section");
  cardA.className = `social-activity-card${sA.done ? " is-completed" : ""}`;

  const headA = document.createElement("div");
  headA.className = "social-activity-head";
  const headAText = document.createElement("div");
  const titleA = document.createElement("h3");
  titleA.className = "social-section-title";
  titleA.textContent = partA.title;
  const subA = document.createElement("p");
  subA.className = "social-section-sub";
  subA.textContent = partA.instruction || "아래 카드를 알맞은 분류 바구니(칸)에 넣어 보세요.";
  headAText.append(titleA, subA);

  const pillA = document.createElement("span");
  pillA.className = `social-progress-pill${sA.done ? " is-done" : ""}`;
  pillA.textContent = sA.done
    ? "✓ 완료"
    : `${partA.cards.length - sA.queue.length} / ${partA.cards.length}`;
  headA.append(headAText, pillA);
  cardA.append(headA);

  const currentCard = sA.queue[0] || null;
  if (currentCard) {
    const activeCardBox = document.createElement("div");
    activeCardBox.className = "social-sort-active-card";

    const counter = document.createElement("span");
    counter.className = "social-sort-counter";
    counter.textContent = `남은 카드 ${sA.queue.length} / ${partA.cards.length}`;

    const prompt = document.createElement("p");
    prompt.className = "social-sort-prompt";
    prompt.textContent = currentCard.text;

    const guide = document.createElement("p");
    guide.className = "social-sort-guide";
    guide.textContent = "아래 알맞은 분류 바구니(칸)를 눌러 담아 주세요!";

    activeCardBox.append(counter, prompt, guide);
    cardA.append(activeCardBox);
  }

  if (sA.feedback) {
    const fb = document.createElement("p");
    fb.className = `social-inline-feedback ${sA.feedback.ok ? "is-ok" : "is-err"}`;
    fb.textContent = sA.feedback.text;
    cardA.append(fb);
  }

  const binsGrid = document.createElement("div");
  binsGrid.className = `social-sort-bins is-cols-${partA.bins.length}`;

  partA.bins.forEach((bin) => {
    const binBtn = document.createElement("button");
    binBtn.type = "button";
    binBtn.className = "social-sort-bin";
    binBtn.dataset.binId = bin.id;
    binBtn.disabled = !currentCard;

    const binTitle = document.createElement("span");
    binTitle.className = "social-sort-bin-title";
    binTitle.textContent = bin.label;

    const placedList = document.createElement("div");
    placedList.className = "social-sort-placed-list";
    const items = sA.placed[bin.id] || [];
    if (items.length === 0) {
      const empty = document.createElement("span");
      empty.className = "social-sort-bin-empty";
      empty.textContent = currentCard ? "여기를 눌러 담기" : "비어 있음";
      placedList.append(empty);
    } else {
      items.forEach((c) => {
        const chip = document.createElement("span");
        chip.className = "social-sort-placed-chip";
        chip.textContent = `✓ ${c.text}`;
        placedList.append(chip);
      });
    }

    binBtn.append(binTitle, placedList);
    binBtn.addEventListener("click", () => {
      if (!currentCard) return;
      if (currentCard.bin === bin.id) {
        if (!sA.placed[bin.id]) sA.placed[bin.id] = [];
        sA.placed[bin.id].push(currentCard);
        sA.queue.shift();
        sA.feedback = { ok: true, text: `✓ 정답이에요! (${currentCard.hint})` };
        if (sA.queue.length === 0) {
          sA.done = true;
          sA.feedback = { ok: true, text: "🎉 모든 카드를 정확하게 분류했어요!" };
          if (checkBothComplete()) return;
        }
      } else {
        sA.feedback = { ok: false, text: `💡 다시 생각해 볼까요? 힌트: ${currentCard.hint}` };
      }
      rerender();
    });

    binsGrid.append(binBtn);
  });
  cardA.append(binsGrid);
  shell.append(cardA);

  // ---------------- PART B: MATCH PAIRS ----------------
  const cardB = document.createElement("section");
  cardB.className = `social-activity-card${sB.done ? " is-completed" : ""}`;

  const headB = document.createElement("div");
  headB.className = "social-activity-head";
  const headBText = document.createElement("div");
  const titleB = document.createElement("h3");
  titleB.className = "social-section-title";
  titleB.textContent = partB.title;
  const subB = document.createElement("p");
  subB.className = "social-section-sub";
  subB.textContent = partB.instruction;
  headBText.append(titleB, subB);

  const pillB = document.createElement("span");
  pillB.className = `social-progress-pill${sB.done ? " is-done" : ""}`;
  pillB.textContent = sB.done ? "✓ 완료" : `${sB.matchedIds.size} / ${partB.pairs.length}`;
  headB.append(headBText, pillB);
  cardB.append(headB);

  if (sB.feedback) {
    const fb = document.createElement("p");
    fb.className = `social-inline-feedback ${sB.feedback.ok ? "is-ok" : "is-err"}`;
    fb.textContent = sB.feedback.text;
    cardB.append(fb);
  }

  const matchGrid = document.createElement("div");
  matchGrid.className = "social-match-grid";

  const leftCol = document.createElement("div");
  leftCol.className = "social-match-col";
  sB.leftItems.forEach((item) => {
    const matched = sB.matchedIds.has(item.id);
    const selected = sB.selectedLeftId === item.id;
    const isWrong = sB.wrongFlash && sB.wrongFlash.leftId === item.id;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "social-match-btn is-left";
    btn.dataset.matchLeftId = item.id;
    if (matched) btn.classList.add("is-matched");
    if (selected) btn.classList.add("is-selected");
    if (isWrong) btn.classList.add("is-wrong");
    btn.disabled = matched;
    btn.textContent = matched ? `✓ ${item.text}` : item.text;
    btn.addEventListener("click", () => {
      if (matched) return;
      sB.selectedLeftId = item.id;
      sB.wrongFlash = null;
      sB.feedback = null;
      rerender();
    });
    leftCol.append(btn);
  });

  const rightCol = document.createElement("div");
  rightCol.className = "social-match-col";
  sB.rightItems.forEach((item) => {
    const matched = sB.matchedIds.has(item.id);
    const isWrong = sB.wrongFlash && sB.wrongFlash.rightId === item.id;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "social-match-btn is-right";
    btn.dataset.matchRightId = item.id;
    if (matched) btn.classList.add("is-matched");
    if (isWrong) btn.classList.add("is-wrong");
    btn.disabled = matched;
    btn.textContent = matched ? `✓ ${item.text}` : item.text;
    btn.addEventListener("click", () => {
      if (matched) return;
      if (!sB.selectedLeftId) {
        sB.feedback = { ok: false, text: "먼저 왼쪽에서 표현을 하나 눌러 선택해 주세요!" };
        rerender();
        return;
      }
      if (sB.selectedLeftId === item.id) {
        sB.matchedIds.add(item.id);
        sB.selectedLeftId = null;
        sB.wrongFlash = null;
        if (sB.matchedIds.size >= partB.pairs.length) {
          sB.done = true;
          sB.feedback = { ok: true, text: "🎉 모든 짝을 완벽하게 맞혔어요!" };
          if (checkBothComplete()) return;
        } else {
          sB.feedback = { ok: true, text: "✓ 짝이 딱 맞아요!" };
        }
      } else {
        sB.wrongFlash = { leftId: sB.selectedLeftId, rightId: item.id };
        sB.feedback = { ok: false, text: "💡 짝이 맞지 않아요. 다시 한 번 연결해 보세요!" };
      }
      rerender();
    });
    rightCol.append(btn);
  });

  matchGrid.append(leftCol, rightCol);
  cardB.append(matchGrid);
  shell.append(cardB);

  const footer = document.createElement("div");
  footer.className = "social-step-footer";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "secondary-btn";
  resetBtn.textContent = "활동 다시 풀기";
  resetBtn.addEventListener("click", () => {
    sessionStore.activity.delete(lesson.id);
    rerender();
  });

  const bottomNext = document.createElement("button");
  bottomNext.type = "button";
  bottomNext.className = "social-primary-btn";
  bottomNext.disabled = !allDone;
  bottomNext.textContent = allDone ? "다음 단계(OX 국어 판별) →" : "분류·짝짓기를 모두 완료해 주세요";
  bottomNext.addEventListener("click", () => {
    if (allDone) onGoNextStep?.();
  });

  footer.append(resetBtn, bottomNext);
  shell.append(footer);
  container.append(shell);
}

// ============================================================================
// STEP 3: 맞춤법 · 어휘 OX 판별
// ============================================================================
function createKoreanOxSession(pack, questionList = null) {
  return {
    questions: questionList || shuffle(pack.oxQuestions),
    index: 0,
    picked: null,
    score: 0,
    missed: [],
    isRetryRound: Boolean(questionList),
    finished: false
  };
}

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
    sessionStore.ox.set(lesson.id, createKoreanOxSession(pack));
  }
  const ox = sessionStore.ox.get(lesson.id);
  const total = ox.questions.length;

  const rerender = () =>
    renderKoreanOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-korean";
  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (ox.finished) {
    const passed = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= total - 1);

    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent =
      ox.missed.length === 0
        ? `🎉 맞춤법·어휘 OX 완료! (${ox.score} / ${total})`
        : passed
        ? `👍 잘했어요! (${ox.score} / ${total}) — 3단계 완료!`
        : `조금만 더! (${ox.score} / ${total}) — 틀린 문제를 다시 확인해 볼까요?`;

    const desc = document.createElement("p");
    desc.textContent =
      ox.missed.length === 0
        ? "헷갈리기 쉬운 국어 표현을 모두 정확히 판별했어요! 이제 4단계 지문 독해 퀴즈가 열렸어요."
        : passed
        ? "4단계 지문 독해 퀴즈가 열렸어요. 틀린 문제도 한 번 더 복습하면 완벽해요!"
        : `틀린 ${ox.missed.length}문제만 다시 맞히면 바로 3단계가 완료돼요!`;

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    if (ox.missed.length > 0) {
      const retryMissed = document.createElement("button");
      retryMissed.type = "button";
      retryMissed.className = "social-primary-btn";
      retryMissed.textContent = `틀린 ${ox.missed.length}문제만 다시 풀기`;
      retryMissed.addEventListener("click", () => {
        sessionStore.ox.set(lesson.id, createKoreanOxSession(pack, [...ox.missed]));
        rerender();
      });
      actions.append(retryMissed);
    }

    if (passed || stepState.sentencesDone) {
      const next = document.createElement("button");
      next.type = "button";
      next.className = ox.missed.length === 0 ? "social-primary-btn" : "secondary-btn";
      next.textContent = "다음 단계(지문 독해 퀴즈) →";
      next.addEventListener("click", () => onGoNextStep?.());
      actions.append(next);
    }

    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "secondary-btn";
    restart.textContent = "6문제 전체 다시 풀기";
    restart.addEventListener("click", () => {
      sessionStore.ox.set(lesson.id, createKoreanOxSession(pack));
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
  kicker.textContent = "STEP 3 · OX 국어 판별";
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
  card.className = "social-ox-card";

  if (s.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent = `미니 문해력 독해 완료! (${s.score} / ${total})`;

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
  prog.textContent = `독해 ${s.index + 1} / ${total}`;
  const pill = document.createElement("span");
  pill.className = "quiz-score-pill";
  pill.textContent = `맞힌 수: ${s.score}`;
  header.append(prog, pill);

  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 4 · 지문 독해 퀴즈";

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
