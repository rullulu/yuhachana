import { getScienceStudyPack } from "./science-study-data.js?v=34";
import { renderScienceDiagramSvg } from "./science-diagrams.js?v=34";
import { renderScienceLab, resetScienceLabSession } from "./science-labs.js?v=34";
import { buildInteractiveDiagramCard } from "./diagram-viewer.js?v=34";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const sessionStore = {
  notes: new Map(),
  sortOx: new Map(),
  inquiry: new Map()
};

export function resetScienceSessionForLesson(lessonId) {
  sessionStore.notes.delete(lessonId);
  sessionStore.sortOx.delete(lessonId);
  sessionStore.inquiry.delete(lessonId);
  resetScienceLabSession(lessonId);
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
// STEP 1: 원리 도식 · 요점 노트 (백지 복습)
// ============================================================================
export function renderScienceNotesStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getScienceStudyPack(lesson.id);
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
  shell.className = "social-step-shell";

  // 1) Principle Diagram Card (with mobile wide-scroll & fullscreen zoom/rotate)
  const diagCard = buildInteractiveDiagramCard({
    kicker: "STEP 1 · 원리 도식 & 요점 노트",
    title: `한눈에 보는 ${lesson.number}단원 과학 원리`,
    svgMarkup: renderScienceDiagramSvg(lesson.id),
    caption: pack.diagramCaption
  });

  // 2) Interactive Blank-Recall Notes
  const notesCard = document.createElement("section");
  notesCard.className = "social-notes-card";

  const notesTop = document.createElement("div");
  notesTop.className = "social-notes-toolbar";

  const titleWrap = document.createElement("div");
  const h3 = document.createElement("h3");
  h3.className = "social-section-title";
  h3.textContent = "핵심 원리 노트 · 빈칸 가리기 복습";
  const sub = document.createElement("p");
  sub.className = "social-section-sub";
  sub.textContent = s.hideMode
    ? "가려진 핵심 원리어를 머릿속으로 떠올린 뒤 눌러 모두 확인하면 1단계가 완료돼요!"
    : "핵심 원리를 읽은 뒤 '빈칸 가리기'로 바꿔 스스로 점검해 보세요.";
  titleWrap.append(h3, sub);

  const controls = document.createElement("div");
  controls.className = "social-notes-controls";

  const progressBadge = document.createElement("span");
  progressBadge.className = `social-progress-pill${isDone ? " is-done" : ""}`;
  progressBadge.textContent = isDone
    ? `✓ 핵심어 확인 완료 (${totalBlanks}/${totalBlanks})`
    : `핵심어 확인 ${revealedCount} / ${totalBlanks}`;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = `social-toggle-btn${s.hideMode ? " is-active" : ""}`;
  toggleBtn.textContent = s.hideMode ? "👀 전체 보기" : "🧠 빈칸 가리기 복습";
  toggleBtn.addEventListener("click", () => {
    if (s.hideMode) {
      s.hideMode = false;
    } else {
      s.hideMode = true;
      if (s.revealed.size >= totalBlanks) s.revealed.clear();
    }
    renderScienceNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  });

  controls.append(progressBadge, toggleBtn);
  notesTop.append(titleWrap, controls);

  const notesList = document.createElement("div");
  notesList.className = "social-notes-list";

  pack.notes.forEach((note, nIdx) => {
    const item = document.createElement("article");
    item.className = "social-note-item";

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
          renderScienceNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
        });
        p.append(btn);
      }
    });

    item.append(h4, p);
    notesList.append(item);
  });

  const footer = document.createElement("div");
  footer.className = "social-step-footer";
  if (stepState.flashcardsDone) {
    const msg = document.createElement("span");
    msg.className = "social-done-msg";
    msg.textContent = "✅ 1단계 원리 도식·요점 노트를 완료했어요!";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "btn-science-step1-next";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "2단계: 미니 가상 실험실 하러 가기 →";
    nextBtn.addEventListener("click", () => onGoNextStep());
    footer.append(msg, nextBtn);
  } else {
    const hint = document.createElement("span");
    hint.className = "social-footer-hint";
    hint.textContent = `남은 핵심어 ${Math.max(0, totalBlanks - revealedCount)}개를 모두 눌러 확인하면 2단계 가상 실험실이 열려요.`;

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.id = "btn-science-notes-complete";
    completeBtn.className = "social-primary-btn";
    completeBtn.disabled = s.hideMode && revealedCount < totalBlanks;
    completeBtn.textContent =
      s.hideMode && revealedCount < totalBlanks
        ? `핵심어 ${totalBlanks - revealedCount}개 더 확인하기`
        : "원리 노트 학습 완료 ✓";
    completeBtn.addEventListener("click", () => {
      allBlankKeys.forEach((k) => s.revealed.add(k));
      onCompleteStep(lesson);
    });
    footer.append(hint, completeBtn);
  }

  notesCard.append(notesTop, notesList, footer);

  // 3) Glossary
  const glossaryCard = document.createElement("section");
  glossaryCard.className = "social-glossary-card";
  const words = lesson.items.filter((i) => i.type === "word");
  const gBtn = document.createElement("button");
  gBtn.type = "button";
  gBtn.className = "social-glossary-toggle";
  gBtn.setAttribute("aria-expanded", String(s.glossaryOpen));
  gBtn.textContent = s.glossaryOpen
    ? `📚 이 단원 과학 핵심 용어 사전 접기 (${words.length}개)`
    : `📚 이 단원 과학 핵심 용어 사전 펼쳐 보기 (${words.length}개)`;
  gBtn.addEventListener("click", () => {
    s.glossaryOpen = !s.glossaryOpen;
    renderScienceNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  });
  glossaryCard.append(gBtn);

  if (s.glossaryOpen) {
    const grid = document.createElement("div");
    grid.className = "social-glossary-grid";
    words.forEach((item) => {
      const card = document.createElement("div");
      card.className = "social-glossary-item";
      card.innerHTML = `
        <div class="social-glossary-term">${item.emoji || "🔬"} <strong>${item.en}</strong></div>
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
// STEP 2: 미니 가상 실험실
// ============================================================================
export function renderScienceLabStep(args) {
  renderScienceLab(args);
}

// ============================================================================
// STEP 3: 개념 분류 + OX 탐구 오개념 깨기
// ============================================================================
function createSortOxSession(pack) {
  return {
    sort: {
      queue: shuffle(pack.sortActivity.cards),
      placed: {},
      feedback: null,
      done: false
    },
    ox: {
      questions: shuffle(pack.oxQuestions),
      index: 0,
      selected: null,
      score: 0,
      missed: [],
      isRetryRound: false,
      finished: false,
      done: false
    }
  };
}

export function renderScienceSortOxStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getScienceStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  if (!sessionStore.sortOx.has(lesson.id)) {
    sessionStore.sortOx.set(lesson.id, createSortOxSession(pack));
  }
  const sess = sessionStore.sortOx.get(lesson.id);
  const sortCfg = pack.sortActivity;

  const rerender = () => {
    renderScienceSortOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  };

  const checkBothDone = () => {
    if (sess.sort.done && sess.ox.done && !stepState.sentencesDone) {
      onCompleteStep(lesson);
      return true;
    }
    return false;
  };

  const shell = document.createElement("div");
  shell.className = "social-step-shell";

  const doneCount = (sess.sort.done ? 1 : 0) + (sess.ox.done ? 1 : 0);
  const banner = document.createElement("div");
  banner.className = `social-activity-banner${stepState.sentencesDone ? " is-done" : ""}`;
  banner.innerHTML = `
    <div>
      <span class="social-step-kicker">STEP 3 · 개념 분류 & OX 오개념 깨기</span>
      <p class="social-banner-text">${
        stepState.sentencesDone
          ? "✅ 개념 분류와 OX 오개념 깨기를 모두 완료했어요!"
          : `활동 1(개념 분류)과 활동 2(OX 오개념 깨기)를 모두 완료하면 4단계 탐구 퀴즈가 열려요. (진행: ${doneCount} / 2)`
      }</p>
    </div>
  `;
  if (stepState.sentencesDone) {
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "btn-science-step3-next";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "4단계: 탐구·실험 퀴즈로 이동 →";
    nextBtn.addEventListener("click", () => onGoNextStep());
    banner.append(nextBtn);
  }
  shell.append(banner);

  // PART A: Concept Sorting
  const sortCard = document.createElement("section");
  sortCard.className = `social-activity-card${sess.sort.done ? " is-completed" : ""}`;
  sortCard.innerHTML = `
    <div class="social-activity-head">
      <div>
        <h3 class="social-section-title">활동 1 · ${sortCfg.title}</h3>
        <p class="social-section-sub">${sortCfg.instruction}</p>
      </div>
      <span class="social-progress-pill${sess.sort.done ? " is-done" : ""}">${sess.sort.done ? "✓ 완료" : "진행 중"}</span>
    </div>
  `;

  const sSort = sess.sort;
  const curCard = sSort.queue[0] || null;
  if (curCard) {
    const activeBox = document.createElement("div");
    activeBox.className = "social-sort-active-card";
    activeBox.innerHTML = `
      <span class="social-sort-counter">남은 카드 ${sSort.queue.length} / ${sortCfg.cards.length}</span>
      <p class="social-sort-prompt">${curCard.text}</p>
      <p class="social-sort-guide">아래 알맞은 바구니를 눌러 분류해 보세요!</p>
    `;
    sortCard.append(activeBox);
  }
  if (sSort.feedback) {
    const fb = document.createElement("p");
    fb.className = `social-inline-feedback ${sSort.feedback.ok ? "is-ok" : "is-err"}`;
    fb.textContent = sSort.feedback.text;
    sortCard.append(fb);
  }

  const binsGrid = document.createElement("div");
  binsGrid.className = `social-sort-bins is-cols-${sortCfg.bins.length}`;
  sortCfg.bins.forEach((bin) => {
    const binBtn = document.createElement("button");
    binBtn.type = "button";
    binBtn.className = "social-sort-bin";
    binBtn.dataset.binId = bin.id;
    binBtn.disabled = !curCard;

    const title = document.createElement("span");
    title.className = "social-sort-bin-title";
    title.textContent = bin.label;

    const list = document.createElement("div");
    list.className = "social-sort-placed-list";
    const items = sSort.placed[bin.id] || [];
    if (items.length === 0) {
      const emp = document.createElement("span");
      emp.className = "social-sort-bin-empty";
      emp.textContent = curCard ? "여기를 눌러 담기" : "비어 있음";
      list.append(emp);
    } else {
      items.forEach((c) => {
        const chip = document.createElement("span");
        chip.className = "social-sort-placed-chip";
        chip.textContent = `✓ ${c.text}`;
        list.append(chip);
      });
    }

    binBtn.append(title, list);
    binBtn.addEventListener("click", () => {
      if (!curCard) return;
      if (curCard.bin === bin.id) {
        if (!sSort.placed[bin.id]) sSort.placed[bin.id] = [];
        sSort.placed[bin.id].push(curCard);
        sSort.queue.shift();
        sSort.feedback = { ok: true, text: `✓ 정답이에요! (${curCard.hint})` };
        if (sSort.queue.length === 0) {
          sSort.done = true;
          sSort.feedback = { ok: true, text: "🎉 개념 분류를 완벽하게 마쳤어요! 아래 OX 오개념도 깨 보세요!" };
          if (checkBothDone()) return;
        }
      } else {
        sSort.feedback = { ok: false, text: `💡 힌트: ${curCard.hint}` };
      }
      rerender();
    });
    binsGrid.append(binBtn);
  });
  sortCard.append(binsGrid);
  shell.append(sortCard);

  // PART B: Science OX Quiz
  const oxCard = document.createElement("section");
  oxCard.className = `social-ox-card${sess.ox.done ? " is-completed" : ""}`;
  const ox = sess.ox;

  if (ox.finished) {
    const total = ox.questions.length;
    const passed = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= total - 1);

    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent =
      ox.missed.length === 0
        ? `🎉 과학 오개념 완벽 격파! (${ox.score} / ${total})`
        : passed
        ? `👍 잘했어요! (${ox.score} / ${total}) — OX 완료!`
        : `조금만 더! (${ox.score} / ${total}) — 틀린 오개념을 다시 깨 볼까요?`;

    const desc = document.createElement("p");
    desc.textContent = passed
      ? sess.sort.done
        ? "개념 분류와 OX를 모두 마쳐 4단계 탐구 퀴즈가 열렸어요!"
        : "OX는 완료했어요! 위쪽 [활동 1 · 개념 분류]도 마치면 4단계가 열려요."
      : `틀린 ${ox.missed.length}문제만 다시 맞히면 바로 OX가 완료돼요!`;

    const row = document.createElement("div");
    row.className = "social-result-actions";

    if (ox.missed.length > 0) {
      const retryMissed = document.createElement("button");
      retryMissed.type = "button";
      retryMissed.className = "social-primary-btn";
      retryMissed.textContent = `틀린 ${ox.missed.length}문제만 다시 깨기`;
      retryMissed.addEventListener("click", () => {
        sess.ox = {
          questions: [...ox.missed],
          index: 0,
          selected: null,
          score: 0,
          missed: [],
          isRetryRound: true,
          finished: false,
          done: sess.ox.done
        };
        rerender();
      });
      row.append(retryMissed);
    }

    const restartBtn = document.createElement("button");
    restartBtn.type = "button";
    restartBtn.className = "secondary-btn";
    restartBtn.textContent = "OX 6문제 다시 풀기";
    restartBtn.addEventListener("click", () => {
      sess.ox = {
        questions: shuffle(pack.oxQuestions),
        index: 0,
        selected: null,
        score: 0,
        missed: [],
        isRetryRound: false,
        finished: false,
        done: sess.ox.done
      };
      rerender();
    });
    row.append(restartBtn);

    res.append(h3, desc, row);
    oxCard.append(res);
  } else {
    const q = ox.questions[ox.index];
    const answered = ox.selected !== null;
    const isCorrect = answered && ox.selected === q.answer;

    const head = document.createElement("div");
    head.className = "quiz-header";
    head.innerHTML = `
      <span class="quiz-progress-text">활동 2 · ${ox.isRetryRound ? "오개념 재도전 " : "과학 OX "}${ox.index + 1} / ${ox.questions.length}</span>
      <span class="quiz-score-pill">맞힌 개수: ${ox.score}</span>
    `;

    const promptBox = document.createElement("div");
    promptBox.className = "social-ox-prompt";
    promptBox.innerHTML = `<p class="social-ox-statement">${q.statement}</p>`;

    const choices = document.createElement("div");
    choices.className = "social-ox-choices is-compact";

    [
      { val: "O", icon: "⭕", sub: "맞는 설명이에요" },
      { val: "X", icon: "❌", sub: "틀린(오개념) 설명이에요" }
    ].forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `social-ox-btn is-${opt.val.toLowerCase()}`;
      btn.dataset.oxValue = opt.val;
      btn.disabled = answered;

      if (answered) {
        if (opt.val === q.answer) btn.classList.add("is-correct");
        else if (opt.val === ox.selected) btn.classList.add("is-wrong");
      }

      btn.innerHTML = `<span class="social-ox-symbol">${opt.icon}</span><span class="social-ox-label">${opt.sub}</span>`;
      btn.addEventListener("click", () => {
        if (ox.selected !== null) return;
        ox.selected = opt.val;
        if (opt.val === q.answer) ox.score += 1;
        else ox.missed.push(q);

        const isLast = ox.index + 1 >= ox.questions.length;
        if (isLast) {
          const passedNow = ox.missed.length === 0 || (!ox.isRetryRound && ox.score >= ox.questions.length - 1);
          if (passedNow) {
            ox.done = true;
            if (checkBothDone()) return;
          }
        }
        rerender();
      });
      choices.append(btn);
    });

    oxCard.append(head, promptBox, choices);

    if (answered) {
      const fb = document.createElement("div");
      fb.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

      const msgWrap = document.createElement("div");
      const msg = document.createElement("span");
      msg.textContent = isCorrect ? `정답이에요! (${q.answer})` : `아쉬워요! 정답은 "${q.answer}"예요.`;
      const exp = document.createElement("p");
      exp.className = "grammar-explain-text";
      exp.textContent = q.explain;
      msgWrap.append(msg, exp);

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "quiz-next-btn";
      nextBtn.textContent = ox.index < ox.questions.length - 1 ? "다음 OX 문제" : "OX 결과 보기";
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
      oxCard.append(fb);
    }
  }

  shell.append(oxCard);
  container.append(shell);
}

// ============================================================================
// STEP 4: 탐구 · 실험 해석 퀴즈
// ============================================================================
function createInquirySession(pack) {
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

export function renderScienceInquiryStep({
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
  const pack = getScienceStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack) return;

  if (!sessionStore.inquiry.has(lesson.id)) {
    sessionStore.inquiry.set(lesson.id, createInquirySession(pack));
  }
  const inq = sessionStore.inquiry.get(lesson.id);

  const rerender = () => {
    renderScienceInquiryStep({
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
      ? `탐구 해석 기록 · 풀이 중 ${syncedRecord.lastScore}/${syncedRecord.total} (${syncedRecord.answered}문제 진행)`
      : `탐구 해석 기록 · 최근 ${syncedRecord.lastScore}/${syncedRecord.total} · 최고 ${syncedRecord.bestScore}/${syncedRecord.total} · ${syncedRecord.attempts}회 완료`;
    strip.append(summary);
    if (syncedRecord.updatedAt && formatShortTime) {
      const t = document.createElement("span");
      t.className = "quiz-synced-time";
      t.textContent = formatShortTime(syncedRecord.updatedAt);
      strip.append(t);
    }
    card.append(strip);
  }

  if (inq.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent =
      inq.score === inq.questions.length
        ? `🏆 완벽해요! 탐구·실험 해석 ${inq.score} / ${inq.questions.length}점!`
        : `탐구·실험 해석 퀴즈 완료! (${inq.score} / ${inq.questions.length}점)`;

    const desc = document.createElement("p");
    desc.textContent =
      "4단계 과학 학습을 모두 마쳤어요! 이제 [숙제 확인] 탭이 열렸으니 10문제 숙제로 단원을 마무리해 보세요.";

    const btnRow = document.createElement("div");
    btnRow.className = "social-result-actions";

    const goQuizBtn = document.createElement("button");
    goQuizBtn.type = "button";
    goQuizBtn.id = "btn-science-step4-next";
    goQuizBtn.className = "social-primary-btn";
    goQuizBtn.textContent = "숙제 확인(10문제) 풀러 가기 →";
    goQuizBtn.addEventListener("click", () => onGoNextStep());

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "secondary-btn";
    retryBtn.textContent = "다시 풀어 보기";
    retryBtn.addEventListener("click", () => {
      sessionStore.inquiry.set(lesson.id, createInquirySession(pack));
      rerender();
    });

    btnRow.append(goQuizBtn, retryBtn);
    res.append(h3, desc, btnRow);
    card.append(res);
    container.append(card);
    return;
  }

  const q = inq.questions[inq.index];
  const answered = inq.selected !== null;
  const isCorrect = answered && inq.selected === q.answer;

  const head = document.createElement("div");
  head.className = "quiz-header";
  head.innerHTML = `
    <span class="quiz-progress-text">탐구·실험 해석 ${inq.index + 1} / ${inq.questions.length}</span>
    <span class="quiz-score-pill">맞힌 개수: ${inq.score}</span>
  `;

  const sourceBox = document.createElement("div");
  sourceBox.className = "social-source-box is-science";

  const tag = document.createElement("span");
  tag.className = "social-source-tag is-science";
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
      if (opt === q.answer) btn.classList.add("is-correct");
      else if (opt === inq.selected) btn.classList.add("is-wrong");
    } else if (inq.pendingOption === opt) {
      btn.classList.add("is-picked");
      btn.setAttribute("aria-pressed", "true");
    }

    btn.addEventListener("click", () => {
      if (inq.selected !== null) return;
      inq.pendingOption = opt;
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
    confirmBtn.id = "btn-science-inquiry-confirm";
    confirmBtn.className = "quiz-next-btn mc-confirm-btn";
    confirmBtn.disabled = !inq.pendingOption;
    confirmBtn.textContent = inq.pendingOption ? "정답 확인" : "보기를 먼저 골라 주세요";
    confirmBtn.addEventListener("click", () => {
      if (inq.selected !== null || !inq.pendingOption) return;
      const picked = inq.pendingOption;
      inq.selected = picked;
      inq.pendingOption = null;
      if (picked === q.answer) inq.score += 1;

      const answeredCount = inq.index + 1;
      const total = inq.questions.length;
      const isLast = answeredCount >= total;
      if (onRecordProgress) {
        onRecordProgress({
          score: inq.score,
          total,
          answeredCount,
          isLast,
          firstFinalize: isLast && !inq.finalized
        });
      }
      if (isLast && !inq.finalized) {
        inq.finalized = true;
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
    msg.textContent = isCorrect ? "정답이에요! 실험 원리를 정확히 파악했어요." : `정답은 "${q.answer}"예요.`;

    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;

    msgWrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = inq.index < inq.questions.length - 1 ? "다음 탐구 문제" : "결과 보기";
    nextBtn.addEventListener("click", () => {
      if (inq.index < inq.questions.length - 1) {
        inq.index += 1;
        inq.selected = null;
        inq.pendingOption = null;
      } else {
        inq.finished = true;
      }
      rerender();
    });

    fb.append(msgWrap, nextBtn);
    card.append(fb);
  }

  container.append(card);
}
