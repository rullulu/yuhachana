// 영어 말하기(음성인식) 연습 & 채점 헬퍼 (iPhone Safari / Chrome / Edge 지원)
import {
  setIosAudioSessionType,
  markIosAudioRouteDirty,
  recoverIosAudioAfterMic
} from "./english-audio.js?v=58";

const SpeechRecognitionCtor =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition || null
    : null;

export const supportsSpeechRecognition = Boolean(SpeechRecognitionCtor);

let activeRecognition = null;
let activeSession = null;

const CONTRACTIONS = [
  [/\bi['’]m\b/g, "i am"],
  [/\byou['’]re\b/g, "you are"],
  [/\bwe['’]re\b/g, "we are"],
  [/\bthey['’]re\b/g, "they are"],
  [/\bhe['’]s\b/g, "he is"],
  [/\bshe['’]s\b/g, "she is"],
  [/\bit['’]s\b/g, "it is"],
  [/\bthat['’]s\b/g, "that is"],
  [/\bwhat['’]s\b/g, "what is"],
  [/\bwhere['’]s\b/g, "where is"],
  [/\bwhen['’]s\b/g, "when is"],
  [/\bwhy['’]s\b/g, "why is"],
  [/\bwho['’]s\b/g, "who is"],
  [/\bhow['’]s\b/g, "how is"],
  [/\bhere['’]s\b/g, "here is"],
  [/\bthere['’]s\b/g, "there is"],
  [/\blet['’]s\b/g, "let us"],
  [/\bdon['’]t\b/g, "do not"],
  [/\bdoesn['’]t\b/g, "does not"],
  [/\bdidn['’]t\b/g, "did not"],
  [/\bcan['’]t\b/g, "cannot"],
  [/\bwon['’]t\b/g, "will not"],
  [/\bisn['’]t\b/g, "is not"],
  [/\baren['’]t\b/g, "are not"],
  [/\bwasn['’]t\b/g, "was not"],
  [/\bweren['’]t\b/g, "were not"],
  [/\bcouldn['’]t\b/g, "could not"],
  [/\bshouldn['’]t\b/g, "should not"],
  [/\bwouldn['’]t\b/g, "would not"],
  [/\bhaven['’]t\b/g, "have not"],
  [/\bhasn['’]t\b/g, "has not"],
  [/\bhadn['’]t\b/g, "had not"],
  [/\bi['’]ll\b/g, "i will"],
  [/\byou['’]ll\b/g, "you will"],
  [/\bhe['’]ll\b/g, "he will"],
  [/\bshe['’]ll\b/g, "she will"],
  [/\bit['’]ll\b/g, "it will"],
  [/\bwe['’]ll\b/g, "we will"],
  [/\bthey['’]ll\b/g, "they will"],
  [/\bi['’]ve\b/g, "i have"],
  [/\byou['’]ve\b/g, "you have"],
  [/\bwe['’]ve\b/g, "we have"],
  [/\bthey['’]ve\b/g, "they have"],
  [/\bi['’]d\b/g, "i would"],
  [/\byou['’]d\b/g, "you would"],
  [/\bhe['’]d\b/g, "he would"],
  [/\bshe['’]d\b/g, "she would"],
  [/\bwe['’]d\b/g, "we would"],
  [/\bthey['’]d\b/g, "they would"],
  [/\bgonna\b/g, "going to"],
  [/\bwanna\b/g, "want to"],
  [/\bgotta\b/g, "got to"],
  [/\bo['’]?clock\b/g, "o clock"],
  [/\bcannot\b/g, "can not"]
];

const NUMBER_WORDS = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
  "10": "ten",
  "11": "eleven",
  "12": "twelve",
  "13": "thirteen",
  "14": "fourteen",
  "15": "fifteen",
  "16": "sixteen",
  "17": "seventeen",
  "18": "eighteen",
  "19": "nineteen"
};

const TENS_WORDS = {
  2: "twenty",
  3: "thirty",
  4: "forty",
  5: "fifty",
  6: "sixty",
  7: "seventy",
  8: "eighty",
  9: "ninety"
};

const ORDINAL_WORDS = {
  1: "first",
  2: "second",
  3: "third",
  4: "fourth",
  5: "fifth",
  6: "sixth",
  7: "seventh",
  8: "eighth",
  9: "ninth",
  10: "tenth",
  11: "eleventh",
  12: "twelfth",
  13: "thirteenth",
  14: "fourteenth",
  15: "fifteenth",
  16: "sixteenth",
  17: "seventeenth",
  18: "eighteenth",
  19: "nineteenth",
  20: "twentieth",
  30: "thirtieth"
};

function cardinalToWords(n) {
  if (!Number.isFinite(n) || n < 0 || n > 100) return String(n);
  if (n < 20) return NUMBER_WORDS[String(n)];
  if (n === 100) return "one hundred";
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? TENS_WORDS[tens] : `${TENS_WORDS[tens]} ${NUMBER_WORDS[String(ones)]}`;
}

function ordinalToWords(n) {
  if (ORDINAL_WORDS[n]) return ORDINAL_WORDS[n];
  if (n > 20 && n < 30) return `twenty ${ORDINAL_WORDS[n - 20]}`;
  if (n === 31) return "thirty first";
  return cardinalToWords(n);
}

function numberTokenToWords(tok) {
  const ordMatch = tok.match(/^(\d{1,2})(?:st|nd|rd|th)$/);
  if (ordMatch) {
    const n = Number(ordMatch[1]);
    if (n >= 1 && n <= 31) return ordinalToWords(n);
  }
  if (/^\d+$/.test(tok)) {
    const n = Number(tok);
    if (n >= 0 && n <= 100) return cardinalToWords(n);
    if (tok.length === 4 && n >= 2000 && n <= 2099) {
      const yy = n % 100;
      if (yy === 0) return "two thousand";
      if (yy < 10) return `twenty ${NUMBER_WORDS[String(yy)]}`;
      return `twenty ${cardinalToWords(yy)}`;
    }
    if (tok.length === 3) {
      return tok
        .split("")
        .map((ch) => NUMBER_WORDS[ch] || ch)
        .join(" ");
    }
  }
  return tok;
}

const HOMOPHONE_GROUPS = [
  ["to", "two", "too"],
  ["for", "four"],
  ["see", "sea"],
  ["right", "write"],
  ["sun", "son"],
  ["one", "won"],
  ["ate", "eight"],
  ["hi", "high"],
  ["buy", "by", "bye"],
  ["no", "know"],
  ["here", "hear"],
  ["wear", "where"],
  ["there", "their"],
  ["hour", "our"],
  ["meat", "meet"],
  ["red", "read"],
  ["blue", "blew"],
  ["week", "weak"],
  ["new", "knew"],
  ["flower", "flour"],
  ["eye", "i"],
  ["be", "bee"],
  ["dear", "deer"],
  ["pear", "pair"],
  ["tail", "tale"],
  ["wait", "weight"],
  ["weather", "whether"],
  ["jina", "gina"],
  ["busan", "pusan"],
  ["seoul", "soul"],
  ["okay", "ok"],
  ["mom", "mum"],
  ["favorite", "favourite"],
  ["color", "colour"],
  ["gray", "grey"],
  ["theater", "theatre"],
  ["center", "centre"],
  ["neighbor", "neighbour"],
  ["donut", "doughnut"],
  ["ant", "aunt"],
  ["hall", "haul"],
  ["waste", "waist"],
  ["peace", "piece"],
  ["plain", "plane"],
  ["mail", "male"],
  ["road", "rode"],
  ["whole", "hole"],
  ["wood", "would"],
  ["knight", "night"],
  ["rain", "reign"],
  ["sail", "sale"],
  ["steal", "steel"],
  ["sum", "some"],
  ["way", "weigh"],
  ["bear", "bare"],
  ["board", "bored"],
  ["break", "brake"],
  ["fair", "fare"],
  ["flew", "flu"],
  ["made", "maid"],
  ["roll", "role"],
  ["sight", "site"],
  ["stair", "stare"],
  ["sweet", "suite"],
  ["through", "threw"],
  ["which", "witch"],
  ["clothes", "close"]
];

const HOMOPHONE_MAP = new Map();
HOMOPHONE_GROUPS.forEach((group, idx) => {
  group.forEach((w) => HOMOPHONE_MAP.set(w, idx));
});

export function normalizeEnglishSpeech(raw) {
  let text = String(raw || "")
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\b(\d{1,2}):00\b/g, "$1 o clock");

  CONTRACTIONS.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });

  text = text
    .replace(/\btwo thousand (?:and )?(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)\b/g, "twenty $1")
    .replace(/\bone (eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)\b/g, (_, teen) => {
      const idx = Object.entries(NUMBER_WORDS).find(([, w]) => w === teen)?.[0];
      return idx ? `one ${idx.split("").map((d) => NUMBER_WORDS[d]).join(" ")}` : `one ${teen}`;
    })
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return "";

  return text
    .split(" ")
    .map((tok) => numberTokenToWords(tok))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function charSimilarity(a, b) {
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  const maxLen = Math.max(a.length, b.length);
  return 1 - levenshtein(a, b) / maxLen;
}

function isWordEquivalent(spokenWord, targetWord) {
  if (!spokenWord || !targetWord) return false;
  if (spokenWord === targetWord) return true;
  if (
    HOMOPHONE_MAP.has(spokenWord) &&
    HOMOPHONE_MAP.get(spokenWord) === HOMOPHONE_MAP.get(targetWord)
  ) {
    return true;
  }
  // Allow singular/plural -s slip when both words have length >= 3
  if (
    spokenWord.length >= 3 &&
    targetWord.length >= 3 &&
    (spokenWord === `${targetWord}s` || targetWord === `${spokenWord}s`)
  ) {
    return true;
  }
  // Allow minor 1-letter ASR slip on 4+ letter words while keeping 3-letter words strict
  if (targetWord.length >= 4 && charSimilarity(spokenWord, targetWord) >= 0.75) {
    return true;
  }
  return false;
}

function evaluateSingleTranscript(rawTranscript, targetText) {
  const normSpoken = normalizeEnglishSpeech(rawTranscript);
  const normTarget = normalizeEnglishSpeech(targetText);
  const displayWords = String(targetText || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!normSpoken || !normTarget) {
    return {
      matched: false,
      score: 0,
      transcript: String(rawTranscript || "").trim(),
      wordFeedback: displayWords.map((w) => ({ word: w, matched: false }))
    };
  }

  const spokenWords = normSpoken.split(" ");
  const targetWords = normTarget.split(" ");
  const noSpaceSpoken = normSpoken.replace(/\s+/g, "");
  const noSpaceTarget = normTarget.replace(/\s+/g, "");

  if (normSpoken === normTarget || (noSpaceSpoken && noSpaceSpoken === noSpaceTarget)) {
    return {
      matched: true,
      score: 100,
      transcript: String(rawTranscript || "").trim(),
      wordFeedback: displayWords.map((w) => ({ word: w, matched: true }))
    };
  }

  // Word-by-word matching (with small pool matching so extra filler doesn't break it)
  const usedSpoken = new Set();
  const matchedTargetFlags = targetWords.map((tw) => {
    const idx = spokenWords.findIndex((sw, i) => !usedSpoken.has(i) && isWordEquivalent(sw, tw));
    if (idx !== -1) {
      usedSpoken.add(idx);
      return true;
    }
    return false;
  });

  const matchedCount = matchedTargetFlags.filter(Boolean).length;
  const wordRatio = matchedCount / targetWords.length;
  const overallSim = charSimilarity(normSpoken, normTarget);
  const noSpaceSim = charSimilarity(noSpaceSpoken, noSpaceTarget);
  const bestSim = Math.max(overallSim, noSpaceSim);

  let matched = false;
  if (targetWords.length === 1) {
    // Single word: accept if any spoken word matches or high overall similarity
    const anyWordMatch = spokenWords.some((sw) => isWordEquivalent(sw, targetWords[0]));
    matched = anyWordMatch || (targetWords[0].length >= 4 && bestSim >= 0.78);
  } else if (targetWords.length === 2) {
    matched = matchedCount === 2 || bestSim >= 0.8;
  } else {
    matched = wordRatio >= 0.72 || bestSim >= 0.8;
  }

  const score = Math.round(Math.max(wordRatio, bestSim) * 100);

  // Map back to display words (which may have contractions like "I'm")
  const wordFeedback = displayWords.map((dw) => {
    const normDw = normalizeEnglishSpeech(dw);
    if (!normDw) return { word: dw, matched: true };
    const subParts = normDw.split(" ");
    const ok = subParts.every((part) => spokenWords.some((sw) => isWordEquivalent(sw, part)));
    return { word: dw, matched: matched || ok };
  });

  return {
    matched,
    score: matched ? Math.max(score, 80) : Math.min(score, 79),
    transcript: String(rawTranscript || "").trim(),
    wordFeedback
  };
}

export function evaluateSpokenEnglish(transcripts, targetText) {
  const list = Array.isArray(transcripts) ? transcripts : [transcripts];
  const valid = list.map((t) => String(t || "").trim()).filter(Boolean);
  if (!valid.length) {
    return evaluateSingleTranscript("", targetText);
  }

  let best = null;
  for (const cand of valid) {
    const res = evaluateSingleTranscript(cand, targetText);
    if (!best || (res.matched && !best.matched) || res.score > best.score) {
      best = res;
    }
    if (best.matched && best.score === 100) break;
  }
  return best;
}

export function extractRecognitionCandidates(results) {
  if (!results || !results.length) {
    return { transcripts: [], allFinal: false };
  }

  const segmentTop = [];
  const segmentAlts = [];
  let seenSegments = 0;
  let allFinal = true;

  for (let i = 0; i < results.length; i += 1) {
    const result = results[i];
    if (!result) continue;
    seenSegments += 1;
    if (!result.isFinal) allFinal = false;

    const alts = [];
    const maxJ = Math.min(result.length || 0, 5);
    for (let j = 0; j < maxJ; j += 1) {
      const text = String(result[j]?.transcript || "").trim();
      if (text && !alts.includes(text)) {
        alts.push(text);
      }
    }
    if (alts.length) {
      segmentTop.push(alts[0]);
      segmentAlts.push(alts);
    }
  }

  if (!segmentTop.length) {
    return { transcripts: [], allFinal: false };
  }

  const transcripts = [];
  const primary = segmentTop.join(" ").replace(/\s+/g, " ").trim();
  if (primary) transcripts.push(primary);

  for (let s = 0; s < segmentAlts.length; s += 1) {
    const alts = segmentAlts[s];
    for (let j = 1; j < alts.length; j += 1) {
      const parts = segmentTop.slice();
      parts[s] = alts[j];
      const combined = parts.join(" ").replace(/\s+/g, " ").trim();
      if (combined && !transcripts.includes(combined)) {
        transcripts.push(combined);
      }
    }
  }

  return { transcripts, allFinal: seenSegments > 0 && allFinal };
}

const RECOGNITION_WATCHDOG_MS = 12000;
const SILENT_END_MESSAGE =
  "목소리가 인식되지 않았어요. 마이크 버튼을 다시 눌러 가까이서 또박또박 말해 보세요!";
const TIMEOUT_END_MESSAGE =
  "음성인식 응답이 지연되어 중단했어요. 마이크 버튼을 다시 눌러 말해 보세요!";

function getTimerFns() {
  const setTimer =
    typeof window !== "undefined" && typeof window.setTimeout === "function"
      ? window.setTimeout
      : setTimeout;
  const clearTimer =
    typeof window !== "undefined" && typeof window.clearTimeout === "function"
      ? window.clearTimeout
      : clearTimeout;
  return { setTimer, clearTimer };
}

function clearSessionTimer(session) {
  if (session && session.timerId !== null) {
    const { clearTimer } = getTimerFns();
    clearTimer(session.timerId);
    session.timerId = null;
  }
}

export function stopEnglishRecognition({ skipAudioRecovery = false, deliverInterim = false } = {}) {
  if (!activeRecognition) return false;
  const rec = activeRecognition;
  const session = activeSession;
  activeRecognition = null;
  activeSession = null;

  clearSessionTimer(session);
  if (session && typeof session.markUserAbort === "function") {
    session.markUserAbort();
  }

  let delivered = false;
  try {
    rec.onresult = null;
    rec.onerror = null;
    rec.onend = null;
    rec.onspeechstart = null;
    rec.onaudiostart = null;
    rec.abort();
  } catch {
    // ignore abort errors
  } finally {
    if (!skipAudioRecovery) {
      recoverIosAudioAfterMic();
    }
  }

  if (deliverInterim && session && typeof session.deliverInterimFn === "function") {
    delivered = Boolean(session.deliverInterimFn());
  }
  return delivered;
}

export function formatSpeechError(errorCode) {
  switch (errorCode) {
    case "not-allowed":
    case "service-not-allowed":
      return "마이크 권한이 차단되어 있어요. 아이폰은 Safari로 열고 주소창 왼쪽(AA/설정)에서 마이크를 허용해 주세요.";
    case "no-speech":
      return "목소리가 들리지 않았어요. 마이크에 가까이 대고 조금 더 크게 말해 보세요!";
    case "audio-capture":
      return "마이크를 찾을 수 없어요. 다른 앱이 마이크를 사용 중인지 확인해 주세요.";
    case "network":
      return "음성인식 연결이 잠시 불안정해요. 인터넷 상태를 확인하고 다시 눌러 주세요.";
    case "timeout":
      return TIMEOUT_END_MESSAGE;
    case "aborted":
      return "";
    default:
      return "음성을 인식하지 못했어요. 다시 한 번 눌러서 또박또박 말해 보세요!";
  }
}

export function startEnglishRecognition({ onInterim, onResult, onError, onEnd } = {}) {
  if (!supportsSpeechRecognition) {
    if (onError) {
      onError("이 브라우저에서는 음성인식을 지원하지 않아요. 아이폰 Safari 또는 Chrome을 이용해 주세요.");
    }
    return false;
  }

  stopEnglishRecognition({ skipAudioRecovery: true });

  const rec = new SpeechRecognitionCtor();
  rec.lang = "en-US";
  rec.continuous = false;
  rec.interimResults = true;
  rec.maxAlternatives = 5;

  let deliveredFinal = false;
  let hadError = false;
  let abortedByUser = false;
  let latestTranscripts = [];

  const session = {
    rec,
    timerId: null,
    markUserAbort: () => {
      abortedByUser = true;
    },
    deliverInterimFn: () => {
      if (deliveredFinal || !latestTranscripts.length || !onResult) {
        return false;
      }
      deliveredFinal = true;
      onResult(latestTranscripts);
      return true;
    }
  };

  const resetWatchdog = () => {
    clearSessionTimer(session);
    if (activeRecognition !== rec || deliveredFinal) return;
    const { setTimer } = getTimerFns();
    session.timerId = setTimer(() => {
      session.timerId = null;
      if (activeRecognition !== rec || deliveredFinal) return;
      hadError = true;
      const delivered = stopEnglishRecognition({ deliverInterim: true });
      if (!delivered && onError) onError(TIMEOUT_END_MESSAGE, "timeout");
      if (onEnd) onEnd();
    }, RECOGNITION_WATCHDOG_MS);
    session.timerId?.unref?.();
  };

  rec.onaudiostart = () => {
    if (activeRecognition !== rec) return;
    resetWatchdog();
  };

  rec.onspeechstart = () => {
    if (activeRecognition !== rec) return;
    resetWatchdog();
  };

  rec.onresult = (event) => {
    if (activeRecognition !== rec || deliveredFinal) return;
    const { transcripts, allFinal } = extractRecognitionCandidates(event?.results);

    if (transcripts.length) {
      latestTranscripts = transcripts;
      resetWatchdog();
    }

    if (allFinal && transcripts.length) {
      clearSessionTimer(session);
      deliveredFinal = true;
      if (onResult) onResult(transcripts);
    } else if (onInterim && transcripts.length) {
      onInterim(transcripts[0]);
    }
  };

  rec.onerror = (event) => {
    if (activeRecognition !== rec) return;
    const errCode = event?.error;
    if (errCode !== "aborted") {
      hadError = true;
    }
    const msg = formatSpeechError(errCode);
    if (msg && onError) {
      onError(msg, errCode);
    }
  };

  rec.onend = () => {
    clearSessionTimer(session);
    if (activeRecognition === rec) {
      activeRecognition = null;
      activeSession = null;
      recoverIosAudioAfterMic();
    }
    // iOS Safari sometimes ends without setting isFinal on short words; deliver latest interim if present
    if (!deliveredFinal && latestTranscripts.length && onResult) {
      deliveredFinal = true;
      onResult(latestTranscripts);
    } else if (!deliveredFinal && !hadError && !abortedByUser && onError) {
      onError(SILENT_END_MESSAGE, "no-speech");
    }
    if (onEnd) onEnd();
  };

  activeRecognition = rec;
  activeSession = session;
  try {
    markIosAudioRouteDirty();
    setIosAudioSessionType("auto");
    rec.start();
    resetWatchdog();
    return true;
  } catch {
    clearSessionTimer(session);
    activeRecognition = null;
    activeSession = null;
    recoverIosAudioAfterMic();
    if (onError) {
      onError("마이크를 시작하지 못했어요. 잠시 후 다시 눌러 주세요.");
    }
    return false;
  }
}
