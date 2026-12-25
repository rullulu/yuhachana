import { getSocialStudyPack } from "./social-study-data.js?v=34";
import { renderSocialDiagramSvg } from "./social-diagrams.js?v=34";
import { buildInteractiveDiagramCard } from "./diagram-viewer.js?v=34";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Per-lesson transient UI session state for Social Studies steps
const sessionStore = {
  notes: new Map(),
  activity: new Map(),
  ox: new Map(),
  source: new Map()
};

export function resetSocialSessionForLesson(lessonId) {
  sessionStore.notes.delete(lessonId);
  sessionStore.activity.delete(lessonId);
  sessionStore.ox.delete(lessonId);
  sessionStore.source.delete(lessonId);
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

// ============================================================================
// STEP 1: 요점 · 도식 노트 (백지 복습 모드)
// ============================================================================
export function renderSocialNotesStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getSocialStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  // Count total blanks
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
  shell.className = "social-step-shell";

  // 1) Visual Diagram Card (with mobile wide-scroll & fullscreen zoom/rotate)
  const diagCard = buildInteractiveDiagramCard({
    kicker: "STEP 1 · 그림 자료 & 요점 노트",
    title: `한눈에 보는 ${lesson.number}단원 핵심 도식`,
    svgMarkup: renderSocialDiagramSvg(lesson.id),
    caption: pack.diagramCaption
  });

  // 2) Interactive Notes with Blank-Recall Mode
  const notesCard = document.createElement("section");
  notesCard.className = "social-notes-card";

  const notesTop = document.createElement("div");
  notesTop.className = "social-notes-toolbar";

  const notesTitleWrap = document.createElement("div");
  const notesHeading = document.createElement("h3");
  notesHeading.className = "social-section-title";
  notesHeading.textContent = "핵심 요점 노트 · 빈칸 가리기 복습";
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
  progressBadge.id = "social-notes-progress";
  progressBadge.textContent = isDone
    ? `✓ 핵심어 확인 완료 (${totalBlanks}/${totalBlanks})`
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
    renderSocialNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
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
      } else {
        const key = `${nIdx}-${bIdx}`;
        bIdx += 1;
        const isRevealed = !s.hideMode || s.revealed.has(key);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `social-blank-chip${isRevealed ? " is-revealed" : " is-hidden"}`;
        btn.dataset.blankKey = key;
        btn.textContent = isRevealed ? tok.value : "???";
        btn.title = isRevealed ? "다시 가리려면 클릭" : "눌러서 핵심어 확인";
        btn.addEventListener("click", () => {
          if (s.hideMode) {
            if (s.revealed.has(key)) {
              s.revealed.delete(key);
            } else {
              s.revealed.add(key);
              if (s.revealed.size >= totalBlanks && !stepState.flashcardsDone) {
                onCompleteStep(lesson);
                return;
              }
            }
          } else {
            s.revealed.add(key);
          }
          renderSocialNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
        });
        p.append(btn);
      }
    });

    itemCard.append(h4, p);
    notesList.append(itemCard);
  });

  // Footer action bar
  const footerRow = document.createElement("div");
  footerRow.className = "social-step-footer";

  if (stepState.flashcardsDone) {
    const doneNote = document.createElement("span");
    doneNote.className = "social-done-msg";
    doneNote.textContent = "✅ 1단계 요점·도식 노트를 완료했어요!";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "btn-social-step1-next";
    nextBtn.className = "social-primary-btn";
    const isTimeline = Boolean(pack?.activity?.partA?.type === "timeline");
    const step2Label = isTimeline
      ? lesson.id.startsWith("soc2-")
        ? "연표·짝짓기"
        : "순서·짝짓기"
      : "분류·짝짓기";
    nextBtn.textContent = `2단계: ${step2Label} 하러 가기 →`;
    nextBtn.addEventListener("click", () => onGoNextStep());

    footerRow.append(doneNote, nextBtn);
  } else {
    const hintText = document.createElement("span");
    hintText.className = "social-footer-hint";
    hintText.textContent = `남은 핵심어 ${Math.max(0, totalBlanks - revealedCount)}개를 모두 눌러 확인하거나 아래 버튼으로 완료하세요.`;

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.id = "btn-social-notes-complete";
    completeBtn.className = "social-primary-btn";
    completeBtn.disabled = s.hideMode && revealedCount < totalBlanks;
    completeBtn.textContent =
      s.hideMode && revealedCount < totalBlanks
        ? `핵심어 ${totalBlanks - revealedCount}개 더 확인하기`
        : "요점 노트 학습 완료 ✓";
    completeBtn.addEventListener("click", () => {
      allBlankKeys.forEach((k) => s.revealed.add(k));
      onCompleteStep(lesson);
    });

    footerRow.append(hintText, completeBtn);
  }

  notesCard.append(notesTop, notesList, footerRow);

  // 3) Compact Term Glossary
  const glossaryCard = document.createElement("section");
  glossaryCard.className = "social-glossary-card";

  const glossaryToggle = document.createElement("button");
  glossaryToggle.type = "button";
  glossaryToggle.className = "social-glossary-toggle";
  glossaryToggle.setAttribute("aria-expanded", String(s.glossaryOpen));
  glossaryToggle.textContent = s.glossaryOpen
    ? `📚 이 단원 핵심 용어 사전 접기 (${lesson.items.filter((i) => i.type === "word").length}개)`
    : `📚 이 단원 핵심 용어 사전 펼쳐 보기 (${lesson.items.filter((i) => i.type === "word").length}개)`;
  glossaryToggle.addEventListener("click", () => {
    s.glossaryOpen = !s.glossaryOpen;
    renderSocialNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  });
  glossaryCard.append(glossaryToggle);

  if (s.glossaryOpen) {
    const grid = document.createElement("div");
    grid.className = "social-glossary-grid";
    lesson.items
      .filter((i) => i.type === "word")
      .forEach((item) => {
        const card = document.createElement("div");
        card.className = "social-glossary-item";
        card.innerHTML = `
          <div class="social-glossary-term">${item.emoji || "📌"} <strong>${item.en}</strong></div>
          <p class="social-glossary-def">${item.ko}</p>
          ${item.tip ? `<p class="social-glossary-tip">💡 ${item.tip}</p>` : ""}
        `;
        grid.append(card);
      });
    glossaryCard.append(grid);
  }

  shell.append(diagCard, notesCard, glossaryCard);
  container.append(shell);
}

// ============================================================================
// STEP 2: 분류·짝짓기 (1학기) / 역사 연표·짝짓기 (2학기)
// ============================================================================
function createActivitySession(pack) {
  const partA = pack.activity.partA;
  const partB = pack.activity.partB;

  const partAState =
    partA.type === "sort"
      ? {
          type: "sort",
          queue: shuffle(partA.cards),
          placed: {}, // binId -> [card]
          feedback: null,
          done: false
        }
      : {
          type: "timeline",
          pool: shuffle(partA.events),
          pickedIds: [],
          checked: false,
          wrongIndices: [],
          feedback: null,
          done: false
        };

  const partBState = {
    leftItems: shuffle(partB.pairs.map((p) => ({ id: p.id, text: p.left }))),
    rightItems: shuffle(partB.pairs.map((p) => ({ id: p.id, text: p.right }))),
    selectedLeftId: null,
    matchedIds: new Set(),
    wrongFlash: null,
    feedback: null,
    done: false
  };

  return { partA: partAState, partB: partBState };
}

export function renderSocialActivityStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getSocialStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  if (!sessionStore.activity.has(lesson.id)) {
    sessionStore.activity.set(lesson.id, createActivitySession(pack));
  }
  const sess = sessionStore.activity.get(lesson.id);
  const { partA: cfgA, partB: cfgB } = pack.activity;

  const checkBothComplete = () => {
    if (sess.partA.done && sess.partB.done && !stepState.listDone) {
      onCompleteStep(lesson);
      return true;
    }
    return false;
  };

  const rerender = () => {
    renderSocialActivityStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  };

  const shell = document.createElement("div");
  shell.className = "social-step-shell";

  // Status banner
  const statusCard = document.createElement("div");
  statusCard.className = `social-activity-banner${stepState.listDone ? " is-done" : ""}`;
  const doneParts = (sess.partA.done ? 1 : 0) + (sess.partB.done ? 1 : 0);
  statusCard.innerHTML = `
    <div>
      <span class="social-step-kicker">STEP 2 · ${cfgA.type === "timeline" ? "역사 연표 & 짝짓기" : "개념 분류 & 짝짓기"}</span>
      <p class="social-banner-text">${
        stepState.listDone
          ? "✅ 활동 1과 활동 2를 모두 완료했어요!"
          : `활동 1과 활동 2를 모두 완성하면 3단계(OX 오개념 깨기)가 열려요. (진행: ${doneParts} / 2)`
      }</p>
    </div>
  `;
  if (stepState.listDone) {
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "btn-social-step2-next";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "3단계: OX 오개념 깨기 →";
    nextBtn.addEventListener("click", () => onGoNextStep());
    statusCard.append(nextBtn);
  }
  shell.append(statusCard);

  // ---------------- PART A: SORT OR TIMELINE ----------------
  const cardA = document.createElement("section");
  cardA.className = `social-activity-card${sess.partA.done ? " is-completed" : ""}`;

  const headA = document.createElement("div");
  headA.className = "social-activity-head";
  headA.innerHTML = `
    <div>
      <h3 class="social-section-title">${cfgA.title}</h3>
      <p class="social-section-sub">${cfgA.instruction}</p>
    </div>
    <span class="social-progress-pill${sess.partA.done ? " is-done" : ""}">
      ${sess.partA.done ? "✓ 완료" : "진행 중"}
    </span>
  `;
  cardA.append(headA);

  if (cfgA.type === "sort") {
    const sA = sess.partA;
    const currentCard = sA.queue[0] || null;

    if (currentCard) {
      const activeCardBox = document.createElement("div");
      activeCardBox.className = "social-sort-active-card";
      activeCardBox.innerHTML = `
        <span class="social-sort-counter">남은 카드 ${sA.queue.length} / ${cfgA.cards.length}</span>
        <p class="social-sort-prompt" id="social-sort-current-text">${currentCard.text}</p>
        <p class="social-sort-guide">아래 알맞은 바구니를 눌러 넣어 주세요!</p>
      `;
      cardA.append(activeCardBox);
    }

    if (sA.feedback) {
      const fb = document.createElement("p");
      fb.className = `social-inline-feedback ${sA.feedback.ok ? "is-ok" : "is-err"}`;
      fb.textContent = sA.feedback.text;
      cardA.append(fb);
    }

    const binsGrid = document.createElement("div");
    binsGrid.className = `social-sort-bins is-cols-${cfgA.bins.length}`;

    cfgA.bins.forEach((bin) => {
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
  } else {
    // TIMELINE ORDERING
    const sA = sess.partA;
    const total = cfgA.events.length;

    const slotsWrap = document.createElement("div");
    slotsWrap.className = "social-timeline-slots";

    for (let i = 0; i < total; i += 1) {
      const pickedId = sA.pickedIds[i];
      const ev = pickedId ? cfgA.events.find((e) => e.id === pickedId) : null;
      const isWrong = sA.checked && sA.wrongIndices.includes(i);
      const isRight = sA.checked && ev && !isWrong;

      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "social-timeline-slot";
      if (ev) slot.classList.add("is-filled");
      if (isRight) slot.classList.add("is-correct");
      if (isWrong) slot.classList.add("is-wrong");
      slot.disabled = !ev || sA.done;

      const numBadge = document.createElement("span");
      numBadge.className = "social-timeline-num";
      numBadge.textContent = `${i + 1}`;

      const body = document.createElement("span");
      body.className = "social-timeline-text";
      body.textContent = ev ? ev.label : i === 0 ? "가장 먼저 일어난 사건 선택" : `${i + 1}번째 사건 선택`;

      slot.append(numBadge, body);
      if (ev && (sA.done || isRight)) {
        const era = document.createElement("span");
        era.className = "social-timeline-era";
        era.textContent = ev.era;
        slot.append(era);
      }

      slot.addEventListener("click", () => {
        if (!ev || sA.done) return;
        sA.pickedIds.splice(i, 1);
        sA.checked = false;
        sA.wrongIndices = [];
        sA.feedback = null;
        rerender();
      });

      slotsWrap.append(slot);
    }

    cardA.append(slotsWrap);

    if (!sA.done) {
      const poolWrap = document.createElement("div");
      poolWrap.className = "social-timeline-pool";
      sA.pool.forEach((ev) => {
        const used = sA.pickedIds.includes(ev.id);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `social-timeline-chip${used ? " is-used" : ""}`;
        chip.dataset.eventId = ev.id;
        chip.disabled = used;
        chip.textContent = ev.label;
        chip.addEventListener("click", () => {
          if (used || sA.pickedIds.length >= total) return;
          sA.pickedIds.push(ev.id);
          sA.checked = false;
          sA.wrongIndices = [];
          sA.feedback = null;
          rerender();
        });
        poolWrap.append(chip);
      });
      cardA.append(poolWrap);

      const actionRow = document.createElement("div");
      actionRow.className = "social-timeline-actions";

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "secondary-btn";
      resetBtn.textContent = "다시 고르기";
      resetBtn.disabled = sA.pickedIds.length === 0;
      resetBtn.addEventListener("click", () => {
        sA.pickedIds = [];
        sA.checked = false;
        sA.wrongIndices = [];
        sA.feedback = null;
        rerender();
      });

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.id = "btn-social-timeline-check";
      checkBtn.className = "social-primary-btn";
      checkBtn.textContent = "연표 순서 확인하기";
      checkBtn.disabled = sA.pickedIds.length !== total;
      checkBtn.addEventListener("click", () => {
        const wrong = [];
        cfgA.events.forEach((expectedEv, idx) => {
          if (sA.pickedIds[idx] !== expectedEv.id) {
            wrong.push(idx);
          }
        });
        sA.checked = true;
        sA.wrongIndices = wrong;
        if (wrong.length === 0) {
          sA.done = true;
          sA.feedback = { ok: true, text: "🎉 완벽해요! 역사 연표 순서를 정확하게 맞혔어요!" };
          if (checkBothComplete()) return;
        } else {
          sA.feedback = {
            ok: false,
            text: `💡 빨간색으로 표시된 ${wrong.length}곳의 순서를 다시 확인해 보세요! (카드를 누르면 뺄 수 있어요)`
          };
        }
        rerender();
      });

      actionRow.append(resetBtn, checkBtn);
      cardA.append(actionRow);
    }

    if (sA.feedback) {
      const fb = document.createElement("p");
      fb.className = `social-inline-feedback ${sA.feedback.ok ? "is-ok" : "is-err"}`;
      fb.textContent = sA.feedback.text;
      cardA.append(fb);
    }
  }

  // ---------------- PART B: MATCH PAIRS ----------------
  const cardB = document.createElement("section");
  cardB.className = `social-activity-card${sess.partB.done ? " is-completed" : ""}`;
  const sB = sess.partB;

  const headB = document.createElement("div");
  headB.className = "social-activity-head";
  headB.innerHTML = `
    <div>
      <h3 class="social-section-title">${cfgB.title}</h3>
      <p class="social-section-sub">${cfgB.instruction}</p>
    </div>
    <span class="social-progress-pill${sB.done ? " is-done" : ""}">
      ${sB.done ? "✓ 완료" : `${sB.matchedIds.size} / ${cfgB.pairs.length}`}
    </span>
  `;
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
        sB.feedback = { ok: false, text: "먼저 왼쪽에서 개념·인물을 하나 눌러 선택해 주세요!" };
        rerender();
        return;
      }
      if (sB.selectedLeftId === item.id) {
        sB.matchedIds.add(item.id);
        sB.selectedLeftId = null;
        sB.wrongFlash = null;
        if (sB.matchedIds.size >= cfgB.pairs.length) {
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

  shell.append(cardA, cardB);
  container.append(shell);
}

// ============================================================================
// STEP 3: OX 오개념 깨기
// ============================================================================
function createOxSession(pack, questionList = null) {
  const list = questionList || shuffle(pack.oxQuestions);
  return {
    questions: list,
    index: 0,
    selected: null,
    score: 0,
    missed: [],
    isRetryRound: Boolean(questionList),
    finished: false
  };
}

export function renderSocialOxStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getSocialStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  if (!sessionStore.ox.has(lesson.id)) {
    sessionStore.ox.set(lesson.id, createOxSession(pack));
  }
  const ox = sessionStore.ox.get(lesson.id);

  const rerender = () => {
    renderSocialOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  };

  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (ox.finished) {
    const total = ox.questions.length;
    const passed = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= total - 1);

    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent =
      ox.missed.length === 0
        ? `🎉 오개념 완벽 격파! (${ox.score} / ${total})`
        : passed
        ? `👍 잘했어요! (${ox.score} / ${total}) — 3단계 완료!`
        : `조금만 더! (${ox.score} / ${total}) — 틀린 오개념을 다시 깨 볼까요?`;

    const desc = document.createElement("p");
    desc.textContent =
      ox.missed.length === 0
        ? "헷갈리기 쉬운 함정 문장을 모두 정확히 구분했어요! 이제 4단계 자료 해석 퀴즈가 열렸어요."
        : passed
        ? "4단계 자료 해석 퀴즈가 열렸어요. 틀린 문제도 한 번 더 복습하면 완벽해요!"
        : `틀린 ${ox.missed.length}문제만 다시 맞히면 바로 3단계가 완료돼요!`;

    const btnRow = document.createElement("div");
    btnRow.className = "social-result-actions";

    if (ox.missed.length > 0) {
      const retryMissedBtn = document.createElement("button");
      retryMissedBtn.type = "button";
      retryMissedBtn.className = "social-primary-btn";
      retryMissedBtn.textContent = `틀린 ${ox.missed.length}문제만 다시 깨기`;
      retryMissedBtn.addEventListener("click", () => {
        sessionStore.ox.set(lesson.id, createOxSession(pack, [...ox.missed]));
        rerender();
      });
      btnRow.append(retryMissedBtn);
    }

    if (passed || stepState.sentencesDone) {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.id = "btn-social-step3-next";
      nextBtn.className = ox.missed.length === 0 ? "social-primary-btn" : "secondary-btn";
      nextBtn.textContent = "4단계: 자료 해석 퀴즈로 이동 →";
      nextBtn.addEventListener("click", () => onGoNextStep());
      btnRow.append(nextBtn);
    }

    const restartBtn = document.createElement("button");
    restartBtn.type = "button";
    restartBtn.className = "secondary-btn";
    restartBtn.textContent = "6문제 전체 다시 풀기";
    restartBtn.addEventListener("click", () => {
      sessionStore.ox.set(lesson.id, createOxSession(pack));
      rerender();
    });
    btnRow.append(restartBtn);

    res.append(h3, desc, btnRow);
    card.append(res);
    container.append(card);
    return;
  }

  const q = ox.questions[ox.index];
  const answered = ox.selected !== null;
  const isCorrect = answered && ox.selected === q.answer;

  const head = document.createElement("div");
  head.className = "quiz-header";
  head.innerHTML = `
    <span class="quiz-progress-text">${ox.isRetryRound ? "오개념 재도전 " : "OX 문제 "}${ox.index + 1} / ${ox.questions.length}</span>
    <span class="quiz-score-pill">맞힌 개수: ${ox.score}</span>
  `;

  const promptBox = document.createElement("div");
  promptBox.className = "social-ox-prompt";
  promptBox.innerHTML = `
    <span class="social-step-kicker">STEP 3 · OX 오개념 깨기</span>
    <p class="social-ox-statement">${q.statement}</p>
  `;

  const choices = document.createElement("div");
  choices.className = "social-ox-choices";

  [
    { val: "O", icon: "⭕", title: "O", sub: "맞는 설명이에요" },
    { val: "X", icon: "❌", title: "X", sub: "틀린(함정) 설명이에요" }
  ].forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `social-ox-btn is-${opt.val.toLowerCase()}`;
    btn.dataset.oxValue = opt.val;
    btn.disabled = answered;

    if (answered) {
      if (opt.val === q.answer) {
        btn.classList.add("is-correct");
      } else if (opt.val === ox.selected) {
        btn.classList.add("is-wrong");
      }
    }

    btn.innerHTML = `
      <span class="social-ox-symbol">${opt.icon}</span>
      <span class="social-ox-label">${opt.sub}</span>
    `;

    btn.addEventListener("click", () => {
      if (ox.selected !== null) return;
      ox.selected = opt.val;
      if (opt.val === q.answer) {
        ox.score += 1;
      } else {
        ox.missed.push(q);
      }

      const isLast = ox.index + 1 >= ox.questions.length;
      if (isLast) {
        const passedNow = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= ox.questions.length - 1);
        if (passedNow && !stepState.sentencesDone) {
          onCompleteStep(lesson);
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

    const msgWrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = isCorrect
      ? `정답이에요! (${q.answer})`
      : `아쉬워요! 정답은 "${q.answer}"예요.`;

    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;

    msgWrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = ox.index < ox.questions.length - 1 ? "다음 OX 문제" : "결과 보기";
    nextBtn.addEventListener("click", () => {
      if (ox.index < ox.questions.length - 1) {
        ox.index += 1;
        ox.selected = null;
      } else {
        ox.finished = true;
      }
      rerender();
    });

    fb.append(msgWrap, nextBtn);
    card.append(fb);
  }

  container.append(card);
}

// ============================================================================
// STEP 4: 자료 · 사료 해석 퀴즈 (스마트올 <자료 헌터스> 스타일)
// ============================================================================
function createSourceSession(pack) {
  return {
    questions: pack.sourceQuestions.map((q) => ({
      ...q,
      shuffledOptions: shuffle(q.options)
    })),
    index: 0,
    score: 0,
    selected: null,
    finished: false,
    finalized: false
  };
}

export function renderSocialSourceStep({
  container,
  lesson,
  stepState,
  syncedRecord,
  formatShortTime,
  onRecordProgress,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getSocialStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  if (!sessionStore.source.has(lesson.id)) {
    sessionStore.source.set(lesson.id, createSourceSession(pack));
  }
  const src = sessionStore.source.get(lesson.id);

  const rerender = () => {
    renderSocialSourceStep({
      container,
      lesson,
      stepState,
      syncedRecord,
      formatShortTime,
      onRecordProgress,
      onCompleteStep,
      onGoNextStep
    });
  };

  const card = document.createElement("div");
  card.className = "social-source-card";

  if (syncedRecord) {
    const strip = document.createElement("div");
    strip.className = "quiz-synced-record";
    const summary = document.createElement("span");
    summary.textContent = syncedRecord.inProgress
      ? `자료 해석 기록 · 풀이 중 ${syncedRecord.lastScore}/${syncedRecord.total} (${syncedRecord.answered}문제 진행)`
      : `자료 해석 기록 · 최근 ${syncedRecord.lastScore}/${syncedRecord.total} · 최고 ${syncedRecord.bestScore}/${syncedRecord.total} · ${syncedRecord.attempts}회 완료`;
    strip.append(summary);
    if (syncedRecord.updatedAt && formatShortTime) {
      const t = document.createElement("span");
      t.className = "quiz-synced-time";
      t.textContent = formatShortTime(syncedRecord.updatedAt);
      strip.append(t);
    }
    card.append(strip);
  }

  if (src.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent =
      src.score === src.questions.length
        ? `🏆 완벽해요! 자료 해석 ${src.score} / ${src.questions.length}점!`
        : `자료 해석 퀴즈 완료! (${src.score} / ${src.questions.length}점)`;

    const desc = document.createElement("p");
    desc.textContent =
      "4단계 학습을 모두 마쳤어요! 이제 [숙제 확인] 탭이 열렸으니 10문제 숙제로 단원을 마무리해 보세요.";

    const btnRow = document.createElement("div");
    btnRow.className = "social-result-actions";

    const goQuizBtn = document.createElement("button");
    goQuizBtn.type = "button";
    goQuizBtn.id = "btn-social-step4-next";
    goQuizBtn.className = "social-primary-btn";
    goQuizBtn.textContent = "숙제 확인(10문제) 풀러 가기 →";
    goQuizBtn.addEventListener("click", () => onGoNextStep());

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "secondary-btn";
    retryBtn.textContent = "다시 풀어 보기";
    retryBtn.addEventListener("click", () => {
      sessionStore.source.set(lesson.id, createSourceSession(pack));
      rerender();
    });

    btnRow.append(goQuizBtn, retryBtn);
    res.append(h3, desc, btnRow);
    card.append(res);
    container.append(card);
    return;
  }

  const q = src.questions[src.index];
  const answered = src.selected !== null;
  const isCorrect = answered && src.selected === q.answer;

  const head = document.createElement("div");
  head.className = "quiz-header";
  head.innerHTML = `
    <span class="quiz-progress-text">자료 해석 ${src.index + 1} / ${src.questions.length}</span>
    <span class="quiz-score-pill">맞힌 개수: ${src.score}</span>
  `;

  const sourceBox = document.createElement("div");
  sourceBox.className = "social-source-box";

  const tag = document.createElement("span");
  tag.className = "social-source-tag";
  tag.textContent = q.sourceTag;

  const quote = document.createElement("p");
  quote.className = "social-source-text";
  quote.textContent = q.sourceBox;

  sourceBox.append(tag, quote);

  const qTitle = document.createElement("p");
  qTitle.className = "social-source-question";
  qTitle.textContent = `Q. ${q.question}`;

  const optionsGrid = document.createElement("div");
  optionsGrid.className = "social-source-options";

  q.shuffledOptions.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn social-source-option-btn";
    btn.textContent = opt;
    btn.disabled = answered;

    if (answered) {
      if (opt === q.answer) {
        btn.classList.add("is-correct");
      } else if (opt === src.selected) {
        btn.classList.add("is-wrong");
      }
    } else if (src.pendingOption === opt) {
      btn.classList.add("is-picked");
      btn.setAttribute("aria-pressed", "true");
    }

    btn.addEventListener("click", () => {
      if (src.selected !== null) return;
      src.pendingOption = opt;
      rerender();
    });

    optionsGrid.append(btn);
  });

  card.append(head, sourceBox, qTitle, optionsGrid);

  if (!answered) {
    const confirmRow = document.createElement("div");
    confirmRow.className = "mc-confirm-row";

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.id = "btn-social-source-confirm";
    confirmBtn.className = "quiz-next-btn mc-confirm-btn";
    confirmBtn.disabled = !src.pendingOption;
    confirmBtn.textContent = src.pendingOption ? "정답 확인" : "보기를 먼저 골라 주세요";
    confirmBtn.addEventListener("click", () => {
      if (src.selected !== null || !src.pendingOption) return;
      const picked = src.pendingOption;
      src.selected = picked;
      src.pendingOption = null;
      if (picked === q.answer) {
        src.score += 1;
      }

      const answeredCount = src.index + 1;
      const total = src.questions.length;
      const isLast = answeredCount >= total;
      if (onRecordProgress) {
        onRecordProgress({
          score: src.score,
          total,
          answeredCount,
          isLast,
          firstFinalize: isLast && !src.finalized
        });
      }
      if (isLast && !src.finalized) {
        src.finalized = true;
        onCompleteStep(lesson);
      }
      rerender();
    });

    confirmRow.append(confirmBtn);
    card.append(confirmRow);
  }

  if (answered) {
    const fb = document.createElement("div");
    fb.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

    const msgWrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = isCorrect ? "정답이에요! 자료를 정확히 해석했어요." : `정답은 "${q.answer}"예요.`;

    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;

    msgWrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = src.index < src.questions.length - 1 ? "다음 자료 문제" : "결과 보기";
    nextBtn.addEventListener("click", () => {
      if (src.index < src.questions.length - 1) {
        src.index += 1;
        src.selected = null;
        src.pendingOption = null;
      } else {
        src.finished = true;
      }
      rerender();
    });

    fb.append(msgWrap, nextBtn);
    card.append(fb);
  }

  container.append(card);
}
