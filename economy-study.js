import { getEconomyStudyPack } from "./economy-study-data.js?v=68";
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
  sim: new Map(),
  ox: new Map(),
  cases: new Map()
};

export function resetEconomySessionForLesson(lessonId) {
  sessionStore.notes.delete(lessonId);
  sessionStore.sim.delete(lessonId);
  sessionStore.ox.delete(lessonId);
  sessionStore.cases.delete(lessonId);
}

const TONE_PALETTE = {
  emerald: { bg: "#ecfdf5", border: "#6ee7b7", badge: "#047857", text: "#065f46" },
  gold: { bg: "#fffbeb", border: "#fcd34d", badge: "#b45309", text: "#78350f" },
  sky: { bg: "#f0f9ff", border: "#7dd3fc", badge: "#0369a1", text: "#0c4a6e" },
  teal: { bg: "#f0fdfa", border: "#5eead4", badge: "#0f766e", text: "#115e59" }
};

export function renderEconomyDiagramSvg(lessonId) {
  const pack = getEconomyStudyPack(lessonId);
  const diag = pack && pack.diagram;
  if (!diag || !Array.isArray(diag.columns) || diag.columns.length === 0) {
    return `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="200" rx="16" fill="#ecfdf5"/><text x="320" y="106" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="20" font-weight="700" fill="#065f46">경제금융 핵심 도식</text></svg>`;
  }

  const cols = diag.columns.slice(0, 4);
  const n = cols.length;
  const padX = 24;
  const gap = 16;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 66;
  const cardH = 152;
  const toneKeys = ["emerald", "gold", "sky", "teal"];

  const colSvg = cols
    .map((col, idx) => {
      const x = padX + idx * (cardW + gap);
      const pal = TONE_PALETTE[col.tone] || TONE_PALETTE[toneKeys[idx % toneKeys.length]];
      const lines = Array.isArray(col.lines) ? col.lines.slice(0, 3) : [];
      const lineSvg = lines
        .map(
          (line, lIdx) =>
            `<text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 90 + lIdx * 23}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="13.5" font-weight="500" fill="#334155">${escapeXml(line)}</text>`
        )
        .join("");

      const badgeW = Math.min(cardW - 22, Math.max(58, String(col.badge || "").length * 13 + 22));
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.8" />
          <rect x="${(x + (cardW - badgeW) / 2).toFixed(1)}" y="${cardY + 14}" width="${badgeW.toFixed(1)}" height="24" rx="12" fill="${pal.badge}" />
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 30}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${escapeXml(col.badge || "")}</text>
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 62}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="16" font-weight="700" fill="${pal.text}">${escapeXml(col.heading || "")}</text>
          ${lineSvg}
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(diag.title || "경제금융 핵심 도식")}">
    <defs>
      <linearGradient id="ecoBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f0fdf4" />
        <stop offset="100%" stop-color="#ecfdf5" />
      </linearGradient>
    </defs>
    <rect width="640" height="240" rx="18" fill="url(#ecoBgGrad)" stroke="#a7f3d0" stroke-width="1.5" />
    <text x="320" y="30" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="700" fill="#065f46">${escapeXml(diag.title || "")}</text>
    <text x="320" y="51" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12.5" font-weight="500" fill="#64748b">${escapeXml(diag.subtitle || "")}</text>
    ${colSvg}
  </svg>`;
}

// ============================================================================
// STEP 1: 경제·금융 노트 (핵심 도식 + [[빈칸]] 가리기 복습)
// ============================================================================
export function renderEconomyNotesStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getEconomyStudyPack(lesson.id);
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
    renderEconomyNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-economy";

  const diagCard = buildInteractiveDiagramCard({
    kicker: "STEP 1 · 경제금융 핵심 도식 & 노트",
    title: `한눈에 보는 ${lesson.number}단원 경제 원리`,
    svgMarkup: renderEconomyDiagramSvg(lesson.id),
    caption: pack.diagramCaption
  });

  const notesCard = document.createElement("section");
  notesCard.className = "social-notes-card";

  const notesTop = document.createElement("div");
  notesTop.className = "social-notes-toolbar";

  const notesTitleWrap = document.createElement("div");
  const notesHeading = document.createElement("h3");
  notesHeading.className = "social-section-title";
  notesHeading.textContent = "경제·금융 핵심 노트 · 빈칸 가리기 복습";
  const notesSub = document.createElement("p");
  notesSub.className = "social-section-sub";
  notesSub.textContent = s.hideMode
    ? "가려진 핵심 용어를 떠올린 뒤 눌러서 모두 확인하면 1단계가 완료돼요!"
    : "핵심 개념을 눈으로 읽은 뒤, '빈칸 가리기 복습'으로 스스로 점검해 보세요.";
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
      btn.setAttribute("aria-label", isRevealed ? tok.value : "가려진 핵심 용어 확인하기");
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
    doneNote.textContent = "✅ 1단계 경제·금융 노트를 완료했어요!";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "2단계: 경제 시뮬레이션 하러 가기 →";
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

  // Glossary Card
  const glossaryCard = document.createElement("section");
  glossaryCard.className = "social-glossary-card";

  const glossaryToggle = document.createElement("button");
  glossaryToggle.type = "button";
  glossaryToggle.className = "social-glossary-toggle";
  glossaryToggle.setAttribute("aria-expanded", String(s.glossaryOpen));
  glossaryToggle.textContent = s.glossaryOpen
    ? `📚 이 단원 경제 용어 사전 접기 (${lesson.items.length}개)`
    : `📚 이 단원 경제 용어 사전 펼쳐 보기 (${lesson.items.length}개)`;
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
      termDiv.append(document.createTextNode(`${item.emoji || "💰"} `), termStrong);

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
// STEP 2: 용돈·경제 시뮬레이션 (실전 선택 미션 3개 + 개념 짝짓기 4쌍)
// ============================================================================
export function renderEconomySimStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getEconomyStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !pack.simulation) return;

  const { title, subtitle, missions, pairs } = pack.simulation;
  if (!sessionStore.sim.has(lesson.id)) {
    sessionStore.sim.set(lesson.id, {
      partA: {
        missions: missions.map((m) => ({
          ...m,
          shuffledOptions: shuffle(m.options)
        })),
        index: 0,
        picked: null,
        solvedCount: stepState.listDone ? missions.length : 0,
        done: Boolean(stepState.listDone)
      },
      partB: {
        leftItems: shuffle(pairs.map((p) => ({ id: p.id, text: p.left }))),
        rightItems: shuffle(pairs.map((p) => ({ id: p.id, text: p.right }))),
        selectedLeftId: null,
        matchedIds: new Set(stepState.listDone ? pairs.map((p) => p.id) : []),
        wrongFlash: null,
        feedback: null,
        done: Boolean(stepState.listDone)
      }
    });
  }

  const sess = sessionStore.sim.get(lesson.id);
  const sA = sess.partA;
  const sB = sess.partB;

  const rerender = () =>
    renderEconomySimStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const allDone = Boolean(stepState.listDone) || (sA.done && sB.done);

  const checkBothComplete = () => {
    if (sA.done && sB.done && !stepState.listDone && typeof onCompleteStep === "function") {
      onCompleteStep(lesson);
      return true;
    }
    return false;
  };

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-economy";

  // Top Banner
  const statusCard = document.createElement("div");
  statusCard.className = `social-activity-banner${allDone ? " is-done" : ""}`;
  const doneParts = (sA.done ? 1 : 0) + (sB.done ? 1 : 0);

  const bannerInfo = document.createElement("div");
  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 2 · 용돈·경제 시뮬레이션";
  const bannerText = document.createElement("p");
  bannerText.className = "social-banner-text";
  bannerText.textContent = allDone
    ? "✅ 실전 선택 미션과 개념 짝짓기를 모두 완료했어요!"
    : "미션 3개와 개념 짝짓기 4쌍을 모두 풀면 3단계(OX 판별)가 열려요!";
  bannerInfo.append(kicker, bannerText);

  const bannerPill = document.createElement("span");
  bannerPill.className = `social-progress-pill${allDone ? " is-done" : ""}`;
  bannerPill.textContent = `완료 ${doneParts} / 2`;
  statusCard.append(bannerInfo, bannerPill);
  shell.append(statusCard);

  // Part A: Real-world financial choice missions (1 at a time)
  const cardA = document.createElement("section");
  cardA.className = "social-activity-card";

  const headA = document.createElement("div");
  headA.className = "social-activity-head";
  const titleWrapA = document.createElement("div");
  const titleA = document.createElement("h3");
  titleA.className = "social-section-title";
  titleA.textContent = `활동 1 · ${title}`;
  const subA = document.createElement("p");
  subA.className = "social-section-sub";
  subA.textContent = subtitle;
  titleWrapA.append(titleA, subA);

  const pillA = document.createElement("span");
  pillA.className = `social-progress-pill${sA.done ? " is-done" : ""}`;
  pillA.textContent = sA.done
    ? `✓ ${missions.length} / ${missions.length}`
    : `${sA.solvedCount} / ${missions.length}`;
  headA.append(titleWrapA, pillA);
  cardA.append(headA);

  if (sA.done) {
    const doneBox = document.createElement("div");
    doneBox.className = "eco-sim-done-card";
    doneBox.textContent = `🎉 실전 경제 선택 미션 ${missions.length}개를 모두 해결했어요!`;
    const replayA = document.createElement("button");
    replayA.type = "button";
    replayA.className = "secondary-btn";
    replayA.textContent = "미션 다시 해 보기";
    replayA.addEventListener("click", () => {
      sA.index = 0;
      sA.picked = null;
      sA.solvedCount = 0;
      sA.done = false;
      sA.missions = missions.map((m) => ({
        ...m,
        shuffledOptions: shuffle(m.options)
      }));
      rerender();
    });
    doneBox.append(replayA);
    cardA.append(doneBox);
  } else {
    const m = sA.missions[sA.index];
    const isAnswered = sA.picked !== null;
    const isRight = isAnswered && sA.picked === m.answer;

    const simBox = document.createElement("div");
    simBox.className = "eco-sim-box";

    const topRow = document.createElement("div");
    topRow.className = "eco-sim-progress";
    const badge = document.createElement("span");
    badge.className = "eco-sim-badge";
    badge.textContent = m.badge;
    const stepText = document.createElement("span");
    stepText.className = "social-section-sub";
    stepText.textContent = `미션 ${sA.index + 1} / ${sA.missions.length}`;
    topRow.append(badge, stepText);

    const sit = document.createElement("p");
    sit.className = "eco-sim-situation";
    sit.textContent = m.situation;

    const qEl = document.createElement("p");
    qEl.className = "eco-sim-question";
    qEl.textContent = `Q. ${m.question}`;

    const choicesWrap = document.createElement("div");
    choicesWrap.className = "eco-sim-choices";

    m.shuffledOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eco-sim-btn";
      btn.textContent = opt;
      btn.dataset.simOption = opt;
      if (isRight) {
        btn.disabled = true;
        if (opt === m.answer) btn.classList.add("is-correct");
      } else if (isAnswered && opt === sA.picked) {
        btn.classList.add("is-wrong");
      }
      btn.addEventListener("click", () => {
        if (isRight) return;
        sA.picked = opt;
        if (opt === m.answer) {
          sA.solvedCount = Math.max(sA.solvedCount, sA.index + 1);
        }
        rerender();
      });
      choicesWrap.append(btn);
    });

    simBox.append(topRow, sit, qEl, choicesWrap);
    cardA.append(simBox);

    if (isAnswered) {
      const fb = document.createElement("p");
      fb.className = `social-inline-feedback ${isRight ? "is-ok" : "is-err"}`;
      fb.textContent = isRight
        ? `✓ 정답이에요! ${m.explain}`
        : `💡 조금 아쉬워요! 다시 생각해 다른 보기를 골라 보세요.`;
      cardA.append(fb);

      if (isRight) {
        const nextRow = document.createElement("div");
        nextRow.className = "social-step-footer";
        const spacer = document.createElement("span");
        spacer.className = "social-done-msg";
        spacer.textContent =
          sA.index < sA.missions.length - 1
            ? "아주 잘 선택했어요!"
            : "마지막 미션까지 성공!";

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "social-primary-btn";
        nextBtn.textContent =
          sA.index < sA.missions.length - 1 ? "다음 미션 →" : "활동 1 완료!";
        nextBtn.addEventListener("click", () => {
          if (sA.index < sA.missions.length - 1) {
            sA.index += 1;
            sA.picked = null;
          } else {
            sA.done = true;
            sA.solvedCount = sA.missions.length;
            if (checkBothComplete()) return;
          }
          rerender();
        });
        nextRow.append(spacer, nextBtn);
        cardA.append(nextRow);
      }
    }
  }

  shell.append(cardA);

  // Part B: 4-Pair Matching (reuses verified social-match-* CSS)
  const cardB = document.createElement("section");
  cardB.className = "social-activity-card";

  const headB = document.createElement("div");
  headB.className = "social-activity-head";
  const titleWrapB = document.createElement("div");
  const titleB = document.createElement("h3");
  titleB.className = "social-section-title";
  titleB.textContent = "활동 2 · 경제 개념 짝짓기";
  const subB = document.createElement("p");
  subB.className = "social-section-sub";
  subB.textContent = "왼쪽 용어를 먼저 누른 뒤, 알맞은 오른쪽 설명을 눌러 4쌍을 연결해 보세요.";
  titleWrapB.append(titleB, subB);

  const pillB = document.createElement("span");
  pillB.className = `social-progress-pill${sB.done ? " is-done" : ""}`;
  pillB.textContent = sB.done
    ? `✓ ${pairs.length} / ${pairs.length}`
    : `${sB.matchedIds.size} / ${pairs.length}`;
  headB.append(titleWrapB, pillB);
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
        sB.feedback = { ok: false, text: "먼저 왼쪽에서 경제 용어를 하나 눌러 선택해 주세요!" };
        rerender();
        return;
      }
      if (sB.selectedLeftId === item.id) {
        sB.matchedIds.add(item.id);
        sB.selectedLeftId = null;
        sB.wrongFlash = null;
        if (sB.matchedIds.size >= pairs.length) {
          sB.done = true;
          sB.feedback = { ok: true, text: "🎉 모든 짝을 완벽하게 연결했어요!" };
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

  // Bottom footer
  const footer = document.createElement("div");
  footer.className = "social-step-footer";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "secondary-btn";
  resetBtn.textContent = "활동 다시 풀기";
  resetBtn.addEventListener("click", () => {
    sessionStore.sim.delete(lesson.id);
    rerender();
  });

  footer.append(resetBtn);

  if (allDone) {
    const nextStepBtn = document.createElement("button");
    nextStepBtn.type = "button";
    nextStepBtn.className = "social-primary-btn";
    nextStepBtn.textContent = "3단계: OX 경제 판별 하러 가기 →";
    nextStepBtn.addEventListener("click", () => onGoNextStep?.());
    footer.append(nextStepBtn);
  } else {
    const hint = document.createElement("span");
    hint.className = "social-footer-hint";
    hint.textContent = `남은 활동 ${2 - doneParts}개를 완료하면 3단계가 열려요.`;
    footer.append(hint);
  }

  shell.append(footer);
  container.append(shell);
}

// ============================================================================
// STEP 3: OX 경제 판별 (단원당 6문제)
// ============================================================================
function createEconomyOxSession(pack, questionList = null) {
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

export function renderEconomyOxStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getEconomyStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.oxQuestions) || pack.oxQuestions.length === 0) return;

  if (!sessionStore.ox.has(lesson.id)) {
    sessionStore.ox.set(lesson.id, createEconomyOxSession(pack));
  }
  const ox = sessionStore.ox.get(lesson.id);
  const total = ox.questions.length;
  const rerender = () =>
    renderEconomyOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-economy";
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
        ? "경제·금융 원리를 모두 정확히 판별했어요! 이제 4단계 실생활 금융 퀴즈가 열렸어요."
        : passed
        ? "4단계 실생활 금융 퀴즈가 열렸어요. 틀린 문제도 한 번 더 복습하면 완벽해요!"
        : `틀린 ${ox.missed.length}문제만 다시 맞히면 바로 3단계가 완료돼요!`;

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    if (ox.missed.length > 0) {
      const retryMissed = document.createElement("button");
      retryMissed.type = "button";
      retryMissed.className = "social-primary-btn";
      retryMissed.textContent = `틀린 ${ox.missed.length}문제만 다시 풀기`;
      retryMissed.addEventListener("click", () => {
        sessionStore.ox.set(lesson.id, createEconomyOxSession(pack, [...ox.missed]));
        rerender();
      });
      actions.append(retryMissed);
    }

    if (passed || stepState.sentencesDone) {
      const next = document.createElement("button");
      next.type = "button";
      next.className = ox.missed.length === 0 ? "social-primary-btn" : "secondary-btn";
      next.textContent = "다음 단계(실생활 금융 퀴즈) →";
      next.addEventListener("click", () => onGoNextStep?.());
      actions.append(next);
    }

    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "secondary-btn";
    restart.textContent = "6문제 전체 다시 풀기";
    restart.addEventListener("click", () => {
      sessionStore.ox.set(lesson.id, createEconomyOxSession(pack));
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
  kicker.textContent = "STEP 3 · OX 경제 판별";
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
// STEP 4: 실생활 금융 퀴즈 (단원당 4문제, 선택 후 정답 확인)
// ============================================================================
export function renderEconomyCaseStep({
  container,
  lesson,
  stepState,
  onRecordProgress,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getEconomyStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.sourceQuestions) || pack.sourceQuestions.length === 0) return;

  if (!sessionStore.cases.has(lesson.id)) {
    sessionStore.cases.set(lesson.id, {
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
  const s = sessionStore.cases.get(lesson.id);
  const total = s.questions.length;
  const rerender = () =>
    renderEconomyCaseStep({
      container,
      lesson,
      stepState,
      onRecordProgress,
      onCompleteStep,
      onGoNextStep
    });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-economy";
  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (s.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent = `실생활 금융 퀴즈 완료! (${s.score} / ${total})`;

    const p = document.createElement("p");
    p.textContent =
      "4단계 경제금융 학습을 모두 마쳤어요! 이제 숙제 확인 10문제를 풀고 +5별과 다음 단원을 열어 보세요.";

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "secondary-btn";
    retry.textContent = "금융 퀴즈 다시 풀기";
    retry.addEventListener("click", () => {
      sessionStore.cases.delete(lesson.id);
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
  prog.textContent = `사례 ${s.index + 1} / ${total}`;
  const pill = document.createElement("span");
  pill.className = "quiz-score-pill";
  pill.textContent = `맞힌 수: ${s.score}`;
  header.append(prog, pill);

  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 4 · 실생활 금융 퀴즈";

  const sourceWrap = document.createElement("div");
  sourceWrap.className = "social-source-box";
  const srcTag = document.createElement("span");
  srcTag.className = "social-source-tag";
  srcTag.textContent = q.sourceTag || "💰 실생활 사례";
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
