import { getCodingStudyPack } from "./coding-study-data.js?v=72";
import { buildInteractiveDiagramCard } from "./diagram-viewer.js?v=34";
import {
  celebrateBurst,
  showFloatingPraise,
  pulseElement,
  getElementCenterOrigin
} from "./study-fx.js?v=70";
import {
  getNoteIconSvg,
  renderCodingIllustratedDiagramSvg
} from "./study-visuals.js?v=72";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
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

const DIR_META = {
  U: { dr: -1, dc: 0, icon: "⬆️", label: "위" },
  D: { dr: 1, dc: 0, icon: "⬇️", label: "아래" },
  L: { dr: 0, dc: -1, icon: "⬅️", label: "왼쪽" },
  R: { dr: 0, dc: 1, icon: "➡️", label: "오른쪽" }
};
const MAX_COMMANDS = 14;

const sessionStore = {
  notes: new Map(),
  lab: new Map(),
  ox: new Map(),
  logic: new Map(),
  runTimer: null
};

function clearActiveRunTimer() {
  if (sessionStore.runTimer !== null) {
    clearTimeout(sessionStore.runTimer);
    sessionStore.runTimer = null;
  }
}

export function resetCodingSessionForLesson(lessonId) {
  clearActiveRunTimer();
  sessionStore.notes.delete(lessonId);
  sessionStore.lab.delete(lessonId);
  sessionStore.ox.delete(lessonId);
  sessionStore.logic.delete(lessonId);
}

export function renderCodingDiagramSvg(lessonId) {
  return renderCodingIllustratedDiagramSvg(lessonId, getCodingStudyPack(lessonId));
}

// ============================================================================
// STEP 1: 코딩·논리 노트 (CS 인포그래픽 도식 + [[빈칸]] 복습 + 핵심 용어)
// ============================================================================
export function renderCodingNotesStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getCodingStudyPack(lesson.id);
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
    renderCodingNotesStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-coding";

  const diagCard = buildInteractiveDiagramCard({
    kicker: "STEP 1 · 코딩·논리 핵심 도식 & 노트",
    title: lesson.titleKo || lesson.titleEn,
    svgMarkup: renderCodingDiagramSvg(lesson.id),
    caption: pack.diagramCaption || ""
  });
  shell.append(diagCard);

  const notesCard = document.createElement("section");
  notesCard.className = "social-notes-card";

  const head = document.createElement("div");
  head.className = "social-section-head";
  const headLeft = document.createElement("div");
  const titleEl = document.createElement("h3");
  titleEl.className = "social-section-title";
  titleEl.textContent = "핵심 코딩 노트 (빈칸 터치 복습)";
  const subEl = document.createElement("p");
  subEl.className = "social-section-sub";
  subEl.textContent = `가려진 핵심 용어 ${totalBlanks}개를 모두 눌러 확인하면 1단계 완료!`;
  headLeft.append(titleEl, subEl);

  const pill = document.createElement("span");
  pill.className = `social-progress-pill${isDone ? " is-done" : ""}`;
  pill.textContent = isDone ? `✓ 완료 (${totalBlanks}/${totalBlanks})` : `${revealedCount} / ${totalBlanks}`;
  head.append(headLeft, pill);
  notesCard.append(head);

  const toolbar = document.createElement("div");
  toolbar.className = "social-notes-toolbar";

  const toggleModeBtn = document.createElement("button");
  toggleModeBtn.type = "button";
  toggleModeBtn.className = `social-chip-btn${s.hideMode ? " is-active" : ""}`;
  toggleModeBtn.textContent = s.hideMode ? "🙈 빈칸 가리기 중" : "👀 전체 정답 보기 중";
  toggleModeBtn.addEventListener("click", () => {
    s.hideMode = !s.hideMode;
    rerender();
  });

  const revealAllBtn = document.createElement("button");
  revealAllBtn.type = "button";
  revealAllBtn.className = "social-chip-btn";
  revealAllBtn.textContent = "모두 열어 보기";
  revealAllBtn.addEventListener("click", () => {
    allBlankKeys.forEach((k) => s.revealed.add(k));
    if (!stepState.flashcardsDone && typeof onCompleteStep === "function") {
      celebrateBurst({ intensity: "small", palette: "coding" });
      onCompleteStep(lesson);
    }
    rerender();
  });

  const hideAllBtn = document.createElement("button");
  hideAllBtn.type = "button";
  hideAllBtn.className = "social-chip-btn";
  hideAllBtn.textContent = "다시 가리기";
  hideAllBtn.addEventListener("click", () => {
    s.revealed.clear();
    s.hideMode = true;
    rerender();
  });

  toolbar.append(toggleModeBtn, revealAllBtn, hideAllBtn);
  notesCard.append(toolbar);

  const list = document.createElement("div");
  list.className = "social-notes-list";

  pack.notes.forEach((note, nIdx) => {
    const row = document.createElement("article");
    row.className = "social-note-item";

    const noteHead = document.createElement("div");
    noteHead.className = "study-note-head";
    const iconBadge = document.createElement("span");
    iconBadge.className = "study-note-icon-badge is-coding";
    iconBadge.setAttribute("aria-hidden", "true");
    iconBadge.innerHTML = getNoteIconSvg("coding", nIdx);
    const label = document.createElement("h4");
    label.className = "social-note-item-title";
    label.textContent = `${nIdx + 1}. ${note.label}`;
    noteHead.append(iconBadge, label);

    const body = document.createElement("p");
    body.className = "social-note-item-text";

    let bIdx = 0;
    parseNoteTokens(note.text).forEach((tok) => {
      if (tok.type === "text") {
        body.append(document.createTextNode(tok.value));
      } else {
        const key = `${nIdx}-${bIdx}`;
        bIdx += 1;
        const isShown = !s.hideMode || s.revealed.has(key);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `social-blank-btn${isShown ? " is-revealed" : ""}`;
        btn.textContent = isShown ? tok.value : "???";
        btn.dataset.blankKey = key;
        btn.setAttribute("aria-label", isShown ? `정답 ${tok.value}` : "가려진 핵심 용어 열기");
        btn.addEventListener("click", () => {
          const already = s.revealed.has(key);
          s.revealed.add(key);
          if (!already) {
            pulseElement(btn, "pop");
            showFloatingPraise({ text: "💡 확인!", tone: "correct", anchorEl: btn });
          }
          const nowRevealed = allBlankKeys.filter((k) => s.revealed.has(k)).length;
          if (nowRevealed >= totalBlanks && !stepState.flashcardsDone && typeof onCompleteStep === "function") {
            celebrateBurst({ intensity: "small", palette: "coding" });
            onCompleteStep(lesson);
          }
          rerender();
        });
        body.append(btn);
      }
    });

    row.append(noteHead, body);
    list.append(row);
  });

  notesCard.append(list);

  // 핵심 용어 사전 (접이식)
  const wordItems = (lesson.items || []).filter((it) => it.type === "word");
  if (wordItems.length > 0) {
    const gWrap = document.createElement("div");
    gWrap.className = "social-glossary-card";
    const gToggle = document.createElement("button");
    gToggle.type = "button";
    gToggle.className = "social-glossary-toggle";
    gToggle.textContent = s.glossaryOpen
      ? `핵심 코딩 용어 ${wordItems.length}개 접기 ▲`
      : `핵심 코딩 용어 ${wordItems.length}개 펼쳐 보기 ▼`;
    gToggle.addEventListener("click", () => {
      s.glossaryOpen = !s.glossaryOpen;
      rerender();
    });
    gWrap.append(gToggle);

    if (s.glossaryOpen) {
      const gGrid = document.createElement("div");
      gGrid.className = "social-glossary-grid";
      wordItems.forEach((it) => {
        const card = document.createElement("div");
        card.className = "social-glossary-item";
        const w = document.createElement("div");
        w.className = "social-glossary-term";
        w.textContent = `${it.emoji || "💡"} ${it.en}`;
        const d = document.createElement("p");
        d.className = "social-glossary-def";
        d.textContent = it.ko;
        card.append(w, d);
        gGrid.append(card);
      });
      gWrap.append(gGrid);
    }
    notesCard.append(gWrap);
  }

  const foot = document.createElement("div");
  foot.className = "social-step-footer";
  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "social-primary-btn";
  nextBtn.disabled = !isDone;
  nextBtn.textContent = isDone
    ? "2단계: 로봇 블록 코딩 →"
    : `빈칸 ${totalBlanks - revealedCount}개를 더 열어 주세요`;
  nextBtn.addEventListener("click", () => {
    if (isDone && typeof onGoNextStep === "function") onGoNextStep();
  });
  foot.append(nextBtn);
  notesCard.append(foot);

  shell.append(notesCard);
  container.append(shell);
}

// ============================================================================
// STEP 2: 로봇 블록 코딩 + 핵심 개념 짝짓기
// ============================================================================
function posKey(r, c) {
  return `${r},${c}`;
}

export function renderCodingLabStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getCodingStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !pack.lab) return;

  const puzzles = Array.isArray(pack.lab.puzzles) ? pack.lab.puzzles : [];
  const pairs = Array.isArray(pack.lab.pairs) ? pack.lab.pairs : [];

  if (!sessionStore.lab.has(lesson.id)) {
    const first = puzzles[0];
    sessionStore.lab.set(lesson.id, {
      puzzleIdx: 0,
      queue: [],
      solvedPuzzles: new Set(),
      robotPos: first ? [...first.start] : [0, 0],
      visited: first ? new Set([posKey(first.start[0], first.start[1])]) : new Set(),
      starCollected: false,
      running: false,
      runStep: -1,
      showHint: false,
      statusTone: "idle",
      statusText: "명령 블록을 눌러 로봇의 이동 순서를 만든 뒤 [실행하기]를 눌러 보세요!",
      // Part B 짝짓기
      leftOrder: shuffle(pairs),
      rightOrder: shuffle(pairs),
      selectedLeft: null,
      matchedIds: new Set(),
      wrongPair: null,
      matchFeedback: null
    });
  }
  const s = sessionStore.lab.get(lesson.id);
  const puzzle = puzzles[s.puzzleIdx] || puzzles[0];

  const isPartADone = puzzles.length > 0 && s.solvedPuzzles.size >= puzzles.length;
  const isPartBDone = pairs.length > 0 && s.matchedIds.size >= pairs.length;
  const isStepDone = Boolean(stepState.pronunciationDone) || (isPartADone && isPartBDone);

  const rerender = () =>
    renderCodingLabStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const maybeCompleteStep = () => {
    if (
      s.solvedPuzzles.size >= puzzles.length &&
      s.matchedIds.size >= pairs.length &&
      !stepState.pronunciationDone &&
      typeof onCompleteStep === "function"
    ) {
      celebrateBurst({ intensity: "small", palette: "coding" });
      onCompleteStep(lesson);
    }
  };

  const resetRobotForCurrentPuzzle = (keepQueue = false) => {
    clearActiveRunTimer();
    s.running = false;
    s.runStep = -1;
    if (!keepQueue) s.queue = [];
    s.robotPos = [...puzzle.start];
    s.visited = new Set([posKey(puzzle.start[0], puzzle.start[1])]);
    s.starCollected = Boolean(
      puzzle.star && puzzle.start[0] === puzzle.star[0] && puzzle.start[1] === puzzle.star[1]
    );
  };

  const selectPuzzle = (idx) => {
    clearActiveRunTimer();
    s.puzzleIdx = idx;
    const p = puzzles[idx];
    s.running = false;
    s.runStep = -1;
    s.queue = [];
    s.showHint = false;
    s.robotPos = [...p.start];
    s.visited = new Set([posKey(p.start[0], p.start[1])]);
    s.starCollected = Boolean(p.star && p.start[0] === p.star[0] && p.start[1] === p.star[1]);
    s.statusTone = "idle";
    s.statusText = s.solvedPuzzles.has(idx)
      ? "이미 성공한 미션이에요! 다시 도전해 봐도 좋아요."
      : "명령 블록을 쌓아 🏁 깃발까지 이동시켜 보세요!";
    rerender();
  };

  const runProgram = () => {
    if (s.running || !puzzle) return;
    if (s.queue.length === 0) {
      s.statusTone = "err";
      s.statusText = "먼저 위·아래·왼쪽·오른쪽 명령 블록을 하나 이상 추가해 주세요!";
      rerender();
      return;
    }

    resetRobotForCurrentPuzzle(true);
    s.running = true;
    s.statusTone = "running";
    s.statusText = "🤖 로봇이 명령 블록을 차례대로 실행 중이에요...";
    rerender();

    const wallSet = new Set((puzzle.walls || []).map(([r, c]) => posKey(r, c)));
    let stepIdx = 0;

    const tick = () => {
      if (!s.running) return;
      if (stepIdx >= s.queue.length) {
        s.running = false;
        s.runStep = -1;
        const atGoal =
          s.robotPos[0] === puzzle.goal[0] && s.robotPos[1] === puzzle.goal[1];
        const needsStar = Boolean(puzzle.star) && !s.starCollected;
        if (atGoal && !needsStar) {
          s.solvedPuzzles.add(s.puzzleIdx);
          s.statusTone = "ok";
          s.statusText =
            s.solvedPuzzles.size >= puzzles.length
              ? `🎉 코딩 성공! 로봇 미션 ${puzzles.length}개를 모두 완성했어요!`
              : "🤖 코딩 성공! 🏁 깃발에 완벽히 도착했어요! 다음 미션에 도전해 보세요.";
          const boardEl = container.querySelector(".code-grid-board");
          celebrateBurst({
            intensity: "small",
            palette: "coding",
            origin: boardEl ? getElementCenterOrigin(boardEl) : undefined
          });
          showFloatingPraise({ text: "🤖 코딩 성공!", tone: "gold", anchorEl: boardEl || undefined });
          maybeCompleteStep();
        } else if (atGoal && needsStar) {
          s.statusTone = "err";
          s.statusText = "거의 다 왔어요! ⭐ 별을 먼저 챙겨서 🏁 깃발에 도착해 보세요.";
          const boardEl = container.querySelector(".code-grid-board");
          if (boardEl) pulseElement(boardEl, "wrong");
        } else {
          s.statusTone = "err";
          s.statusText = "아직 🏁 깃발에 닿지 않았어요. 명령을 더 추가하거나 디버깅해 보세요!";
          const boardEl = container.querySelector(".code-grid-board");
          if (boardEl) pulseElement(boardEl, "wrong");
        }
        rerender();
        return;
      }

      const dir = s.queue[stepIdx];
      const delta = DIR_META[dir];
      const nr = s.robotPos[0] + delta.dr;
      const nc = s.robotPos[1] + delta.dc;
      s.runStep = stepIdx;

      if (nr < 0 || nr >= puzzle.rows || nc < 0 || nc >= puzzle.cols) {
        s.running = false;
        s.statusTone = "err";
        s.statusText = `버그 발견! ${stepIdx + 1}번째 블록(${delta.icon} ${delta.label})에서 지도 밖으로 나갔어요. 칩을 눌러 지워 보세요!`;
        rerender();
        const boardEl = container.querySelector(".code-grid-board");
        if (boardEl) pulseElement(boardEl, "wrong");
        return;
      }
      if (wallSet.has(posKey(nr, nc))) {
        s.running = false;
        s.statusTone = "err";
        s.statusText = `버그 발견! ${stepIdx + 1}번째 블록(${delta.icon} ${delta.label})에서 벽(🧱)에 부딪혔어요. 방향을 고쳐 보세요!`;
        rerender();
        const boardEl = container.querySelector(".code-grid-board");
        if (boardEl) pulseElement(boardEl, "wrong");
        return;
      }

      s.robotPos = [nr, nc];
      s.visited.add(posKey(nr, nc));
      if (puzzle.star && nr === puzzle.star[0] && nc === puzzle.star[1]) {
        s.starCollected = true;
      }
      stepIdx += 1;
      rerender();
      sessionStore.runTimer = setTimeout(tick, 240);
    };

    sessionStore.runTimer = setTimeout(tick, 180);
  };

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-coding";

  // ── Part A: 로봇 블록 코딩 미션 ──
  const cardA = document.createElement("section");
  cardA.className = "social-activity-card";

  const headA = document.createElement("div");
  headA.className = "social-section-head";
  const wrapA = document.createElement("div");
  const titleA = document.createElement("h3");
  titleA.className = "social-section-title";
  titleA.textContent = pack.lab.title || "🤖 로봇 블록 코딩";
  const subA = document.createElement("p");
  subA.className = "social-section-sub";
  subA.textContent = pack.lab.subtitle || "명령 블록을 쌓아 로봇을 깃발까지 이동시켜 보세요.";
  wrapA.append(titleA, subA);

  const pillA = document.createElement("span");
  pillA.className = `social-progress-pill${isPartADone ? " is-done" : ""}`;
  pillA.textContent = isPartADone
    ? `✓ ${puzzles.length} / ${puzzles.length}`
    : `${s.solvedPuzzles.size} / ${puzzles.length}`;
  headA.append(wrapA, pillA);
  cardA.append(headA);

  // 미션 선택 탭
  const tabRow = document.createElement("div");
  tabRow.className = "code-puzzle-tabs";
  puzzles.forEach((pz, idx) => {
    const tBtn = document.createElement("button");
    tBtn.type = "button";
    tBtn.className = `code-puzzle-tab${idx === s.puzzleIdx ? " is-active" : ""}${s.solvedPuzzles.has(idx) ? " is-solved" : ""}`;
    tBtn.textContent = `${s.solvedPuzzles.has(idx) ? "✓ " : ""}미션 ${idx + 1}`;
    tBtn.disabled = s.running;
    tBtn.addEventListener("click", () => selectPuzzle(idx));
    tabRow.append(tBtn);
  });
  cardA.append(tabRow);

  // 미션 목표 배너
  const goalBar = document.createElement("div");
  goalBar.className = "code-goal-bar";
  const goalBadge = document.createElement("span");
  goalBadge.className = "code-goal-badge";
  goalBadge.textContent = puzzle.badge || `미션 ${s.puzzleIdx + 1}`;
  const goalText = document.createElement("p");
  goalText.className = "code-goal-text";
  goalText.textContent = puzzle.goalText || "벽을 피해 🏁 깃발에 도착하세요.";
  goalBar.append(goalBadge, goalText);
  cardA.append(goalBar);

  // 격자 로봇 보드
  const boardWrap = document.createElement("div");
  boardWrap.className = "code-board-wrap";
  const board = document.createElement("div");
  board.className = "code-grid-board";
  board.style.gridTemplateColumns = `repeat(${puzzle.cols}, 1fr)`;
  board.dataset.rows = String(puzzle.rows);
  board.dataset.cols = String(puzzle.cols);

  const wallSet = new Set((puzzle.walls || []).map(([r, c]) => posKey(r, c)));
  for (let r = 0; r < puzzle.rows; r += 1) {
    for (let c = 0; c < puzzle.cols; c += 1) {
      const k = posKey(r, c);
      const cell = document.createElement("div");
      cell.className = "code-grid-cell";
      const isRobot = s.robotPos[0] === r && s.robotPos[1] === c;
      const isGoal = puzzle.goal[0] === r && puzzle.goal[1] === c;
      const isWall = wallSet.has(k);
      const isStar = Boolean(puzzle.star && puzzle.star[0] === r && puzzle.star[1] === c);
      const isStart = puzzle.start[0] === r && puzzle.start[1] === c;

      if (isWall) {
        cell.classList.add("code-cell-wall");
        cell.textContent = "🧱";
        cell.setAttribute("aria-label", "벽 장애물");
      } else {
        if (s.visited.has(k)) cell.classList.add("is-visited");
        if (isStart && !isRobot) cell.classList.add("is-start");
        if (isGoal) cell.classList.add("code-cell-goal");
        if (isStar && !s.starCollected) cell.classList.add("code-cell-star");
        if (isRobot) {
          cell.classList.add("code-cell-robot");
          cell.textContent = "🤖";
          cell.setAttribute("aria-label", "로봇 현재 위치");
        } else if (isGoal) {
          cell.textContent = "🏁";
          cell.setAttribute("aria-label", "도착 깃발");
        } else if (isStar && !s.starCollected) {
          cell.textContent = "⭐";
          cell.setAttribute("aria-label", "별 아이템");
        } else if (isStart) {
          cell.textContent = "●";
        }
      }
      board.append(cell);
    }
  }
  boardWrap.append(board);
  cardA.append(boardWrap);

  // 명령 블록 팔레트
  const paletteLabel = document.createElement("p");
  paletteLabel.className = "code-section-label";
  paletteLabel.textContent = `1. 명령 블록을 눌러 순서대로 쌓아 보세요 (${s.queue.length} / ${MAX_COMMANDS})`;
  cardA.append(paletteLabel);

  const palette = document.createElement("div");
  palette.className = "code-palette";
  ["U", "D", "L", "R"].forEach((dir) => {
    const meta = DIR_META[dir];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-cmd-btn";
    btn.dataset.cmdDir = dir;
    btn.disabled = s.running || s.queue.length >= MAX_COMMANDS;
    btn.textContent = `${meta.icon} ${meta.label}`;
    btn.addEventListener("click", () => {
      if (s.running || s.queue.length >= MAX_COMMANDS) return;
      s.queue.push(dir);
      s.statusTone = "idle";
      s.statusText = `${meta.icon} ${meta.label} 블록을 추가했어요. [실행하기]를 눌러 확인해 보세요!`;
      rerender();
    });
    palette.append(btn);
  });
  cardA.append(palette);

  // 프로그램 큐 트레이
  const trayLabel = document.createElement("p");
  trayLabel.className = "code-section-label";
  trayLabel.textContent = "2. 내 로봇 코드 (블록을 누르면 삭제돼요)";
  cardA.append(trayLabel);

  const tray = document.createElement("div");
  tray.className = "code-queue-tray";
  if (s.queue.length === 0) {
    const empty = document.createElement("span");
    empty.className = "code-queue-empty";
    empty.textContent = "아직 추가된 명령 블록이 없어요.";
    tray.append(empty);
  } else {
    s.queue.forEach((dir, idx) => {
      const meta = DIR_META[dir];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `code-queue-chip${s.running && s.runStep === idx ? " is-running" : ""}`;
      chip.disabled = s.running;
      chip.title = "눌러서 이 블록 삭제";
      chip.textContent = `${idx + 1}. ${meta.icon}`;
      chip.addEventListener("click", () => {
        if (s.running) return;
        s.queue.splice(idx, 1);
        resetRobotForCurrentPuzzle(true);
        rerender();
      });
      tray.append(chip);
    });
  }
  cardA.append(tray);

  // 컨트롤 바
  const controls = document.createElement("div");
  controls.className = "code-controls";

  const runBtn = document.createElement("button");
  runBtn.type = "button";
  runBtn.className = "code-run-btn";
  runBtn.disabled = s.running;
  runBtn.textContent = s.running ? "실행 중..." : "▶ 실행하기";
  runBtn.addEventListener("click", runProgram);

  const hintBtn = document.createElement("button");
  hintBtn.type = "button";
  hintBtn.className = "secondary-btn";
  hintBtn.disabled = s.running;
  hintBtn.textContent = s.showHint ? "힌트 닫기" : "💡 힌트";
  hintBtn.addEventListener("click", () => {
    s.showHint = !s.showHint;
    rerender();
  });

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "secondary-btn";
  clearBtn.disabled = s.running;
  clearBtn.textContent = "↺ 비우기";
  clearBtn.addEventListener("click", () => {
    resetRobotForCurrentPuzzle(false);
    s.statusTone = "idle";
    s.statusText = "코드를 깨끗이 비웠어요. 처음부터 다시 쌓아 보세요!";
    rerender();
  });

  controls.append(runBtn, hintBtn, clearBtn);
  cardA.append(controls);

  if (s.showHint && puzzle.hint) {
    const hintBox = document.createElement("div");
    hintBox.className = "code-hint-box";
    hintBox.textContent = `💡 힌트: ${puzzle.hint}`;
    cardA.append(hintBox);
  }

  const fbA = document.createElement("div");
  fbA.className = `social-inline-feedback ${
    s.statusTone === "ok" ? "is-ok" : s.statusTone === "err" ? "is-err" : "is-info"
  }`;
  fbA.textContent = s.statusText;
  cardA.append(fbA);

  if (s.solvedPuzzles.has(s.puzzleIdx) && s.puzzleIdx < puzzles.length - 1) {
    const nextMissionBtn = document.createElement("button");
    nextMissionBtn.type = "button";
    nextMissionBtn.className = "social-primary-btn code-next-mission-btn";
    nextMissionBtn.textContent = `다음 미션 (${s.puzzleIdx + 2}/${puzzles.length}) 도전하기 →`;
    nextMissionBtn.addEventListener("click", () => selectPuzzle(s.puzzleIdx + 1));
    cardA.append(nextMissionBtn);
  }

  shell.append(cardA);

  // ── Part B: 핵심 개념 짝짓기 (4쌍) ──
  const cardB = document.createElement("section");
  cardB.className = "social-activity-card";

  const headB = document.createElement("div");
  headB.className = "social-section-head";
  const wrapB = document.createElement("div");
  const titleB = document.createElement("h3");
  titleB.className = "social-section-title";
  titleB.textContent = "핵심 코딩 개념 짝짓기";
  const subB = document.createElement("p");
  subB.className = "social-section-sub";
  subB.textContent = "왼쪽 개념과 오른쪽 뜻을 차례대로 눌러 4쌍을 완성하세요.";
  wrapB.append(titleB, subB);

  const pillB = document.createElement("span");
  pillB.className = `social-progress-pill${isPartBDone ? " is-done" : ""}`;
  pillB.textContent = isPartBDone
    ? `✓ ${pairs.length} / ${pairs.length}`
    : `${s.matchedIds.size} / ${pairs.length}`;
  headB.append(wrapB, pillB);
  cardB.append(headB);

  const matchGrid = document.createElement("div");
  matchGrid.className = "social-match-grid";

  const leftCol = document.createElement("div");
  leftCol.className = "social-match-col";
  s.leftOrder.forEach((p) => {
    const matched = s.matchedIds.has(p.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `social-match-btn${matched ? " is-matched" : ""}${
      s.selectedLeft === p.id ? " is-selected" : ""
    }${s.wrongPair && s.wrongPair.left === p.id ? " is-wrong" : ""}`;
    btn.textContent = p.left;
    btn.disabled = matched;
    btn.dataset.pairLeft = p.id;
    btn.addEventListener("click", () => {
      s.selectedLeft = p.id;
      s.wrongPair = null;
      s.matchFeedback = null;
      rerender();
    });
    leftCol.append(btn);
  });

  const rightCol = document.createElement("div");
  rightCol.className = "social-match-col";
  s.rightOrder.forEach((p) => {
    const matched = s.matchedIds.has(p.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `social-match-btn${matched ? " is-matched" : ""}${
      s.wrongPair && s.wrongPair.right === p.id ? " is-wrong" : ""
    }`;
    btn.textContent = p.right;
    btn.disabled = matched;
    btn.dataset.pairRight = p.id;
    btn.addEventListener("click", () => {
      if (!s.selectedLeft) {
        s.matchFeedback = { ok: false, text: "먼저 왼쪽 개념 카드를 골라 주세요!" };
        rerender();
        return;
      }
      if (s.selectedLeft === p.id) {
        s.matchedIds.add(p.id);
        s.selectedLeft = null;
        s.wrongPair = null;
        s.matchFeedback = { ok: true, text: "정확해요! 멋진 짝을 찾았어요." };
        showFloatingPraise({ text: "🔗 짝 완성!", tone: "correct", anchorEl: btn });
        maybeCompleteStep();
        rerender();
      } else {
        s.wrongPair = { left: s.selectedLeft, right: p.id };
        s.matchFeedback = { ok: false, text: "뜻이 조금 달라요. 다시 골라 볼까요?" };
        rerender();
        const wrongEl = container.querySelector(`[data-pair-right="${p.id}"]`);
        if (wrongEl) pulseElement(wrongEl, "wrong");
      }
    });
    rightCol.append(btn);
  });

  matchGrid.append(leftCol, rightCol);
  cardB.append(matchGrid);

  if (s.matchFeedback) {
    const fbB = document.createElement("div");
    fbB.className = `social-inline-feedback ${s.matchFeedback.ok ? "is-ok" : "is-err"}`;
    fbB.textContent = s.matchFeedback.text;
    cardB.append(fbB);
  }

  const foot = document.createElement("div");
  foot.className = "social-step-footer";
  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "social-primary-btn";
  nextBtn.disabled = !isStepDone;
  nextBtn.textContent = isStepDone
    ? "3단계: OX 코딩 판별 →"
    : "로봇 미션 2개 + 개념 짝짓기 4쌍을 모두 완료해 주세요";
  nextBtn.addEventListener("click", () => {
    if (isStepDone && typeof onGoNextStep === "function") onGoNextStep();
  });
  foot.append(nextBtn);
  cardB.append(foot);

  shell.append(cardB);
  container.append(shell);
}

// ============================================================================
// STEP 3: OX 코딩 판별 (6문항 + 오답 다시 풀기)
// ============================================================================
export function renderCodingOxStep({
  container,
  lesson,
  stepState,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getCodingStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.oxQuestions) || pack.oxQuestions.length === 0) return;

  if (!sessionStore.ox.has(lesson.id)) {
    sessionStore.ox.set(lesson.id, {
      queue: pack.oxQuestions.map((q, idx) => ({ ...q, idx })),
      index: 0,
      picked: null,
      correctCount: 0,
      combo: 0,
      missed: [],
      finished: false,
      roundLabel: "OX 코딩 판별"
    });
  }
  const ox = sessionStore.ox.get(lesson.id);
  const total = ox.queue.length;
  const rerender = () =>
    renderCodingOxStep({ container, lesson, stepState, onCompleteStep, onGoNextStep });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-coding";
  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (ox.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";
    const h3 = document.createElement("h3");
    h3.textContent = `${ox.roundLabel} 완료! (${ox.correctCount} / ${total})`;
    const p = document.createElement("p");
    p.textContent =
      ox.missed.length === 0
        ? "모든 OX 코딩 문제를 완벽하게 판별했어요! 다음 단계로 넘어가 볼까요?"
        : `틀린 문제 ${ox.missed.length}개가 있어요. 다시 도전하면 논리가 더 탄탄해져요!`;

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    if (ox.missed.length > 0) {
      const retryMissed = document.createElement("button");
      retryMissed.type = "button";
      retryMissed.className = "secondary-btn";
      retryMissed.textContent = `틀린 ${ox.missed.length}문제 다시 풀기`;
      retryMissed.addEventListener("click", () => {
        ox.queue = [...ox.missed];
        ox.missed = [];
        ox.index = 0;
        ox.picked = null;
        ox.correctCount = 0;
        ox.combo = 0;
        ox.finished = false;
        ox.roundLabel = "틀린 OX 다시 풀기";
        rerender();
      });
      actions.append(retryMissed);
    }

    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "secondary-btn";
    restart.textContent = "처음부터 다시 풀기";
    restart.addEventListener("click", () => {
      sessionStore.ox.delete(lesson.id);
      rerender();
    });
    actions.append(restart);

    const next = document.createElement("button");
    next.type = "button";
    next.className = "social-primary-btn";
    next.textContent = "4단계: 알고리즘 추론 퀴즈 →";
    next.addEventListener("click", () => onGoNextStep?.());
    actions.append(next);

    res.append(h3, p, actions);
    card.append(res);
    shell.append(card);
    container.append(shell);
    return;
  }

  const q = ox.queue[ox.index];
  const answered = ox.picked !== null;
  const isRight = answered && ox.picked === q.answer;

  const header = document.createElement("div");
  header.className = "quiz-header";
  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `${ox.roundLabel} ${ox.index + 1} / ${total}`;
  const score = document.createElement("span");
  score.className = "quiz-score-pill";
  score.textContent = `맞힌 수: ${ox.correctCount}`;
  header.append(prog, score);

  const promptBox = document.createElement("div");
  promptBox.className = "social-ox-prompt";
  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 3 · OX 코딩 판별";

  const stmt = document.createElement("p");
  stmt.className = "social-ox-statement";
  stmt.textContent = q.statement;
  promptBox.append(kicker, stmt);

  const btnRow = document.createElement("div");
  btnRow.className = "social-ox-choices";

  [
    { val: "O", icon: "⭕", sub: "맞는 설명이에요" },
    { val: "X", icon: "❌", sub: "틀린(함정) 설명이에요" }
  ].forEach((choice) => {
    const val = choice.val;
    const b = document.createElement("button");
    b.type = "button";
    b.className = `social-ox-btn is-${val.toLowerCase()}`;
    b.dataset.oxVal = val;
    b.disabled = answered;
    const sym = document.createElement("span");
    sym.className = "social-ox-symbol";
    sym.textContent = choice.icon;
    const sub = document.createElement("span");
    sub.className = "social-ox-label";
    sub.textContent = choice.sub;
    b.append(sym, sub);
    if (answered) {
      if (val === q.answer) b.classList.add("is-correct");
      else if (val === ox.picked) b.classList.add("is-wrong");
    }
    b.addEventListener("click", () => {
      if (answered) return;
      ox.picked = val;
      if (val === q.answer) {
        ox.correctCount += 1;
        ox.combo += 1;
        showFloatingPraise({
          text: ox.combo >= 2 ? `🔥 ${ox.combo}연속 정답!` : "✨ 정답!",
          tone: ox.combo >= 2 ? "gold" : "correct",
          anchorEl: b
        });
      } else {
        ox.combo = 0;
        ox.missed.push(q);
        pulseElement(card, "wrong");
        showFloatingPraise({ text: "아쉬워요!", tone: "wrong", anchorEl: b });
      }
      if (ox.index >= total - 1 && !stepState.listeningDone && typeof onCompleteStep === "function") {
        celebrateBurst({ intensity: "small", palette: "coding" });
        onCompleteStep(lesson);
      }
      rerender();
    });
    btnRow.append(b);
  });

  card.append(header, promptBox, btnRow);

  if (answered) {
    const fb = document.createElement("div");
    fb.className = `quiz-feedback ${isRight ? "is-correct" : "is-wrong"}`;
    const wrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = isRight ? "정답이에요!" : `아쉬워요! 정답은 ${q.answer}예요.`;
    const exp = document.createElement("p");
    exp.className = "grammar-explain-text";
    exp.textContent = q.explain;
    wrap.append(msg, exp);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent = ox.index < total - 1 ? "다음 OX" : "결과 보기";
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
// STEP 4: 알고리즘 추론 퀴즈 (단원당 4문항, 선택 → 정답 확인 → 다음 문제)
// ============================================================================
export function renderCodingLogicStep({
  container,
  lesson,
  stepState,
  onRecordProgress,
  onCompleteStep,
  onGoNextStep
}) {
  if (!container || !lesson) return;
  const pack = getCodingStudyPack(lesson.id);
  container.innerHTML = "";
  if (!pack || !Array.isArray(pack.sourceQuestions) || pack.sourceQuestions.length === 0) return;

  if (!sessionStore.logic.has(lesson.id)) {
    sessionStore.logic.set(lesson.id, {
      questions: pack.sourceQuestions.map((q) => ({
        ...q,
        shuffledOptions: shuffle(q.options)
      })),
      index: 0,
      score: 0,
      combo: 0,
      pickedOption: null,
      pendingOption: null,
      finalized: false,
      finished: false
    });
  }
  const s = sessionStore.logic.get(lesson.id);
  const total = s.questions.length;
  const rerender = () =>
    renderCodingLogicStep({
      container,
      lesson,
      stepState,
      onRecordProgress,
      onCompleteStep,
      onGoNextStep
    });

  const shell = document.createElement("div");
  shell.className = "social-step-shell is-coding";
  const card = document.createElement("div");
  card.className = "social-ox-card";

  if (s.finished) {
    const res = document.createElement("div");
    res.className = "quiz-result";

    const h3 = document.createElement("h3");
    h3.textContent = `알고리즘 추론 퀴즈 완료! (${s.score} / ${total})`;

    const p = document.createElement("p");
    p.textContent =
      "4단계 논리코딩 학습을 모두 마쳤어요! 이제 숙제 확인 10문제를 풀고 +5별과 다음 단원을 열어 보세요.";

    const actions = document.createElement("div");
    actions.className = "social-result-actions";

    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "secondary-btn";
    retry.textContent = "추론 퀴즈 다시 풀기";
    retry.addEventListener("click", () => {
      sessionStore.logic.delete(lesson.id);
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
  prog.textContent = `추론 ${s.index + 1} / ${total}`;
  const pill = document.createElement("span");
  pill.className = "quiz-score-pill";
  pill.textContent = `맞힌 수: ${s.score}`;
  header.append(prog, pill);

  const kicker = document.createElement("span");
  kicker.className = "social-step-kicker";
  kicker.textContent = "STEP 4 · 알고리즘 추론 퀴즈";

  const sourceWrap = document.createElement("div");
  sourceWrap.className = "social-source-box is-coding";
  const srcTag = document.createElement("span");
  srcTag.className = "social-source-tag is-coding";
  srcTag.textContent = q.sourceTag || "💻 코드 추론";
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
      if (s.pickedOption === q.answer) {
        s.score += 1;
        s.combo = (s.combo || 0) + 1;
        showFloatingPraise({
          text: s.combo >= 2 ? `🔥 ${s.combo}연속 정답!` : "✨ 정답!",
          tone: s.combo >= 2 ? "gold" : "correct",
          anchorEl: confirmBtn
        });
      } else {
        s.combo = 0;
        pulseElement(card, "wrong");
        showFloatingPraise({ text: "아쉬워요!", tone: "wrong", anchorEl: confirmBtn });
      }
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
        celebrateBurst({ intensity: "small", palette: "coding" });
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
