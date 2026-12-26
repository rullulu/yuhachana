// 3단계 영어 스펠링 집중 훈련 모듈 (영어 전용 · 숙제 전 필수 단계)
// 1단계: 글자 블록 조립 -> 2단계: 핵심 빈칸 채우기 -> 3단계: 발음 듣고 직접 쓰기(오답 색 비교 + 재입력)

const VOWELS = new Set(["a", "e", "i", "o", "u"]);
const DISTRACTOR_POOL = "aeioulrstndmcbpfghwy";

export function normalizeSpellingAnswer(text) {
  return String(text || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function getSpellingWordsForLesson(lesson) {
  const items = Array.isArray(lesson?.items) ? lesson.items : [];
  const words = items.filter((it) => it && it.type === "word" && normalizeSpellingAnswer(it.en));
  if (words.length > 0) return words;
  return items.filter((it) => it && normalizeSpellingAnswer(it.en)).slice(0, 6);
}

function shuffleArray(list, rng = Math.random) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildLetterTiles(word, rng = Math.random) {
  const normalized = normalizeSpellingAnswer(word);
  const chars = Array.from(normalized).filter((ch) => ch !== " ");
  const tiles = chars.map((char, idx) => ({ id: idx, char }));
  if (tiles.length < 2) return tiles;

  const original = chars.join("");
  const allSame = chars.every((ch) => ch === chars[0]);
  if (allSame) return tiles;

  let shuffled = shuffleArray(tiles, rng);
  let tries = 0;
  while (shuffled.map((t) => t.char).join("") === original && tries < 8) {
    shuffled = shuffleArray(tiles, rng);
    tries += 1;
  }
  if (shuffled.map((t) => t.char).join("") === original) {
    shuffled = tiles.slice(1).concat(tiles[0]);
  }
  return shuffled;
}

function buildWordGroups(word) {
  const normalized = normalizeSpellingAnswer(word);
  const subWords = normalized.split(" ").filter(Boolean);
  const groups = [];
  let charIdx = 0;
  subWords.forEach((sw, wIdx) => {
    const letters = [];
    for (let i = 0; i < sw.length; i += 1) {
      letters.push({ char: sw[i], posInWord: i, wordIdx: wIdx, flatIdx: charIdx });
      charIdx += 1;
    }
    groups.push(letters);
  });
  return groups;
}

function targetBlankCount(letterCount) {
  if (letterCount <= 2) return 1;
  if (letterCount === 3) return 1;
  if (letterCount <= 5) return 2;
  if (letterCount <= 8) return 3;
  return 4;
}

export function buildBlankSpec(word, rng = Math.random) {
  const normalized = normalizeSpellingAnswer(word);
  const groups = buildWordGroups(normalized);
  const allLetters = groups.flat();

  // Candidates exclude the first letter of every sub-word so learners get a phonics anchor
  let candidates = allLetters.filter((l) => l.posInWord > 0);
  if (candidates.length === 0) {
    candidates = allLetters.slice();
  }

  const desired = Math.min(candidates.length, targetBlankCount(allLetters.length));
  const vowelCandidates = shuffleArray(
    candidates.filter((l) => VOWELS.has(l.char)),
    rng
  );
  const consonantCandidates = shuffleArray(
    candidates.filter((l) => !VOWELS.has(l.char)),
    rng
  );

  // Prefer vowels first (classic Korean learner spelling errors), mixed with interior consonants
  const prioritized = [...vowelCandidates, ...consonantCandidates];
  const chosenSet = new Set(prioritized.slice(0, desired).map((l) => l.flatIdx));

  const slots = [];
  const expectedChars = [];
  let blankCounter = 0;

  groups.forEach((letters, gIdx) => {
    if (gIdx > 0) {
      slots.push({ type: "space" });
    }
    letters.forEach((l) => {
      if (chosenSet.has(l.flatIdx)) {
        slots.push({ type: "blank", expected: l.char, blankIdx: blankCounter });
        expectedChars.push(l.char);
        blankCounter += 1;
      } else {
        slots.push({ type: "fixed", char: l.char });
      }
    });
  });

  // Add 2–3 distractor letters
  const distractorTarget = desired <= 2 ? 2 : 3;
  const expectedCounts = new Map();
  expectedChars.forEach((ch) => expectedCounts.set(ch, (expectedCounts.get(ch) || 0) + 1));
  const wordCharSet = new Set(allLetters.map((l) => l.char));

  const poolCandidates = shuffleArray(
    Array.from(DISTRACTOR_POOL).filter((ch) => !expectedCounts.has(ch)),
    rng
  );
  const preferredDistractors = poolCandidates.filter((ch) => !wordCharSet.has(ch));
  const fallbackDistractors = poolCandidates.filter((ch) => wordCharSet.has(ch));
  const distractors = [...preferredDistractors, ...fallbackDistractors].slice(0, distractorTarget);

  const rawChoices = [...expectedChars, ...distractors];
  const choiceTiles = shuffleArray(
    rawChoices.map((char, id) => ({ id, char })),
    rng
  );

  return { slots, expectedChars, choiceTiles };
}

function diffSingleWord(typed, target) {
  const m = typed.length;
  const n = target.length;
  if (typed === target) {
    return {
      typedCells: Array.from(typed).map((char) => ({ char, status: "match" })),
      targetCells: Array.from(target).map((char) => ({ char, status: "match" }))
    };
  }

  // Levenshtein DP for clean alignment on insertions, deletions, and substitutions
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = typed[i - 1] === target[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j - 1] + cost, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
    }
  }

  const typedCells = [];
  const targetCells = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && typed[i - 1] === target[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      typedCells.push({ char: typed[i - 1], status: "match" });
      targetCells.push({ char: target[j - 1], status: "match" });
      i -= 1;
      j -= 1;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      typedCells.push({ char: typed[i - 1], status: "wrong" });
      targetCells.push({ char: target[j - 1], status: "highlight" });
      i -= 1;
      j -= 1;
    } else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) {
      typedCells.push({ char: "·", status: "missing" });
      targetCells.push({ char: target[j - 1], status: "highlight" });
      j -= 1;
    } else {
      typedCells.push({ char: typed[i - 1], status: "wrong" });
      i -= 1;
    }
  }

  typedCells.reverse();
  targetCells.reverse();
  return { typedCells, targetCells };
}

export function diffSpellingChars(typedRaw, targetRaw) {
  const typed = normalizeSpellingAnswer(typedRaw);
  const target = normalizeSpellingAnswer(targetRaw);
  const isExact = typed === target;

  if (!target) {
    return { isExact: false, typedCells: [], targetCells: [] };
  }

  if (target.includes(" ") && typed.includes(" ")) {
    const typedParts = typed.split(" ");
    const targetParts = target.split(" ");
    const maxParts = Math.max(typedParts.length, targetParts.length);
    const typedCells = [];
    const targetCells = [];

    for (let p = 0; p < maxParts; p += 1) {
      if (p > 0) {
        if (p < typedParts.length) typedCells.push({ char: " ", status: "space" });
        if (p < targetParts.length) targetCells.push({ char: " ", status: "space" });
      }
      const part = diffSingleWord(typedParts[p] || "", targetParts[p] || "");
      typedCells.push(...part.typedCells);
      targetCells.push(...part.targetCells);
    }
    return { isExact, typedCells, targetCells };
  }

  const single = diffSingleWord(typed, target);
  return { isExact, ...single };
}

function createStageItemState(word, stage) {
  if (stage === 1) {
    return {
      tiles: buildLetterTiles(word.en),
      placedIds: [],
      status: "idle", // "idle" | "wrong" | "solved"
      wrongPositions: new Set(),
      hintUsed: false
    };
  }
  if (stage === 2) {
    const spec = buildBlankSpec(word.en);
    return {
      spec,
      filledTileIds: new Array(spec.expectedChars.length).fill(null),
      status: "idle",
      wrongBlankIndices: new Set(),
      hintUsed: false
    };
  }
  return {
    typed: "",
    revealedCount: 1,
    attempts: 0,
    neededRetry: false,
    lastDiff: null,
    status: "idle"
  };
}

export function createSpellingSession(lesson) {
  const words = getSpellingWordsForLesson(lesson);
  return {
    lessonId: lesson.id,
    words,
    stage: 1,
    index: 0,
    finished: false,
    stage3FirstTryCount: 0,
    current: words.length > 0 ? createStageItemState(words[0], 1) : null
  };
}

function groupSlotsForDisplay(slots) {
  const groups = [[]];
  slots.forEach((slot) => {
    if (slot.type === "space") {
      groups.push([]);
    } else {
      groups[groups.length - 1].push(slot);
    }
  });
  return groups;
}

function buildStage1Groups(wordEn) {
  const normalized = normalizeSpellingAnswer(wordEn);
  const subWords = normalized.split(" ").filter(Boolean);
  let flatIdx = 0;
  return subWords.map((sw) =>
    Array.from(sw).map((char) => {
      const idx = flatIdx;
      flatIdx += 1;
      return { expected: char, flatIdx: idx };
    })
  );
}

function buildStage3HintText(wordEn, revealedCount) {
  const normalized = normalizeSpellingAnswer(wordEn);
  const subWords = normalized.split(" ").filter(Boolean);
  return subWords
    .map((sw) =>
      Array.from(sw)
        .map((ch, idx) => (idx < revealedCount ? ch : "_"))
        .join(" ")
    )
    .join("   ");
}

function renderDiffRow(labelText, cells, isTarget) {
  const row = document.createElement("div");
  row.className = "spell-diff-row";

  const label = document.createElement("span");
  label.className = "spell-diff-label";
  label.textContent = labelText;
  row.append(label);

  const charsWrap = document.createElement("div");
  charsWrap.className = "spell-diff-chars";

  if (!cells.length) {
    const empty = document.createElement("span");
    empty.className = "spell-diff-empty";
    empty.textContent = "(입력 없음)";
    charsWrap.append(empty);
  } else {
    cells.forEach((cell) => {
      if (cell.status === "space") {
        const sp = document.createElement("span");
        sp.className = "spell-diff-space";
        sp.setAttribute("aria-hidden", "true");
        charsWrap.append(sp);
        return;
      }
      const chEl = document.createElement("span");
      chEl.className = `spell-diff-char is-${cell.status}${isTarget ? " is-target" : ""}`;
      chEl.textContent = cell.char;
      charsWrap.append(chEl);
    });
  }

  row.append(charsWrap);
  return row;
}

export function renderSpellingTrainer({
  container,
  lesson,
  session,
  stepState,
  renderSceneSvg,
  onSpeak,
  onPrefetch,
  onCompleteStep,
  onGoHomework,
  onRestart
}) {
  if (!container || !lesson || !session) return;
  container.innerHTML = "";

  if (!session.words.length) {
    const empty = document.createElement("p");
    empty.className = "spelling-empty";
    empty.textContent = "이 단원에 연습할 핵심 단어가 아직 없어요.";
    container.append(empty);
    return;
  }

  if (session.finished) {
    if (onCompleteStep) onCompleteStep(lesson);
    const result = document.createElement("div");
    result.className = "quiz-result spelling-result";

    const badge = document.createElement("span");
    badge.className = "exam-grade-badge is-pass";
    badge.textContent = "✏️ 스펠링 3단계 암기 완료!";

    const title = document.createElement("h3");
    title.className = "quiz-result-title";
    title.textContent = `Lesson ${lesson.number} 핵심 단어 ${session.words.length}개 스펠링을 모두 익혔어요!`;

    const desc = document.createElement("p");
    desc.className = "quiz-result-desc";
    desc.textContent = `3단계 한 번에 맞힌 단어: ${session.stage3FirstTryCount} / ${session.words.length} · 이제 [숙제 확인] 탭이 열렸어요!`;

    const btnRow = document.createElement("div");
    btnRow.className = "spelling-finish-actions";

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "quiz-retry-btn";
    retryBtn.textContent = "처음부터 다시 연습하기";
    retryBtn.addEventListener("click", () => {
      if (onRestart) onRestart();
    });

    const hwBtn = document.createElement("button");
    hwBtn.type = "button";
    hwBtn.className = "spell-primary-btn";
    hwBtn.textContent = "숙제 확인하러 가기 →";
    hwBtn.addEventListener("click", () => {
      if (onGoHomework) onGoHomework();
    });

    btnRow.append(retryBtn, hwBtn);
    result.append(badge, title, desc, btnRow);
    container.append(result);
    return;
  }

  const word = session.words[session.index];
  const nextWord = session.words[session.index + 1];
  if (!session.current) {
    session.current = createStageItemState(word, session.stage);
  }
  const cur = session.current;

  if (typeof onPrefetch === "function") {
    onPrefetch(word.en);
    if (nextWord?.en) onPrefetch(nextWord.en);
  }

  const rerender = () =>
    renderSpellingTrainer({
      container,
      lesson,
      session,
      stepState,
      renderSceneSvg,
      onSpeak,
      onPrefetch,
      onCompleteStep,
      onGoHomework,
      onRestart
    });

  const advance = (autoSpeakNext = false) => {
    const isLastWord = session.index >= session.words.length - 1;
    if (!isLastWord) {
      session.index += 1;
    } else if (session.stage < 3) {
      session.stage += 1;
      session.index = 0;
    } else {
      session.finished = true;
      session.current = null;
      rerender();
      return;
    }
    const targetWord = session.words[session.index];
    session.current = createStageItemState(targetWord, session.stage);
    if (autoSpeakNext && typeof onSpeak === "function") {
      onSpeak(targetWord.en, "spelling-prompt");
    }
    rerender();
    if (session.stage === 3) {
      const inp = document.getElementById("spelling-stage3-input");
      if (inp) inp.focus({ preventScroll: true });
    }
  };

  // --- Stage Stepper Header ---
  const stepperWrap = document.createElement("div");
  stepperWrap.className = "spelling-stepper-card";

  const stepPills = document.createElement("div");
  stepPills.className = "spelling-stepper";
  const stageMeta = [
    { num: 1, label: "1단계 조립" },
    { num: 2, label: "2단계 빈칸" },
    { num: 3, label: "3단계 쓰기" }
  ];
  stageMeta.forEach(({ num, label }) => {
    const pill = document.createElement("span");
    const isDone = num < session.stage;
    const isActive = num === session.stage;
    pill.className = `spelling-step-pill${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`;
    pill.textContent = isDone ? `✓ ${label}` : label;
    stepPills.append(pill);
  });

  const progRow = document.createElement("div");
  progRow.className = "spelling-prog-row";
  const stageCounter = document.createElement("span");
  stageCounter.className = "spelling-prog-text";
  stageCounter.textContent = `${session.stage}단계 · ${session.index + 1} / ${session.words.length} 단어`;

  const totalSteps = session.words.length * 3;
  const doneSteps = (session.stage - 1) * session.words.length + session.index + (cur.status === "solved" ? 1 : 0);
  const pct = Math.round((doneSteps / Math.max(1, totalSteps)) * 100);
  const totalPctEl = document.createElement("span");
  totalPctEl.className = "spelling-prog-pct";
  totalPctEl.textContent = `전체 ${pct}%`;
  progRow.append(stageCounter, totalPctEl);

  const progTrack = document.createElement("div");
  progTrack.className = "spelling-prog-track";
  const progFill = document.createElement("div");
  progFill.className = "spelling-prog-fill";
  progFill.style.width = `${pct}%`;
  progTrack.append(progFill);

  stepperWrap.append(stepPills, progRow, progTrack);
  container.append(stepperWrap);

  // --- Main Practice Card ---
  const card = document.createElement("div");
  card.className = "spelling-card";

  // Prompt section
  const promptCard = document.createElement("div");
  promptCard.className = "spelling-prompt-box";

  const thumb = document.createElement("div");
  thumb.className = "spelling-thumb";
  if (typeof renderSceneSvg === "function") {
    thumb.innerHTML = renderSceneSvg(word, lesson, { compact: true });
  }

  const promptInfo = document.createElement("div");
  promptInfo.className = "spelling-prompt-info";

  const stageHintLabel = document.createElement("span");
  stageHintLabel.className = "spelling-stage-tag";
  stageHintLabel.textContent =
    session.stage === 1
      ? "흩어진 글자를 순서대로 눌러 단어를 조립하세요"
      : session.stage === 2
      ? "빈칸에 들어갈 알파벳을 골라 단어를 완성하세요"
      : "발음과 뜻을 보고 스펠링을 직접 입력해 보세요";

  const koEl = document.createElement("p");
  koEl.className = "spelling-prompt-ko";
  koEl.textContent = word.ko;

  promptInfo.append(stageHintLabel, koEl);

  if (word.ipa) {
    const ipaEl = document.createElement("p");
    ipaEl.className = "spelling-prompt-ipa";
    ipaEl.textContent = word.ipa;
    promptInfo.append(ipaEl);
  }

  const speakBtn = document.createElement("button");
  speakBtn.type = "button";
  speakBtn.className = "mini-speak-btn spelling-speak-btn";
  speakBtn.dataset.speakId = "spelling-prompt";
  speakBtn.textContent = "🔊 발음 듣기";
  speakBtn.addEventListener("click", () => {
    if (typeof onSpeak === "function") {
      onSpeak(word.en, "spelling-prompt");
    }
  });
  promptInfo.append(speakBtn);

  promptCard.append(thumb, promptInfo);
  card.append(promptCard);

  const isSolved = cur.status === "solved";

  // --- Stage 1: 글자 블록 조립 ---
  if (session.stage === 1) {
    const groups = buildStage1Groups(word.en);
    const tileById = new Map(cur.tiles.map((t) => [t.id, t]));
    const totalLetters = groups.reduce((acc, g) => acc + g.length, 0);
    const allFilled = cur.placedIds.length === totalLetters;

    const slotWrap = document.createElement("div");
    slotWrap.className = "spelling-slot-row";

    groups.forEach((group) => {
      const grpEl = document.createElement("div");
      grpEl.className = "spell-word-group";
      group.forEach(({ flatIdx }) => {
        const placedId = cur.placedIds[flatIdx];
        const tile = placedId !== undefined ? tileById.get(placedId) : null;
        const slotBtn = document.createElement("button");
        slotBtn.type = "button";
        slotBtn.className = "spell-slot";
        if (tile) {
          slotBtn.textContent = tile.char;
          slotBtn.classList.add("is-filled");
          if (isSolved) {
            slotBtn.classList.add("is-correct");
          } else if (cur.status === "wrong") {
            slotBtn.classList.add(cur.wrongPositions.has(flatIdx) ? "is-wrong" : "is-correct");
          }
          slotBtn.disabled = isSolved;
          slotBtn.addEventListener("click", () => {
            if (isSolved) return;
            cur.placedIds.splice(flatIdx, 1);
            cur.status = "idle";
            cur.wrongPositions = new Set();
            rerender();
          });
        } else {
          slotBtn.classList.add("is-empty");
          if (flatIdx === cur.placedIds.length && !isSolved) {
            slotBtn.classList.add("is-active-blank");
          }
          slotBtn.textContent = "";
          slotBtn.disabled = true;
          slotBtn.setAttribute("aria-label", `빈칸 ${flatIdx + 1}`);
        }
        grpEl.append(slotBtn);
      });
      slotWrap.append(grpEl);
    });
    card.append(slotWrap);

    const usedSet = new Set(cur.placedIds);
    const bank = document.createElement("div");
    bank.className = "spell-bank";
    cur.tiles.forEach((tile) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `spell-tile${usedSet.has(tile.id) ? " is-used" : ""}`;
      btn.textContent = tile.char;
      btn.disabled = isSolved || usedSet.has(tile.id);
      btn.addEventListener("click", () => {
        if (isSolved || usedSet.has(tile.id) || cur.placedIds.length >= totalLetters) return;
        cur.placedIds.push(tile.id);
        cur.status = "idle";
        cur.wrongPositions = new Set();
        rerender();
      });
      bank.append(btn);
    });
    card.append(bank);

    if (cur.status === "wrong") {
      const fb = document.createElement("p");
      fb.className = "spelling-feedback is-wrong";
      fb.textContent = "철자 순서를 다시 확인해 보세요! 빨간 자리를 눌러 고쳐 볼까요?";
      card.append(fb);
    } else if (isSolved) {
      const fb = document.createElement("p");
      fb.className = "spelling-feedback is-correct";
      fb.textContent = `✅ 정확해요! (${word.en})`;
      card.append(fb);
    }

    const actions = document.createElement("div");
    actions.className = "spell-actions-row";
    const leftActs = document.createElement("div");
    leftActs.className = "spell-actions-left";

    if (!isSolved) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "spell-secondary-btn";
      clearBtn.textContent = "지우기";
      clearBtn.disabled = cur.placedIds.length === 0;
      clearBtn.addEventListener("click", () => {
        cur.placedIds = [];
        cur.status = "idle";
        cur.wrongPositions = new Set();
        rerender();
      });

      const hintBtn = document.createElement("button");
      hintBtn.type = "button";
      hintBtn.className = "spell-secondary-btn";
      hintBtn.textContent = "💡 한 글자 힌트";
      hintBtn.addEventListener("click", () => {
        const expectedChars = groups.flat().map((g) => g.expected);
        // Find first position that is empty or wrong
        let fixPos = -1;
        for (let i = 0; i < expectedChars.length; i += 1) {
          const placed = cur.placedIds[i] !== undefined ? tileById.get(cur.placedIds[i]) : null;
          if (!placed || placed.char !== expectedChars[i]) {
            fixPos = i;
            break;
          }
        }
        if (fixPos === -1) return;
        const neededChar = expectedChars[fixPos];
        // Truncate from fixPos onward so order stays intuitive
        const keptIds = cur.placedIds.slice(0, fixPos);
        const usedKept = new Set(keptIds);
        const pickTile = cur.tiles.find((t) => !usedKept.has(t.id) && t.char === neededChar);
        if (pickTile) {
          cur.placedIds = [...keptIds, pickTile.id];
          cur.hintUsed = true;
          cur.status = "idle";
          cur.wrongPositions = new Set();
          rerender();
        }
      });

      leftActs.append(clearBtn, hintBtn);

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "spell-primary-btn";
      checkBtn.textContent = "정답 확인";
      checkBtn.disabled = !allFilled;
      checkBtn.addEventListener("click", () => {
        if (!allFilled) return;
        const expectedChars = groups.flat().map((g) => g.expected);
        const wrongSet = new Set();
        for (let i = 0; i < expectedChars.length; i += 1) {
          const placed = tileById.get(cur.placedIds[i]);
          if (!placed || placed.char !== expectedChars[i]) {
            wrongSet.add(i);
          }
        }
        if (wrongSet.size === 0) {
          cur.status = "solved";
          cur.wrongPositions = new Set();
          if (typeof onSpeak === "function") onSpeak(word.en, "spelling-prompt");
        } else {
          cur.status = "wrong";
          cur.wrongPositions = wrongSet;
        }
        rerender();
      });

      actions.append(leftActs, checkBtn);
    } else {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "spell-primary-btn spell-next-btn";
      nextBtn.textContent =
        session.index < session.words.length - 1 ? "다음 단어 →" : "2단계: 빈칸 채우기 →";
      nextBtn.addEventListener("click", () => advance(false));
      actions.append(leftActs, nextBtn);
    }
    card.append(actions);
  }

  // --- Stage 2: 빈칸 채우기 ---
  if (session.stage === 2) {
    const { slots, expectedChars, choiceTiles } = cur.spec;
    const tileById = new Map(choiceTiles.map((t) => [t.id, t]));
    const firstEmptyBlankIdx = cur.filledTileIds.findIndex((id) => id === null);
    const allFilled = firstEmptyBlankIdx === -1;

    const slotWrap = document.createElement("div");
    slotWrap.className = "spelling-slot-row";

    groupSlotsForDisplay(slots).forEach((group) => {
      const grpEl = document.createElement("div");
      grpEl.className = "spell-word-group";
      group.forEach((slot) => {
        if (slot.type === "fixed") {
          const fixedEl = document.createElement("span");
          fixedEl.className = "spell-slot is-fixed";
          fixedEl.textContent = slot.char;
          grpEl.append(fixedEl);
          return;
        }
        const tileId = cur.filledTileIds[slot.blankIdx];
        const tile = tileId !== null ? tileById.get(tileId) : null;
        const blankBtn = document.createElement("button");
        blankBtn.type = "button";
        blankBtn.className = "spell-slot is-blank";
        if (tile) {
          blankBtn.textContent = tile.char;
          blankBtn.classList.add("is-filled");
          if (isSolved) {
            blankBtn.classList.add("is-correct");
          } else if (cur.status === "wrong") {
            blankBtn.classList.add(
              cur.wrongBlankIndices.has(slot.blankIdx) ? "is-wrong" : "is-correct"
            );
          }
          blankBtn.disabled = isSolved;
          blankBtn.addEventListener("click", () => {
            if (isSolved) return;
            cur.filledTileIds[slot.blankIdx] = null;
            cur.status = "idle";
            cur.wrongBlankIndices = new Set();
            rerender();
          });
        } else {
          blankBtn.textContent = "";
          if (slot.blankIdx === firstEmptyBlankIdx && !isSolved) {
            blankBtn.classList.add("is-active-blank");
          }
          blankBtn.disabled = true;
          blankBtn.setAttribute("aria-label", `빈칸 ${slot.blankIdx + 1}`);
        }
        grpEl.append(blankBtn);
      });
      slotWrap.append(grpEl);
    });
    card.append(slotWrap);

    const usedSet = new Set(cur.filledTileIds.filter((id) => id !== null));
    const bank = document.createElement("div");
    bank.className = "spell-bank";
    choiceTiles.forEach((tile) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `spell-tile${usedSet.has(tile.id) ? " is-used" : ""}`;
      btn.textContent = tile.char;
      btn.disabled = isSolved || usedSet.has(tile.id) || firstEmptyBlankIdx === -1;
      btn.addEventListener("click", () => {
        if (isSolved || usedSet.has(tile.id)) return;
        const targetIdx = cur.filledTileIds.findIndex((id) => id === null);
        if (targetIdx === -1) return;
        cur.filledTileIds[targetIdx] = tile.id;
        cur.status = "idle";
        cur.wrongBlankIndices = new Set();
        rerender();
      });
      bank.append(btn);
    });
    card.append(bank);

    if (cur.status === "wrong") {
      const fb = document.createElement("p");
      fb.className = "spelling-feedback is-wrong";
      fb.textContent = "빈칸 글자를 다시 확인해 보세요! 빨간 칸을 눌러 바꿀 수 있어요.";
      card.append(fb);
    } else if (isSolved) {
      const fb = document.createElement("p");
      fb.className = "spelling-feedback is-correct";
      fb.textContent = `✅ 정확해요! (${word.en})`;
      card.append(fb);
    }

    const actions = document.createElement("div");
    actions.className = "spell-actions-row";
    const leftActs = document.createElement("div");
    leftActs.className = "spell-actions-left";

    if (!isSolved) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "spell-secondary-btn";
      clearBtn.textContent = "지우기";
      clearBtn.disabled = usedSet.size === 0;
      clearBtn.addEventListener("click", () => {
        cur.filledTileIds = new Array(expectedChars.length).fill(null);
        cur.status = "idle";
        cur.wrongBlankIndices = new Set();
        rerender();
      });

      const hintBtn = document.createElement("button");
      hintBtn.type = "button";
      hintBtn.className = "spell-secondary-btn";
      hintBtn.textContent = "💡 한 글자 힌트";
      hintBtn.addEventListener("click", () => {
        let fixIdx = -1;
        for (let i = 0; i < expectedChars.length; i += 1) {
          const curTile = cur.filledTileIds[i] !== null ? tileById.get(cur.filledTileIds[i]) : null;
          if (!curTile || curTile.char !== expectedChars[i]) {
            fixIdx = i;
            break;
          }
        }
        if (fixIdx === -1) return;
        const needed = expectedChars[fixIdx];
        const prevTileId = cur.filledTileIds[fixIdx];
        // Find an unused tile matching needed, or swap from another wrong slot
        let pickTile = choiceTiles.find(
          (t) => t.char === needed && !cur.filledTileIds.includes(t.id)
        );
        if (!pickTile) {
          const donorIdx = cur.filledTileIds.findIndex((id, idx) => {
            if (idx === fixIdx || id === null) return false;
            const t = tileById.get(id);
            return t && t.char === needed && expectedChars[idx] !== needed;
          });
          if (donorIdx !== -1) {
            pickTile = tileById.get(cur.filledTileIds[donorIdx]);
            cur.filledTileIds[donorIdx] = prevTileId;
          }
        }
        if (pickTile) {
          cur.filledTileIds[fixIdx] = pickTile.id;
          cur.hintUsed = true;
          cur.status = "idle";
          cur.wrongBlankIndices = new Set();
          rerender();
        }
      });

      leftActs.append(clearBtn, hintBtn);

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "spell-primary-btn";
      checkBtn.textContent = "정답 확인";
      checkBtn.disabled = !allFilled;
      checkBtn.addEventListener("click", () => {
        if (!allFilled) return;
        const wrongSet = new Set();
        for (let i = 0; i < expectedChars.length; i += 1) {
          const tile = tileById.get(cur.filledTileIds[i]);
          if (!tile || tile.char !== expectedChars[i]) {
            wrongSet.add(i);
          }
        }
        if (wrongSet.size === 0) {
          cur.status = "solved";
          cur.wrongBlankIndices = new Set();
          if (typeof onSpeak === "function") onSpeak(word.en, "spelling-prompt");
        } else {
          cur.status = "wrong";
          cur.wrongBlankIndices = wrongSet;
        }
        rerender();
      });

      actions.append(leftActs, checkBtn);
    } else {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "spell-primary-btn spell-next-btn";
      nextBtn.textContent =
        session.index < session.words.length - 1 ? "다음 단어 →" : "3단계: 직접 쓰기 →";
      nextBtn.addEventListener("click", () => advance(true));
      actions.append(leftActs, nextBtn);
    }
    card.append(actions);
  }

  // --- Stage 3: 발음 듣고 직접 쓰기 ---
  if (session.stage === 3) {
    const hintBox = document.createElement("div");
    hintBox.className = "spell-stage3-guide";
    hintBox.textContent = isSolved
      ? normalizeSpellingAnswer(word.en)
      : buildStage3HintText(word.en, cur.revealedCount);
    card.append(hintBox);

    if (cur.status === "wrong" && cur.lastDiff) {
      const diffBox = document.createElement("div");
      diffBox.className = "spell-diff-box";
      diffBox.append(
        renderDiffRow("내가 쓴 답", cur.lastDiff.typedCells, false),
        renderDiffRow("정답 철자", cur.lastDiff.targetCells, true)
      );
      const diffMsg = document.createElement("p");
      diffMsg.className = "spell-diff-msg";
      diffMsg.textContent = "빨간 자리를 확인하고 아래에 정답을 한 번 더 써 보세요!";
      diffBox.append(diffMsg);
      card.append(diffBox);
    }

    const form = document.createElement("form");
    form.className = "exam-spell-form spell-stage3-form";

    const input = document.createElement("input");
    input.id = "spelling-stage3-input";
    input.type = "text";
    input.className = "exam-spell-input spell-stage3-input";
    input.value = cur.typed || "";
    input.autocomplete = "off";
    input.setAttribute("autocorrect", "off");
    input.setAttribute("autocapitalize", "none");
    input.setAttribute("spellcheck", "false");
    input.setAttribute("enterkeyhint", "done");
    input.placeholder = "영어 스펠링 입력";
    input.disabled = isSolved;

    const actions = document.createElement("div");
    actions.className = "spell-actions-row";
    const leftActs = document.createElement("div");
    leftActs.className = "spell-actions-left";

    const checkBtn = document.createElement("button");
    checkBtn.type = "submit";
    checkBtn.className = "spell-primary-btn";
    checkBtn.textContent = "정답 확인";
    checkBtn.disabled = isSolved || !normalizeSpellingAnswer(cur.typed);

    input.addEventListener("input", () => {
      cur.typed = input.value;
      checkBtn.disabled = isSolved || !normalizeSpellingAnswer(cur.typed);
    });

    if (!isSolved) {
      const hintBtn = document.createElement("button");
      hintBtn.type = "button";
      hintBtn.className = "spell-secondary-btn";
      const longestSub = Math.max(
        ...normalizeSpellingAnswer(word.en)
          .split(" ")
          .filter(Boolean)
          .map((w) => w.length)
      );
      hintBtn.disabled = cur.revealedCount >= longestSub;
      hintBtn.textContent = "💡 글자 1개 힌트";
      hintBtn.addEventListener("click", () => {
        cur.revealedCount += 1;
        cur.neededRetry = true;
        rerender();
        const nextInp = document.getElementById("spelling-stage3-input");
        if (nextInp) nextInp.focus({ preventScroll: true });
      });
      leftActs.append(hintBtn);
      actions.append(leftActs, checkBtn);
    } else {
      const okMsg = document.createElement("p");
      okMsg.className = "spelling-feedback is-correct";
      okMsg.textContent = cur.neededRetry
        ? `✅ 다시 쓰기 성공! (${word.en})`
        : `✅ 한 번에 완벽해요! (${word.en})`;
      card.append(okMsg);

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "spell-primary-btn spell-next-btn";
      const isFinal = session.stage === 3 && session.index >= session.words.length - 1;
      nextBtn.textContent = isFinal ? "스펠링 암기 완료! 🎉" : "다음 단어 →";
      nextBtn.addEventListener("click", () => advance(true));
      actions.append(leftActs, nextBtn);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (isSolved) return;
      const typedNorm = normalizeSpellingAnswer(input.value);
      if (!typedNorm) return;

      cur.attempts += 1;
      const diff = diffSpellingChars(typedNorm, word.en);
      if (diff.isExact) {
        cur.status = "solved";
        cur.typed = word.en;
        cur.lastDiff = null;
        if (!cur.neededRetry) {
          session.stage3FirstTryCount += 1;
        }
        if (typeof onSpeak === "function") onSpeak(word.en, "spelling-prompt");
        rerender();
      } else {
        cur.status = "wrong";
        cur.neededRetry = true;
        cur.lastDiff = diff;
        cur.typed = "";
        rerender();
        const nextInp = document.getElementById("spelling-stage3-input");
        if (nextInp) nextInp.focus({ preventScroll: true });
      }
    });

    form.append(input, actions);
    card.append(form);
  }

  container.append(card);
}
