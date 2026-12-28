// 영어 말하기(음성인식) 연습 & 채점 헬퍼 (iPhone Safari / Chrome / Edge 지원)
import {
  setIosAudioSessionType,
  markIosAudioRouteDirty,
  recoverIosAudioAfterMic
} from "./english-audio.js?v=55";

const SpeechRecognitionCtor =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition || null
    : null;

export const supportsSpeechRecognition = Boolean(SpeechRecognitionCtor);

let activeRecognition = null;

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
  [/\bwho['’]s\b/g, "who is"],
  [/\bhow['’]s\b/g, "how is"],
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
  [/\bi['’]ll\b/g, "i will"],
  [/\byou['’]ll\b/g, "you will"],
  [/\bwe['’]ll\b/g, "we will"],
  [/\bi['’]ve\b/g, "i have"],
  [/\bi['’]d\b/g, "i would"],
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
  "19": "nineteen",
  "20": "twenty"
};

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
  ["weather", "whether"]
];

const HOMOPHONE_MAP = new Map();
HOMOPHONE_GROUPS.forEach((group, idx) => {
  group.forEach((w) => HOMOPHONE_MAP.set(w, idx));
});

export function normalizeEnglishSpeech(raw) {
  let text = String(raw || "")
    .toLowerCase()
    .replace(/[’`]/g, "'");

  CONTRACTIONS.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });

  text = text
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return "";

  return text
    .split(" ")
    .map((tok) => NUMBER_WORDS[tok] || tok)
    .join(" ");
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
  // Allow minor singular/plural or 1-letter ASR slip on longer words
  if (targetWord.length >= 4 && charSimilarity(spokenWord, targetWord) >= 0.78) {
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

  if (normSpoken === normTarget) {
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

  let matched = false;
  if (targetWords.length === 1) {
    // Single word: accept if any spoken word matches or high overall similarity
    const anyWordMatch = spokenWords.some((sw) => isWordEquivalent(sw, targetWords[0]));
    matched = anyWordMatch || (targetWords[0].length >= 4 && overallSim >= 0.78);
  } else if (targetWords.length === 2) {
    matched = matchedCount === 2 || overallSim >= 0.8;
  } else {
    matched = wordRatio >= 0.72 || overallSim >= 0.8;
  }

  const score = Math.round(Math.max(wordRatio, overallSim) * 100);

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

export function stopEnglishRecognition({ skipAudioRecovery = false } = {}) {
  if (!activeRecognition) return;
  const rec = activeRecognition;
  activeRecognition = null;
  try {
    rec.onresult = null;
    rec.onerror = null;
    rec.onend = null;
    rec.abort();
  } catch {
    // ignore abort errors
  } finally {
    if (!skipAudioRecovery) {
      recoverIosAudioAfterMic();
    }
  }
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
  let latestTranscripts = [];

  rec.onresult = (event) => {
    if (activeRecognition !== rec) return;
    const alts = [];
    let isFinal = false;

    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result.isFinal) isFinal = true;
      for (let j = 0; j < result.length; j += 1) {
        const text = String(result[j]?.transcript || "").trim();
        if (text && !alts.includes(text)) {
          alts.push(text);
        }
      }
    }

    if (alts.length) {
      latestTranscripts = alts;
    }

    if (isFinal) {
      deliveredFinal = true;
      if (onResult) onResult(alts);
    } else if (onInterim && alts.length) {
      onInterim(alts[0]);
    }
  };

  rec.onerror = (event) => {
    if (activeRecognition !== rec) return;
    const msg = formatSpeechError(event?.error);
    if (msg && onError) {
      onError(msg, event?.error);
    }
  };

  rec.onend = () => {
    if (activeRecognition === rec) {
      activeRecognition = null;
      recoverIosAudioAfterMic();
    }
    // iOS Safari sometimes ends without setting isFinal on short words; deliver latest interim if present
    if (!deliveredFinal && latestTranscripts.length && onResult) {
      deliveredFinal = true;
      onResult(latestTranscripts);
    }
    if (onEnd) onEnd();
  };

  activeRecognition = rec;
  try {
    markIosAudioRouteDirty();
    setIosAudioSessionType("auto");
    rec.start();
    return true;
  } catch {
    activeRecognition = null;
    recoverIosAudioAfterMic();
    if (onError) {
      onError("마이크를 시작하지 못했어요. 잠시 후 다시 눌러 주세요.");
    }
    return false;
  }
}
