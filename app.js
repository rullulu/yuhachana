import { COURSES, LESSONS } from "./data.js?v=40";
import { CHANA_COURSES } from "./chana-data.js?v=40";
import { YUHA_SOCIAL_COURSES } from "./yuha-social-data.js?v=74";
import { YUHA_SCIENCE_COURSES } from "./yuha-science-data.js?v=74";
import { YUHA_KOREAN_COURSES } from "./yuha-korean-data.js?v=74";
import { YUHA_HANJA_COURSES } from "./yuha-hanja-data.js?v=72";
import { YUHA_ECONOMY_COURSES } from "./yuha-economy-data.js?v=72";
import { YUHA_CODING_COURSES } from "./yuha-coding-data.js?v=74";
import { CHANA_SOCIAL_COURSES } from "./chana-social-data.js?v=74";
import { CHANA_SCIENCE_COURSES } from "./chana-science-data.js?v=74";
import { CHANA_KOREAN_COURSES } from "./chana-korean-data.js?v=74";
import { CHANA_HANJA_COURSES } from "./chana-hanja-data.js?v=72";
import { CHANA_ECONOMY_COURSES } from "./chana-economy-data.js?v=72";
import { CHANA_CODING_COURSES } from "./chana-coding-data.js?v=74";
import { getGrammarPack } from "./grammar-data.js?v=40";
import { renderSceneSvg } from "./visuals.js?v=33";
import { DEFAULT_FIREBASE_DB_URLS } from "./sync-config.js?v=33";
import { getExpressionPatternHint } from "./expression-hints.js?v=33";
import { getSocialStudyPack } from "./social-study-data.js?v=74";
import {
  renderSocialNotesStep,
  renderSocialActivityStep,
  renderSocialOxStep,
  renderSocialSourceStep,
  resetSocialSessionForLesson
} from "./social-study.js?v=74";
import { getScienceStudyPack } from "./science-study-data.js?v=74";
import {
  renderScienceNotesStep,
  renderScienceLabStep,
  renderScienceSortOxStep,
  renderScienceInquiryStep,
  resetScienceSessionForLesson
} from "./science-study.js?v=74";
import { getKoreanStudyPack } from "./korean-study-data.js?v=74";
import {
  renderKoreanNotesStep,
  renderKoreanActivityStep,
  renderKoreanOxStep,
  renderKoreanReadingStep,
  resetKoreanSessionForLesson
} from "./korean-study.js?v=74";
import { getHanjaStudyPack } from "./hanja-study-data.js?v=72";
import {
  renderHanjaNotesStep,
  renderHanjaTraceStep,
  renderHanjaOxStep,
  renderHanjaContextStep,
  resetHanjaSessionForLesson
} from "./hanja-study.js?v=72";
import { getEconomyStudyPack } from "./economy-study-data.js?v=74";
import {
  renderEconomyNotesStep,
  renderEconomySimStep,
  renderEconomyOxStep,
  renderEconomyCaseStep,
  resetEconomySessionForLesson
} from "./economy-study.js?v=74";
import { getCodingStudyPack } from "./coding-study-data.js?v=74";
import {
  renderCodingNotesStep,
  renderCodingLabStep,
  renderCodingOxStep,
  renderCodingLogicStep,
  resetCodingSessionForLesson
} from "./coding-study.js?v=74";
import {
  celebrateBurst,
  showFloatingPraise,
  pulseElement
} from "./study-fx.js?v=70";
import {
  supportsSpeechRecognition,
  evaluateSpokenEnglish,
  startEnglishRecognition,
  stopEnglishRecognition
} from "./speech-practice.js?v=58";
import {
  supportsAudioPlayback,
  setIosAudioSessionType,
  preloadEnglishAudioManifest,
  hasPrebuiltEnglishAudio,
  playEnglishAudio,
  stopEnglishAudio,
  primeSilentAudioForSpeechFallback,
  getEnglishAudioProgress,
  prefetchEnglishAudio
} from "./english-audio.js?v=58";
import {
  createRewardsController,
  getLocalChildRewardSummary,
  fetchChildRewardSummary
} from "./rewards-store.js?v=73";
import {
  createSpellingSession,
  renderSpellingTrainer
} from "./spelling-trainer.js?v=49";
import { initLandingWeather } from "./landing-weather.js?v=53";
import { createTunyMascotController } from "./tuny-mascot.js?v=54";

const ACTIVE_STUDENT_STORAGE_KEY = "yuhachana_active_student_v1";
const POLL_INTERVAL_MS = 8000;
const QUIZ_QUESTION_COUNT = 10;
const QUIZ_PASS_SCORE = 8;
const FINAL_EXAM_ID = "final-exam";
const FINAL_EXAM_PASSWORD = "1234";
const REWARDS_PARENT_PASSWORD = "3031";
const FINAL_EXAM_QUESTIONS_PER_UNIT = 3;
const FINAL_EXAM_TOTAL_QUESTIONS = 20;
const FINAL_EXAM_PASS_PCT = 90;
const MINI_EXAM_TOTAL_QUESTIONS = 12;
const MINI_EXAM_PASS_PCT = 80;

const STUDENTS = {
  yuha: {
    id: "yuha",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "english",
    subjectName: "영어",
    appTitle: "유하 5학년 영어 숙제",
    courseCaption: "천재교육(함) 초등 5학년 영어 · 1~6단원 · Level 1 & Level 2",
    level2Label: "초5 심화",
    storageKey: "yuhachana_eng5_s1_v1",
    firebaseNamespace: "eng5_s1",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: COURSES
  },
  yuha_social: {
    id: "yuha_social",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "social",
    subjectName: "사회",
    appTitle: "유하 5학년 사회 숙제",
    courseCaption: "초등 5학년 사회 · 1학기(6레슨) & 2학기(12레슨 · 중간/기말고사)",
    level2Label: "5학년 2학기",
    storageKey: "yuhachana_soc5_v1",
    firebaseNamespace: "eng5_s1/subjects/social",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: YUHA_SOCIAL_COURSES
  },
  yuha_science: {
    id: "yuha_science",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "science",
    subjectName: "과학",
    appTitle: "유하 5학년 과학 숙제",
    courseCaption: "초등 5학년 과학 · 1학기(6레슨) & 2학기(12레슨 · 중간/기말고사)",
    level2Label: "5학년 2학기",
    storageKey: "yuhachana_sci5_v1",
    firebaseNamespace: "eng5_s1/subjects/science",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: YUHA_SCIENCE_COURSES
  },
  yuha_korean: {
    id: "yuha_korean",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "korean",
    subjectName: "국어",
    appTitle: "유하 5학년 국어 숙제",
    courseCaption: "초등 5학년 국어 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "yuhachana_kor5_v1",
    firebaseNamespace: "eng5_s1/subjects/korean",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: YUHA_KOREAN_COURSES
  },
  yuha_hanja: {
    id: "yuha_hanja",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "hanja",
    subjectName: "한자",
    appTitle: "유하 5학년 한자 숙제",
    courseCaption: "초등 5학년 한자 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "yuhachana_han5_v1",
    firebaseNamespace: "eng5_s1/subjects/hanja",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: YUHA_HANJA_COURSES
  },
  yuha_economy: {
    id: "yuha_economy",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "economy",
    subjectName: "경제금융",
    appTitle: "유하 5학년 경제금융 숙제",
    courseCaption: "초등 5학년 경제금융 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "yuhachana_eco5_v1",
    firebaseNamespace: "eng5_s1/subjects/economy",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: YUHA_ECONOMY_COURSES
  },
  yuha_coding: {
    id: "yuha_coding",
    name: "유하",
    gradeLabel: "5학년",
    subjectKind: "coding",
    subjectName: "논리코딩",
    appTitle: "유하 5학년 논리코딩 숙제",
    courseCaption: "초등 5학년 논리코딩 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "yuhachana_cod5_v1",
    firebaseNamespace: "eng5_s1/subjects/coding",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.yuha,
    courses: YUHA_CODING_COURSES
  },
  chana: {
    id: "chana",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "english",
    subjectName: "영어",
    appTitle: "찬하 3학년 영어 숙제",
    courseCaption: "초등 3학년 영어 · 1~6단원 · Level 1 & Level 2",
    level2Label: "초3 심화",
    storageKey: "chana_eng3_s1_v1",
    firebaseNamespace: "chana_eng3_s1",
    schemaType: "chana3",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_COURSES
  },
  chana_social: {
    id: "chana_social",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "social",
    subjectName: "사회",
    appTitle: "찬하 3학년 사회 숙제",
    courseCaption: "초등 3학년 사회 · 1학기(6레슨) & 2학기(12레슨 · 중간/기말고사)",
    level2Label: "3학년 2학기",
    storageKey: "chana_soc3_v1",
    firebaseNamespace: "chana_eng3_s1/subjects/social",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_SOCIAL_COURSES
  },
  chana_science: {
    id: "chana_science",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "science",
    subjectName: "과학",
    appTitle: "찬하 3학년 과학 숙제",
    courseCaption: "초등 3학년 과학 · 1학기(6레슨) & 2학기(12레슨 · 중간/기말고사)",
    level2Label: "3학년 2학기",
    storageKey: "chana_sci3_v1",
    firebaseNamespace: "chana_eng3_s1/subjects/science",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_SCIENCE_COURSES
  },
  chana_korean: {
    id: "chana_korean",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "korean",
    subjectName: "국어",
    appTitle: "찬하 3학년 국어 숙제",
    courseCaption: "초등 3학년 국어 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "chana_kor3_v1",
    firebaseNamespace: "chana_eng3_s1/subjects/korean",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_KOREAN_COURSES
  },
  chana_hanja: {
    id: "chana_hanja",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "hanja",
    subjectName: "한자",
    appTitle: "찬하 3학년 한자 숙제",
    courseCaption: "초등 3학년 한자 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "chana_han3_v1",
    firebaseNamespace: "chana_eng3_s1/subjects/hanja",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_HANJA_COURSES
  },
  chana_economy: {
    id: "chana_economy",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "economy",
    subjectName: "경제금융",
    appTitle: "찬하 3학년 경제금융 숙제",
    courseCaption: "초등 3학년 경제금융 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "chana_eco3_v1",
    firebaseNamespace: "chana_eng3_s1/subjects/economy",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_ECONOMY_COURSES
  },
  chana_coding: {
    id: "chana_coding",
    name: "찬하",
    gradeLabel: "3학년",
    subjectKind: "coding",
    subjectName: "논리코딩",
    appTitle: "찬하 3학년 논리코딩 숙제",
    courseCaption: "초등 3학년 논리코딩 · Level 1 & Level 2 (각 12레슨 · 중간/기말고사)",
    level2Label: "Level 2",
    storageKey: "chana_cod3_v1",
    firebaseNamespace: "chana_eng3_s1/subjects/coding",
    schemaType: "eng5",
    defaultSyncUrl: DEFAULT_FIREBASE_DB_URLS.chana,
    courses: CHANA_CODING_COURSES
  }
};

const HANGUL_CHOSUNG = [
  "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ",
  "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
];

function getKoreanChosung(text) {
  return Array.from(String(text || "").trim())
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 0xac00 && code <= 0xd7a3) {
        return HANGUL_CHOSUNG[Math.floor((code - 0xac00) / 588)];
      }
      return ch;
    })
    .join("");
}

function isSocialSubject(student = getActiveStudent()) {
  return Boolean(student && student.subjectKind === "social");
}

function isScienceSubject(student = getActiveStudent()) {
  return Boolean(student && student.subjectKind === "science");
}

function isKoreanSubject(student = getActiveStudent()) {
  return Boolean(student && student.subjectKind === "korean");
}

function isHanjaSubject(student = getActiveStudent()) {
  return Boolean(student && student.subjectKind === "hanja");
}

function isEconomySubject(student = getActiveStudent()) {
  return Boolean(student && student.subjectKind === "economy");
}

function isCodingSubject(student = getActiveStudent()) {
  return Boolean(student && student.subjectKind === "coding");
}

// Temporary flag: unlock all Korean steps, lessons, and exams for parent review.
// Set to false to re-enable sequential locks for Korean.
const KOREAN_TEMP_UNLOCK_ALL = false;

function isKoreanTempUnlocked() {
  return KOREAN_TEMP_UNLOCK_ALL && isKoreanSubject();
}

// Temporary flag: unlock all Hanja steps, lessons, and exams for parent review.
// Set to false to re-enable sequential locks for Hanja.
const HANJA_TEMP_UNLOCK_ALL = false;

function isHanjaTempUnlocked() {
  return HANJA_TEMP_UNLOCK_ALL && isHanjaSubject();
}

function isNativeStudySubject(student = getActiveStudent()) {
  return (
    isSocialSubject(student) ||
    isScienceSubject(student) ||
    isKoreanSubject(student) ||
    isHanjaSubject(student) ||
    isEconomySubject(student) ||
    isCodingSubject(student)
  );
}

function isKnowledgeSubject(student = getActiveStudent()) {
  return Boolean(
    student &&
      (student.subjectKind === "knowledge" ||
        student.subjectKind === "social" ||
        student.subjectKind === "science" ||
        student.subjectKind === "korean" ||
        student.subjectKind === "hanja" ||
        student.subjectKind === "economy" ||
        student.subjectKind === "coding")
  );
}

function getSubjectLabels(student = getActiveStudent(), lesson = null) {
  if (isCodingSubject(student)) {
    return {
      isSocial: false,
      isScience: false,
      isKorean: false,
      isHanja: false,
      isEconomy: false,
      isCoding: true,
      isNativeStudy: true,
      isKnowledge: true,
      flashcardsTab: "코딩·논리 노트",
      listTab: "로봇 블록 코딩",
      sentencesTab: "OX 코딩 판별",
      grammarTab: "알고리즘 추론 퀴즈",
      exprLabel: "핵심 원리",
      wordLabel: "핵심 코딩 용어",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "힌트",
      speakExampleBtn: "예시",
      imageFrontHint: "알고리즘 도식과 핵심 코딩 노트를 확인하세요",
      normalFrontHint: "논리코딩 핵심 용어를 확인하세요",
      oxPrompt: "코딩 OX 판별 · 문장을 읽고 맞으면 O, 틀리면 X를 고르세요",
      sourcePrompt: "알고리즘 추론 · 아래 코드·규칙을 읽고 알맞은 답을 고르세요",
      spellPrompt: "주관식 · 설명을 보고 알맞은 코딩 핵심 용어를 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 코딩 용어 입력`,
      orderPrompt: "순서 맞추기",
      enToKoPrompt: "코딩 용어·원리를 보고 알맞은 뜻을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 코딩 용어·원리를 고르세요",
      imageToEnPrompt: "코딩 용어를 고르세요",
      listenToKoPrompt: "핵심 원리를 고르세요",
      listenBtn: "듣기",
      miniDescNoun: "OX·코드추론·코딩 용어",
      grammarKickerSuffix: "알고리즘 추론 퀴즈",
      stepLockMsg:
        "🔒 [코딩·논리 노트 → 로봇 블록 코딩 → OX 코딩 판별 → 알고리즘 추론 퀴즈]를 모두 완료해야 숙제를 체크할 수 있어요!"
    };
  }
  if (isEconomySubject(student)) {
    return {
      isSocial: false,
      isScience: false,
      isKorean: false,
      isHanja: false,
      isEconomy: true,
      isCoding: false,
      isNativeStudy: true,
      isKnowledge: true,
      flashcardsTab: "경제·금융 노트",
      listTab: "경제 시뮬레이션",
      sentencesTab: "OX 경제 판별",
      grammarTab: "실생활 금융 퀴즈",
      exprLabel: "핵심 원리",
      wordLabel: "핵심 용어",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "힌트",
      speakExampleBtn: "예시",
      imageFrontHint: "경제 원리 도식과 핵심 노트를 확인하세요",
      normalFrontHint: "경제금융 핵심 용어를 확인하세요",
      oxPrompt: "경제 OX 판별 · 문장을 읽고 맞으면 O, 틀리면 X를 고르세요",
      sourcePrompt: "실생활 금융 사례 · 아래 자료를 읽고 알맞은 답을 고르세요",
      spellPrompt: "주관식 · 설명을 보고 알맞은 경제금융 핵심 용어를 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 경제 용어 입력`,
      orderPrompt: "순서 맞추기",
      enToKoPrompt: "경제금융 용어·원리를 보고 알맞은 뜻을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 경제금융 용어·원리를 고르세요",
      imageToEnPrompt: "경제 용어를 고르세요",
      listenToKoPrompt: "핵심 원리를 고르세요",
      listenBtn: "듣기",
      miniDescNoun: "OX·사례·경제 용어",
      grammarKickerSuffix: "실생활 금융 퀴즈",
      stepLockMsg:
        "🔒 [경제·금융 노트 → 경제 시뮬레이션 → OX 경제 판별 → 실생활 금융 퀴즈]를 모두 완료해야 숙제를 체크할 수 있어요!"
    };
  }
  if (isHanjaSubject(student)) {
    return {
      isSocial: false,
      isScience: false,
      isKorean: false,
      isHanja: true,
      isEconomy: false,
      isNativeStudy: true,
      isKnowledge: true,
      flashcardsTab: "한자·유래 노트",
      listTab: "획순 따라쓰기",
      sentencesTab: "OX 한자 판별",
      grammarTab: "한자어 문맥 퀴즈",
      exprLabel: "핵심 한자",
      wordLabel: "핵심 한자어",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "힌트",
      speakExampleBtn: "예시",
      imageFrontHint: "한자 도식과 글자 유래 노트를 확인하세요",
      normalFrontHint: "한자 훈음과 한자어를 확인하세요",
      oxPrompt: "한자 OX 판별 · 문장을 읽고 맞으면 O, 틀리면 X를 고르세요",
      sourcePrompt: "한자어 문맥 · 아래 문장을 읽고 알맞은 한자어를 고르세요",
      spellPrompt: "주관식 · 설명을 보고 알맞은 핵심 한자어를 한글로 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 한자어 한글 입력`,
      orderPrompt: "순서 맞추기",
      enToKoPrompt: "한자·한자어를 보고 알맞은 뜻과 훈음을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 한자·한자어를 고르세요",
      imageToEnPrompt: "한자어를 고르세요",
      listenToKoPrompt: "핵심 한자를 고르세요",
      listenBtn: "듣기",
      miniDescNoun: "OX·문맥·한자어",
      grammarKickerSuffix: "한자어 문맥 퀴즈",
      stepLockMsg:
        "🔒 [한자·유래 노트 → 획순 따라쓰기 → OX 한자 판별 → 한자어 문맥 퀴즈]를 모두 완료해야 숙제를 체크할 수 있어요!"
    };
  }
  if (isKoreanSubject(student)) {
    return {
      isSocial: false,
      isScience: false,
      isKorean: true,
      isHanja: false,
      isNativeStudy: true,
      isKnowledge: true,
      flashcardsTab: "개념·구조 노트",
      listTab: "분류·짝짓기",
      sentencesTab: "OX 국어 판별",
      grammarTab: "지문 독해 퀴즈",
      exprLabel: "핵심 문장",
      wordLabel: "핵심 낱말",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "힌트",
      speakExampleBtn: "예문",
      imageFrontHint: "글 구조 도식과 핵심 노트를 확인하세요",
      normalFrontHint: "핵심 낱말을 확인하세요",
      oxPrompt: "국어 OX 판별 · 문장을 읽고 맞으면 O, 틀리면 X를 고르세요",
      sourcePrompt: "지문 독해 · 아래 지문을 읽고 알맞은 답을 고르세요",
      spellPrompt: "주관식 · 설명을 보고 알맞은 국어 핵심 낱말을 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 핵심 낱말 입력`,
      orderPrompt: "순서 맞추기",
      enToKoPrompt: "핵심 낱말·표현을 보고 알맞은 뜻을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 국어 핵심 낱말·표현을 고르세요",
      imageToEnPrompt: "핵심 낱말을 고르세요",
      listenToKoPrompt: "핵심 표현을 고르세요",
      listenBtn: "듣기",
      miniDescNoun: "OX·지문독해·핵심 낱말",
      grammarKickerSuffix: "지문 독해·어휘 퀴즈",
      stepLockMsg:
        "🔒 [개념·구조 노트 → 분류·짝짓기 → OX 국어 판별 → 지문 독해 퀴즈]를 모두 완료해야 숙제를 체크할 수 있어요!"
    };
  }
  if (isScienceSubject(student)) {
    return {
      isSocial: false,
      isScience: true,
      isKorean: false,
      isNativeStudy: true,
      isKnowledge: true,
      flashcardsTab: "원리·도식 노트",
      listTab: "미니 가상 실험실",
      sentencesTab: "분류·OX 탐구",
      grammarTab: "탐구·실험 퀴즈",
      exprLabel: "핵심 원리",
      wordLabel: "핵심 용어",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "힌트",
      speakExampleBtn: "설명",
      imageFrontHint: "원리 도식과 요점 노트를 확인하세요",
      normalFrontHint: "핵심어를 확인하세요",
      oxPrompt: "과학 OX 판별 · 문장을 읽고 맞으면 O, 틀리면 X를 고르세요",
      sourcePrompt: "탐구·실험 해석 · 아래 실험 자료를 읽고 알맞은 답을 고르세요",
      spellPrompt: "주관식 · 설명을 보고 알맞은 과학 핵심 용어를 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 과학 용어 입력`,
      orderPrompt: "순서 맞추기",
      enToKoPrompt: "핵심 용어·원리를 보고 알맞은 설명을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 과학 핵심 용어·원리를 고르세요",
      imageToEnPrompt: "핵심 용어를 고르세요",
      listenToKoPrompt: "핵심 원리를 고르세요",
      listenBtn: "듣기",
      miniDescNoun: "OX·탐구해석·과학 용어",
      grammarKickerSuffix: "탐구·실험 해석 퀴즈",
      stepLockMsg:
        "🔒 [원리·도식 노트 → 미니 가상 실험실 → 분류·OX 탐구 → 탐구·실험 퀴즈]를 모두 완료해야 숙제를 체크할 수 있어요!"
    };
  }
  if (isSocialSubject(student)) {
    const activeLesson = lesson || (typeof getActiveLesson === "function" ? getActiveLesson() : null);
    const activePack = activeLesson ? getSocialStudyPack(activeLesson.id) : null;
    const isTimeline = Boolean(activePack?.activity?.partA?.type === "timeline");
    const isHistory = Boolean(activeLesson && String(activeLesson.id || "").startsWith("soc2-"));
    const step2Name = isTimeline ? (isHistory ? "연표·짝짓기" : "순서·짝짓기") : "분류·짝짓기";
    return {
      isSocial: true,
      isScience: false,
      isKorean: false,
      isNativeStudy: true,
      isKnowledge: true,
      flashcardsTab: "요점·도식 노트",
      listTab: step2Name,
      sentencesTab: "OX 오개념 깨기",
      grammarTab: "자료 해석 퀴즈",
      exprLabel: "핵심 개념",
      wordLabel: "핵심 용어",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "힌트",
      speakExampleBtn: "설명",
      imageFrontHint: "도식과 요점 노트를 확인하세요",
      normalFrontHint: "핵심어를 확인하세요",
      oxPrompt: "OX 오개념 판별 · 문장을 읽고 맞으면 O, 틀리면 X를 고르세요",
      sourcePrompt: "자료·사료 해석 · 아래 자료를 읽고 알맞은 답을 고르세요",
      spellPrompt: "주관식 · 설명을 보고 알맞은 사회 핵심 용어를 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 핵심 용어 입력`,
      orderPrompt: "순서 맞추기",
      enToKoPrompt: "핵심 용어·개념을 보고 알맞은 설명을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 핵심 용어·개념을 고르세요",
      imageToEnPrompt: "핵심 용어를 고르세요",
      listenToKoPrompt: "핵심 개념을 고르세요",
      listenBtn: "듣기",
      miniDescNoun: "OX·자료해석·핵심 용어",
      grammarKickerSuffix: "자료·사료 해석 퀴즈",
      stepLockMsg: `🔒 [요점·도식 노트 → ${step2Name} → OX 오개념 깨기 → 자료 해석 퀴즈]를 모두 완료해야 숙제를 체크할 수 있어요!`
    };
  }
  if (isKnowledgeSubject(student)) {
    return {
      isSocial: false,
      isScience: false,
      isNativeStudy: false,
      isKnowledge: true,
      flashcardsTab: "개념 카드",
      listTab: "핵심 정리 듣기",
      sentencesTab: "핵심 문장 완성",
      grammarTab: "개념 빈칸 퀴즈",
      exprLabel: "핵심 개념",
      wordLabel: "핵심 용어",
      unitPrefix: (l) => `${l.number}단원`,
      speakBtn: "소리 듣기",
      speakHintBtn: "음성 힌트 듣기",
      speakExampleBtn: "설명 듣기",
      imageFrontHint: "그림을 보고 핵심 용어·개념을 떠올린 뒤 카드를 눌러 확인하세요",
      normalFrontHint: "카드를 눌러 뜻과 예시 보기",
      spellPrompt: "주관식 · 설명을 보고 알맞은 핵심 용어를 직접 쓰세요",
      spellHintPrefix: "초성 힌트",
      spellPlaceholder: (hint) => `초성(${hint}) 핵심 용어 입력`,
      orderPrompt: "주관식 · 어절 블록을 순서대로 눌러 핵심 개념 문장을 완성하세요",
      enToKoPrompt: "핵심 용어·개념을 보고 알맞은 설명을 고르세요",
      koToEnPrompt: "설명을 보고 알맞은 핵심 용어·개념을 고르세요",
      imageToEnPrompt: "그림 힌트를 보고 알맞은 핵심 용어·개념을 고르세요",
      listenToKoPrompt: "음성을 듣고 알맞은 설명을 고르세요",
      listenBtn: "음성으로 듣기",
      miniDescNoun: "핵심 용어와 개념",
      grammarKickerSuffix: "한눈에 보는 핵심 개념 정리",
      stepLockMsg: "🔒 [개념 카드 → 핵심 정리 듣기 → 핵심 문장 완성 → 개념 빈칸 퀴즈]을 모두 완료해야 숙제를 체크할 수 있어요!"
    };
  }
  return {
    isSocial: false,
    isScience: false,
    isNativeStudy: false,
    isKnowledge: false,
    flashcardsTab: "플래시카드",
    listTab: "발음·목록 듣기",
    sentencesTab: "문장 만들기",
    grammarTab: "기초 문법",
    spellingTab: "스펠링 암기",
    exprLabel: "핵심 표현",
    wordLabel: "핵심 단어",
    unitPrefix: (l) => `Lesson ${l.number}`,
    speakBtn: "발음 듣기",
    speakHintBtn: "발음 힌트 듣기",
    speakExampleBtn: "예문 듣기",
    imageFrontHint: "그림을 보고 영어로 먼저 말해 본 뒤 카드를 눌러 정답을 확인하세요",
    normalFrontHint: "카드를 눌러 뜻과 예문 보기",
    spellPrompt: "주관식 · 우리말 뜻을 보고 영어 스펠링을 직접 쓰세요",
    spellHintPrefix: "첫 글자 힌트",
    spellPlaceholder: (hint) => `${hint} 로 시작하는 영어 스펠링 입력`,
    orderPrompt: "주관식 · 단어 블록을 순서대로 눌러 영어 문장을 완성하세요",
    enToKoPrompt: "영어를 보고(또는 듣고) 알맞은 우리말 뜻을 고르세요",
    koToEnPrompt: "우리말 뜻을 보고 알맞은 영어 표현·단어를 고르세요",
    imageToEnPrompt: "장면을 보고 알맞은 영어 표현·단어를 고르세요",
    listenToKoPrompt: "원어민 발음을 듣고 알맞은 우리말 뜻을 고르세요",
    speakCheckPrompt: "🎤 말하기 문제 · 영어로 또박또박 말해 보세요 (맞으면 정답!)",
    listenBtn: "영어 발음 듣기",
    miniDescNoun: "단어와 핵심 표현(숙어)",
    grammarKickerSuffix: "한눈에 보는 문법 포인트",
    stepLockMsg: "🔒 [플래시카드 → 발음·목록 듣기 → 문장 만들기 → 기초 문법 → 스펠링 암기]를 모두 완료해야 숙제를 체크할 수 있어요!"
  };
}

function getFirebaseRulesTemplate(student = getActiveStudent()) {
  const ns = student && student.firebaseNamespace ? student.firebaseNamespace : "eng5_s1";
  return JSON.stringify(
    {
      rules: {
        ".read": false,
        ".write": false,
        [ns]: {
          ".read": true,
          ".write": true
        }
      }
    },
    null,
    2
  );
}

function createDefaultPersistedForStudent(student) {
  const firstCourse = student.courses[0];
  return {
    masteredIds: [],
    reviewIds: [],
    quizPassedUnits: [],
    homeworkChecks: {},
    quizResults: {},
    examHistory: {},
    stepProgress: {},
    lastExamItemIds: {},
    lastFinalExamDetail: null,
    syncUrl: "",
    rate: 1,
    repeatTwice: false,
    activeLevelId: firstCourse.id,
    activeLessonId: firstCourse.lessons[0].id,
    cardStudyMode: "normal"
  };
}

function sanitizeStepProgress(raw) {
  const result = {};
  if (!raw || typeof raw !== "object") return result;
  Object.keys(raw).forEach((lessonId) => {
    const entry = raw[lessonId];
    if (!entry || typeof entry !== "object") return;
    result[lessonId] = {
      flashcardsDone: Boolean(entry.flashcardsDone),
      listDone: Boolean(entry.listDone),
      sentencesDone: Boolean(entry.sentencesDone),
      grammarDone: Boolean(entry.grammarDone),
      spellingDone: Boolean(entry.spellingDone),
      flashcardsDoneAt: typeof entry.flashcardsDoneAt === "string" ? entry.flashcardsDoneAt : null,
      listDoneAt: typeof entry.listDoneAt === "string" ? entry.listDoneAt : null,
      sentencesDoneAt: typeof entry.sentencesDoneAt === "string" ? entry.sentencesDoneAt : null,
      grammarDoneAt: typeof entry.grammarDoneAt === "string" ? entry.grammarDoneAt : null,
      spellingDoneAt: typeof entry.spellingDoneAt === "string" ? entry.spellingDoneAt : null,
      seenCardIds: Array.isArray(entry.seenCardIds)
        ? entry.seenCardIds.filter((id) => typeof id === "string")
        : [],
      heardItemIds: Array.isArray(entry.heardItemIds)
        ? entry.heardItemIds.filter((id) => typeof id === "string")
        : []
    };
  });
  return result;
}

function sanitizeHomeworkChecks(raw) {
  const result = {};
  if (!raw || typeof raw !== "object") return result;
  Object.keys(raw).forEach((lessonId) => {
    const entry = raw[lessonId];
    if (entry && typeof entry === "object" && entry.checked) {
      result[lessonId] = {
        checked: true,
        checkedAt: typeof entry.checkedAt === "string" ? entry.checkedAt : null,
        by: typeof entry.by === "string" ? entry.by : "직접 체크"
      };
    }
  });
  return result;
}

function clampInt(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  const intVal = Math.trunc(num);
  if (intVal < min) return min;
  if (intVal > max) return max;
  return intVal;
}

function sanitizeQuizResults(raw) {
  const result = {};
  if (!raw || typeof raw !== "object") return result;
  Object.keys(raw).forEach((lessonId) => {
    const entry = raw[lessonId];
    if (!entry || typeof entry !== "object") return;
    const total = clampInt(entry.total, 1, 20, QUIZ_QUESTION_COUNT);
    const lastScore = clampInt(entry.lastScore, 0, total, 0);
    const bestScore = clampInt(entry.bestScore, lastScore, total, lastScore);
    const attempts = clampInt(entry.attempts, 0, 9999, 0);
    const inProgress = Boolean(entry.inProgress);
    const answered = clampInt(entry.answered, 0, total, inProgress ? 0 : total);
    result[lessonId] = {
      lastScore,
      total,
      bestScore,
      attempts,
      inProgress,
      answered,
      updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : null
    };
  });
  return result;
}

function sanitizeFinalExamDetail(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (!Array.isArray(raw.unitBreakdown) || !Array.isArray(raw.wrongItemIds)) return null;
  return {
    score: clampInt(raw.score, 0, 20, 0),
    total: clampInt(raw.total, 1, 20, LESSONS.length * FINAL_EXAM_QUESTIONS_PER_UNIT),
    unitBreakdown: raw.unitBreakdown
      .filter((u) => u && typeof u.lessonId === "string")
      .map((u) => ({
        lessonId: u.lessonId,
        correct: clampInt(u.correct, 0, 20, 0),
        total: clampInt(u.total, 1, 20, FINAL_EXAM_QUESTIONS_PER_UNIT)
      })),
    wrongItemIds: raw.wrongItemIds.filter((id) => typeof id === "string"),
    finishedAt: typeof raw.finishedAt === "string" ? raw.finishedAt : null
  };
}

function normalizeFirebaseDbUrl(rawUrl) {
  if (typeof rawUrl !== "string") return "";
  let trimmed = rawUrl.trim();
  if (!trimmed) return "";
  try {
    const maybeShare = new URL(trimmed);
    const fbParam = maybeShare.searchParams.get("fb");
    if (fbParam) {
      trimmed = fbParam.trim();
    }
  } catch {
    // Not a standalone URL; check if it's a config snippet containing databaseURL
  }
  const embeddedMatch = trimmed.match(
    /https:\/\/[a-z0-9.-]+\.(?:firebasedatabase\.app|firebaseio\.com)(?:\/[^\s"'`]*)?/i
  );
  if (embeddedMatch) {
    trimmed = embeddedMatch[0];
  }
  trimmed = trimmed.replace(/\/+$/, "");
  trimmed = trimmed.replace(/\/eng5_s1\.json$/i, "");
  trimmed = trimmed.replace(/\.json$/i, "");
  trimmed = trimmed.replace(/\/+$/, "");
  return trimmed;
}

function isValidFirebaseDbUrl(rawUrl) {
  const normalized = normalizeFirebaseDbUrl(rawUrl);
  if (!normalized) return false;
  try {
    const url = new URL(normalized);
    if (
      url.protocol === "https:" &&
      (url.hostname.endsWith(".firebaseio.com") ||
        url.hostname.endsWith(".firebasedatabase.app"))
    ) {
      return true;
    }
    const host = window.location.hostname;
    if (
      (host === "localhost" || host === "127.0.0.1") &&
      url.protocol === "http:" &&
      (url.hostname === "127.0.0.1" || url.hostname === "localhost")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function consumeQuerySyncUrl() {
  try {
    const currentUrl = new URL(window.location.href);
    const param = currentUrl.searchParams.get("fb") || currentUrl.searchParams.get("sync");
    if (!param) return null;
    const normalized = normalizeFirebaseDbUrl(param);
    if (!isValidFirebaseDbUrl(normalized)) return null;
    currentUrl.searchParams.delete("fb");
    currentUrl.searchParams.delete("sync");
    const cleanSearch = currentUrl.searchParams.toString();
    const cleanHref = `${currentUrl.pathname}${cleanSearch ? `?${cleanSearch}` : ""}${currentUrl.hash}`;
    window.history.replaceState({}, "", cleanHref);
    return normalized;
  } catch {
    return null;
  }
}

function consumeQueryStudent() {
  try {
    const currentUrl = new URL(window.location.href);
    const param = currentUrl.searchParams.get("student");
    if (!param) return null;
    const normalized = param.trim().toLowerCase();
    if (STUDENTS[normalized]) {
      return normalized;
    }
    return null;
  } catch {
    return null;
  }
}

function loadActiveStudentId() {
  const queryStudent = consumeQueryStudent();
  if (queryStudent && STUDENTS[queryStudent]) {
    saveActiveStudentId(queryStudent);
    return queryStudent;
  }
  try {
    const saved = window.localStorage.getItem(ACTIVE_STUDENT_STORAGE_KEY);
    if (saved && STUDENTS[saved]) return saved;
  } catch {
    // ignore storage errors
  }
  return "yuha";
}

function saveActiveStudentId(studentId) {
  try {
    window.localStorage.setItem(ACTIVE_STUDENT_STORAGE_KEY, studentId);
  } catch {
    // ignore storage errors
  }
}

function sanitizeExamHistory(raw) {
  const result = {};
  if (!raw || typeof raw !== "object") return result;
  Object.keys(raw).forEach((recordId) => {
    const entry = raw[recordId];
    if (!entry || typeof entry !== "object") return;
    const total = clampInt(entry.total, 1, 50, 18);
    const score = clampInt(entry.score, 0, total, 0);
    const pct = clampInt(entry.pct, 0, 100, Math.round((score / Math.max(1, total)) * 100));
    const examIdStr = typeof entry.examId === "string" ? entry.examId : FINAL_EXAM_ID;
    const defaultPassPct = examIdStr.includes("-mini-")
      ? MINI_EXAM_PASS_PCT
      : FINAL_EXAM_PASS_PCT;
    result[recordId] = {
      id: typeof entry.id === "string" ? entry.id : recordId,
      courseId: typeof entry.courseId === "string" ? entry.courseId : "level-1",
      courseBadge: typeof entry.courseBadge === "string" ? entry.courseBadge : "Level 1 · 기본",
      courseTitle: typeof entry.courseTitle === "string" ? entry.courseTitle : "종합 시험",
      examId: examIdStr,
      passPct: clampInt(entry.passPct, 50, 100, defaultPassPct),
      score,
      total,
      pct,
      gradeText: typeof entry.gradeText === "string" ? entry.gradeText : "",
      unitBreakdown: Array.isArray(entry.unitBreakdown)
        ? entry.unitBreakdown
            .filter((u) => u && typeof u === "object")
            .map((u) => ({
              lessonId: typeof u.lessonId === "string" ? u.lessonId : "",
              lessonNumber: clampInt(u.lessonNumber, 1, 20, 1),
              correct: clampInt(u.correct, 0, 20, 0),
              total: clampInt(u.total, 1, 20, FINAL_EXAM_QUESTIONS_PER_UNIT)
            }))
        : [],
      skillBreakdown: Array.isArray(entry.skillBreakdown)
        ? entry.skillBreakdown
            .filter((s) => s && typeof s === "object" && typeof s.key === "string")
            .map((s) => {
              const sTotal = clampInt(s.total, 1, 50, 1);
              const sCorrect = clampInt(s.correct, 0, sTotal, 0);
              return {
                key: s.key,
                label: typeof s.label === "string" ? s.label : s.key,
                correct: sCorrect,
                total: sTotal,
                pct: clampInt(s.pct, 0, 100, Math.round((sCorrect / Math.max(1, sTotal)) * 100))
              };
            })
        : [],
      wrongItems: Array.isArray(entry.wrongItems)
        ? entry.wrongItems
            .filter((w) => w && typeof w.en === "string")
            .map((w) => ({
              id: typeof w.id === "string" ? w.id : "",
              en: w.en,
              ko: typeof w.ko === "string" ? w.ko : "",
              lessonNumber: clampInt(w.lessonNumber, 0, 20, 0)
            }))
        : [],
      finishedAt: typeof entry.finishedAt === "string" ? entry.finishedAt : null
    };
  });
  return result;
}

function loadStateForStudent(student) {
  const fallback = createDefaultPersistedForStudent(student);
  try {
    const raw = window.localStorage.getItem(student.storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const courses = student.courses;
    const activeCourse =
      courses.find((c) => c.id === parsed.activeLevelId) ||
      courses.find((c) => c.lessons.some((l) => l.id === parsed.activeLessonId)) ||
      courses[0];
    const validLesson = activeCourse.lessons.some((l) => l.id === parsed.activeLessonId)
      ? parsed.activeLessonId
      : activeCourse.lessons[0].id;
    const normalizedSync =
      typeof parsed.syncUrl === "string" && isValidFirebaseDbUrl(parsed.syncUrl)
        ? normalizeFirebaseDbUrl(parsed.syncUrl)
        : "";
    return {
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      reviewIds: Array.isArray(parsed.reviewIds) ? parsed.reviewIds : [],
      quizPassedUnits: Array.isArray(parsed.quizPassedUnits) ? parsed.quizPassedUnits : [],
      homeworkChecks: sanitizeHomeworkChecks(parsed.homeworkChecks),
      quizResults: sanitizeQuizResults(parsed.quizResults),
      examHistory: sanitizeExamHistory(parsed.examHistory),
      stepProgress: sanitizeStepProgress(parsed.stepProgress),
      lastExamItemIds:
        parsed.lastExamItemIds && typeof parsed.lastExamItemIds === "object"
          ? parsed.lastExamItemIds
          : {},
      lastFinalExamDetail: sanitizeFinalExamDetail(parsed.lastFinalExamDetail),
      syncUrl: normalizedSync,
      rate: parsed.rate === 0.75 ? 0.75 : 1,
      repeatTwice: Boolean(parsed.repeatTwice),
      activeLevelId: activeCourse.id,
      activeLessonId: validLesson,
      cardStudyMode: parsed.cardStudyMode === "image" ? "image" : "normal"
    };
  } catch {
    return fallback;
  }
}

const initialQueryStudent = consumeQueryStudent();
const initialStudentId = initialQueryStudent || loadActiveStudentId();
const initialStudent = STUDENTS[initialStudentId] || STUDENTS.yuha;
const persisted = loadStateForStudent(initialStudent);
const querySyncUrl = consumeQuerySyncUrl();

function emptyFirebaseTree() {
  return {
    homeworkChecks: {},
    mastered: {},
    review: {},
    quizPassed: {},
    quizResults: {},
    examHistory: {},
    stepProgress: {},
    updatedAt: null
  };
}

const state = {
  showLanding: !initialQueryStudent,
  activeStudentId: initialStudent.id,
  activeLevelId: persisted.activeLevelId,
  activeLessonId: persisted.activeLessonId,
  activeExamId: null,
  activeMode: "flashcards", // "flashcards" | "list" | "sentences" | "grammar" | "quiz" | "exam" | "records"
  cardStudyMode: persisted.cardStudyMode, // "normal" | "image"
  recordsFilter: "all",
  filter: "all", // "all" | "expression" | "word" | "review"
  cardOrderIds: [],
  cardIndex: 0,
  isFlipped: false,
  masteredSet: new Set(persisted.masteredIds),
  reviewSet: new Set(persisted.reviewIds),
  quizPassedSet: new Set(persisted.quizPassedUnits),
  homeworkChecks: persisted.homeworkChecks,
  quizResults: persisted.quizResults,
  examHistory: persisted.examHistory || {},
  stepProgress: persisted.stepProgress || {},
  lastExamItemIds: persisted.lastExamItemIds || {},
  listHearCounts: {},
  lastFinalExamDetail: persisted.lastFinalExamDetail,
  syncUrl: querySyncUrl || persisted.syncUrl,
  syncStatus: "idle", // "idle" | "syncing" | "synced" | "error"
  syncMessage: "",
  lastSyncedAt: null,
  streamConnected: false,
  rawRemoteTree: {},
  remoteTree: emptyFirebaseTree(),
  mutationSeq: 0,
  inFlightMutations: 0,
  rate: persisted.rate,
  repeatTwice: persisted.repeatTwice,
  speakingTargetId: null,
  isAutoplaying: false,
  autoplayToken: 0,
  sentences: null,
  grammar: null,
  spelling: null,
  quiz: null,
  exam: null
};

function saveState() {
  try {
    const student = STUDENTS[state.activeStudentId] || STUDENTS.yuha;
    window.localStorage.setItem(
      student.storageKey,
      JSON.stringify({
        masteredIds: Array.from(state.masteredSet),
        reviewIds: Array.from(state.reviewSet),
        quizPassedUnits: Array.from(state.quizPassedSet),
        homeworkChecks: state.homeworkChecks,
        quizResults: state.quizResults,
        examHistory: state.examHistory,
        stepProgress: state.stepProgress,
        lastExamItemIds: state.lastExamItemIds,
        lastFinalExamDetail: state.lastFinalExamDetail,
        syncUrl: state.syncUrl,
        rate: state.rate,
        repeatTwice: state.repeatTwice,
        activeLevelId: state.activeLevelId,
        activeLessonId: state.activeLessonId,
        cardStudyMode: state.cardStudyMode
      })
    );
  } catch {
    // Ignore storage quota or private mode errors
  }
}

if (querySyncUrl) {
  saveState();
}

// DOM References
const els = {
  landingWeatherBackdrop: document.getElementById("landing-weather-backdrop"),
  landingWeatherPill: document.getElementById("landing-weather-pill"),
  metaThemeColor: document.getElementById("meta-theme-color"),
  studentLanding: document.getElementById("student-landing"),
  landingSchedulePill: document.getElementById("landing-schedule-pill"),
  landingComingNotice: document.getElementById("landing-coming-notice"),
  appWorkspace: document.getElementById("app-workspace"),
  btnEnterYuha: document.getElementById("btn-enter-yuha"),
  btnEnterYuhaKorean: document.getElementById("btn-enter-yuha-korean"),
  btnEnterYuhaSocial: document.getElementById("btn-enter-yuha-social"),
  btnEnterYuhaScience: document.getElementById("btn-enter-yuha-science"),
  btnEnterYuhaHanja: document.getElementById("btn-enter-yuha-hanja"),
  btnEnterYuhaEconomy: document.getElementById("btn-enter-yuha-economy"),
  btnEnterYuhaCoding: document.getElementById("btn-enter-yuha-coding"),
  btnEnterChana: document.getElementById("btn-enter-chana"),
  btnEnterChanaKorean: document.getElementById("btn-enter-chana-korean"),
  btnEnterChanaSocial: document.getElementById("btn-enter-chana-social"),
  btnEnterChanaScience: document.getElementById("btn-enter-chana-science"),
  btnEnterChanaHanja: document.getElementById("btn-enter-chana-hanja"),
  btnEnterChanaEconomy: document.getElementById("btn-enter-chana-economy"),
  btnEnterChanaCoding: document.getElementById("btn-enter-chana-coding"),
  btnBackLanding: document.getElementById("btn-back-landing"),
  listExprHeading: document.getElementById("list-expr-heading"),
  listWordHeading: document.getElementById("list-word-heading"),
  appTitle: document.getElementById("app-title"),
  courseCaption: document.getElementById("course-caption"),
  levelSwitcher: document.getElementById("level-switcher"),
  totalCheckedText: document.getElementById("total-checked-text"),
  totalQuizScoreText: document.getElementById("total-quiz-score-text"),
  totalMasteredLabel: document.getElementById("total-mastered-label"),
  totalMasteredText: document.getElementById("total-mastered-text"),
  totalProgressFill: document.getElementById("total-progress-fill"),
  btnRateToggle: document.getElementById("btn-rate-toggle"),
  syncStatusDot: document.getElementById("sync-status-dot"),
  syncStatusText: document.getElementById("sync-status-text"),
  btnSyncNow: document.getElementById("btn-sync-now"),
  btnSyncSettings: document.getElementById("btn-sync-settings"),
  ttsNotice: document.getElementById("tts-notice"),
  lessonNav: document.getElementById("lesson-nav"),
  lockNoticeBanner: document.getElementById("lock-notice-banner"),
  listStepStatus: document.getElementById("list-step-status"),
  btnCompleteList: document.getElementById("btn-complete-list"),
  checklistBoardHeading: document.getElementById("checklist-board-heading"),
  unitNumberTag: document.getElementById("unit-number-tag"),
  unitStampBadge: document.getElementById("unit-stamp-badge"),
  unitQuizScoreBadge: document.getElementById("unit-quiz-score-badge"),
  unitTitleEn: document.getElementById("unit-title-en"),
  unitSubtitle: document.getElementById("unit-subtitle"),
  btnHomeworkCheck: document.getElementById("btn-homework-check"),
  homeworkCheckLabel: document.getElementById("homework-check-label"),
  homeworkCheckMeta: document.getElementById("homework-check-meta"),
  unitProgressText: document.getElementById("unit-progress-text"),
  unitProgressFill: document.getElementById("unit-progress-fill"),
  btnResetUnit: document.getElementById("btn-reset-unit"),
  modeTabs: document.querySelector(".mode-tabs"),
  tabFlashcards: document.getElementById("tab-flashcards"),
  tabList: document.getElementById("tab-list"),
  tabSentences: document.getElementById("tab-sentences"),
  tabGrammar: document.getElementById("tab-grammar"),
  tabSpelling: document.getElementById("tab-spelling"),
  tabQuiz: document.getElementById("tab-quiz"),
  tabExam: document.getElementById("tab-exam"),
  tabRecords: document.getElementById("tab-records"),
  panelFlashcards: document.getElementById("panel-flashcards"),
  panelList: document.getElementById("panel-list"),
  panelSentences: document.getElementById("panel-sentences"),
  panelGrammar: document.getElementById("panel-grammar"),
  panelSpelling: document.getElementById("panel-spelling"),
  panelQuiz: document.getElementById("panel-quiz"),
  panelExam: document.getElementById("panel-exam"),
  panelRecords: document.getElementById("panel-records"),
  flashcardEnglishWrap: document.getElementById("flashcard-english-wrap"),
  socialNotesShell: document.getElementById("social-notes-shell"),
  listEnglishWrap: document.getElementById("list-english-wrap"),
  socialActivityShell: document.getElementById("social-activity-shell"),
  sentencesBox: document.getElementById("sentences-box"),
  grammarShell: document.getElementById("grammar-shell"),
  spellingShell: document.getElementById("spelling-shell"),
  examShell: document.getElementById("exam-shell"),
  recordsShell: document.getElementById("records-shell"),
  filterPills: Array.from(document.querySelectorAll(".filter-pill")),
  btnCardModeNormal: document.getElementById("btn-card-mode-normal"),
  btnCardModeImage: document.getElementById("btn-card-mode-image"),
  btnShuffle: document.getElementById("btn-shuffle"),
  flashcardEmpty: document.getElementById("flashcard-empty"),
  emptyStateTitle: document.getElementById("empty-state-title"),
  btnShowAllCards: document.getElementById("btn-show-all-cards"),
  flashcardStageWrap: document.getElementById("flashcard-stage-wrap"),
  flashcard: document.getElementById("flashcard"),
  cardTypeFront: document.getElementById("card-type-front"),
  cardStatusFront: document.getElementById("card-status-front"),
  cardSceneFront: document.getElementById("card-scene-front"),
  cardSceneCueFront: document.getElementById("card-scene-cue-front"),
  cardPatternFront: document.getElementById("card-pattern-front"),
  cardEnglishFront: document.getElementById("card-english-front"),
  cardIpaFront: document.getElementById("card-ipa-front"),
  btnSpeakFront: document.getElementById("btn-speak-front"),
  btnPracticeSpeakFront: document.getElementById("btn-practice-speak-front"),
  cardSpeechFeedback: document.getElementById("card-speech-feedback"),
  cardHintFront: document.getElementById("card-hint-front"),
  tunyStageFront: document.getElementById("tuny-stage-front"),
  cardTypeBack: document.getElementById("card-type-back"),
  btnSpeakBackWord: document.getElementById("btn-speak-back-word"),
  cardSceneBackThumb: document.getElementById("card-scene-back-thumb"),
  cardSceneBackCue: document.getElementById("card-scene-back-cue"),
  cardPatternBack: document.getElementById("card-pattern-back"),
  cardEnglishBack: document.getElementById("card-english-back"),
  cardIpaBack: document.getElementById("card-ipa-back"),
  cardKoreanBack: document.getElementById("card-korean-back"),
  tunyStageBack: document.getElementById("tuny-stage-back"),
  btnSpeakExample: document.getElementById("btn-speak-example"),
  cardExampleEn: document.getElementById("card-example-en"),
  cardExampleKo: document.getElementById("card-example-ko"),
  cardTip: document.getElementById("card-tip"),
  btnPrevCard: document.getElementById("btn-prev-card"),
  cardCounter: document.getElementById("card-counter"),
  btnNextCard: document.getElementById("btn-next-card"),
  btnMarkReview: document.getElementById("btn-mark-review"),
  btnMarkMastered: document.getElementById("btn-mark-mastered"),
  tunyStageList: document.getElementById("tuny-stage-list"),
  tunyListBubble: document.getElementById("tuny-list-bubble"),
  btnAutoplay: document.getElementById("btn-autoplay"),
  autoplayLabel: document.getElementById("autoplay-label"),
  toggleRepeat: document.getElementById("toggle-repeat"),
  autoplayStatus: document.getElementById("autoplay-status"),
  listExpressions: document.getElementById("list-expressions"),
  listWords: document.getElementById("list-words"),
  checklistBoardSummary: document.getElementById("checklist-board-summary"),
  homeworkChecklistBoard: document.getElementById("homework-checklist-board"),
  quizBox: document.getElementById("quiz-box"),
  syncModal: document.getElementById("sync-modal"),
  btnCloseSyncModal: document.getElementById("btn-close-sync-modal"),
  inputSyncUrl: document.getElementById("input-sync-url"),
  syncModalFeedback: document.getElementById("sync-modal-feedback"),
  syncRulesNotice: document.getElementById("sync-rules-notice"),
  btnSaveSync: document.getElementById("btn-save-sync"),
  btnCopySyncLink: document.getElementById("btn-copy-sync-link"),
  btnClearSync: document.getElementById("btn-clear-sync"),
  btnCopyFirebaseRules: document.getElementById("btn-copy-firebase-rules"),
  btnCopyFirebaseRulesNotice: document.getElementById("btn-copy-firebase-rules-notice"),
  btnOpenRewards: document.getElementById("btn-open-rewards"),
  headerStarBalance: document.getElementById("header-star-balance"),
  headerRewardPending: document.getElementById("header-reward-pending"),
  rewardsModal: document.getElementById("rewards-modal"),
  rewardsModalKicker: document.getElementById("rewards-modal-kicker"),
  rewardsModalTitle: document.getElementById("rewards-modal-title"),
  btnCloseRewardsModal: document.getElementById("btn-close-rewards-modal"),
  rewardsModalBody: document.getElementById("rewards-modal-body"),
  btnLandingRewardsYuha: document.getElementById("btn-landing-rewards-yuha"),
  btnLandingRewardsChana: document.getElementById("btn-landing-rewards-chana"),
  landingStarsYuha: document.getElementById("landing-stars-yuha"),
  landingStarsChana: document.getElementById("landing-stars-chana"),
  landingPendingYuha: document.getElementById("landing-pending-yuha"),
  landingPendingChana: document.getElementById("landing-pending-chana")
};

let landingRewardStudentId = null;

function getSyncUrlForStudentId(studentId) {
  const target = STUDENTS[studentId] || STUDENTS.yuha;
  if (state.activeStudentId === target.id) {
    return getActiveSyncUrl();
  }
  try {
    const loaded = loadStateForStudent(target);
    if (loaded && loaded.syncUrl && isValidFirebaseDbUrl(loaded.syncUrl)) {
      return normalizeFirebaseDbUrl(loaded.syncUrl);
    }
  } catch {
    // Fall back to default URL
  }
  return target.defaultSyncUrl && isValidFirebaseDbUrl(target.defaultSyncUrl)
    ? normalizeFirebaseDbUrl(target.defaultSyncUrl)
    : "";
}

function applyLandingRewardBadge(childKey, summary) {
  if (!summary) return;
  const isChana = childKey === "chana";
  const starsEl = isChana ? els.landingStarsChana : els.landingStarsYuha;
  const pendingEl = isChana ? els.landingPendingChana : els.landingPendingYuha;
  if (starsEl) {
    starsEl.textContent = `${Number(summary.balance) || 0}별`;
  }
  if (pendingEl) {
    const pendingCount = Number(summary.pendingCount) || 0;
    pendingEl.hidden = pendingCount <= 0;
    pendingEl.textContent = String(pendingCount);
  }
}

function refreshLandingRewardBadges() {
  applyLandingRewardBadge("yuha", getLocalChildRewardSummary("yuha"));
  applyLandingRewardBadge("chana", getLocalChildRewardSummary("chana"));

  const yuhaUrl = getSyncUrlForStudentId("yuha");
  const chanaUrl = getSyncUrlForStudentId("chana");
  if (yuhaUrl) {
    fetchChildRewardSummary({ childKey: "yuha", dbUrl: yuhaUrl })
      .then((summary) => applyLandingRewardBadge("yuha", summary))
      .catch(() => {});
  }
  if (chanaUrl) {
    fetchChildRewardSummary({ childKey: "chana", dbUrl: chanaUrl })
      .then((summary) => applyLandingRewardBadge("chana", summary))
      .catch(() => {});
  }
}

function openLandingRewards(childKey) {
  landingRewardStudentId = childKey === "chana" ? "chana" : "yuha";
  const targetStudent = STUDENTS[landingRewardStudentId] || STUDENTS.yuha;
  const targetUrl = getSyncUrlForStudentId(landingRewardStudentId);
  rewardsController.setStudent(targetStudent, { connect: Boolean(targetUrl) });
  rewardsController.openModal("shop");
}

function renderRewardHeaderBadge(summaryInput) {
  if (!els.headerStarBalance) return;
  const summary =
    summaryInput || (typeof rewardsController !== "undefined" ? rewardsController.getSummary() : null);
  if (!summary) return;
  els.headerStarBalance.textContent = `${summary.balance} 별`;
  if (els.headerRewardPending) {
    const pendingCount = Number(summary.pendingCount) || 0;
    els.headerRewardPending.hidden = pendingCount <= 0;
    els.headerRewardPending.textContent = `요청 ${pendingCount}`;
  }
}

const rewardsController = createRewardsController({
  password: REWARDS_PARENT_PASSWORD,
  getActiveStudent: () =>
    state.showLanding && landingRewardStudentId
      ? STUDENTS[landingRewardStudentId] || STUDENTS.yuha
      : getActiveStudent(),
  getActiveSyncUrl: () =>
    state.showLanding && landingRewardStudentId
      ? getSyncUrlForStudentId(landingRewardStudentId)
      : getActiveSyncUrl(),
  getSharedCatalogSyncUrl: () => DEFAULT_FIREBASE_DB_URLS.yuha,
  onUpdate: (summary) => {
    renderRewardHeaderBadge(summary);
    if (summary && summary.childKey) {
      applyLandingRewardBadge(summary.childKey, summary);
    }
  },
  onClose: () => {
    if (state.showLanding) {
      landingRewardStudentId = null;
      rewardsController.disconnect();
      refreshLandingRewardBadges();
    }
  }
});

rewardsController.bindModalDom({
  modal: els.rewardsModal,
  kicker: els.rewardsModalKicker,
  title: els.rewardsModalTitle,
  closeBtn: els.btnCloseRewardsModal,
  body: els.rewardsModalBody
});

if (els.btnOpenRewards) {
  els.btnOpenRewards.addEventListener("click", () => rewardsController.openModal("shop"));
}
if (els.btnLandingRewardsYuha) {
  els.btnLandingRewardsYuha.addEventListener("click", () => openLandingRewards("yuha"));
}
if (els.btnLandingRewardsChana) {
  els.btnLandingRewardsChana.addEventListener("click", () => openLandingRewards("chana"));
}

// Firebase Realtime Database Sync Engine
let writeQueue = Promise.resolve();
let eventSource = null;
let pollTimerId = null;

function getActiveSyncUrl() {
  if (state.syncUrl && isValidFirebaseDbUrl(state.syncUrl)) {
    return normalizeFirebaseDbUrl(state.syncUrl);
  }
  const studentDefault = getActiveStudent().defaultSyncUrl;
  if (studentDefault && isValidFirebaseDbUrl(studentDefault)) {
    return normalizeFirebaseDbUrl(studentDefault);
  }
  return "";
}

function getFirebaseEndpoint(dbUrl) {
  const ns = getActiveStudent().firebaseNamespace || "eng5_s1";
  return `${normalizeFirebaseDbUrl(dbUrl)}/${ns}.json`;
}

function hasAnyLocalProgress() {
  const hasChecks = Object.keys(state.homeworkChecks).some(
    (k) => state.homeworkChecks[k] && state.homeworkChecks[k].checked
  );
  const hasQuizResults = Object.keys(state.quizResults).length > 0;
  const hasExamHistory = Object.keys(state.examHistory).length > 0;
  return (
    hasChecks ||
    hasQuizResults ||
    hasExamHistory ||
    state.masteredSet.size > 0 ||
    state.reviewSet.size > 0 ||
    state.quizPassedSet.size > 0
  );
}

function normalizeFirebaseTree(raw, schemaType = getActiveStudent().schemaType) {
  const tree = emptyFirebaseTree();
  if (!raw || typeof raw !== "object") return tree;

  tree.homeworkChecks = sanitizeHomeworkChecks(raw.homeworkChecks);
  tree.quizResults = sanitizeQuizResults(raw.quizResults);
  tree.examHistory = sanitizeExamHistory(raw.examHistory);
  tree.stepProgress = sanitizeStepProgress(raw.stepProgress);

  if (raw.mastered && typeof raw.mastered === "object") {
    Object.keys(raw.mastered).forEach((itemId) => {
      if (raw.mastered[itemId] === true) {
        tree.mastered[itemId] = true;
      }
    });
  }

  if (raw.review && typeof raw.review === "object") {
    Object.keys(raw.review).forEach((itemId) => {
      if (raw.review[itemId] === true && !tree.mastered[itemId]) {
        tree.review[itemId] = true;
      }
    });
  }

  if (raw.quizPassed && typeof raw.quizPassed === "object") {
    Object.keys(raw.quizPassed).forEach((lessonId) => {
      if (raw.quizPassed[lessonId] === true) {
        tree.quizPassed[lessonId] = true;
      }
    });
  }

  if (schemaType === "chana3") {
    const ingestChanaHomeworkBucket = (bucket) => {
      if (!bucket || typeof bucket !== "object") return;
      Object.keys(bucket).forEach((lessonId) => {
        const entry = bucket[lessonId];
        if (!entry || typeof entry !== "object") return;
        if (entry.checked && !tree.homeworkChecks[lessonId]) {
          tree.homeworkChecks[lessonId] = {
            checked: true,
            checkedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : null,
            by: typeof entry.source === "string" ? entry.source : "직접 체크"
          };
        }
        const total = clampInt(entry.totalQuestions, 1, 20, QUIZ_QUESTION_COUNT);
        if (
          (entry.lastScore !== undefined || entry.bestScore !== undefined) &&
          !tree.quizResults[lessonId]
        ) {
          const lastScore = clampInt(entry.lastScore, 0, total, 0);
          const bestScore = clampInt(entry.bestScore, lastScore, total, lastScore);
          tree.quizResults[lessonId] = {
            lastScore,
            total,
            bestScore,
            attempts: bestScore > 0 || lastScore > 0 ? 1 : 0,
            inProgress: false,
            answered: total,
            updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : null
          };
        }
        if (entry.passed || clampInt(entry.bestScore, 0, total, 0) >= 4) {
          tree.quizPassed[lessonId] = true;
        }
      });
    };

    ingestChanaHomeworkBucket(raw.homework);
    ingestChanaHomeworkBucket(raw.homework_l2);

    const ingestChanaExam = (examObj, examId) => {
      if (!examObj || typeof examObj !== "object") return;
      if (
        (examObj.lastScore !== undefined || examObj.bestScore !== undefined) &&
        !tree.quizResults[examId]
      ) {
        const total = clampInt(examObj.totalQuestions, 1, 50, 18);
        const lastScore = clampInt(examObj.lastScore, 0, total, 0);
        const bestScore = clampInt(examObj.bestScore, lastScore, total, lastScore);
        tree.quizResults[examId] = {
          lastScore,
          total,
          bestScore,
          attempts: bestScore > 0 || lastScore > 0 ? 1 : 0,
          inProgress: false,
          answered: total,
          updatedAt: typeof examObj.updatedAt === "string" ? examObj.updatedAt : null
        };
      }
      if (examObj.passed) {
        tree.quizPassed[examId] = true;
      }
    };

    ingestChanaExam(raw.exam, "final-exam");
    ingestChanaExam(raw.exam_l2, "final-exam-l2");

    if (raw.cards && typeof raw.cards === "object") {
      Object.keys(raw.cards).forEach((itemId) => {
        const status = raw.cards[itemId];
        if (status === "mastered") {
          tree.mastered[itemId] = true;
          delete tree.review[itemId];
        } else if (status === "review" && !tree.mastered[itemId]) {
          tree.review[itemId] = true;
        }
      });
    }
  }

  tree.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : null;
  return tree;
}

function isFirebaseTreeEmpty(tree) {
  if (!tree || typeof tree !== "object") return true;
  return (
    Object.keys(tree.homeworkChecks || {}).length === 0 &&
    Object.keys(tree.mastered || {}).length === 0 &&
    Object.keys(tree.review || {}).length === 0 &&
    Object.keys(tree.quizPassed || {}).length === 0 &&
    Object.keys(tree.quizResults || {}).length === 0 &&
    Object.keys(tree.examHistory || {}).length === 0
  );
}

function setAtPath(obj, segments, value) {
  if (segments.length === 0) {
    return value && typeof value === "object" ? value : {};
  }
  const [head, ...rest] = segments;
  if (rest.length === 0) {
    if (value === null || value === undefined) {
      delete obj[head];
    } else {
      obj[head] = value;
    }
    return obj;
  }
  if (!obj[head] || typeof obj[head] !== "object") {
    if (value === null || value === undefined) {
      return obj;
    }
    obj[head] = {};
  }
  setAtPath(obj[head], rest, value);
  if (Object.keys(obj[head]).length === 0 && (value === null || value === undefined)) {
    delete obj[head];
  }
  return obj;
}

function cloneRawObject(obj) {
  return obj && typeof obj === "object" ? JSON.parse(JSON.stringify(obj)) : {};
}

function applyRawStreamEvent(currentRaw, eventType, path, data) {
  const baseSegments = String(path || "/")
    .split("/")
    .filter(Boolean);

  if (eventType === "put") {
    if (baseSegments.length === 0) {
      return data && typeof data === "object" ? cloneRawObject(data) : {};
    }
    const next = cloneRawObject(currentRaw);
    setAtPath(next, baseSegments, data);
    return next;
  }

  if (eventType === "patch") {
    const next = cloneRawObject(currentRaw);
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([key, val]) => {
        const keySegments = String(key)
          .split("/")
          .filter(Boolean);
        setAtPath(next, baseSegments.concat(keySegments), val);
      });
    }
    return next;
  }

  return cloneRawObject(currentRaw);
}

function applyFirebaseStreamEvent(currentTree, eventType, path, data) {
  const nextRaw = applyRawStreamEvent(currentTree, eventType, path, data);
  return normalizeFirebaseTree(nextRaw);
}

function applyFirebaseTreeToState(tree) {
  const normalized = normalizeFirebaseTree(tree);
  state.remoteTree = normalized;
  state.homeworkChecks = normalized.homeworkChecks;
  state.quizResults = normalized.quizResults;
  state.examHistory = normalized.examHistory;
  if (normalized.stepProgress && Object.keys(normalized.stepProgress).length > 0) {
    state.stepProgress = { ...state.stepProgress, ...normalized.stepProgress };
  }
  state.masteredSet = new Set(Object.keys(normalized.mastered));
  state.reviewSet = new Set(Object.keys(normalized.review));
  state.quizPassedSet = new Set(Object.keys(normalized.quizPassed));
  saveState();
  renderAll();
}

function requiresSpellingStep() {
  return !isNativeStudySubject();
}

function getLessonStepState(lessonId) {
  const raw = state.stepProgress[lessonId] || {};
  const hwDone = Boolean(state.homeworkChecks[lessonId] && state.homeworkChecks[lessonId].checked);
  const grammarResult = state.quizResults[`grammar-${lessonId}`];
  const grammarDoneByResult = Boolean(grammarResult && !grammarResult.inProgress);
  return {
    flashcardsDone: hwDone || Boolean(raw.flashcardsDone),
    listDone: hwDone || Boolean(raw.listDone),
    sentencesDone: hwDone || Boolean(raw.sentencesDone),
    grammarDone: hwDone || Boolean(raw.grammarDone) || grammarDoneByResult,
    spellingDone: hwDone || Boolean(raw.spellingDone),
    flashcardsDoneAt: typeof raw.flashcardsDoneAt === "string" ? raw.flashcardsDoneAt : null,
    listDoneAt: typeof raw.listDoneAt === "string" ? raw.listDoneAt : null,
    sentencesDoneAt: typeof raw.sentencesDoneAt === "string" ? raw.sentencesDoneAt : null,
    grammarDoneAt:
      typeof raw.grammarDoneAt === "string"
        ? raw.grammarDoneAt
        : grammarDoneByResult && typeof grammarResult.updatedAt === "string"
        ? grammarResult.updatedAt
        : null,
    spellingDoneAt: typeof raw.spellingDoneAt === "string" ? raw.spellingDoneAt : null,
    seenCardIds: Array.isArray(raw.seenCardIds) ? raw.seenCardIds : [],
    heardItemIds: Array.isArray(raw.heardItemIds) ? raw.heardItemIds : []
  };
}

function ensureStepEntry(lessonId) {
  if (!state.stepProgress[lessonId] || typeof state.stepProgress[lessonId] !== "object") {
    state.stepProgress[lessonId] = {
      flashcardsDone: false,
      listDone: false,
      sentencesDone: false,
      grammarDone: false,
      spellingDone: false,
      flashcardsDoneAt: null,
      listDoneAt: null,
      sentencesDoneAt: null,
      grammarDoneAt: null,
      spellingDoneAt: null,
      seenCardIds: [],
      heardItemIds: []
    };
  }
  return state.stepProgress[lessonId];
}

function markFlashcardSeen(lesson, itemId) {
  if (!lesson || !itemId) return;
  const entry = ensureStepEntry(lesson.id);
  let changed = false;
  if (!entry.seenCardIds.includes(itemId)) {
    entry.seenCardIds.push(itemId);
    changed = true;
  }
  if (!entry.flashcardsDone && entry.seenCardIds.length >= lesson.items.length) {
    entry.flashcardsDone = true;
    entry.flashcardsDoneAt = new Date().toISOString();
    changed = true;
  }
  if (changed) {
    saveState();
    renderModeTabs();
    sendFirebasePatch({ [`stepProgress/${lesson.id}`]: entry });
  }
}

function markSocialNotesStepComplete(lesson) {
  if (!lesson) return;
  const entry = ensureStepEntry(lesson.id);
  const wasDone = Boolean(entry.flashcardsDone);
  entry.flashcardsDone = true;
  if (!entry.flashcardsDoneAt) {
    entry.flashcardsDoneAt = new Date().toISOString();
  }
  entry.seenCardIds = lesson.items.map((i) => i.id);
  const patch = { [`stepProgress/${lesson.id}`]: entry };
  lesson.items.forEach((item) => {
    if (!state.masteredSet.has(item.id)) {
      state.masteredSet.add(item.id);
      state.reviewSet.delete(item.id);
      patch[`mastered/${item.id}`] = true;
      patch[`review/${item.id}`] = null;
    }
  });
  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  renderModeTabs();
  renderFlashcards();
  sendFirebasePatch(patch);
  if (!wasDone) {
    celebrateBurst({ intensity: "medium", palette: getActiveStudent().subjectKind });
    showFloatingPraise({ text: "🎉 1단계 완료!", tone: "correct" });
  }
}

function markListItemHeard(lesson, itemId) {
  if (!lesson || !itemId) return;
  const entry = ensureStepEntry(lesson.id);
  let changed = false;
  if (!entry.heardItemIds.includes(itemId)) {
    entry.heardItemIds.push(itemId);
    changed = true;
  }
  if (!entry.listDone && entry.heardItemIds.length >= lesson.items.length) {
    entry.listDone = true;
    entry.listDoneAt = new Date().toISOString();
    changed = true;
  }
  if (changed) {
    saveState();
    updateListStepUI();
    renderModeTabs();
    sendFirebasePatch({ [`stepProgress/${lesson.id}`]: entry });
  }
}

function markListStepComplete(lesson) {
  if (!lesson) return;
  const entry = ensureStepEntry(lesson.id);
  const wasDone = Boolean(entry.listDone);
  entry.listDone = true;
  if (!entry.listDoneAt) {
    entry.listDoneAt = new Date().toISOString();
  }
  entry.heardItemIds = lesson.items.map((i) => i.id);
  saveState();
  updateListStepUI();
  renderModeTabs();
  sendFirebasePatch({ [`stepProgress/${lesson.id}`]: entry });
  if (!wasDone) {
    celebrateBurst({ intensity: "medium", palette: getActiveStudent().subjectKind });
    showFloatingPraise({ text: "🎉 2단계 완료!", tone: "correct" });
  }
}

function markSentencesStepComplete(lesson) {
  if (!lesson) return;
  const entry = ensureStepEntry(lesson.id);
  if (entry.sentencesDone && entry.sentencesDoneAt) return;
  const wasDone = Boolean(entry.sentencesDone);
  entry.sentencesDone = true;
  if (!entry.sentencesDoneAt) {
    entry.sentencesDoneAt = new Date().toISOString();
  }
  saveState();
  renderModeTabs();
  sendFirebasePatch({ [`stepProgress/${lesson.id}`]: entry });
  if (!wasDone) {
    celebrateBurst({ intensity: "medium", palette: getActiveStudent().subjectKind });
    showFloatingPraise({ text: "🎉 3단계 완료!", tone: "correct" });
  }
}

function markGrammarStepComplete(lesson) {
  if (!lesson) return;
  const entry = ensureStepEntry(lesson.id);
  if (entry.grammarDone && entry.grammarDoneAt) return;
  const wasDone = Boolean(entry.grammarDone);
  entry.grammarDone = true;
  if (!entry.grammarDoneAt) {
    entry.grammarDoneAt = new Date().toISOString();
  }
  saveState();
  renderModeTabs();
  sendFirebasePatch({ [`stepProgress/${lesson.id}`]: entry });
  if (!wasDone) {
    celebrateBurst({ intensity: "medium", palette: getActiveStudent().subjectKind });
    showFloatingPraise({ text: "🎉 4단계 완료!", tone: "correct" });
  }
}

function markSpellingStepComplete(lesson) {
  if (!lesson) return;
  const entry = ensureStepEntry(lesson.id);
  if (entry.spellingDone && entry.spellingDoneAt) return;
  const wasDone = Boolean(entry.spellingDone);
  entry.spellingDone = true;
  if (!entry.spellingDoneAt) {
    entry.spellingDoneAt = new Date().toISOString();
  }
  saveState();
  renderModeTabs();
  sendFirebasePatch({ [`stepProgress/${lesson.id}`]: entry });
  if (!wasDone) {
    celebrateBurst({ intensity: "medium", palette: getActiveStudent().subjectKind });
    showFloatingPraise({ text: "🎉 스펠링 완료!", tone: "correct" });
  }
}

function areLessonStepsComplete(lessonId) {
  const s = getLessonStepState(lessonId);
  return (
    s.flashcardsDone &&
    s.listDone &&
    s.sentencesDone &&
    s.grammarDone &&
    (!requiresSpellingStep() || s.spellingDone)
  );
}

function isTabUnlockedForLesson(mode, lessonId) {
  if (mode === "flashcards" || mode === "exam" || mode === "records") return true;
  if (mode === "spelling" && !requiresSpellingStep()) return false;
  if (isKoreanTempUnlocked()) return true;
  if (isHanjaTempUnlocked()) return true;
  const s = getLessonStepState(lessonId);
  if (mode === "list") return s.flashcardsDone;
  if (mode === "sentences") return s.flashcardsDone && s.listDone;
  if (mode === "grammar") return s.flashcardsDone && s.listDone && s.sentencesDone;
  if (mode === "spelling") {
    return (
      requiresSpellingStep() &&
      s.flashcardsDone &&
      s.listDone &&
      s.sentencesDone &&
      s.grammarDone
    );
  }
  if (mode === "quiz") {
    return (
      s.flashcardsDone &&
      s.listDone &&
      s.sentencesDone &&
      s.grammarDone &&
      (!requiresSpellingStep() || s.spellingDone)
    );
  }
  return true;
}

function getRequiredExamBeforeLesson(lesson, course = getActiveCourse()) {
  if (!lesson || !course || !Array.isArray(course.lessons)) return null;
  const idx = course.lessons.findIndex((l) => l.id === lesson.id);
  if (idx < 2 || idx % 2 !== 0) return null;
  const prevFirst = course.lessons[idx - 2];
  const prevSecond = course.lessons[idx - 1];
  if (!prevFirst || !prevSecond) return null;
  const allConfigs = getCourseExamConfigs(course);
  const expectedMiniId = `${course.examId}-mini-${prevFirst.number}-${prevSecond.number}`;
  const miniMatch = allConfigs.find((cfg) => cfg.examId === expectedMiniId);
  if (miniMatch) return miniMatch;
  // When mini-quiz is omitted because a major exam (e.g. 1~6단원 중간고사) ends at prevSecond, require that major exam
  return (
    getCourseMajorExamConfigs(course).find((cfg) => {
      const lastLesson = cfg.lessons[cfg.lessons.length - 1];
      return lastLesson && lastLesson.id === prevSecond.id;
    }) || null
  );
}

function isLessonUnlocked(lesson, course = getActiveCourse()) {
  if (!lesson || !course || !Array.isArray(course.lessons)) return true;
  if (isKoreanTempUnlocked()) return true;
  if (isHanjaTempUnlocked()) return true;
  const idx = course.lessons.findIndex((l) => l.id === lesson.id);
  if (idx <= 0) return true;

  // Preserve existing progress: already checked lessons, earlier lessons before any checked lesson, or already passed levels stay unlocked
  if (isHomeworkChecked(lesson.id)) return true;
  if (course.lessons.slice(idx + 1).some((later) => isHomeworkChecked(later.id))) return true;
  if (isCoursePassed(course)) return true;

  const prevLesson = course.lessons[idx - 1];
  if (!isHomeworkChecked(prevLesson.id)) return false;

  const requiredExam = getRequiredExamBeforeLesson(lesson, course);
  if (requiredExam && !isExamConfigPassed(requiredExam)) return false;

  return true;
}

function isCoursePassed(course) {
  if (!course || !Array.isArray(course.lessons) || course.lessons.length === 0) return false;
  const allLessonsChecked = getCheckedLessonsCount(course) === course.lessons.length;
  if (!allLessonsChecked) return false;

  const majorConfigs = getCourseMajorExamConfigs(course);
  if (majorConfigs.length === 0) return false;
  return majorConfigs.every((cfg) => isExamConfigPassed(cfg));
}

function isCourseUnlocked(course, courses = getActiveCourses()) {
  if (!course || !Array.isArray(courses)) return true;
  if (isKoreanTempUnlocked()) return true;
  if (isHanjaTempUnlocked()) return true;
  const idx = courses.findIndex((c) => c.id === course.id);
  if (idx <= 0) return true;
  return isCoursePassed(courses[idx - 1]);
}

let lockNoticeTimer = null;
function showLockNotice(message) {
  if (!els.lockNoticeBanner) return;
  els.lockNoticeBanner.textContent = message;
  els.lockNoticeBanner.hidden = false;
  if (lockNoticeTimer) {
    clearTimeout(lockNoticeTimer);
  }
  lockNoticeTimer = setTimeout(() => {
    if (els.lockNoticeBanner) {
      els.lockNoticeBanner.hidden = true;
    }
  }, 4500);
}

function hideLockNotice() {
  if (els.lockNoticeBanner) {
    els.lockNoticeBanner.hidden = true;
  }
}

function buildFullMergePatch() {
  const patch = {};
  Object.keys(state.homeworkChecks).forEach((lessonId) => {
    const entry = state.homeworkChecks[lessonId];
    if (entry && entry.checked) {
      patch[`homeworkChecks/${lessonId}`] = {
        checked: true,
        checkedAt: entry.checkedAt || new Date().toISOString(),
        by: entry.by || "직접 체크"
      };
    }
  });
  Object.keys(state.quizResults).forEach((lessonId) => {
    const entry = state.quizResults[lessonId];
    if (entry && typeof entry === "object") {
      patch[`quizResults/${lessonId}`] = entry;
    }
  });
  Object.keys(state.examHistory).forEach((recordId) => {
    const entry = state.examHistory[recordId];
    if (entry && typeof entry === "object") {
      patch[`examHistory/${recordId}`] = entry;
    }
  });
  Object.keys(state.stepProgress || {}).forEach((lessonId) => {
    const entry = state.stepProgress[lessonId];
    if (entry && typeof entry === "object") {
      patch[`stepProgress/${lessonId}`] = entry;
    }
  });
  state.masteredSet.forEach((itemId) => {
    patch[`mastered/${itemId}`] = true;
  });
  state.reviewSet.forEach((itemId) => {
    if (!state.masteredSet.has(itemId)) {
      patch[`review/${itemId}`] = true;
    }
  });
  state.quizPassedSet.forEach((lessonId) => {
    patch[`quizPassed/${lessonId}`] = true;
  });
  return patch;
}

function formatShortTime(isoOrDate) {
  if (!isoOrDate) return "";
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return "";
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${mm}/${dd} ${hh}:${min}`;
}

function renderSyncBar() {
  const syncUrl = getActiveSyncUrl();
  els.syncStatusDot.classList.remove("is-synced", "is-syncing", "is-error");

  if (!syncUrl) {
    els.syncStatusText.textContent =
      "기기 내 저장 중 · Firebase를 연결하면 아이·부모님 화면이 실시간으로 동기화돼요";
    els.btnSyncNow.hidden = true;
    els.btnSyncSettings.textContent = "Firebase 연결";
    return;
  }

  els.btnSyncNow.hidden = false;
  els.btnSyncSettings.textContent = "Firebase 설정";

  if (state.syncStatus === "syncing") {
    els.syncStatusDot.classList.add("is-syncing");
    els.syncStatusText.textContent = state.syncMessage || "Firebase와 연결 중...";
  } else if (state.syncStatus === "error") {
    els.syncStatusDot.classList.add("is-error");
    els.syncStatusText.textContent =
      state.syncMessage || "Firebase 연결을 확인하지 못했어요 · 새로고침하거나 설정을 확인해 주세요";
  } else {
    els.syncStatusDot.classList.add("is-synced");
    const timeLabel = state.lastSyncedAt ? formatShortTime(state.lastSyncedAt) : "";
    els.syncStatusText.textContent = timeLabel
      ? `Firebase 실시간 동기화 켜짐 · 마지막 반영 ${timeLabel}`
      : "Firebase 실시간 동기화 켜짐 · 모든 화면과 실시간 공유 중";
  }
}

async function requestFirebaseGet(dbUrl) {
  const url = `${getFirebaseEndpoint(dbUrl)}?_t=${Date.now()}`;
  const response = await fetch(url, {
    method: "GET",
    cache: "no-store"
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const raw = await response.json();
  return {
    raw: raw && typeof raw === "object" ? raw : {},
    tree: normalizeFirebaseTree(raw)
  };
}

function translatePatchForRemote(patchObj, schemaType = getActiveStudent().schemaType) {
  if (!patchObj || typeof patchObj !== "object" || schemaType !== "chana3") {
    return patchObj;
  }
  const nowIso = new Date().toISOString();
  const remote = {};
  Object.entries(patchObj).forEach(([key, val]) => {
    if (key.startsWith("homeworkChecks/")) {
      const lessonId = key.slice("homeworkChecks/".length);
      const hwBucket = lessonId.startsWith("l2-") ? "homework_l2" : "homework";
      if (val && typeof val === "object" && val.checked) {
        remote[`${hwBucket}/${lessonId}/checked`] = true;
        remote[`${hwBucket}/${lessonId}/source`] = val.by || "직접 체크";
        remote[`${hwBucket}/${lessonId}/updatedAt`] = val.checkedAt || nowIso;
      } else {
        remote[`${hwBucket}/${lessonId}/checked`] = false;
        remote[`${hwBucket}/${lessonId}/updatedAt`] = nowIso;
      }
      return;
    }

    if (key.startsWith("mastered/")) {
      const itemId = key.slice("mastered/".length);
      if (val === true) {
        remote[`cards/${itemId}`] = "mastered";
      } else if (val === null && !state.reviewSet.has(itemId)) {
        remote[`cards/${itemId}`] = null;
      }
      return;
    }

    if (key.startsWith("review/")) {
      const itemId = key.slice("review/".length);
      if (val === true) {
        remote[`cards/${itemId}`] = "review";
      } else if (val === null && !state.masteredSet.has(itemId)) {
        remote[`cards/${itemId}`] = null;
      }
      return;
    }

    if (key.startsWith("quizResults/")) {
      const targetId = key.slice("quizResults/".length);
      remote[key] = val;
      if (val && typeof val === "object") {
        if (targetId === "final-exam" || targetId === "final-exam-l2") {
          const examKey = targetId === "final-exam-l2" ? "exam_l2" : "exam";
          remote[examKey] = {
            lastScore: val.lastScore,
            bestScore: val.bestScore,
            totalQuestions: val.total,
            passed: val.bestScore >= Math.ceil(val.total * 0.7),
            updatedAt: val.updatedAt || nowIso
          };
        } else if (!targetId.startsWith("grammar-")) {
          const hwBucket = targetId.startsWith("l2-") ? "homework_l2" : "homework";
          remote[`${hwBucket}/${targetId}/lastScore`] = val.lastScore;
          remote[`${hwBucket}/${targetId}/bestScore`] = val.bestScore;
          remote[`${hwBucket}/${targetId}/totalQuestions`] = val.total;
          remote[`${hwBucket}/${targetId}/updatedAt`] = val.updatedAt || nowIso;
        }
      }
      return;
    }

    remote[key] = val;
  });
  return remote;
}

async function requestFirebasePatch(dbUrl, patchObj) {
  const body = {
    ...patchObj,
    updatedAt: new Date().toISOString()
  };
  const response = await fetch(getFirebaseEndpoint(dbUrl), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

function sendFirebasePatch(patchObj) {
  const dbUrl = getActiveSyncUrl();
  if (!dbUrl || !patchObj || Object.keys(patchObj).length === 0) {
    return Promise.resolve();
  }

  state.mutationSeq += 1;
  state.inFlightMutations += 1;
  state.syncStatus = "syncing";
  state.syncMessage = "Firebase에 저장 중...";
  renderSyncBar();

  const mySeq = state.mutationSeq;
  const fullPatch = {
    ...patchObj,
    updatedAt: new Date().toISOString()
  };
  const remotePatch = translatePatchForRemote(fullPatch);

  writeQueue = writeQueue
    .catch(() => {})
    .then(async () => {
      try {
        await requestFirebasePatch(dbUrl, remotePatch);
        if (els.syncRulesNotice) {
          els.syncRulesNotice.hidden = true;
        }
        state.rawRemoteTree = applyRawStreamEvent(state.rawRemoteTree, "patch", "/", remotePatch);
        state.remoteTree = normalizeFirebaseTree(state.rawRemoteTree);
        state.inFlightMutations = Math.max(0, state.inFlightMutations - 1);
        state.syncStatus = "synced";
        state.syncMessage = "";
        state.lastSyncedAt = new Date();
        if (mySeq === state.mutationSeq && state.inFlightMutations === 0) {
          renderSyncBar();
        }
      } catch (err) {
        if (els.syncRulesNotice && /HTTP (401|403)/.test(String(err && err.message))) {
          els.syncRulesNotice.hidden = false;
        }
        state.inFlightMutations = Math.max(0, state.inFlightMutations - 1);
        state.syncStatus = "error";
        state.syncMessage = "Firebase 저장 실패 · 규칙 권한을 확인해 주세요 (이 기기에는 저장됨)";
        renderSyncBar();
      }
    });

  return writeQueue;
}

async function fetchRemoteSnapshot({ mergeIfRemoteEmpty = false, silent = true } = {}) {
  const dbUrl = getActiveSyncUrl();
  if (!dbUrl) return false;
  if (state.inFlightMutations > 0) return false;

  const seqBefore = state.mutationSeq;
  if (!silent) {
    state.syncStatus = "syncing";
    state.syncMessage = "최신 체크 현황을 불러오는 중...";
    renderSyncBar();
  }

  try {
    let { raw, tree } = await requestFirebaseGet(dbUrl);

    if (seqBefore !== state.mutationSeq || state.inFlightMutations > 0) {
      return false;
    }

    if (mergeIfRemoteEmpty && isFirebaseTreeEmpty(tree) && hasAnyLocalProgress()) {
      const mergePatch = translatePatchForRemote(buildFullMergePatch());
      await requestFirebasePatch(dbUrl, mergePatch);
      raw = applyRawStreamEvent(raw, "patch", "/", mergePatch);
      tree = normalizeFirebaseTree(raw);
    }

    if (seqBefore !== state.mutationSeq || state.inFlightMutations > 0) {
      return false;
    }

    state.rawRemoteTree = raw;
    state.syncStatus = "synced";
    state.syncMessage = "";
    state.lastSyncedAt = new Date();
    applyFirebaseTreeToState(tree);
    return true;
  } catch {
    if (!silent || state.syncStatus !== "error") {
      state.syncStatus = "error";
      state.syncMessage = "Firebase 연결 실패 · 규칙(Rules)과 URL을 확인해 주세요";
      renderSyncBar();
    }
    return false;
  }
}

function closeRealtimeStream() {
  state.streamConnected = false;
  if (eventSource) {
    eventSource.close();
    eventSource = null;
  }
}

function connectRealtimeStream({ mergeIfRemoteEmpty = false } = {}) {
  closeRealtimeStream();
  const dbUrl = getActiveSyncUrl();
  if (!dbUrl || typeof window.EventSource !== "function") {
    return;
  }

  if (state.syncStatus === "idle") {
    state.syncStatus = "syncing";
    state.syncMessage = "실시간 연결 중...";
    renderSyncBar();
  }

  const endpoint = getFirebaseEndpoint(dbUrl);
  const es = new EventSource(endpoint);
  eventSource = es;

  let handledInitialPut = false;

  const handleStreamData = (eventType, rawData) => {
    if (eventSource !== es) return;
    try {
      const parsed = JSON.parse(rawData);
      const path = parsed && typeof parsed.path === "string" ? parsed.path : "/";
      const data = parsed ? parsed.data : null;

      // Keep Yuha & Chana English completely isolated from .../subjects/* and .../rewards/* stream traffic
      if (
        (state.activeStudentId === "yuha" || state.activeStudentId === "chana") &&
        (path === "/subjects" ||
          path.startsWith("/subjects/") ||
          path === "/rewards" ||
          path.startsWith("/rewards/"))
      ) {
        return;
      }

      state.rawRemoteTree = applyRawStreamEvent(state.rawRemoteTree, eventType, path, data);
      state.remoteTree = normalizeFirebaseTree(state.rawRemoteTree);
      state.streamConnected = true;
      state.syncStatus = "synced";
      state.syncMessage = "";
      state.lastSyncedAt = new Date();

      if (eventType === "put" && !handledInitialPut && path === "/") {
        handledInitialPut = true;
        if (mergeIfRemoteEmpty && isFirebaseTreeEmpty(state.remoteTree) && hasAnyLocalProgress()) {
          sendFirebasePatch(buildFullMergePatch());
          return;
        }
      }

      if (state.inFlightMutations === 0) {
        applyFirebaseTreeToState(state.remoteTree);
      } else {
        renderSyncBar();
      }
    } catch {
      // Ignore malformed keep-alive or partial payload
    }
  };

  es.addEventListener("put", (event) => handleStreamData("put", event.data));
  es.addEventListener("patch", (event) => handleStreamData("patch", event.data));

  es.addEventListener("keep-alive", () => {
    if (eventSource !== es) return;
    state.streamConnected = true;
    if (state.syncStatus === "error" || state.syncStatus === "syncing") {
      state.syncStatus = "synced";
      state.syncMessage = "";
      renderSyncBar();
    }
  });

  const handlePermissionTerminate = () => {
    if (eventSource !== es) return;
    closeRealtimeStream();
    state.syncStatus = "error";
    state.syncMessage = "Firebase 규칙 권한이 만료되었거나 차단되었어요 · FIREBASE_SETUP.md를 확인해 주세요";
    renderSyncBar();
  };

  es.addEventListener("cancel", handlePermissionTerminate);
  es.addEventListener("auth_revoked", handlePermissionTerminate);

  es.onerror = () => {
    if (eventSource !== es) return;
    state.streamConnected = false;
    if (es.readyState === EventSource.CLOSED) {
      closeRealtimeStream();
      fetchRemoteSnapshot({ silent: true });
    }
  };
}

function startFallbackPollLoop() {
  if (pollTimerId !== null) {
    window.clearInterval(pollTimerId);
    pollTimerId = null;
  }
  if (!getActiveSyncUrl()) return;

  pollTimerId = window.setInterval(() => {
    if (
      document.visibilityState === "visible" &&
      getActiveSyncUrl() &&
      !state.streamConnected
    ) {
      fetchRemoteSnapshot({ silent: true });
    }
  }, POLL_INTERVAL_MS);
}

// Web Speech API & Prebuilt MP3 Audio Helper
const supportsTTS =
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  typeof window.SpeechSynthesisUtterance === "function";
const supportsPronunciation = supportsAudioPlayback || supportsTTS;

setIosAudioSessionType("playback");
preloadEnglishAudioManifest("47");

let cachedVoice = null;
let cachedKoreanVoice = null;

function pickEnglishVoice() {
  if (!supportsTTS) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred =
    voices.find((v) => v.lang === "en-US" && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));

  cachedVoice = preferred || null;
  return cachedVoice;
}

function pickKoreanVoice() {
  if (!supportsTTS) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred =
    voices.find((v) => v.lang === "ko-KR" && /natural|google|yuna|sunhi|heami/i.test(v.name)) ||
    voices.find((v) => v.lang === "ko-KR") ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ko"));

  cachedKoreanVoice = preferred || null;
  return cachedKoreanVoice;
}

if (supportsTTS) {
  pickEnglishVoice();
  pickKoreanVoice();
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    pickEnglishVoice();
    pickKoreanVoice();
  });
}

if (!supportsPronunciation && els.ttsNotice) {
  els.ttsNotice.hidden = false;
}

const tunyMascot = createTunyMascotController({
  frontEl: els.tunyStageFront,
  backEl: els.tunyStageBack,
  listEl: els.tunyStageList,
  listBubbleEl: els.tunyListBubble,
  getAudioProgress: getEnglishAudioProgress
});

let lastListSpoken = null;

function syncTunyAmbient() {
  const active =
    !state.showLanding &&
    !isNativeStudySubject() &&
    (state.activeMode === "flashcards" || state.activeMode === "list");
  tunyMascot.setAmbientActive(active);
}

function setSpeakingHighlight(targetId, spokenText = "") {
  state.speakingTargetId = targetId;
  els.btnSpeakFront.classList.toggle("is-speaking", targetId === "card-front");
  els.btnSpeakBackWord.classList.toggle("is-speaking", targetId === "card-back-word");
  els.btnSpeakExample.classList.toggle("is-speaking", targetId === "card-example");

  document.querySelectorAll("[data-speak-id]").forEach((node) => {
    node.classList.toggle("is-speaking", node.dataset.speakId === targetId);
  });
  document.querySelectorAll("[data-row-id]").forEach((row) => {
    row.classList.toggle("is-speaking-row", `row-${row.dataset.rowId}` === targetId);
  });

  if (targetId && !isNativeStudySubject()) {
    if (spokenText && (targetId.startsWith("row-") || targetId.startsWith("ex-"))) {
      lastListSpoken = { text: spokenText, targetId };
    }
    tunyMascot.startSpeaking({
      targetId,
      text: spokenText,
      rate: state.rate || 1
    });
  } else {
    tunyMascot.stopSpeaking();
  }
}

let audioWarmupCtx = null;
let pendingSpeakTimer = null;
let activeUtterance = null;
let lastCancelAt = 0;

function warmUpAudioSession() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioWarmupCtx) {
      audioWarmupCtx = new AudioCtx();
    }
    if (audioWarmupCtx.state === "suspended") {
      audioWarmupCtx.resume().catch(() => {});
    }
    const sampleRate = audioWarmupCtx.sampleRate || 22050;
    const buffer = audioWarmupCtx.createBuffer(1, Math.floor(sampleRate * 0.05), sampleRate);
    const source = audioWarmupCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(audioWarmupCtx.destination);
    source.start(0);
  } catch {
    // AudioContext optional; fall back to standard TTS
  }
}

function stopSpeech(options = {}) {
  state.autoplayToken += 1;
  state.isAutoplaying = false;
  if (pendingSpeakTimer !== null) {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  stopEnglishAudio({ releaseForMic: Boolean(options.releaseForMic) });
  stopEnglishRecognition({ skipAudioRecovery: Boolean(options.releaseForMic) });
  if (options.releaseForMic && audioWarmupCtx) {
    const ctx = audioWarmupCtx;
    audioWarmupCtx = null;
    try {
      const p = ctx.close();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {
      // ignore close errors
    }
  }
  activeUtterance = null;
  if (supportsTTS && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
    window.speechSynthesis.cancel();
    lastCancelAt = Date.now();
  }
  setSpeakingHighlight(null);
  updateAutoplayUI();
}

function speakViaSpeechSynthesis(cleanedText, targetId, expectedToken, useKorean, options = {}) {
  return new Promise((resolve) => {
    if (!supportsTTS || expectedToken !== state.autoplayToken) {
      if (expectedToken === state.autoplayToken && state.speakingTargetId === targetId) {
        setSpeakingHighlight(null);
      }
      resolve();
      return;
    }

    setIosAudioSessionType("playback");
    primeSilentAudioForSpeechFallback();
    warmUpAudioSession();

    const wordCount = cleanedText.split(/\s+/).filter(Boolean).length;
    const baseRate = state.rate || 1;
    // Short 1-2 word English items sound rushed/clipped at 1.0x on iOS; slow slightly for crisp first consonant
    const effectiveRate =
      !useKorean && wordCount <= 2 && baseRate >= 0.95
        ? Math.max(0.75, Number((baseRate * 0.88).toFixed(2)))
        : baseRate;

    const utterance = new SpeechSynthesisUtterance(cleanedText);
    const voice = useKorean
      ? cachedKoreanVoice || pickKoreanVoice()
      : cachedVoice || pickEnglishVoice();
    if (voice) {
      utterance.voice = voice;
    }
    utterance.lang = (voice && voice.lang) || (useKorean ? "ko-KR" : "en-US");
    utterance.rate = effectiveRate;
    utterance.pitch = 1;

    setSpeakingHighlight(targetId, cleanedText);

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (expectedToken === state.autoplayToken) {
        if (state.speakingTargetId === targetId) {
          setSpeakingHighlight(null);
        }
      }
      resolve();
    };

    utterance.onend = finish;
    utterance.onerror = finish;

    // Give iPhone speaker / audio session a brief lead-in so the first syllable is never clipped
    const msSinceCancel = Date.now() - lastCancelAt;
    const minLeadMs = options.leadInMs !== undefined ? options.leadInMs : 95;
    const delayMs = Math.max(minLeadMs, msSinceCancel < 120 ? 120 - msSinceCancel : 0);

    const doSpeak = () => {
      pendingSpeakTimer = null;
      if (expectedToken !== state.autoplayToken) {
        finish();
        return;
      }
      activeUtterance = utterance;
      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        finish();
      }
    };

    if (delayMs > 0) {
      pendingSpeakTimer = window.setTimeout(doSpeak, delayMs);
    } else {
      doSpeak();
    }
  });
}

function speakOnce(text, targetId, token, options = {}) {
  const useKorean = isKnowledgeSubject();
  const cleanedText = String(text || "").trim();
  if (!cleanedText) {
    return Promise.resolve();
  }

  const expectedToken = token !== undefined ? token : state.autoplayToken;

  if (!useKorean && hasPrebuiltEnglishAudio(cleanedText)) {
    setSpeakingHighlight(targetId, cleanedText);
    // Start <audio>.play() synchronously inside the tap gesture chain (bypasses iPhone silent switch)
    return playEnglishAudio(cleanedText, { rate: state.rate || 1 }).then((played) => {
      if (expectedToken !== state.autoplayToken) return;
      if (played) {
        if (state.speakingTargetId === targetId) {
          setSpeakingHighlight(null);
        }
        return;
      }
      return speakViaSpeechSynthesis(cleanedText, targetId, expectedToken, false, options);
    });
  }

  return speakViaSpeechSynthesis(cleanedText, targetId, expectedToken, useKorean, options);
}

function speakSingle(text, targetId) {
  stopSpeech();
  if (isNativeStudySubject()) return;
  if (!supportsPronunciation) return;
  setIosAudioSessionType("playback");
  speakOnce(text, targetId, state.autoplayToken, { leadInMs: 95 });
}

function waitMs(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function startAutoplay() {
  if (!supportsPronunciation) return;
  const lesson = getActiveLesson();
  stopSpeech();

  const token = state.autoplayToken;
  state.isAutoplaying = true;
  updateAutoplayUI();

  const repeatCount = state.repeatTwice ? 2 : 1;

  for (let i = 0; i < lesson.items.length; i += 1) {
    if (token !== state.autoplayToken) return;
    const item = lesson.items[i];
    if (!isKnowledgeSubject() && i + 1 < lesson.items.length) {
      prefetchEnglishAudio(lesson.items[i + 1].en);
    }
    els.autoplayStatus.textContent = `재생 중 (${i + 1} / ${lesson.items.length}): ${item.en}`;

    for (let r = 0; r < repeatCount; r += 1) {
      if (token !== state.autoplayToken) return;
      await speakOnce(item.en, `row-${item.id}`, token);
      if (token !== state.autoplayToken) return;
      await waitMs(r === 0 && repeatCount === 2 ? 450 : 650);
    }
  }

  if (token === state.autoplayToken) {
    state.isAutoplaying = false;
    setSpeakingHighlight(null);
    updateAutoplayUI("단원 전체 듣기를 마쳤어요.");
  }
}

function updateAutoplayUI(customMessage = "") {
  els.btnAutoplay.classList.toggle("is-playing", state.isAutoplaying);
  els.autoplayLabel.textContent = state.isAutoplaying ? "듣기 멈추기" : "전체 이어 듣기";
  if (!state.isAutoplaying) {
    els.autoplayStatus.textContent = customMessage;
  }
}

// Helpers
function getActiveStudent() {
  return STUDENTS[state.activeStudentId] || STUDENTS.yuha;
}

function getActiveCourses() {
  return getActiveStudent().courses;
}

function getActiveCourse() {
  const courses = getActiveCourses();
  return courses.find((c) => c.id === state.activeLevelId) || courses[0];
}

function getActiveLessons(course = getActiveCourse()) {
  return course.lessons;
}

function getCourseMiniExamConfigs(course = getActiveCourse()) {
  if (!course || !Array.isArray(course.lessons) || course.lessons.length < 2) return [];
  const majorEndLessonIds = new Set(
    getCourseMajorExamConfigs(course)
      .map((cfg) => cfg.lessons[cfg.lessons.length - 1])
      .filter(Boolean)
      .map((l) => l.id)
  );
  const minis = [];
  for (let i = 0; i < course.lessons.length; i += 2) {
    const pair = course.lessons.slice(i, i + 2);
    if (pair.length < 2) break;
    // Skip mini-quiz when this 2-unit boundary overlaps with midterm/final/comprehensive exam (e.g. 5~6, 11~12)
    if (majorEndLessonIds.has(pair[pair.length - 1].id)) continue;
    const startNum = pair[0].number;
    const endNum = pair[pair.length - 1].number;
    const rangeLabel = `${startNum}~${endNum}단원`;
    const labels = getSubjectLabels();
    minis.push({
      examId: `${course.examId}-mini-${startNum}-${endNum}`,
      courseId: course.id,
      kind: "mini",
      shortTitle: `${rangeLabel} 쪽지시험`,
      title: `${rangeLabel} 쪽지시험`,
      kicker: labels.isKnowledge
        ? `${course.badge} 핵심 용어·개념 쪽지시험`
        : `${course.badge} 단어·숙어 쪽지시험`,
      readyKicker: `${course.badge} ${rangeLabel} 완료!`,
      readyTitle: `${rangeLabel} 쪽지시험 준비 완료`,
      readyDesc: `${rangeLabel}을 모두 끝냈어요! ${labels.miniDescNoun} 위주 ${MINI_EXAM_TOTAL_QUESTIONS}문제를 바로 풀어 보세요.`,
      lockDesc: `이 레벨의 ${startNum}단원과 ${endNum}단원 숙제 확인 체크를 모두 완료하면 쪽지시험을 볼 수 있어요.`,
      rangeLabel,
      lessons: pair,
      questionCount: MINI_EXAM_TOTAL_QUESTIONS,
      passPct: MINI_EXAM_PASS_PCT,
      requiresPassword: false,
      metaChips: labels.isCoding
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (OX · 추론 · 용어)`,
            "코딩 OX 판별 · 알고리즘 추론 · 초성 용어 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : labels.isEconomy
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (OX · 사례 · 용어)`,
            "경제 OX 판별 · 실생활 금융 사례 · 초성 용어 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : labels.isHanja
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (OX · 문맥 · 한자어)`,
            "훈음 OX 판별 · 한자어 문맥 · 초성 한자어 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : labels.isKorean
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (OX · 지문독해 · 낱말)`,
            "국어 OX 판별 · 지문 독해 · 초성 낱말 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : labels.isScience
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (OX · 탐구해석 · 용어)`,
            "오개념 판별 · 실험 해석 · 초성 용어 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : labels.isSocial
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (OX · 자료해석 · 용어)`,
            "오개념 판별 · 사료·지도 · 초성 용어 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : labels.isKnowledge
        ? [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (핵심 용어 · 개념 위주)`,
            "뜻 · 듣기 · 그림 · 초성 용어 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
        : [
            `총 ${MINI_EXAM_TOTAL_QUESTIONS}문제 (단어 · 숙어·표현 위주)`,
            "뜻 · 듣기 · 그림 · 스펠링 쓰기",
            `${MINI_EXAM_PASS_PCT}점 이상 합격 · 바로 응시`
          ]
    });
  }
  return minis;
}

function getCourseMajorExamConfigs(course = getActiveCourse()) {
  if (!course || !Array.isArray(course.lessons) || course.lessons.length === 0) return [];
  const labels = getSubjectLabels();
  const majorMetaChips = labels.isCoding
    ? [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (OX · 추론 · 주관식)`,
        "코딩 OX · 알고리즘 추론 · 핵심 원리 · 초성 용어 쓰기",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ]
    : labels.isEconomy
    ? [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (OX · 사례 · 주관식)`,
        "경제 OX · 실생활 금융 사례 · 핵심 원리 · 초성 용어 쓰기",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ]
    : labels.isHanja
    ? [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (OX · 문맥 · 주관식)`,
        "훈음 OX · 한자어 문맥 · 핵심 한자 · 초성 한자어 쓰기",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ]
    : labels.isKorean
    ? [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (OX · 지문독해 · 주관식)`,
        "국어 OX · 지문 독해 · 핵심 개념 · 초성 낱말 쓰기",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ]
    : labels.isScience
    ? [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (OX · 탐구해석 · 주관식)`,
        "과학 OX · 실험·변인통제 해석 · 핵심 원리 · 용어 쓰기",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ]
    : labels.isSocial
    ? [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (OX · 자료해석 · 주관식)`,
        "OX 오개념 · 사료·지도 해석 · 핵심 개념 · 용어 쓰기",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ]
    : [
        `총 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 (객관식 · 주관식)`,
        "듣기 · 뜻 · 그림 · 스펠링 · 문장",
        `${FINAL_EXAM_PASS_PCT}점 이상 합격 · 부모님 비밀번호`
      ];
  if (course.lessons.length <= 6) {
    return [
      {
        examId: course.examId,
        courseId: course.id,
        kind: "comprehensive",
        shortTitle: "종합 시험",
        title: "1~6단원 종합 시험",
        kicker: `${course.badge} 마무리 평가`,
        readyKicker: `${course.badge} 6단원 모두 완료!`,
        readyTitle: `${course.badge} 종합 시험 준비 완료`,
        readyDesc:
          "모든 단원을 끝냈어요! 부모님과 함께 비밀번호를 입력하고 종합 시험을 시작해 보세요.",
        lockDesc:
          "이 레벨의 1단원부터 6단원까지 숙제 확인 체크를 모두 완료하면 시험을 볼 수 있어요.",
        rangeLabel: "1~6단원",
        lessons: course.lessons,
        questionCount: FINAL_EXAM_TOTAL_QUESTIONS,
        passPct: FINAL_EXAM_PASS_PCT,
        requiresPassword: true,
        metaChips: majorMetaChips
      }
    ];
  }
  const midLessons = course.lessons.slice(0, 6);
  const finalLessons = course.lessons.slice(6);
  const firstNum = finalLessons[0] ? finalLessons[0].number : 7;
  const lastNum = finalLessons[finalLessons.length - 1]
    ? finalLessons[finalLessons.length - 1].number
    : course.lessons.length;
  const finalRange = `${firstNum}~${lastNum}단원`;
  return [
    {
      examId: `${course.examId}-mid`,
      courseId: course.id,
      kind: "midterm",
      shortTitle: "중간고사",
      title: "1~6단원 중간고사",
      kicker: `${course.badge} 중간 평가`,
      readyKicker: `${course.badge} 1~6단원 완료!`,
      readyTitle: `${course.badge} 중간고사 준비 완료`,
      readyDesc:
        "1~6단원을 모두 끝냈어요! 부모님과 함께 비밀번호를 입력하고 중간고사를 시작해 보세요.",
      lockDesc:
        "이 레벨의 1단원부터 6단원까지 숙제 확인 체크를 모두 완료하면 중간고사를 볼 수 있어요.",
      rangeLabel: "1~6단원",
      lessons: midLessons,
      questionCount: FINAL_EXAM_TOTAL_QUESTIONS,
      passPct: FINAL_EXAM_PASS_PCT,
      requiresPassword: true,
      metaChips: majorMetaChips
    },
    {
      examId: course.examId,
      courseId: course.id,
      kind: "final",
      shortTitle: "기말고사",
      title: `${finalRange} 기말고사`,
      kicker: `${course.badge} 기말 평가`,
      readyKicker: `${course.badge} ${finalRange} 완료!`,
      readyTitle: `${course.badge} 기말고사 준비 완료`,
      readyDesc: `${finalRange}을 모두 끝냈어요! 부모님과 함께 비밀번호를 입력하고 기말고사를 시작해 보세요.`,
      lockDesc: `이 레벨의 ${firstNum}단원부터 ${lastNum}단원까지 숙제 확인 체크를 모두 완료하면 기말고사를 볼 수 있어요.`,
      rangeLabel: finalRange,
      lessons: finalLessons,
      questionCount: FINAL_EXAM_TOTAL_QUESTIONS,
      passPct: FINAL_EXAM_PASS_PCT,
      requiresPassword: true,
      metaChips: majorMetaChips
    }
  ];
}

function getCourseExamConfigs(course = getActiveCourse()) {
  if (!course || !Array.isArray(course.lessons) || course.lessons.length === 0) return [];
  return [...getCourseMiniExamConfigs(course), ...getCourseMajorExamConfigs(course)];
}

function isExamConfigUnlocked(examConfig) {
  if (!examConfig || !Array.isArray(examConfig.lessons) || examConfig.lessons.length === 0) {
    return false;
  }
  if (isKoreanTempUnlocked()) return true;
  if (isHanjaTempUnlocked()) return true;
  return examConfig.lessons.every((lesson) => isHomeworkChecked(lesson.id));
}

function isExamConfigPassed(examConfig) {
  if (!examConfig) return false;
  const passPct = examConfig.passPct || FINAL_EXAM_PASS_PCT;
  const examSummary = state.quizResults[examConfig.examId];
  const hasCompletedSummary =
    examSummary &&
    examSummary.total > 0 &&
    (Number(examSummary.attempts || 0) > 0 || !examSummary.inProgress);
  if (hasCompletedSummary) {
    const pct = Math.round((examSummary.bestScore / examSummary.total) * 100);
    if (pct >= passPct) return true;
  }

  const historyMatches = Object.values(state.examHistory || {}).filter((h) => {
    if (!h) return false;
    if (h.examId) return h.examId === examConfig.examId;
    return h.courseId === examConfig.courseId && examConfig.kind === "comprehensive";
  });
  return historyMatches.some((h) => {
    const pct = Number.isFinite(h.pct)
      ? h.pct
      : Math.round(((h.score || 0) / Math.max(1, h.total || examConfig.questionCount || 20)) * 100);
    return pct >= passPct;
  });
}

function getActiveExamConfig(course = getActiveCourse()) {
  const configs = getCourseExamConfigs(course);
  if (configs.length === 0) return null;
  if (state.activeExamId) {
    const matched = configs.find((cfg) => cfg.examId === state.activeExamId);
    if (matched) return matched;
  }
  const majorConfigs = getCourseMajorExamConfigs(course);
  const miniConfigs = getCourseMiniExamConfigs(course);
  const unlockedUnpassedMini = miniConfigs.find(
    (cfg) => isExamConfigUnlocked(cfg) && !isExamConfigPassed(cfg)
  );
  if (unlockedUnpassedMini) return unlockedUnpassedMini;
  const unlockedUnpassedMajor = majorConfigs.find(
    (cfg) => isExamConfigUnlocked(cfg) && !isExamConfigPassed(cfg)
  );
  if (unlockedUnpassedMajor) return unlockedUnpassedMajor;
  const firstUnlocked = [...majorConfigs, ...miniConfigs].find((cfg) => isExamConfigUnlocked(cfg));
  return firstUnlocked || miniConfigs[0] || configs[0];
}

function getActiveExamId(course = getActiveCourse()) {
  const cfg = getActiveExamConfig(course);
  return cfg ? cfg.examId : course.examId;
}

function getActiveLesson() {
  const lessons = getActiveLessons();
  return lessons.find((l) => l.id === state.activeLessonId) || lessons[0];
}

function getAllItemsCount(course = getActiveCourse()) {
  return course.lessons.reduce((sum, lesson) => sum + lesson.items.length, 0);
}

function getActiveMasteredCount(course = getActiveCourse()) {
  return course.lessons.reduce(
    (sum, lesson) =>
      sum + lesson.items.filter((item) => state.masteredSet.has(item.id)).length,
    0
  );
}

function isHomeworkChecked(lessonId) {
  const entry = state.homeworkChecks[lessonId];
  return Boolean(entry && entry.checked);
}

function getCheckedLessonsCount(course = getActiveCourse()) {
  return course.lessons.filter((lesson) => isHomeworkChecked(lesson.id)).length;
}

function getFilteredBaseItems(lesson) {
  if (state.filter === "expression") {
    return lesson.items.filter((item) => item.type === "expression");
  }
  if (state.filter === "word") {
    return lesson.items.filter((item) => item.type === "word");
  }
  if (state.filter === "review") {
    return lesson.items.filter((item) => state.reviewSet.has(item.id));
  }
  return lesson.items;
}

function resetCardOrderForLesson(shuffle = false) {
  const lesson = getActiveLesson();
  const base = getFilteredBaseItems(lesson).map((item) => item.id);
  if (shuffle) {
    for (let i = base.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
  }
  state.cardOrderIds = base;
  state.cardIndex = 0;
  state.isFlipped = false;
}

function getOrderedCards() {
  const lesson = getActiveLesson();
  const itemMap = new Map(lesson.items.map((item) => [item.id, item]));
  const allowedIds = new Set(getFilteredBaseItems(lesson).map((item) => item.id));
  return state.cardOrderIds
    .filter((id) => allowedIds.has(id))
    .map((id) => itemMap.get(id))
    .filter(Boolean);
}

const FALLBACK_UNIT_THEMES = {
  coding: [
    { accent: "#0369a1", accentSoft: "#f0f9ff", accentInk: "#0c4a6e" },
    { accent: "#0284c7", accentSoft: "#e0f2fe", accentInk: "#0c4a6e" },
    { accent: "#0e7490", accentSoft: "#ecfeff", accentInk: "#164e63" },
    { accent: "#4338ca", accentSoft: "#eef2ff", accentInk: "#312e81" }
  ],
  economy: [
    { accent: "#047857", accentSoft: "#ecfdf5", accentInk: "#065f46" },
    { accent: "#059669", accentSoft: "#d1fae5", accentInk: "#065f46" },
    { accent: "#15803d", accentSoft: "#f0fdf4", accentInk: "#14532d" },
    { accent: "#0f766e", accentSoft: "#f0fdfa", accentInk: "#134e4a" }
  ],
  hanja: [
    { accent: "#4338ca", accentSoft: "#eef2ff", accentInk: "#312e81" },
    { accent: "#3730a3", accentSoft: "#e0e7ff", accentInk: "#1e1b4b" },
    { accent: "#4f46e5", accentSoft: "#eef2ff", accentInk: "#312e81" },
    { accent: "#1d4ed8", accentSoft: "#eff6ff", accentInk: "#1e3a8a" }
  ],
  korean: [
    { accent: "#be185d", accentSoft: "#fdf2f8", accentInk: "#831843" },
    { accent: "#9d174d", accentSoft: "#fce7f3", accentInk: "#701a45" },
    { accent: "#db2777", accentSoft: "#fdf2f8", accentInk: "#831843" }
  ],
  science: [
    { accent: "#0f766e", accentSoft: "#f0fdfa", accentInk: "#134e4a" },
    { accent: "#0d9488", accentSoft: "#ccfbf1", accentInk: "#115e59" },
    { accent: "#0369a1", accentSoft: "#f0f9ff", accentInk: "#0c4a6e" }
  ],
  social: [
    { accent: "#b45309", accentSoft: "#fffbeb", accentInk: "#78350f" },
    { accent: "#c2410c", accentSoft: "#fff7ed", accentInk: "#7c2d12" },
    { accent: "#0369a1", accentSoft: "#f0f9ff", accentInk: "#0c4a6e" }
  ],
  english: [
    { accent: "#1b6fb8", accentSoft: "#eaf3fb", accentInk: "#124a7d" },
    { accent: "#0f766e", accentSoft: "#e6f5f3", accentInk: "#0b4f4a" },
    { accent: "#c2593a", accentSoft: "#fbede8", accentInk: "#823822" },
    { accent: "#6d48a8", accentSoft: "#f2ecfa", accentInk: "#472c75" }
  ]
};

function getFallbackUnitTheme(lesson, student = getActiveStudent()) {
  const kind = (student && student.subjectKind) || "english";
  const palette = FALLBACK_UNIT_THEMES[kind] || FALLBACK_UNIT_THEMES.english;
  const num = Number(lesson && lesson.number);
  const idx = Number.isFinite(num) && num > 0 ? (num - 1) % palette.length : 0;
  return palette[idx];
}

function applyUnitTheme(lesson) {
  const root = document.documentElement.style;
  const fallback = getFallbackUnitTheme(lesson);
  root.setProperty("--unit-accent", (lesson && lesson.accent) || fallback.accent);
  root.setProperty("--unit-accent-soft", (lesson && lesson.accentSoft) || fallback.accentSoft);
  root.setProperty("--unit-accent-ink", (lesson && lesson.accentInk) || fallback.accentInk);
}

// Rendering
function renderHeaderAndNav() {
  const activeStudent = getActiveStudent();
  const activeCourses = getActiveCourses();
  const activeCourse = getActiveCourse();
  const courseLessons = activeCourse.lessons;
  const totalItems = getAllItemsCount(activeCourse);
  const totalMastered = getActiveMasteredCount(activeCourse);
  const totalPct = totalItems > 0 ? Math.round((totalMastered / totalItems) * 100) : 0;
  const checkedCount = getCheckedLessonsCount(activeCourse);
  const totalQuizMax = courseLessons.length * QUIZ_QUESTION_COUNT;
  const totalBestQuizScore = courseLessons.reduce(
    (sum, l) => sum + ((state.quizResults[l.id] && state.quizResults[l.id].bestScore) || 0),
    0
  );

  if (els.appTitle) {
    els.appTitle.textContent = activeStudent.appTitle;
  }
  if (els.courseCaption) {
    els.courseCaption.textContent = activeCourse.caption;
  }

  if (els.levelSwitcher) {
    els.levelSwitcher.innerHTML = "";
    activeCourses.forEach((course, cIdx) => {
      const unlocked = isCourseUnlocked(course, activeCourses);
      const passed = isCoursePassed(course);
      const isCurrent = course.id === activeCourse.id;
      const doneUnits = getCheckedLessonsCount(course);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-switch-btn";
      btn.classList.toggle("is-active", isCurrent);
      btn.classList.toggle("is-locked", !unlocked);
      btn.dataset.level = course.id;
      btn.setAttribute("aria-pressed", String(isCurrent));
      if (!unlocked) {
        btn.setAttribute("aria-disabled", "true");
      }

      const nameSpan = document.createElement("span");
      nameSpan.className = "level-switch-name";
      nameSpan.textContent = unlocked ? (passed ? `✓ ${course.badge}` : course.badge) : `🔒 ${course.badge}`;

      const badgeSpan = document.createElement("span");
      badgeSpan.className = "level-switch-badge";
      badgeSpan.textContent = unlocked ? `${doneUnits} / ${course.lessons.length} 단원` : "잠김";

      btn.append(nameSpan, badgeSpan);
      btn.addEventListener("click", () => {
        if (!unlocked) {
          const prevCourse = activeCourses[cIdx - 1];
          showLockNotice(
            `🔒 ${prevCourse.badge}의 모든 단원 숙제와 종합 시험(90점 이상)을 통과해야 ${course.badge}이 열려요!`
          );
          return;
        }
        hideLockNotice();
        selectLevel(course.id);
      });
      els.levelSwitcher.append(btn);
    });
  }

  els.totalCheckedText.textContent = `${checkedCount} / ${courseLessons.length} 단원`;
  els.totalQuizScoreText.textContent = `${totalBestQuizScore} / ${totalQuizMax} 문제`;
  if (els.totalMasteredLabel) {
    els.totalMasteredLabel.textContent = isNativeStudySubject() ? "핵심 개념" : "외운 카드";
  }
  els.totalMasteredText.textContent = `${totalMastered} / ${totalItems}`;
  els.totalProgressFill.style.width = `${totalPct}%`;
  renderRewardHeaderBadge();

  if (els.btnRateToggle) {
    const hideRate = isNativeStudySubject();
    els.btnRateToggle.hidden = hideRate;
    const isSlow = state.rate === 0.75;
    els.btnRateToggle.classList.toggle("is-slow", isSlow);
    els.btnRateToggle.setAttribute("aria-pressed", String(isSlow));
    els.btnRateToggle.textContent = isSlow ? "🐢 0.75x" : "🔊 1.0x";
  }
  if (els.ttsNotice && isNativeStudySubject()) {
    els.ttsNotice.hidden = true;
  }
  els.toggleRepeat.checked = state.repeatTwice;

  renderSyncBar();

  els.lessonNav.innerHTML = "";
  courseLessons.forEach((lesson, lessonIdx) => {
    const masteredInLesson = lesson.items.filter((item) => state.masteredSet.has(item.id)).length;
    const isChecked = isHomeworkChecked(lesson.id);
    const unlocked = isLessonUnlocked(lesson, activeCourse);
    const quizRecord = state.quizResults[lesson.id];

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lesson-btn";
    if (lesson.id === state.activeLessonId) {
      btn.classList.add("is-active");
    }
    if (!unlocked) {
      btn.classList.add("is-locked");
      btn.setAttribute("aria-disabled", "true");
    }
    btn.dataset.lessonId = lesson.id;

    const top = document.createElement("div");
    top.className = "lesson-btn-top";

    const num = document.createElement("span");
    num.className = "lesson-btn-num";
    const subjectLabels = getSubjectLabels();
    num.textContent = subjectLabels.unitPrefix(lesson);

    top.append(num);
    if (!unlocked) {
      const lockBadge = document.createElement("span");
      lockBadge.className = "lesson-btn-lock";
      lockBadge.textContent = "🔒";
      lockBadge.title = "이전 레슨 숙제 완료 후 열림";
      lockBadge.setAttribute("aria-label", "잠김");
      top.append(lockBadge);
    } else if (isChecked) {
      const checkBadge = document.createElement("span");
      checkBadge.className = "lesson-btn-check";
      checkBadge.textContent = "✓";
      checkBadge.title = "숙제 확인 체크 완료";
      checkBadge.setAttribute("aria-label", "숙제 확인 완료");
      top.append(checkBadge);
    } else {
      const rightMeta = document.createElement("span");
      rightMeta.className = "lesson-btn-count";
      rightMeta.textContent = `${masteredInLesson}/${lesson.items.length}`;
      top.append(rightMeta);
    }

    const title = document.createElement("span");
    title.className = "lesson-btn-title";
    title.textContent = lesson.titleKo;

    btn.append(top, title);

    if (quizRecord && unlocked) {
      const scoreCaption = document.createElement("span");
      scoreCaption.className = "lesson-btn-score";
      scoreCaption.textContent = quizRecord.inProgress
        ? `풀이 중 ${quizRecord.lastScore}/${quizRecord.total}`
        : `퀴즈 ${quizRecord.lastScore}/${quizRecord.total}`;
      btn.append(scoreCaption);
    }

    const hwCheckEntry = state.homeworkChecks[lesson.id];
    if (isChecked && hwCheckEntry && hwCheckEntry.checkedAt) {
      const doneTimeStr = formatShortTime(hwCheckEntry.checkedAt);
      if (doneTimeStr) {
        const timeCaption = document.createElement("span");
        timeCaption.className = "lesson-btn-time";
        timeCaption.textContent = `완료 ${doneTimeStr}`;
        btn.append(timeCaption);
      }
    }

    btn.addEventListener("click", () => {
      if (!unlocked) {
        const prevLesson = courseLessons[lessonIdx - 1];
        const requiredExam = getRequiredExamBeforeLesson(lesson, activeCourse);
        if (prevLesson && !isHomeworkChecked(prevLesson.id)) {
          showLockNotice(
            `🔒 Lesson ${prevLesson.number} (${prevLesson.titleKo}) 숙제까지 완료해야 Lesson ${lesson.number}이 열려요!`
          );
        } else if (requiredExam && !isExamConfigPassed(requiredExam)) {
          state.activeExamId = requiredExam.examId;
          const titleWithParticle = requiredExam.title.endsWith("시험")
            ? `${requiredExam.title}을`
            : `${requiredExam.title}를`;
          showLockNotice(
            `🔒 ${titleWithParticle}(${requiredExam.passPct}점 이상) 합격해야 Lesson ${lesson.number}이 열려요! [시험] 탭에서 응시해 보세요.`
          );
        } else if (prevLesson) {
          showLockNotice(
            `🔒 Lesson ${prevLesson.number} (${prevLesson.titleKo}) 완료 후 Lesson ${lesson.number}이 열려요!`
          );
        }
        return;
      }
      hideLockNotice();
      selectLesson(lesson.id);
    });
    els.lessonNav.append(btn);
  });
}

function renderUnitBanner() {
  const activeCourse = getActiveCourse();
  const lesson = getActiveLesson();
  applyUnitTheme(lesson);

  const masteredInUnit = lesson.items.filter((item) => state.masteredSet.has(item.id)).length;
  const pct = Math.round((masteredInUnit / lesson.items.length) * 100);
  const checkEntry = state.homeworkChecks[lesson.id];
  const isChecked = Boolean(checkEntry && checkEntry.checked);
  const quizRecord = state.quizResults[lesson.id];

  const labels = getSubjectLabels();
  els.unitNumberTag.textContent = labels.isKnowledge
    ? `${activeCourse.badge} · ${lesson.number}단원`
    : `${activeCourse.id === "level-2" ? "Lv.2 · " : ""}Lesson ${lesson.number}`;
  els.unitStampBadge.hidden = !state.quizPassedSet.has(lesson.id);

  if (quizRecord) {
    els.unitQuizScoreBadge.hidden = false;
    if (quizRecord.inProgress) {
      els.unitQuizScoreBadge.textContent = `풀이 중 ${quizRecord.lastScore}/${quizRecord.total} (${quizRecord.answered}문제 진행)`;
    } else if (quizRecord.bestScore > quizRecord.lastScore) {
      els.unitQuizScoreBadge.textContent = `최근 ${quizRecord.lastScore}/${quizRecord.total} · 최고 ${quizRecord.bestScore}/${quizRecord.total}`;
    } else {
      els.unitQuizScoreBadge.textContent = `퀴즈 맞힌 수 ${quizRecord.lastScore}/${quizRecord.total}`;
    }
  } else {
    els.unitQuizScoreBadge.hidden = true;
    els.unitQuizScoreBadge.textContent = "";
  }

  els.unitTitleEn.textContent = lesson.titleEn;
  els.unitSubtitle.textContent =
    lesson.titleEn === lesson.titleKo
      ? lesson.topic || lesson.subtitle || ""
      : `${lesson.titleKo} · ${lesson.topic || lesson.subtitle || ""}`;
  els.unitProgressText.textContent = `${masteredInUnit} / ${lesson.items.length}`;
  els.unitProgressFill.style.width = `${pct}%`;

  els.btnHomeworkCheck.classList.toggle("is-checked", isChecked);
  els.btnHomeworkCheck.setAttribute("aria-pressed", String(isChecked));
  els.homeworkCheckLabel.textContent = isChecked ? "숙제 확인 완료!" : "숙제 확인 체크";

  if (isChecked) {
    const timeStr = checkEntry.checkedAt ? formatShortTime(checkEntry.checkedAt) : "";
    const byStr = checkEntry.by || "직접 체크";
    els.homeworkCheckMeta.textContent = timeStr
      ? `${timeStr} · ${byStr} (누르면 해제)`
      : `${byStr} (누르면 해제)`;
  } else {
    els.homeworkCheckMeta.textContent = getActiveSyncUrl()
      ? "체크하면 아이·부모님 화면에 실시간으로 표시돼요"
      : "체크하면 이 단원에 완료 표시가 남아요";
  }
}

function isFinalExamUnlockedByLessons(course = getActiveCourse()) {
  return getCourseExamConfigs(course).some((cfg) => isExamConfigUnlocked(cfg));
}

function updateExamTabLabel() {
  if (!els.tabExam) return;
  const activeCourse = getActiveCourse();
  const miniConfigs = getCourseMiniExamConfigs(activeCourse);
  const majorConfigs = getCourseMajorExamConfigs(activeCourse);
  const readyMini = miniConfigs.find((cfg) => isExamConfigUnlocked(cfg) && !isExamConfigPassed(cfg));
  const readyMajor = majorConfigs.find((cfg) => isExamConfigUnlocked(cfg) && !isExamConfigPassed(cfg));
  const anyUnlocked = [...miniConfigs, ...majorConfigs].some((cfg) => isExamConfigUnlocked(cfg));
  const allMajorPassed = majorConfigs.length > 0 && majorConfigs.every((cfg) => isExamConfigPassed(cfg));

  if (readyMini) {
    els.tabExam.textContent = "📝 쪽지·시험";
    return;
  }
  if (readyMajor) {
    els.tabExam.textContent = majorConfigs.length > 1 ? "중간·기말 시험" : "종합 시험";
    return;
  }
  if (allMajorPassed) {
    els.tabExam.textContent = "쪽지·시험 (완료)";
    return;
  }
  if (anyUnlocked) {
    els.tabExam.textContent = "쪽지·정기 시험";
    return;
  }
  els.tabExam.textContent = "🔒 쪽지·시험";
}

function updateRecordsTabLabel() {
  if (!els.tabRecords) return;
  const count = Object.keys(state.examHistory).length;
  els.tabRecords.textContent = count > 0 ? `시험 기록 (${count})` : "시험 기록";
}

function setModeTabContent(tabEl, labelText, completedAtIso = null) {
  if (!tabEl) return;
  const timeStr = completedAtIso ? formatShortTime(completedAtIso) : "";
  tabEl.innerHTML = "";
  const labelSpan = document.createElement("span");
  labelSpan.className = "mode-tab-label";
  labelSpan.textContent = labelText;
  tabEl.append(labelSpan);
  if (timeStr) {
    const timeSpan = document.createElement("span");
    timeSpan.className = "mode-tab-time";
    timeSpan.textContent = timeStr;
    tabEl.append(timeSpan);
  }
}

function renderModeTabs() {
  updateExamTabLabel();
  updateRecordsTabLabel();
  const lesson = getActiveLesson();
  const steps = getLessonStepState(lesson.id);
  const labels = getSubjectLabels();

  if (els.tabFlashcards) {
    setModeTabContent(
      els.tabFlashcards,
      steps.flashcardsDone ? `✓ ${labels.flashcardsTab}` : labels.flashcardsTab,
      steps.flashcardsDone ? steps.flashcardsDoneAt : null
    );
  }
  if (els.tabList) {
    const unlocked = isTabUnlockedForLesson("list", lesson.id);
    setModeTabContent(
      els.tabList,
      !unlocked
        ? `🔒 ${labels.listTab}`
        : steps.listDone
        ? `✓ ${labels.listTab}`
        : labels.listTab,
      unlocked && steps.listDone ? steps.listDoneAt : null
    );
    els.tabList.classList.toggle("is-locked", !unlocked);
  }
  if (els.tabSentences) {
    const unlocked = isTabUnlockedForLesson("sentences", lesson.id);
    setModeTabContent(
      els.tabSentences,
      !unlocked
        ? `🔒 ${labels.sentencesTab}`
        : steps.sentencesDone
        ? `✓ ${labels.sentencesTab}`
        : labels.sentencesTab,
      unlocked && steps.sentencesDone ? steps.sentencesDoneAt : null
    );
    els.tabSentences.classList.toggle("is-locked", !unlocked);
  }
  if (els.tabGrammar) {
    const unlocked = isTabUnlockedForLesson("grammar", lesson.id);
    setModeTabContent(
      els.tabGrammar,
      !unlocked
        ? `🔒 ${labels.grammarTab}`
        : steps.grammarDone
        ? `✓ ${labels.grammarTab}`
        : labels.grammarTab,
      unlocked && steps.grammarDone ? steps.grammarDoneAt : null
    );
    els.tabGrammar.classList.toggle("is-locked", !unlocked);
  }
  const showSpelling = requiresSpellingStep();
  els.modeTabs?.classList.toggle("has-spelling", showSpelling);
  if (els.tabSpelling) {
    els.tabSpelling.hidden = !showSpelling;
    if (showSpelling) {
      const unlocked = isTabUnlockedForLesson("spelling", lesson.id);
      setModeTabContent(
        els.tabSpelling,
        !unlocked
          ? `🔒 ${labels.spellingTab}`
          : steps.spellingDone
          ? `✓ ${labels.spellingTab}`
          : labels.spellingTab,
        unlocked && steps.spellingDone ? steps.spellingDoneAt : null
      );
      els.tabSpelling.classList.toggle("is-locked", !unlocked);
    } else {
      els.tabSpelling.classList.remove("is-locked");
    }
  }
  if (els.tabQuiz) {
    const unlocked = isTabUnlockedForLesson("quiz", lesson.id);
    const hwEntry = state.homeworkChecks[lesson.id];
    const hwDone = Boolean(hwEntry && hwEntry.checked);
    setModeTabContent(
      els.tabQuiz,
      !unlocked ? "🔒 숙제 확인" : hwDone ? "✓ 숙제 확인" : "숙제 확인",
      unlocked && hwDone ? hwEntry.checkedAt : null
    );
    els.tabQuiz.classList.toggle("is-locked", !unlocked);
  }

  const tabs = [
    { key: "flashcards", tab: els.tabFlashcards, panel: els.panelFlashcards },
    { key: "list", tab: els.tabList, panel: els.panelList },
    { key: "sentences", tab: els.tabSentences, panel: els.panelSentences },
    { key: "grammar", tab: els.tabGrammar, panel: els.panelGrammar },
    { key: "spelling", tab: els.tabSpelling, panel: els.panelSpelling },
    { key: "quiz", tab: els.tabQuiz, panel: els.panelQuiz },
    { key: "exam", tab: els.tabExam, panel: els.panelExam },
    { key: "records", tab: els.tabRecords, panel: els.panelRecords }
  ];

  tabs.forEach(({ key, tab, panel }) => {
    if (!tab || !panel) return;
    const active = state.activeMode === key && (key !== "spelling" || showSpelling);
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    panel.hidden = !active;
  });
}

function renderPatternHintInto(el, hint) {
  if (!el) return;
  if (!hint) {
    el.hidden = true;
    el.textContent = "";
    return;
  }
  el.hidden = false;
  el.innerHTML = "";

  const enSpan = document.createElement("span");
  enSpan.className = "pattern-hint-en";
  enSpan.textContent = hint.pattern;

  const sepSpan = document.createElement("span");
  sepSpan.className = "pattern-hint-sep";
  sepSpan.textContent = " : ";

  const koSpan = document.createElement("span");
  koSpan.className = "pattern-hint-ko";
  koSpan.textContent = hint.meaning;

  el.append(enSpan, sepSpan, koSpan);
}

let lastRenderedFlashcardItemId = null;

function renderFlashcards() {
  if (isNativeStudySubject()) {
    lastRenderedFlashcardItemId = null;
    if (els.flashcardEnglishWrap) els.flashcardEnglishWrap.hidden = true;
    if (els.socialNotesShell) {
      els.socialNotesShell.hidden = false;
      const lesson = getActiveLesson();
      const renderFn = isCodingSubject()
        ? renderCodingNotesStep
        : isEconomySubject()
        ? renderEconomyNotesStep
        : isHanjaSubject()
        ? renderHanjaNotesStep
        : isKoreanSubject()
        ? renderKoreanNotesStep
        : isScienceSubject()
        ? renderScienceNotesStep
        : renderSocialNotesStep;
      renderFn({
        container: els.socialNotesShell,
        lesson,
        stepState: getLessonStepState(lesson.id),
        onCompleteStep: (l) => markSocialNotesStepComplete(l),
        onGoNextStep: () => switchMode("list")
      });
    }
    return;
  }
  if (els.flashcardEnglishWrap) els.flashcardEnglishWrap.hidden = false;
  if (els.socialNotesShell) els.socialNotesShell.hidden = true;

  const isImageMode = state.cardStudyMode === "image";
  els.btnCardModeNormal?.classList.toggle("is-active", !isImageMode);
  els.btnCardModeNormal?.setAttribute("aria-pressed", String(!isImageMode));
  els.btnCardModeImage?.classList.toggle("is-active", isImageMode);
  els.btnCardModeImage?.setAttribute("aria-pressed", String(isImageMode));

  const labels = getSubjectLabels();
  els.filterPills.forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.filter === state.filter);
    if (pill.dataset.filter === "expression") {
      pill.textContent = labels.exprLabel;
    } else if (pill.dataset.filter === "word") {
      pill.textContent = labels.wordLabel;
    }
  });

  const cards = getOrderedCards();
  if (cards.length === 0) {
    els.flashcardEmpty.hidden = false;
    els.flashcardStageWrap.hidden = true;
    els.emptyStateTitle.textContent =
      state.filter === "review"
        ? "복습할 카드가 아직 없어요."
        : "선택한 조건에 맞는 카드가 없어요.";
    return;
  }

  els.flashcardEmpty.hidden = true;
  els.flashcardStageWrap.hidden = false;

  if (state.cardIndex >= cards.length) {
    state.cardIndex = cards.length - 1;
  }
  const lesson = getActiveLesson();
  const item = cards[state.cardIndex];
  const typeText = item.type === "expression" ? labels.exprLabel : labels.wordLabel;
  const patternHint = getExpressionPatternHint(item);
  const isMastered = state.masteredSet.has(item.id);
  const isReview = state.reviewSet.has(item.id);

  els.flashcard.classList.toggle("is-flipped", state.isFlipped);
  els.flashcard.classList.toggle("is-image-training", isImageMode);
  els.flashcard.setAttribute("aria-pressed", String(state.isFlipped));

  els.cardTypeFront.textContent = typeText;
  els.cardTypeBack.textContent = typeText;
  if (els.cardSceneFront) {
    els.cardSceneFront.innerHTML = renderSceneSvg(item, lesson);
  }
  if (els.cardSceneBackThumb) {
    els.cardSceneBackThumb.innerHTML = renderSceneSvg(item, lesson, { compact: true });
  }
  if (els.cardSceneBackCue) {
    els.cardSceneBackCue.textContent = item.sceneHint || "";
  }

  renderPatternHintInto(els.cardPatternFront, !isImageMode ? patternHint : null);
  els.cardEnglishFront.textContent = item.en;
  els.cardEnglishFront.hidden = isImageMode;
  if (els.cardIpaFront) {
    const showFrontIpa = Boolean(item.ipa) && !isImageMode;
    els.cardIpaFront.hidden = !showFrontIpa;
    els.cardIpaFront.textContent = item.ipa || "";
  }
  if (els.cardSceneCueFront) {
    els.cardSceneCueFront.hidden = !isImageMode || !item.sceneHint;
    els.cardSceneCueFront.textContent = item.sceneHint || "";
  }
  const frontSpeakSpan = els.btnSpeakFront?.querySelector("span");
  if (frontSpeakSpan) {
    frontSpeakSpan.textContent = isImageMode ? labels.speakHintBtn : labels.speakBtn;
  }
  const cardChanged = item.id !== lastRenderedFlashcardItemId;
  lastRenderedFlashcardItemId = item.id;
  const showCardMic = !isKnowledgeSubject() && supportsSpeechRecognition;
  if (els.btnPracticeSpeakFront) {
    els.btnPracticeSpeakFront.hidden = !showCardMic;
    if (cardChanged || !showCardMic) {
      els.btnPracticeSpeakFront.classList.remove("is-listening");
      const micLabel = els.btnPracticeSpeakFront.querySelector("span:last-child");
      if (micLabel) micLabel.textContent = "따라 말하기";
    }
  }
  if (els.cardSpeechFeedback && (cardChanged || !showCardMic)) {
    els.cardSpeechFeedback.hidden = true;
    els.cardSpeechFeedback.textContent = "";
    els.cardSpeechFeedback.className = "card-speech-feedback";
  }
  if (els.cardHintFront) {
    els.cardHintFront.textContent = isImageMode ? labels.imageFrontHint : labels.normalFrontHint;
  }

  renderPatternHintInto(els.cardPatternBack, patternHint);
  els.cardEnglishBack.textContent = item.en;
  if (els.cardIpaBack) {
    els.cardIpaBack.hidden = !item.ipa;
    els.cardIpaBack.textContent = item.ipa || "";
  }
  els.cardKoreanBack.textContent = item.ko;
  els.cardExampleEn.textContent = item.exampleEn;
  els.cardExampleKo.textContent = item.exampleKo;
  els.cardTip.textContent = `학습 팁: ${item.tip}`;

  if (isMastered) {
    els.cardStatusFront.hidden = false;
    els.cardStatusFront.textContent = "외웠어요";
    els.cardStatusFront.classList.remove("is-review");
  } else if (isReview) {
    els.cardStatusFront.hidden = false;
    els.cardStatusFront.textContent = "복습 필요";
    els.cardStatusFront.classList.add("is-review");
  } else {
    els.cardStatusFront.hidden = true;
  }

  els.cardCounter.textContent = `${state.cardIndex + 1} / ${cards.length}`;
  els.btnPrevCard.disabled = state.cardIndex === 0;
  els.btnNextCard.disabled = state.cardIndex >= cards.length - 1;

  els.btnMarkReview.classList.toggle("is-active", isReview);
  els.btnMarkMastered.classList.toggle("is-active", isMastered);
  if (!isKnowledgeSubject()) {
    prefetchEnglishAudio(item.en);
    if (item.exampleEn) prefetchEnglishAudio(item.exampleEn);
  }
  markFlashcardSeen(lesson, item.id);
}

function getListHearCounts(itemId) {
  if (!state.listHearCounts[itemId] || typeof state.listHearCounts[itemId] !== "object") {
    state.listHearCounts[itemId] = { word: 0, example: 0 };
  }
  return state.listHearCounts[itemId];
}

function isListMasterUnlocked(itemId) {
  const counts = getListHearCounts(itemId);
  return counts.word >= 2 && counts.example >= 2;
}

function createListRow(item, lesson) {
  const row = document.createElement("article");
  row.className = "list-row";
  row.dataset.rowId = item.id;
  if (`row-${item.id}` === state.speakingTargetId) {
    row.classList.add("is-speaking-row");
  }

  const thumb = document.createElement("div");
  thumb.className = "list-scene-thumb";
  thumb.innerHTML = renderSceneSvg(item, lesson || getActiveLesson(), { compact: true });

  const main = document.createElement("div");
  main.className = "list-row-main";

  const patternHint = getExpressionPatternHint(item);
  if (patternHint) {
    const patternRow = document.createElement("div");
    patternRow.className = "list-pattern-hint";
    renderPatternHintInto(patternRow, patternHint);
    main.append(patternRow);
  }

  const top = document.createElement("div");
  top.className = "list-row-top";

  const en = document.createElement("span");
  en.className = "list-en";
  en.textContent = item.en;

  top.append(en);
  if (item.ipa) {
    const ipa = document.createElement("span");
    ipa.className = "list-ipa";
    ipa.textContent = item.ipa;
    top.append(ipa);
  }

  const ko = document.createElement("span");
  ko.className = "list-ko";
  ko.textContent = item.ko;

  top.append(ko);

  const counts = getListHearCounts(item.id);

  const exWrap = document.createElement("div");
  exWrap.className = "list-example-wrap";

  const exEn = document.createElement("span");
  exEn.className = "list-example-en";
  exEn.textContent = item.exampleEn;

  const exKo = document.createElement("span");
  exKo.textContent = item.exampleKo;

  const exSpeakBtn = document.createElement("button");
  exSpeakBtn.type = "button";
  exSpeakBtn.className = "mini-speak-btn";
  exSpeakBtn.dataset.speakId = `ex-${item.id}`;

  const updateAudioButtonsAndMaster = () => {
    const isMastered = state.masteredSet.has(item.id);
    const unlocked = isListMasterUnlocked(item.id);
    exSpeakBtn.textContent =
      counts.example >= 2
        ? "예문 듣기 ✓"
        : counts.example > 0
        ? `예문 듣기 (${counts.example}/2)`
        : "예문 듣기";

    masterBtn.classList.toggle("is-mastered", isMastered);
    if (isMastered) {
      masterBtn.disabled = false;
      masterBtn.classList.remove("is-locked");
      masterBtn.textContent = "외움 ✓";
      masterBtn.title = "누르면 외움 해제";
    } else if (unlocked) {
      masterBtn.disabled = false;
      masterBtn.classList.remove("is-locked");
      masterBtn.textContent = "외웠어요";
      masterBtn.title = "외운 카드로 표시";
    } else {
      masterBtn.disabled = true;
      masterBtn.classList.add("is-locked");
      masterBtn.textContent = `외웠어요 (${Math.min(2, counts.word)}/2 · 예문 ${Math.min(2, counts.example)}/2)`;
      masterBtn.title = "단어 발음 2번 + 예문 듣기 2번을 눌러야 활성화돼요";
    }
  };

  exSpeakBtn.addEventListener("click", () => {
    counts.example += 1;
    updateAudioButtonsAndMaster();
    speakSingle(item.exampleEn, `ex-${item.id}`);
  });

  exWrap.append(exEn, exKo, exSpeakBtn);

  const tip = document.createElement("p");
  tip.className = "list-tip-text";
  tip.textContent = item.tip;

  main.append(top, exWrap, tip);

  const actions = document.createElement("div");
  actions.className = "list-row-actions";

  const speakBtn = document.createElement("button");
  speakBtn.type = "button";
  speakBtn.className = "row-speak-btn";
  speakBtn.dataset.speakId = `row-${item.id}`;
  speakBtn.setAttribute("aria-label", `${item.en} 발음 듣기`);
  speakBtn.innerHTML =
    '<svg class="speaker-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5zm4.5 2.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  speakBtn.addEventListener("click", () => {
    counts.word += 1;
    updateAudioButtonsAndMaster();
    speakSingle(item.en, `row-${item.id}`);
    markListItemHeard(lesson || getActiveLesson(), item.id);
  });

  const masterBtn = document.createElement("button");
  masterBtn.type = "button";
  masterBtn.className = "row-master-btn";
  masterBtn.addEventListener("click", () => {
    toggleMasteredFromList(item.id);
  });

  updateAudioButtonsAndMaster();

  actions.append(speakBtn, masterBtn);
  row.append(thumb, main, actions);
  return row;
}

function updateListStepUI() {
  const lesson = getActiveLesson();
  const steps = getLessonStepState(lesson.id);
  const labels = getSubjectLabels();
  const heardCount = Math.min(lesson.items.length, steps.heardItemIds.length);
  if (els.listStepStatus) {
    els.listStepStatus.textContent = steps.listDone
      ? `✓ ${labels.listTab} 완료 (${lesson.items.length}/${lesson.items.length})`
      : `듣기 진행: ${heardCount} / ${lesson.items.length}`;
  }
  if (els.btnCompleteList) {
    els.btnCompleteList.disabled = steps.listDone;
    els.btnCompleteList.textContent = steps.listDone
      ? `${labels.listTab} 완료 ✓`
      : "모두 들었어요 (완료 체크)";
    els.btnCompleteList.classList.toggle("is-done", steps.listDone);
  }
}

function renderListPanel() {
  if (isNativeStudySubject()) {
    if (els.listEnglishWrap) els.listEnglishWrap.hidden = true;
    if (els.socialActivityShell) {
      els.socialActivityShell.hidden = false;
      const lesson = getActiveLesson();
      const renderFn = isCodingSubject()
        ? renderCodingLabStep
        : isEconomySubject()
        ? renderEconomySimStep
        : isHanjaSubject()
        ? renderHanjaTraceStep
        : isKoreanSubject()
        ? renderKoreanActivityStep
        : isScienceSubject()
        ? renderScienceLabStep
        : renderSocialActivityStep;
      renderFn({
        container: els.socialActivityShell,
        lesson,
        stepState: getLessonStepState(lesson.id),
        onCompleteStep: (l) => {
          markListStepComplete(l);
          renderListPanel();
        },
        onGoNextStep: () => switchMode("sentences")
      });
    }
    return;
  }
  if (els.listEnglishWrap) els.listEnglishWrap.hidden = false;
  if (els.socialActivityShell) els.socialActivityShell.hidden = true;

  const lesson = getActiveLesson();
  const labels = getSubjectLabels();
  const exprItems = lesson.items.filter((item) => item.type === "expression");
  const wordItems = lesson.items.filter((item) => item.type === "word");

  if (els.listExprHeading) {
    els.listExprHeading.textContent = `${labels.exprLabel} (${exprItems.length})`;
  }
  if (els.listWordHeading) {
    els.listWordHeading.textContent = `${labels.wordLabel} (${wordItems.length})`;
  }

  els.listExpressions.innerHTML = "";
  els.listWords.innerHTML = "";

  exprItems.forEach((item) => els.listExpressions.append(createListRow(item, lesson)));
  wordItems.forEach((item) => els.listWords.append(createListRow(item, lesson)));

  updateListStepUI();
  updateAutoplayUI();
}

function renderHomeworkChecklistBoard() {
  const lesson = getActiveLesson();
  const isChecked = isHomeworkChecked(lesson.id);
  const quizRecord = state.quizResults[lesson.id];
  const labels = getSubjectLabels();

  if (els.checklistBoardHeading) {
    els.checklistBoardHeading.textContent = `${labels.unitPrefix(lesson)} 숙제 확인`;
  }
  if (els.checklistBoardSummary) {
    els.checklistBoardSummary.textContent = isChecked ? "완료 ✓" : "미완료";
  }

  els.homeworkChecklistBoard.innerHTML = "";

  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "checklist-chip";
  chip.classList.toggle("is-checked", isChecked);
  chip.setAttribute("aria-pressed", String(isChecked));
  chip.dataset.checklistLessonId = lesson.id;

  const box = document.createElement("span");
  box.className = "checklist-chip-box";
  box.setAttribute("aria-hidden", "true");
  box.textContent = "✓";

  const textWrap = document.createElement("span");
  textWrap.className = "checklist-chip-text";

  const num = document.createElement("span");
  num.className = "checklist-chip-num";
  num.textContent = `${lesson.number}단원`;

  const title = document.createElement("span");
  title.className = "checklist-chip-title";
  title.textContent = lesson.titleKo;

  const scoreLine = document.createElement("span");
  scoreLine.className = "checklist-chip-score";
  if (quizRecord && quizRecord.inProgress) {
    scoreLine.textContent = `풀이 중 ${quizRecord.lastScore}/${quizRecord.total}`;
  } else if (quizRecord) {
    scoreLine.textContent =
      quizRecord.bestScore > quizRecord.lastScore
        ? `최근 ${quizRecord.lastScore}/${quizRecord.total} (최고 ${quizRecord.bestScore}/${quizRecord.total})`
        : `맞힌 수 ${quizRecord.lastScore}/${quizRecord.total}`;
  } else {
    scoreLine.textContent = "숙제 10문제 미응시";
  }

  textWrap.append(num, title, scoreLine);
  chip.append(box, textWrap);
  chip.addEventListener("click", () => toggleHomeworkCheck(lesson.id, "체크표 직접 체크"));
  els.homeworkChecklistBoard.append(chip);
}

// Quiz Builder & Renderer
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildSocialQuestionsForLessons(
  lessons,
  { totalCount = 10, oxCount = 3, sourceCount = 3, spellCount = 2, prevExamIds = new Set() } = {}
) {
  const allItems = lessons.flatMap((l) => l.items);
  const oxPool = [];
  const sourcePool = [];
  const wordPool = [];
  const conceptPool = [];

  lessons.forEach((lesson) => {
    const pack = isCodingSubject()
      ? getCodingStudyPack(lesson.id)
      : isEconomySubject()
      ? getEconomyStudyPack(lesson.id)
      : isHanjaSubject()
      ? getHanjaStudyPack(lesson.id)
      : isKoreanSubject()
      ? getKoreanStudyPack(lesson.id)
      : isScienceSubject()
      ? getScienceStudyPack(lesson.id)
      : getSocialStudyPack(lesson.id);
    if (pack) {
      (pack.oxQuestions || []).forEach((ox, idx) => {
        const id = `${lesson.id}-ox-${idx}`;
        oxPool.push({
          lessonId: lesson.id,
          lessonNumber: lesson.number,
          lessonTitleKo: lesson.titleKo,
          mode: "ox-judge",
          oxStatement: ox.statement,
          oxAnswer: ox.answer,
          explain: ox.explain,
          target: {
            id,
            en: ox.statement,
            ko: `정답 ${ox.answer} · ${ox.explain}`
          },
          options: [
            { id: "O", label: "⭕ O (맞아요)" },
            { id: "X", label: "❌ X (틀려요)" }
          ]
        });
      });

      (pack.sourceQuestions || []).forEach((src, idx) => {
        const id = `${lesson.id}-src-${idx}`;
        sourcePool.push({
          lessonId: lesson.id,
          lessonNumber: lesson.number,
          lessonTitleKo: lesson.titleKo,
          mode: "source-mc",
          sourceTag: src.sourceTag,
          sourceBox: src.sourceBox,
          questionText: src.question,
          explain: src.explain,
          target: {
            id,
            en: src.question,
            ko: src.answer
          },
          options: shuffleArray(src.options).map((opt, optIdx) => ({
            id: opt === src.answer ? id : `${id}-opt-${optIdx}`,
            label: opt
          }))
        });
      });
    }

    lesson.items.forEach((item) => {
      const entry = {
        lessonId: lesson.id,
        lessonNumber: lesson.number,
        lessonTitleKo: lesson.titleKo,
        item
      };
      if (item.type === "word" && !/\s/.test(item.en.trim()) && item.en.trim().length <= 7) {
        wordPool.push(entry);
      }
      conceptPool.push(entry);
    });
  });

  const pickDistributed = (pool, count, idGetter) => {
    const fresh = shuffleArray(pool.filter((x) => !prevExamIds.has(idGetter(x))));
    const stale = shuffleArray(pool.filter((x) => prevExamIds.has(idGetter(x))));
    const ordered = [...fresh, ...stale];
    const picked = [];
    const usedIds = new Set();
    // Round-robin across lessons for balanced coverage
    const byLesson = new Map();
    lessons.forEach((l) => byLesson.set(l.id, []));
    ordered.forEach((entry) => {
      const bucket = byLesson.get(entry.lessonId);
      if (bucket) bucket.push(entry);
    });
    const lessonOrder = shuffleArray(lessons.map((l) => l.id));
    let progress = true;
    while (picked.length < count && progress) {
      progress = false;
      for (const lid of lessonOrder) {
        if (picked.length >= count) break;
        const bucket = byLesson.get(lid);
        while (bucket && bucket.length > 0) {
          const cand = bucket.shift();
          const cid = idGetter(cand);
          if (!usedIds.has(cid)) {
            usedIds.add(cid);
            picked.push(cand);
            progress = true;
            break;
          }
        }
      }
    }
    return picked;
  };

  const chosenOx = pickDistributed(oxPool, oxCount, (x) => x.target.id);
  const chosenSource = pickDistributed(sourcePool, sourceCount, (x) => x.target.id);
  const chosenSpellEntries = pickDistributed(wordPool, spellCount, (x) => x.item.id);
  const usedItemIds = new Set(chosenSpellEntries.map((e) => e.item.id));

  const chosenSpell = chosenSpellEntries.map((entry) => {
    const trimmed = entry.item.en.trim();
    return {
      lessonId: entry.lessonId,
      lessonNumber: entry.lessonNumber,
      lessonTitleKo: entry.lessonTitleKo,
      target: entry.item,
      mode: "spell-type",
      firstLetterHint: getKoreanChosung(trimmed),
      options: []
    };
  });

  const remainingNeeded = Math.max(0, totalCount - (chosenOx.length + chosenSource.length + chosenSpell.length));
  const availConcepts = conceptPool.filter((e) => !usedItemIds.has(e.item.id));
  const chosenConceptEntries = pickDistributed(availConcepts, remainingNeeded, (x) => x.item.id);

  const chosenConcepts = chosenConceptEntries.map((entry, idx) => {
    const mode = idx % 2 === 0 ? "ko-to-en" : "en-to-ko";
    const options = buildUniqueMcOptions(entry.item, allItems, mode);
    return {
      lessonId: entry.lessonId,
      lessonNumber: entry.lessonNumber,
      lessonTitleKo: entry.lessonTitleKo,
      target: entry.item,
      mode,
      options
    };
  });

  return shuffleArray([...chosenOx, ...chosenSource, ...chosenSpell, ...chosenConcepts]);
}

function normalizeOptionKey(text) {
  return String(text || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function buildUniqueMcOptions(target, allCandidates, mode) {
  const pickLabel = (item) =>
    mode === "ko-to-en" || mode === "image-to-en" ? item.en : item.ko;

  const seenLabels = new Set([normalizeOptionKey(pickLabel(target))]);
  const seenEn = new Set([normalizeOptionKey(target.en)]);
  const seenKo = new Set([normalizeOptionKey(target.ko)]);

  const sameType = shuffleArray(
    allCandidates.filter((c) => c && c.id !== target.id && c.type === target.type)
  );
  const otherType = shuffleArray(
    allCandidates.filter((c) => c && c.id !== target.id && c.type !== target.type)
  );

  const distractors = [];
  for (const cand of [...sameType, ...otherType]) {
    if (distractors.length >= 3) break;
    const labelKey = normalizeOptionKey(pickLabel(cand));
    const enKey = normalizeOptionKey(cand.en);
    const koKey = normalizeOptionKey(cand.ko);
    if (!labelKey || seenLabels.has(labelKey) || seenEn.has(enKey) || seenKo.has(koKey)) {
      continue;
    }
    seenLabels.add(labelKey);
    seenEn.add(enKey);
    seenKo.add(koKey);
    distractors.push(cand);
  }

  return shuffleArray([target, ...distractors]).map((opt) => ({
    id: opt.id,
    label: pickLabel(opt)
  }));
}

function cloneQuestionForRetry(q) {
  const cloned = { ...q };
  if (Array.isArray(q.options) && q.options.length > 1) {
    cloned.options = shuffleArray(q.options);
  }
  if (q.mode === "sentence-order" && Array.isArray(q.targetWords)) {
    let reshuffled = shuffleArray(q.targetWords);
    if (q.targetWords.length >= 2 && reshuffled.join(" ") === q.targetWords.join(" ")) {
      reshuffled = [...q.targetWords.slice(1), q.targetWords[0]];
    }
    cloned.shuffledWords = reshuffled;
  }
  return cloned;
}

function resetSessionAnswerUi(session) {
  session.selectedOptionId = null;
  session.pendingOptionId = null;
  session.pendingOptionLabel = "";
  session.submittedAnswer = "";
  session.isCurrentCorrect = false;
  session.orderPickedIndices = [];
  if ("speechState" in session) {
    session.speechState = null;
  }
}

function createRetryWrongBanner({ round = 1, cleared = 0, total = 0, desc = "" } = {}) {
  const banner = document.createElement("div");
  banner.className = "retry-wrong-banner";

  const head = document.createElement("div");
  head.className = "retry-wrong-banner-head";

  const badge = document.createElement("span");
  badge.className = "retry-wrong-badge";
  badge.textContent = `🔁 오답 다시 풀기 · ${round}라운드`;

  const progress = document.createElement("span");
  progress.className = "retry-wrong-progress";
  progress.textContent = `오답 정복 ${cleared} / ${total}`;

  head.append(badge, progress);

  const text = document.createElement("p");
  text.className = "retry-wrong-desc";
  text.textContent = desc;

  banner.append(head, text);
  return banner;
}

function buildQuizForLesson(lesson) {
  if (isNativeStudySubject()) {
    const questions = buildSocialQuestionsForLessons([lesson], {
      totalCount: QUIZ_QUESTION_COUNT,
      oxCount: 3,
      sourceCount: 3,
      spellCount: 2
    });
    return {
      lessonId: lesson.id,
      questions,
      index: 0,
      score: 0,
      selectedOptionId: null,
      submittedAnswer: "",
      isCurrentCorrect: false,
      orderPickedIndices: [],
      spokenQuestionIndex: -1,
      finished: false,
      finalized: false,
      rewardSummary: null,
      wrongQueue: [],
      retryPhase: false,
      retryQuestions: [],
      retryIndex: 0,
      retryRound: 1,
      retryMissedNext: [],
      retryTotalCount: 0,
      retryClearedCount: 0,
      pendingPassMeta: null
    };
  }

  const selected = shuffleArray(lesson.items).slice(0, QUIZ_QUESTION_COUNT);

  const knowledgeMode = isKnowledgeSubject();
  const spellIndices = new Set();
  const singleWordIdx = [];
  const otherWordIdx = [];
  selected.forEach((item, idx) => {
    if (item.type === "word") {
      const trimmed = item.en.trim();
      const isCleanSingle = knowledgeMode
        ? !/\s/.test(trimmed) && trimmed.length <= 6
        : /^[a-zA-Z]+$/.test(trimmed);
      if (isCleanSingle) {
        singleWordIdx.push(idx);
      } else {
        otherWordIdx.push(idx);
      }
    }
  });
  shuffleArray(singleWordIdx)
    .concat(shuffleArray(otherWordIdx))
    .slice(0, 2)
    .forEach((idx) => spellIndices.add(idx));

  const orderIndices = new Set();
  const exprIdx = [];
  selected.forEach((item, idx) => {
    if (
      !spellIndices.has(idx) &&
      item.type === "expression" &&
      item.en.trim().split(/\s+/).length >= 3
    ) {
      exprIdx.push(idx);
    }
  });
  shuffleArray(exprIdx)
    .slice(0, 2)
    .forEach((idx) => orderIndices.add(idx));

  const speakIndices = new Set();
  if (!knowledgeMode && supportsSpeechRecognition) {
    const remainingWordIdx = [];
    const remainingExprIdx = [];
    selected.forEach((item, idx) => {
      if (spellIndices.has(idx) || orderIndices.has(idx)) return;
      if (item.type === "expression") {
        remainingExprIdx.push(idx);
      } else {
        remainingWordIdx.push(idx);
      }
    });
    const pickedSpeak = [
      ...shuffleArray(remainingWordIdx).slice(0, 1),
      ...shuffleArray(remainingExprIdx).slice(0, 1)
    ];
    if (pickedSpeak.length < 2) {
      const extras = shuffleArray([...remainingWordIdx, ...remainingExprIdx]).filter(
        (idx) => !pickedSpeak.includes(idx)
      );
      pickedSpeak.push(...extras.slice(0, 2 - pickedSpeak.length));
    }
    pickedSpeak.forEach((idx) => speakIndices.add(idx));
  }

  const mcModes = ["en-to-ko", "ko-to-en", "listen-to-ko", "image-to-en"];
  let mcCursor = 0;

  const built = selected.map((target, idx) => {
    if (spellIndices.has(idx)) {
      const trimmed = target.en.trim();
      return {
        target,
        mode: "spell-type",
        firstLetterHint: knowledgeMode ? getKoreanChosung(trimmed) : trimmed.charAt(0),
        options: []
      };
    }

    if (orderIndices.has(idx)) {
      const words = target.en.trim().split(/\s+/);
      let shuffledWords = shuffleArray(words);
      if (words.length >= 2 && shuffledWords.join(" ") === words.join(" ")) {
        shuffledWords = [...words.slice(1), words[0]];
      }
      return {
        target,
        mode: "sentence-order",
        targetWords: words,
        shuffledWords,
        options: []
      };
    }

    if (speakIndices.has(idx)) {
      return {
        target,
        mode: "speak-check",
        options: []
      };
    }

    const mode = mcModes[mcCursor % mcModes.length];
    mcCursor += 1;
    const options = buildUniqueMcOptions(target, lesson.items, mode);

    return {
      target,
      mode,
      options
    };
  });

  const questions = shuffleArray(built);

  return {
    lessonId: lesson.id,
    questions,
    index: 0,
    score: 0,
    selectedOptionId: null,
    submittedAnswer: "",
    isCurrentCorrect: false,
    orderPickedIndices: [],
    spokenQuestionIndex: -1,
    finished: false,
    finalized: false,
    rewardSummary: null,
    wrongQueue: [],
    retryPhase: false,
    retryQuestions: [],
    retryIndex: 0,
    retryRound: 1,
    retryMissedNext: [],
    retryTotalCount: 0,
    retryClearedCount: 0,
    pendingPassMeta: null
  };
}

// Sentence Block Ordering Mode
function tokenizeSentenceForBlocks(rawEn) {
  const trimmed = String(rawEn || "").trim();
  const punctMatch = trimmed.match(/([.!?])$/);
  const endingPunct = punctMatch ? punctMatch[1] : ".";
  const body = punctMatch ? trimmed.slice(0, -1).trim() : trimmed;
  const targetWords = body.split(/\s+/).filter(Boolean);
  return { targetWords, endingPunct };
}

function createShuffledWordBlocks(targetWords) {
  const ordered = targetWords.map((text, idx) => ({ id: idx, text }));
  if (ordered.length <= 1) return ordered;
  if (ordered.length === 2) {
    return [ordered[1], ordered[0]];
  }
  let shuffled = shuffleArray(ordered);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const sameOrder = shuffled.every((b, idx) => b.text === targetWords[idx]);
    if (!sameOrder) break;
    shuffled = shuffleArray(ordered);
  }
  return shuffled;
}

function buildSentenceSessionForLesson(lesson) {
  const exprPuzzles = lesson.items
    .filter((item) => item.type === "expression")
    .map((item) => {
      const { targetWords, endingPunct } = tokenizeSentenceForBlocks(item.en);
      return {
        sourceId: item.id,
        item,
        badge: "핵심 표현",
        en: item.en,
        ko: item.ko,
        tip: item.tip,
        targetWords,
        endingPunct,
        bankBlocks: createShuffledWordBlocks(targetWords),
        placedIds: [],
        status: "idle", // "idle" | "wrong" | "solved"
        hadMistake: false
      };
    });

  const shortWordExamples = lesson.items
    .filter(
      (item) =>
        item.type === "word" &&
        item.exampleEn &&
        !/[.!?].+[.!?]/.test(item.exampleEn) &&
        item.exampleEn.trim().split(/\s+/).length >= 3 &&
        item.exampleEn.trim().split(/\s+/).length <= 7
    )
    .slice(0, 2)
    .map((item) => {
      const { targetWords, endingPunct } = tokenizeSentenceForBlocks(item.exampleEn);
      return {
        sourceId: item.id,
        item,
        badge: "단원 예문",
        en: item.exampleEn,
        ko: item.exampleKo,
        tip: `"${item.en}"(${item.ko}) 단어가 들어간 문장이에요. 영어 어순을 소리 내어 읽어 보세요!`,
        targetWords,
        endingPunct,
        bankBlocks: createShuffledWordBlocks(targetWords),
        placedIds: [],
        status: "idle",
        hadMistake: false
      };
    });

  return {
    lessonId: lesson.id,
    puzzles: [...exprPuzzles, ...shortWordExamples],
    index: 0,
    solvedCount: 0,
    firstTryCount: 0,
    finished: false
  };
}

function renderSentencesPanel() {
  if (!els.sentencesBox) return;
  const lesson = getActiveLesson();
  if (isNativeStudySubject()) {
    const renderFn = isCodingSubject()
      ? renderCodingOxStep
      : isEconomySubject()
      ? renderEconomyOxStep
      : isHanjaSubject()
      ? renderHanjaOxStep
      : isKoreanSubject()
      ? renderKoreanOxStep
      : isScienceSubject()
      ? renderScienceSortOxStep
      : renderSocialOxStep;
    renderFn({
      container: els.sentencesBox,
      lesson,
      stepState: getLessonStepState(lesson.id),
      onCompleteStep: (l) => {
        markSentencesStepComplete(l);
        renderSentencesPanel();
      },
      onGoNextStep: () => switchMode("grammar")
    });
    return;
  }
  if (!state.sentences || state.sentences.lessonId !== lesson.id) {
    state.sentences = buildSentenceSessionForLesson(lesson);
  }

  const session = state.sentences;
  els.sentencesBox.innerHTML = "";

  if (!session.puzzles.length) return;

  if (session.finished) {
    markSentencesStepComplete(lesson);
    const result = document.createElement("div");
    result.className = "quiz-result";

    const badge = document.createElement("span");
    badge.className = "exam-grade-badge is-pass";
    badge.textContent = "문장 블록 놀이 완료! 어순 감각 쑥쑥";
    result.append(badge);

    const title = document.createElement("h3");
    title.className = "quiz-result-title";
    title.textContent = `Lesson ${lesson.number} 문장 ${session.puzzles.length}개를 모두 완성했어요!`;

    const desc = document.createElement("p");
    desc.className = "quiz-result-desc";
    desc.textContent = `한 번에 맞힌 문장: ${session.firstTryCount} / ${session.puzzles.length} · 문장 순서를 입으로 소리 내어 읽으면 자연스럽게 문법 감각이 쌓여요.`;

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "quiz-retry-btn";
    retryBtn.textContent = "다시 섞어서 연습하기";
    retryBtn.addEventListener("click", () => {
      state.sentences = buildSentenceSessionForLesson(lesson);
      renderSentencesPanel();
    });

    result.append(title, desc, retryBtn);
    els.sentencesBox.append(result);
    return;
  }

  const puzzle = session.puzzles[session.index];
  const blockById = new Map(puzzle.bankBlocks.map((b) => [b.id, b]));
  const isSolved = puzzle.status === "solved";

  const header = document.createElement("div");
  header.className = "quiz-header";

  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `문장 ${session.index + 1} / ${session.puzzles.length}`;

  const scorePill = document.createElement("span");
  scorePill.className = "quiz-score-pill";
  scorePill.textContent = `완성한 문장: ${session.solvedCount} / ${session.puzzles.length}`;

  header.append(prog, scorePill);

  const promptCard = document.createElement("div");
  promptCard.className = "sentence-prompt-card";

  const badgeRow = document.createElement("div");
  badgeRow.className = "sentence-badge-row";

  const sourcePill = document.createElement("span");
  sourcePill.className = "sentence-source-pill";
  sourcePill.textContent = puzzle.badge;

  badgeRow.append(sourcePill);

  const thumb = document.createElement("div");
  thumb.className = "sentence-scene-thumb";
  thumb.innerHTML = renderSceneSvg(puzzle.item, lesson, { compact: true });

  const koEl = document.createElement("p");
  koEl.className = "sentence-prompt-ko";
  koEl.textContent = puzzle.ko;

  const promptActions = document.createElement("div");
  promptActions.className = "sentence-prompt-actions";

  const listenBtn = document.createElement("button");
  listenBtn.type = "button";
  listenBtn.className = "mini-speak-btn";
  listenBtn.dataset.speakId = "sentence-prompt";
  listenBtn.textContent = "발음 힌트 듣기";
  listenBtn.addEventListener("click", () => {
    speakSingle(puzzle.en, "sentence-prompt");
  });

  promptActions.append(listenBtn);
  promptCard.append(badgeRow, thumb, koEl, promptActions);

  const tray = document.createElement("div");
  tray.className = "sentence-answer-tray";
  tray.setAttribute("aria-label", "내가 만든 문장");
  if (puzzle.placedIds.length > 0) tray.classList.add("has-words");
  if (puzzle.status === "solved") tray.classList.add("is-correct");
  if (puzzle.status === "wrong") tray.classList.add("is-wrong");

  if (puzzle.placedIds.length === 0) {
    const placeholder = document.createElement("p");
    placeholder.className = "sentence-tray-placeholder";
    placeholder.textContent = "아래 단어 블록을 순서대로 눌러 문장을 완성해 보세요";
    tray.append(placeholder);
  } else {
    puzzle.placedIds.forEach((id, pos) => {
      const blk = blockById.get(id);
      if (!blk) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-block-btn is-placed";
      btn.textContent = blk.text;
      btn.disabled = isSolved;
      btn.addEventListener("click", () => {
        if (isSolved) return;
        puzzle.placedIds.splice(pos, 1);
        puzzle.status = "idle";
        renderSentencesPanel();
      });
      tray.append(btn);
    });
  }

  const punctEl = document.createElement("span");
  punctEl.className = "sentence-ending-punct";
  punctEl.setAttribute("aria-hidden", "true");
  punctEl.textContent = puzzle.endingPunct;
  tray.append(punctEl);

  const bank = document.createElement("div");
  bank.className = "sentence-word-bank";
  bank.setAttribute("aria-label", "단어 블록 보기");

  const usedSet = new Set(puzzle.placedIds);
  puzzle.bankBlocks.forEach((blk) => {
    const isUsed = usedSet.has(blk.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "word-block-btn";
    if (isUsed) btn.classList.add("is-used");
    btn.textContent = blk.text;
    btn.disabled = isUsed || isSolved;
    btn.addEventListener("click", () => {
      if (isUsed || isSolved) return;
      puzzle.placedIds.push(blk.id);
      if (puzzle.status === "wrong") {
        puzzle.status = "idle";
      }
      renderSentencesPanel();
    });
    bank.append(btn);
  });

  const actionRow = document.createElement("div");
  actionRow.className = "sentence-action-row";

  const leftBtns = document.createElement("div");
  leftBtns.className = "sentence-action-left";

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "sentence-secondary-btn";
  clearBtn.textContent = "지우기";
  clearBtn.disabled = isSolved || puzzle.placedIds.length === 0;
  clearBtn.addEventListener("click", () => {
    puzzle.placedIds = [];
    puzzle.status = "idle";
    renderSentencesPanel();
  });

  const hintBtn = document.createElement("button");
  hintBtn.type = "button";
  hintBtn.className = "sentence-secondary-btn";
  hintBtn.textContent = "한 칸 힌트";
  hintBtn.disabled = isSolved;
  hintBtn.addEventListener("click", () => {
    let validLen = 0;
    while (
      validLen < puzzle.placedIds.length &&
      blockById.get(puzzle.placedIds[validLen])?.text === puzzle.targetWords[validLen]
    ) {
      validLen += 1;
    }
    const nextPrefix = puzzle.placedIds.slice(0, validLen);
    if (validLen < puzzle.targetWords.length) {
      const nextWord = puzzle.targetWords[validLen];
      const prefixSet = new Set(nextPrefix);
      const nextBlk = puzzle.bankBlocks.find(
        (b) => b.text === nextWord && !prefixSet.has(b.id)
      );
      if (nextBlk) {
        nextPrefix.push(nextBlk.id);
      }
    }
    puzzle.placedIds = nextPrefix;
    puzzle.status = "idle";
    puzzle.hadMistake = true;
    renderSentencesPanel();
  });

  leftBtns.append(clearBtn, hintBtn);

  const rightBtns = document.createElement("div");
  rightBtns.className = "sentence-action-right";

  if (!isSolved) {
    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "sentence-primary-btn";
    checkBtn.textContent = "정답 확인";
    checkBtn.disabled = puzzle.placedIds.length !== puzzle.targetWords.length;
    checkBtn.addEventListener("click", () => {
      const assembled = puzzle.placedIds
        .map((id) => blockById.get(id)?.text || "")
        .join(" ");
      if (assembled === puzzle.targetWords.join(" ")) {
        puzzle.status = "solved";
        session.solvedCount += 1;
        if (!puzzle.hadMistake) {
          session.firstTryCount += 1;
        }
        speakSingle(puzzle.en, "sentence-prompt");
      } else {
        puzzle.status = "wrong";
        puzzle.hadMistake = true;
      }
      renderSentencesPanel();
    });
    rightBtns.append(checkBtn);
  }

  actionRow.append(leftBtns, rightBtns);
  els.sentencesBox.append(header, promptCard, tray, bank, actionRow);

  if (puzzle.status === "wrong") {
    const feedback = document.createElement("div");
    feedback.className = "quiz-feedback is-wrong";

    const msg = document.createElement("span");
    msg.textContent = "조금 달라요! 놓인 블록을 눌러 빼거나 '한 칸 힌트'를 눌러 다시 맞춰 보세요.";

    const revealBtn = document.createElement("button");
    revealBtn.type = "button";
    revealBtn.className = "quiz-next-btn";
    revealBtn.textContent = "정답 순서 채우기";
    revealBtn.addEventListener("click", () => {
      const used = new Set();
      puzzle.placedIds = puzzle.targetWords
        .map((word) => {
          const blk = puzzle.bankBlocks.find((b) => b.text === word && !used.has(b.id));
          if (blk) used.add(blk.id);
          return blk ? blk.id : null;
        })
        .filter((id) => id !== null);
      puzzle.status = "solved";
      session.solvedCount += 1;
      speakSingle(puzzle.en, "sentence-prompt");
      renderSentencesPanel();
    });

    feedback.append(msg, revealBtn);
    els.sentencesBox.append(feedback);
  } else if (puzzle.status === "solved") {
    const feedback = document.createElement("div");
    feedback.className = "quiz-feedback is-correct";

    const msg = document.createElement("span");
    msg.textContent = `완벽해요! "${puzzle.en}" (${puzzle.ko})`;

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent =
      session.index < session.puzzles.length - 1 ? "다음 문장" : "결과 보기";
    nextBtn.addEventListener("click", () => {
      if (session.index < session.puzzles.length - 1) {
        session.index += 1;
      } else {
        session.finished = true;
      }
      renderSentencesPanel();
    });

    feedback.append(msg, nextBtn);

    const tipBox = document.createElement("p");
    tipBox.className = "sentence-tip-box";
    tipBox.textContent = `어순 포인트: ${puzzle.tip}`;

    els.sentencesBox.append(feedback, tipBox);
  }
}

// Grammar Fill-in-the-Blank Quiz Builder & Renderer
function buildGrammarQuizForLesson(lesson) {
  const pack = getGrammarPack(state.activeStudentId, lesson.id);
  const rawQuestions = pack ? pack.questions : [];
  const questions = rawQuestions.map((q) => ({
    ...q,
    shuffledOptions: shuffleArray(q.options)
  }));
  return {
    lessonId: lesson.id,
    pointTitle: pack ? pack.pointTitle : "기초 문법 연습",
    oneLineTip: pack ? pack.oneLineTip : "",
    questions,
    index: 0,
    score: 0,
    selectedOption: null,
    finished: false,
    finalized: false
  };
}

function renderGrammarPanel() {
  if (!els.grammarShell) return;
  const lesson = getActiveLesson();
  if (isNativeStudySubject()) {
    const grammarResultId = `grammar-${lesson.id}`;
    const renderFn = isCodingSubject()
      ? renderCodingLogicStep
      : isEconomySubject()
      ? renderEconomyCaseStep
      : isHanjaSubject()
      ? renderHanjaContextStep
      : isKoreanSubject()
      ? renderKoreanReadingStep
      : isScienceSubject()
      ? renderScienceInquiryStep
      : renderSocialSourceStep;
    renderFn({
      container: els.grammarShell,
      lesson,
      stepState: getLessonStepState(lesson.id),
      syncedRecord: state.quizResults[grammarResultId],
      formatShortTime,
      onRecordProgress: ({ score, total, answeredCount, isLast, firstFinalize }) => {
        const prev = state.quizResults[grammarResultId];
        const prevBest = prev ? prev.bestScore : 0;
        const prevAttempts = prev ? prev.attempts : 0;
        const nowIso = new Date().toISOString();
        const patch = {};
        if (!isLast) {
          const nextRecord = {
            lastScore: score,
            total,
            bestScore: Math.max(prevBest, score),
            attempts: prevAttempts,
            inProgress: true,
            answered: answeredCount,
            updatedAt: nowIso
          };
          state.quizResults[grammarResultId] = nextRecord;
          patch[`quizResults/${grammarResultId}`] = nextRecord;
        } else if (firstFinalize) {
          const nextRecord = {
            lastScore: score,
            total,
            bestScore: Math.max(prevBest, score),
            attempts: prevAttempts + 1,
            inProgress: false,
            answered: total,
            updatedAt: nowIso
          };
          state.quizResults[grammarResultId] = nextRecord;
          patch[`quizResults/${grammarResultId}`] = nextRecord;
        }
        saveState();
        sendFirebasePatch(patch);
      },
      onCompleteStep: (l) => {
        markGrammarStepComplete(l);
      },
      onGoNextStep: () => switchMode("quiz")
    });
    return;
  }
  if (!state.grammar || state.grammar.lessonId !== lesson.id) {
    state.grammar = buildGrammarQuizForLesson(lesson);
  }

  const grammar = state.grammar;
  const grammarResultId = `grammar-${lesson.id}`;
  els.grammarShell.innerHTML = "";

  const tipCard = document.createElement("div");
  tipCard.className = "grammar-tip-card";

  const tipKicker = document.createElement("p");
  tipKicker.className = "grammar-tip-kicker";
  const labels = getSubjectLabels();
  tipKicker.textContent = `${labels.unitPrefix(lesson)} ${labels.grammarKickerSuffix}`;

  const tipTitle = document.createElement("h3");
  tipTitle.className = "grammar-tip-title";
  tipTitle.textContent = grammar.pointTitle;

  const tipDesc = document.createElement("p");
  tipDesc.className = "grammar-tip-desc";
  tipDesc.textContent = grammar.oneLineTip;

  tipCard.append(tipKicker, tipTitle, tipDesc);
  els.grammarShell.append(tipCard);

  const syncedRecord = state.quizResults[grammarResultId];
  if (syncedRecord) {
    const strip = document.createElement("div");
    strip.className = "quiz-synced-record";
    const summary = document.createElement("span");
    summary.textContent = syncedRecord.inProgress
      ? `문법 기록 · 풀이 중 ${syncedRecord.lastScore}/${syncedRecord.total} (${syncedRecord.answered}문제 진행)`
      : `문법 기록 · 최근 ${syncedRecord.lastScore}/${syncedRecord.total} · 최고 ${syncedRecord.bestScore}/${syncedRecord.total} · ${syncedRecord.attempts}회 완료`;
    strip.append(summary);
    if (syncedRecord.updatedAt) {
      const timeEl = document.createElement("span");
      timeEl.className = "quiz-synced-time";
      timeEl.textContent = formatShortTime(syncedRecord.updatedAt);
      strip.append(timeEl);
    }
    els.grammarShell.append(strip);
  }

  const card = document.createElement("div");
  card.className = "grammar-quiz-card";

  if (!grammar.questions.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "이 단원의 문법 문제가 아직 준비되지 않았어요.";
    card.append(emptyMsg);
    els.grammarShell.append(card);
    return;
  }

  if (grammar.finished) {
    const box = document.createElement("div");
    box.className = "quiz-result";

    const title = document.createElement("h3");
    title.className = "quiz-result-title";
    title.textContent =
      grammar.score >= 4 ? "기초 문법 감각 최고예요!" : "빈칸 연습 잘 마쳤어요!";

    const scoreEl = document.createElement("p");
    scoreEl.className = "quiz-result-score";
    scoreEl.textContent = `${grammar.questions.length}문제 중 ${grammar.score}문제 정답`;

    const desc = document.createElement("p");
    desc.className = "quiz-result-desc";
    desc.textContent =
      grammar.score >= 4
        ? "문장 속 규칙을 정말 잘 찾았어요! 한 번 더 소리 내어 읽어 보면 오래 기억에 남아요."
        : "틀린 문장의 한 줄 설명을 다시 읽어 보고 한 번 더 도전해 볼까요?";

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "quiz-retry-btn";
    retryBtn.textContent = "문법 빈칸 다시 풀기";
    retryBtn.addEventListener("click", () => {
      state.grammar = buildGrammarQuizForLesson(lesson);
      renderGrammarPanel();
    });

    if (requiresSpellingStep()) {
      const btnWrap = document.createElement("div");
      btnWrap.className = "grammar-finish-actions";
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "spell-primary-btn";
      nextBtn.textContent = "다음 단계: 스펠링 암기 →";
      nextBtn.addEventListener("click", () => switchMode("spelling"));
      btnWrap.append(retryBtn, nextBtn);
      box.append(title, scoreEl, desc, btnWrap);
    } else {
      box.append(title, scoreEl, desc, retryBtn);
    }
    card.append(box);
    els.grammarShell.append(card);
    return;
  }

  const q = grammar.questions[grammar.index];
  const answered = grammar.selectedOption !== null;
  const isCorrect = grammar.selectedOption === q.answer;

  const header = document.createElement("div");
  header.className = "quiz-header";

  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = `문법 ${grammar.index + 1} / ${grammar.questions.length}`;

  const scorePill = document.createElement("span");
  scorePill.className = "quiz-score-pill";
  scorePill.textContent = `맞힌 개수: ${grammar.score}`;

  header.append(prog, scorePill);

  const promptCard = document.createElement("div");
  promptCard.className = "quiz-prompt-card";

  const kindLabel = document.createElement("p");
  kindLabel.className = "quiz-kind-label";
  kindLabel.textContent = "빈칸에 알맞은 말을 골라 문장을 완성하세요";

  const sentenceEl = document.createElement("p");
  sentenceEl.className = "grammar-blank-sentence";
  const parts = q.sentence.split("___");
  sentenceEl.append(document.createTextNode(parts[0] || ""));

  const blankSlot = document.createElement("span");
  blankSlot.className = "grammar-blank-slot";
  if (answered) {
    blankSlot.textContent = grammar.selectedOption;
    blankSlot.classList.add(isCorrect ? "is-correct" : "is-wrong");
  } else if (grammar.pendingOption) {
    blankSlot.textContent = grammar.pendingOption;
    blankSlot.classList.add("is-picked");
  } else {
    blankSlot.textContent = "___";
  }
  sentenceEl.append(blankSlot);
  if (parts.length > 1) {
    sentenceEl.append(document.createTextNode(parts.slice(1).join("___")));
  }

  const koHint = document.createElement("p");
  koHint.className = "grammar-ko-hint";
  koHint.textContent = q.ko;

  const speakBtn = document.createElement("button");
  speakBtn.type = "button";
  speakBtn.className = "mini-speak-btn";
  speakBtn.dataset.speakId = "grammar-listen";
  speakBtn.textContent = answered ? "완성 문장 듣기" : "문장 발음 듣기";
  speakBtn.addEventListener("click", () => speakSingle(q.fullSentence, "grammar-listen"));

  promptCard.append(kindLabel, sentenceEl, koHint, speakBtn);

  const optionsGrid = document.createElement("div");
  optionsGrid.className = "grammar-options";

  q.shuffledOptions.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "grammar-option-btn";
    btn.textContent = opt;
    btn.disabled = answered;

    if (answered) {
      if (opt === q.answer) {
        btn.classList.add("is-correct");
      } else if (opt === grammar.selectedOption) {
        btn.classList.add("is-wrong");
      }
    } else if (grammar.pendingOption === opt) {
      btn.classList.add("is-picked");
      btn.setAttribute("aria-pressed", "true");
    }

    btn.addEventListener("click", () => {
      if (grammar.selectedOption !== null) return;
      grammar.pendingOption = opt;
      renderGrammarPanel();
    });

    optionsGrid.append(btn);
  });

  card.append(header, promptCard, optionsGrid);

  if (!answered) {
    const confirmRow = document.createElement("div");
    confirmRow.className = "mc-confirm-row";

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.id = "btn-grammar-confirm";
    confirmBtn.className = "quiz-next-btn mc-confirm-btn";
    confirmBtn.disabled = !grammar.pendingOption;
    confirmBtn.textContent = grammar.pendingOption ? "정답 확인" : "보기를 먼저 골라 주세요";
    confirmBtn.addEventListener("click", () => {
      if (grammar.selectedOption !== null || !grammar.pendingOption) return;
      const picked = grammar.pendingOption;
      grammar.selectedOption = picked;
      grammar.pendingOption = null;
      if (picked === q.answer) {
        grammar.score += 1;
      }

      const answeredCount = grammar.index + 1;
      const total = grammar.questions.length;
      const isLast = answeredCount >= total;
      const prev = state.quizResults[grammarResultId];
      const prevBest = prev ? prev.bestScore : 0;
      const prevAttempts = prev ? prev.attempts : 0;
      const nowIso = new Date().toISOString();
      const patch = {};

      if (!isLast) {
        const nextRecord = {
          lastScore: grammar.score,
          total,
          bestScore: Math.max(prevBest, grammar.score),
          attempts: prevAttempts,
          inProgress: true,
          answered: answeredCount,
          updatedAt: nowIso
        };
        state.quizResults[grammarResultId] = nextRecord;
        patch[`quizResults/${grammarResultId}`] = nextRecord;
      } else if (!grammar.finalized) {
        grammar.finalized = true;
        const nextRecord = {
          lastScore: grammar.score,
          total,
          bestScore: Math.max(prevBest, grammar.score),
          attempts: prevAttempts + 1,
          inProgress: false,
          answered: total,
          updatedAt: nowIso
        };
        state.quizResults[grammarResultId] = nextRecord;
        patch[`quizResults/${grammarResultId}`] = nextRecord;
        markGrammarStepComplete(lesson);
      }

      saveState();
      speakSingle(q.fullSentence, "grammar-listen");
      renderGrammarPanel();
      sendFirebasePatch(patch);
    });

    confirmRow.append(confirmBtn);
    card.append(confirmRow);
  }

  if (answered) {
    const feedback = document.createElement("div");
    feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

    const msgWrap = document.createElement("div");
    const msg = document.createElement("span");
    msg.textContent = isCorrect
      ? `정답이에요! (${q.fullSentence})`
      : `정답은 "${q.answer}"예요. (${q.fullSentence})`;

    const explain = document.createElement("p");
    explain.className = "grammar-explain-text";
    explain.textContent = q.explain;

    msgWrap.append(msg, explain);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    nextBtn.textContent =
      grammar.index < grammar.questions.length - 1 ? "다음 문제" : "결과 보기";
    nextBtn.addEventListener("click", () => {
      if (grammar.index < grammar.questions.length - 1) {
        grammar.index += 1;
        grammar.selectedOption = null;
        grammar.pendingOption = null;
      } else {
        grammar.finished = true;
      }
      renderGrammarPanel();
    });

    feedback.append(msgWrap, nextBtn);
    card.append(feedback);
  }

  els.grammarShell.append(card);
}

function createSyncedRecordBanner(lesson) {
  const record = state.quizResults[lesson.id];
  if (!record) return null;

  const strip = document.createElement("div");
  strip.className = "quiz-synced-record";

  const summary = document.createElement("span");
  if (record.inProgress) {
    const bestSuffix =
      record.attempts > 0 ? ` · 이전 최고 ${record.bestScore}/${record.total}` : "";
    summary.textContent = `동기화된 기록 · 풀이 중 ${record.lastScore}/${record.total} (${record.answered}문제 진행)${bestSuffix}`;
  } else {
    summary.textContent = `동기화된 기록 · 최근 ${record.lastScore}/${record.total} · 최고 ${record.bestScore}/${record.total} · ${record.attempts}회 완료`;
  }

  strip.append(summary);

  if (record.updatedAt) {
    const timeEl = document.createElement("span");
    timeEl.className = "quiz-synced-time";
    timeEl.textContent = formatShortTime(record.updatedAt);
    strip.append(timeEl);
  }

  return strip;
}

function renderSpellingPanel() {
  if (!els.spellingShell || !requiresSpellingStep()) return;
  const lesson = getActiveLesson();
  if (!state.spelling || state.spelling.lessonId !== lesson.id) {
    state.spelling = createSpellingSession(lesson);
  }
  renderSpellingTrainer({
    container: els.spellingShell,
    lesson,
    session: state.spelling,
    stepState: getLessonStepState(lesson.id),
    renderSceneSvg,
    onSpeak: speakSingle,
    onPrefetch: prefetchEnglishAudio,
    onCompleteStep: markSpellingStepComplete,
    onGoHomework: () => switchMode("quiz"),
    onRestart: () => {
      state.spelling = createSpellingSession(lesson);
      renderSpellingPanel();
    }
  });
}

function renderQuizPanel() {
  renderHomeworkChecklistBoard();

  const lesson = getActiveLesson();
  if (!state.quiz || state.quiz.lessonId !== lesson.id) {
    state.quiz = buildQuizForLesson(lesson);
  }

  const quiz = state.quiz;
  els.quizBox.innerHTML = "";

  const recordBanner = createSyncedRecordBanner(lesson);
  if (recordBanner) {
    els.quizBox.append(recordBanner);
  }

  if (quiz.finished) {
    const result = document.createElement("div");
    result.className = "quiz-result";

    const passed = quiz.score >= QUIZ_PASS_SCORE;

    const title = document.createElement("h3");
    title.textContent = passed
      ? `축하해요! ${quiz.score} / ${quiz.questions.length}점 — 숙제 완료 & 다음 단원 열림!`
      : `이번 점수는 ${quiz.score} / ${quiz.questions.length}점이에요.`;

    const desc = document.createElement("p");
    const unitLabel = getSubjectLabels().unitPrefix(lesson);
    desc.textContent = passed
      ? `${unitLabel} (${lesson.titleKo}) 숙제 확인 체크와 다음 단원 잠금 해제가 반영되었어요.`
      : `맞힌 개수가 저장되었어요. ${QUIZ_QUESTION_COUNT}문제 중 ${QUIZ_PASS_SCORE}문제 이상 맞히면 숙제 확인이 완료되고 다음 단원이 열려요.`;

    result.append(title, desc);

    if (passed && quiz.retryTotalCount > 0) {
      const retryBadge = document.createElement("p");
      retryBadge.className = "retry-cleared-badge";
      retryBadge.textContent = `✅ 틀린 ${quiz.retryTotalCount}문제까지 모두 다시 풀어 정복했어요!`;
      result.append(retryBadge);
    }

    if (passed && quiz.rewardSummary) {
      const rw = quiz.rewardSummary;
      const rewardBanner = document.createElement("div");
      rewardBanner.className = `exam-reward-banner${rw.totalAdded > 0 ? "" : " is-repeat"}`;

      const rwHead = document.createElement("div");
      rwHead.className = "exam-reward-head";
      const rwTitle = document.createElement("p");
      rwTitle.className = "exam-reward-title";
      rwTitle.textContent =
        rw.totalAdded > 0
          ? `⭐ +${rw.totalAdded}별 적립 완료!`
          : "⭐ 이미 완료한 숙제예요 (별은 최초 1회만 지급)";
      const rwBal = document.createElement("span");
      rwBal.className = "exam-reward-balance";
      rwBal.textContent = `현재 보유 별: ${rw.newBalance}별`;
      rwHead.append(rwTitle, rwBal);
      rewardBanner.append(rwHead);

      if (rw.totalAdded > 0 && Array.isArray(rw.breakdown) && rw.breakdown.length > 0) {
        const chipsWrap = document.createElement("div");
        chipsWrap.className = "exam-reward-chips";
        rw.breakdown.forEach((b) => {
          const chip = document.createElement("span");
          chip.className = "exam-reward-chip";
          chip.textContent = `${b.label} +${b.amount}별`;
          chipsWrap.append(chip);
        });
        rewardBanner.append(chipsWrap);
      }

      const shopBtn = document.createElement("button");
      shopBtn.type = "button";
      shopBtn.className = "exam-reward-shop-btn";
      shopBtn.textContent = "🎁 보상 상점 보기";
      shopBtn.addEventListener("click", () => rewardsController.openModal("shop"));
      rewardBanner.append(shopBtn);

      result.append(rewardBanner);
    }

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "quiz-restart-btn";
    retryBtn.textContent = "새 문제로 다시 풀기";
    retryBtn.addEventListener("click", () => {
      state.quiz = buildQuizForLesson(lesson);
      renderQuizPanel();
    });

    result.append(retryBtn);
    els.quizBox.append(result);
    return;
  }

  const q = quiz.retryPhase
    ? quiz.retryQuestions[quiz.retryIndex]
    : quiz.questions[quiz.index];
  const answered = quiz.selectedOptionId !== null;
  const isCorrect =
    q.mode === "spell-type" || q.mode === "sentence-order" || q.mode === "ox-judge"
      ? Boolean(quiz.isCurrentCorrect)
      : quiz.selectedOptionId === q.target.id;

  const finalizeQuizRecord = (meta, patch, nowIso) => {
    const { wasHomeworkPassedBefore, prevBest, prevAttempts, total } = meta;
    quiz.finalized = true;
    const nextRecord = {
      lastScore: quiz.score,
      total,
      bestScore: Math.max(prevBest, quiz.score),
      attempts: prevAttempts + 1,
      inProgress: false,
      answered: total,
      updatedAt: nowIso
    };
    state.quizResults[lesson.id] = nextRecord;
    patch[`quizResults/${lesson.id}`] = nextRecord;

    if (quiz.score >= QUIZ_PASS_SCORE) {
      state.quizPassedSet.add(lesson.id);
      patch[`quizPassed/${lesson.id}`] = true;
      if (!isHomeworkChecked(lesson.id)) {
        const checkEntry = {
          checked: true,
          checkedAt: nowIso,
          by:
            quiz.retryTotalCount > 0
              ? `숙제 통과 (${quiz.score}/${total} · 오답 ${quiz.retryTotalCount}문제 정복)`
              : `숙제 통과 (${quiz.score}/${total})`
        };
        state.homeworkChecks[lesson.id] = checkEntry;
        patch[`homeworkChecks/${lesson.id}`] = checkEntry;
      }
      const activeStudent = getActiveStudent();
      const activeCourse = getActiveCourse();
      const unitLabel = getSubjectLabels(activeStudent, lesson).unitPrefix(lesson);
      quiz.rewardSummary = rewardsController.awardForHomeworkPass({
        subjectKind: activeStudent.subjectKind || "english",
        subjectName: activeStudent.subjectName || "영어",
        courseId: activeCourse.id,
        courseBadge: activeCourse.badge,
        lessonId: lesson.id,
        unitLabel,
        alreadyPassedBefore: wasHomeworkPassedBefore
      });
      celebrateBurst({ intensity: "big", palette: activeStudent.subjectKind });
      showFloatingPraise({ text: "🏆 숙제 통과!", tone: "gold" });
    }
  };

  const submitQuizAnswer = (correct, selectedId, submittedText = "") => {
    quiz.selectedOptionId = selectedId;
    quiz.submittedAnswer = submittedText;
    quiz.isCurrentCorrect = Boolean(correct);

    const patch = {};
    const nowIso = new Date().toISOString();

    if (quiz.retryPhase) {
      if (correct) {
        quiz.retryClearedCount += 1;
        const allRetryDone =
          quiz.retryIndex >= quiz.retryQuestions.length - 1 &&
          quiz.retryMissedNext.length === 0;
        if (allRetryDone && !quiz.finalized && quiz.pendingPassMeta) {
          finalizeQuizRecord(quiz.pendingPassMeta, patch, nowIso);
        } else {
          showFloatingPraise({ text: "✨ 오답 정복!", tone: "correct" });
        }
      } else {
        quiz.retryMissedNext.push(cloneQuestionForRetry(q));
        pulseElement(els.quizBox, "wrong");
        showFloatingPraise({ text: "한 번 더 도전!", tone: "wrong" });
      }
    } else {
      if (correct) {
        quiz.score += 1;
        showFloatingPraise({ text: "✨ 정답!", tone: "correct" });
      } else {
        quiz.wrongQueue.push(q);
        if (q.mode !== "ox-judge" && q.mode !== "source-mc") {
          state.reviewSet.add(q.target.id);
          state.masteredSet.delete(q.target.id);
          patch[`review/${q.target.id}`] = true;
          patch[`mastered/${q.target.id}`] = null;
        }
        pulseElement(els.quizBox, "wrong");
        showFloatingPraise({ text: "아쉬워요!", tone: "wrong" });
      }

      const answeredCount = quiz.index + 1;
      const total = quiz.questions.length;
      const isLastQuestion = answeredCount >= total;
      const prev = state.quizResults[lesson.id];
      const prevBest = prev ? prev.bestScore : 0;
      const prevAttempts = prev ? prev.attempts : 0;

      if (!isLastQuestion) {
        const nextRecord = {
          lastScore: quiz.score,
          total,
          bestScore: prevBest,
          attempts: prevAttempts,
          inProgress: true,
          answered: answeredCount,
          updatedAt: nowIso
        };
        state.quizResults[lesson.id] = nextRecord;
        patch[`quizResults/${lesson.id}`] = nextRecord;
      } else if (!quiz.finalized) {
        const wasHomeworkPassedBefore =
          state.quizPassedSet.has(lesson.id) ||
          isHomeworkChecked(lesson.id) ||
          Boolean(prev && prev.attempts > 0 && prev.bestScore >= QUIZ_PASS_SCORE);
        const meta = {
          wasHomeworkPassedBefore,
          prevBest,
          prevAttempts,
          total
        };
        if (quiz.score >= QUIZ_PASS_SCORE && quiz.wrongQueue.length > 0) {
          quiz.pendingPassMeta = meta;
          const nextRecord = {
            lastScore: quiz.score,
            total,
            bestScore: prevBest,
            attempts: prevAttempts,
            inProgress: true,
            answered: total,
            updatedAt: nowIso
          };
          state.quizResults[lesson.id] = nextRecord;
          patch[`quizResults/${lesson.id}`] = nextRecord;
          showFloatingPraise({ text: "점수 통과! 오답만 마저 풀어요", tone: "correct" });
        } else {
          finalizeQuizRecord(meta, patch, nowIso);
        }
      }
    }

    saveState();
    renderHeaderAndNav();
    renderUnitBanner();
    renderModeTabs();
    speakSingle(q.target.en, "quiz-prompt");
    renderQuizPanel();
    sendFirebasePatch(patch);
  };

  const header = document.createElement("div");
  header.className = "quiz-header";

  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = quiz.retryPhase
    ? `오답 ${quiz.retryIndex + 1} / ${quiz.retryQuestions.length}`
    : `문제 ${quiz.index + 1} / ${quiz.questions.length}`;

  const scorePill = document.createElement("span");
  scorePill.className = "quiz-score-pill";
  scorePill.textContent = quiz.retryPhase
    ? `남은 오답: ${Math.max(0, quiz.retryTotalCount - quiz.retryClearedCount)}문제`
    : `현재 맞힌 개수: ${quiz.score}`;

  header.append(prog, scorePill);

  const promptCard = document.createElement("div");
  promptCard.className = "quiz-prompt-card";

  const labels = getSubjectLabels();
  const kindLabel = document.createElement("p");
  kindLabel.className = "quiz-kind-label";
  if (q.mode === "ox-judge") {
    kindLabel.textContent = labels.oxPrompt;
  } else if (q.mode === "source-mc") {
    kindLabel.textContent = labels.sourcePrompt;
  } else if (q.mode === "spell-type") {
    kindLabel.textContent = labels.spellPrompt;
  } else if (q.mode === "sentence-order") {
    kindLabel.textContent = labels.orderPrompt;
  } else if (q.mode === "en-to-ko") {
    kindLabel.textContent = labels.enToKoPrompt;
  } else if (q.mode === "image-to-en") {
    kindLabel.textContent = labels.imageToEnPrompt;
  } else if (q.mode === "listen-to-ko") {
    kindLabel.textContent = labels.listenToKoPrompt;
  } else if (q.mode === "speak-check") {
    kindLabel.textContent = labels.speakCheckPrompt || "🎤 말하기 문제 · 영어로 또박또박 말해 보세요 (맞으면 정답!)";
  } else {
    kindLabel.textContent = labels.koToEnPrompt;
  }

  promptCard.append(kindLabel);

  if (q.mode === "ox-judge") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text social-quiz-ox-text";
    promptText.textContent = q.oxStatement;
    promptCard.append(promptText);
  } else if (q.mode === "source-mc") {
    const accentCls = isCodingSubject()
      ? " is-coding"
      : isEconomySubject()
      ? " is-economy"
      : isHanjaSubject()
      ? " is-hanja"
      : isKoreanSubject()
      ? " is-korean"
      : isScienceSubject()
      ? " is-science"
      : "";
    const srcWrap = document.createElement("div");
    srcWrap.className = `social-source-box is-inline${accentCls}`;
    const srcTag = document.createElement("span");
    srcTag.className = `social-source-tag${accentCls}`;
    srcTag.textContent = q.sourceTag || "📋 자료";
    const srcBody = document.createElement("p");
    srcBody.className = "social-source-text";
    srcBody.textContent = q.sourceBox;
    srcWrap.append(srcTag, srcBody);

    const qText = document.createElement("p");
    qText.className = "social-source-question";
    qText.textContent = `Q. ${q.questionText}`;

    promptCard.append(srcWrap, qText);
  } else if (q.mode === "spell-type") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text";
    promptText.textContent = q.target.ko;

    const hintPill = document.createElement("div");
    hintPill.className = "exam-spell-hint";
    hintPill.textContent = `${labels.spellHintPrefix}: ${q.firstLetterHint}`;

    promptCard.append(promptText, hintPill);
  } else if (q.mode === "sentence-order") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text";
    promptText.textContent = q.target.ko;
    promptCard.append(promptText);
  } else if (q.mode === "speak-check") {
    const promptKo = document.createElement("p");
    promptKo.className = "speak-quiz-ko";
    promptKo.textContent = q.target.ko;

    const promptEn = document.createElement("p");
    promptEn.className = "quiz-prompt-text is-english";
    promptEn.textContent = q.target.en;
    promptCard.append(promptKo, promptEn);

    if (q.target.ipa) {
      const ipaLine = document.createElement("p");
      ipaLine.className = "speak-quiz-ipa";
      ipaLine.textContent = q.target.ipa;
      promptCard.append(ipaLine);
    }

    if (supportsPronunciation) {
      const listenFirstBtn = document.createElement("button");
      listenFirstBtn.type = "button";
      listenFirstBtn.className = "mini-speak-btn";
      listenFirstBtn.dataset.speakId = "quiz-prompt";
      listenFirstBtn.textContent = "🔊 원어민 발음 먼저 듣기";
      listenFirstBtn.addEventListener("click", () => speakSingle(q.target.en, "quiz-prompt"));
      promptCard.append(listenFirstBtn);
    }
  } else if (q.mode === "image-to-en") {
    const sceneBox = document.createElement("div");
    sceneBox.className = "quiz-scene-frame";
    sceneBox.innerHTML = renderSceneSvg(q.target, lesson);
    promptCard.append(sceneBox);
    if (q.target.sceneHint) {
      const cue = document.createElement("p");
      cue.className = "quiz-scene-cue";
      cue.textContent = q.target.sceneHint;
      promptCard.append(cue);
    }
  } else if (q.mode === "listen-to-ko") {
    if (answered || !supportsPronunciation) {
      const revealedText = document.createElement("p");
      revealedText.className = "quiz-prompt-text is-english";
      revealedText.textContent = q.target.en;
      promptCard.append(revealedText);
    }
    if (supportsPronunciation) {
      const speakPromptBtn = document.createElement("button");
      speakPromptBtn.type = "button";
      speakPromptBtn.className = "exam-listen-btn";
      speakPromptBtn.dataset.speakId = "quiz-prompt";
      speakPromptBtn.textContent = labels.speakBtn;
      speakPromptBtn.addEventListener("click", () => speakSingle(q.target.en, "quiz-prompt"));
      promptCard.append(speakPromptBtn);
    }
  } else {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text";
    if (q.mode === "en-to-ko") {
      promptText.classList.add("is-english");
      promptText.textContent = q.target.en;
    } else {
      promptText.textContent = q.target.ko;
    }
    promptCard.append(promptText);
  }

  if (
    !labels.isNativeStudy &&
    q.mode !== "listen-to-ko" &&
    q.mode !== "spell-type" &&
    q.mode !== "speak-check" &&
    q.mode !== "ox-judge" &&
    q.mode !== "source-mc"
  ) {
    const speakPromptBtn = document.createElement("button");
    speakPromptBtn.type = "button";
    speakPromptBtn.className = "mini-speak-btn";
    speakPromptBtn.dataset.speakId = "quiz-prompt";
    speakPromptBtn.textContent =
      q.mode === "en-to-ko" ? labels.listenBtn : `정답 힌트 ${labels.speakBtn}`;
    speakPromptBtn.addEventListener("click", () => {
      speakSingle(q.target.en, "quiz-prompt");
    });
    promptCard.append(speakPromptBtn);
  }

  if (quiz.retryPhase) {
    els.quizBox.append(
      header,
      createRetryWrongBanner({
        round: quiz.retryRound,
        cleared: quiz.retryClearedCount,
        total: quiz.retryTotalCount,
        desc: `점수는 통과했어요! (${quiz.score}/${quiz.questions.length}점) 틀린 문제를 모두 맞혀야 숙제 완료와 다음 단원 열림이 반영돼요.`
      }),
      promptCard
    );
  } else {
    els.quizBox.append(header, promptCard);
  }

  if (q.mode === "ox-judge") {
    const oxGrid = document.createElement("div");
    oxGrid.className = "social-ox-choices is-compact";
    [
      { val: "O", icon: "⭕", sub: "맞는 설명이에요" },
      { val: "X", icon: "❌", sub: "틀린 설명이에요" }
    ].forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `social-ox-btn is-${opt.val.toLowerCase()}`;
      btn.dataset.oxValue = opt.val;
      btn.disabled = answered;
      if (answered) {
        if (opt.val === q.oxAnswer) {
          btn.classList.add("is-correct");
        } else if (opt.val === quiz.selectedOptionId) {
          btn.classList.add("is-wrong");
        }
      }
      btn.innerHTML = `<span class="social-ox-symbol">${opt.icon}</span><span class="social-ox-label">${opt.sub}</span>`;
      btn.addEventListener("click", () => {
        if (quiz.selectedOptionId !== null) return;
        submitQuizAnswer(opt.val === q.oxAnswer, opt.val, opt.val);
      });
      oxGrid.append(btn);
    });
    els.quizBox.append(oxGrid);
  } else if (q.mode === "spell-type") {
    const spellForm = document.createElement("form");
    spellForm.className = "exam-spell-form";

    const spellInput = document.createElement("input");
    spellInput.type = "text";
    spellInput.id = "quiz-spell-input";
    spellInput.className = "exam-spell-input";
    spellInput.autocomplete = "off";
    spellInput.autocapitalize = "none";
    spellInput.spellcheck = false;
    spellInput.placeholder = labels.spellPlaceholder(q.firstLetterHint);
    spellInput.value = answered ? quiz.submittedAnswer : "";
    spellInput.disabled = answered;
    if (answered) {
      spellInput.classList.add(isCorrect ? "is-correct" : "is-wrong");
    }

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.id = "btn-quiz-spell-submit";
    submitBtn.className = "quiz-next-btn";
    submitBtn.textContent = "정답 확인";
    submitBtn.disabled = answered;

    spellForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (quiz.selectedOptionId !== null) return;
      const rawInput = spellInput.value.trim();
      if (!rawInput) return;
      const correct = normalizeSpellAnswer(rawInput) === normalizeSpellAnswer(q.target.en);
      submitQuizAnswer(correct, correct ? q.target.id : "__spell_wrong__", rawInput);
    });

    spellForm.append(spellInput, submitBtn);
    els.quizBox.append(spellForm);
  } else if (q.mode === "sentence-order") {
    const orderWrap = document.createElement("div");
    orderWrap.className = "exam-order-wrap";

    const tray = document.createElement("div");
    tray.className = "exam-order-tray";
    if (answered) {
      tray.classList.add(isCorrect ? "is-correct" : "is-wrong");
    }

    if (quiz.orderPickedIndices.length === 0) {
      const placeholder = document.createElement("span");
      placeholder.className = "exam-order-placeholder";
      placeholder.textContent = "아래 단어 블록을 순서대로 눌러 문장을 만드세요";
      tray.append(placeholder);
    } else {
      quiz.orderPickedIndices.forEach((wordIdx, posIdx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "sentence-word-chip is-selected";
        chip.textContent = q.shuffledWords[wordIdx];
        chip.disabled = answered;
        chip.addEventListener("click", () => {
          if (answered) return;
          quiz.orderPickedIndices.splice(posIdx, 1);
          renderQuizPanel();
        });
        tray.append(chip);
      });
    }

    const bank = document.createElement("div");
    bank.className = "exam-order-bank";
    q.shuffledWords.forEach((word, wordIdx) => {
      const used = quiz.orderPickedIndices.includes(wordIdx);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sentence-word-chip";
      chip.textContent = word;
      chip.disabled = answered || used;
      chip.classList.toggle("is-used", used);
      chip.addEventListener("click", () => {
        if (answered || used) return;
        quiz.orderPickedIndices.push(wordIdx);
        renderQuizPanel();
      });
      bank.append(chip);
    });

    const actionRow = document.createElement("div");
    actionRow.className = "exam-order-actions";

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "secondary-btn";
    clearBtn.textContent = "다시 고르기";
    clearBtn.disabled = answered || quiz.orderPickedIndices.length === 0;
    clearBtn.addEventListener("click", () => {
      quiz.orderPickedIndices = [];
      renderQuizPanel();
    });

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.id = "btn-quiz-order-submit";
    checkBtn.className = "quiz-next-btn";
    checkBtn.textContent = "정답 확인";
    checkBtn.disabled = answered || quiz.orderPickedIndices.length !== q.shuffledWords.length;
    checkBtn.addEventListener("click", () => {
      if (quiz.selectedOptionId !== null) return;
      const built = quiz.orderPickedIndices.map((idx) => q.shuffledWords[idx]).join(" ");
      const correct = normalizeSpellAnswer(built) === normalizeSpellAnswer(q.target.en);
      submitQuizAnswer(correct, correct ? q.target.id : "__order_wrong__", built);
    });

    actionRow.append(clearBtn, checkBtn);
    orderWrap.append(tray, bank, actionRow);
    els.quizBox.append(orderWrap);
  } else if (q.mode === "speak-check") {
    if (!quiz.speechState || quiz.speechState.questionIndex !== quiz.index) {
      quiz.speechState = {
        questionIndex: quiz.index,
        listening: false,
        interim: "",
        lastEval: null,
        errorMsg: "",
        showTypingFallback: false
      };
    }
    const sp = quiz.speechState;

    const speakBox = document.createElement("div");
    speakBox.className = "speak-quiz-box";

    const micBtn = document.createElement("button");
    micBtn.type = "button";
    micBtn.id = "btn-quiz-speak-mic";
    micBtn.className = `speak-mic-btn${sp.listening ? " is-listening" : ""}`;
    micBtn.disabled = answered;
    micBtn.innerHTML = sp.listening
      ? `<span class="speak-mic-dot" aria-hidden="true"></span><span>듣고 있어요... 지금 영어로 말하세요!</span>`
      : `<span aria-hidden="true">🎤</span><span>${sp.lastEval ? "다시 눌러서 말하기" : "눌러서 영어로 말하기"}</span>`;

    micBtn.addEventListener("click", () => {
      if (answered) return;
      if (sp.listening) {
        const delivered = stopEnglishRecognition({ deliverInterim: true });
        if (!delivered) {
          sp.listening = false;
          sp.interim = "";
          renderQuizPanel();
        }
        return;
      }

      stopSpeech({ releaseForMic: true });
      sp.interim = "";
      sp.errorMsg = "";

      let settledSync = false;
      const started = startEnglishRecognition({
        onInterim: (text) => {
          sp.interim = text;
          const liveEl = document.getElementById("quiz-speak-live");
          if (liveEl) {
            liveEl.hidden = false;
            liveEl.textContent = `듣는 중: "${text}"`;
          }
        },
        onResult: (transcripts) => {
          settledSync = true;
          sp.listening = false;
          sp.interim = "";
          const evalRes = evaluateSpokenEnglish(transcripts, q.target.en);
          sp.lastEval = evalRes;
          if (evalRes.matched) {
            submitQuizAnswer(true, q.target.id, evalRes.transcript);
          } else {
            renderQuizPanel();
          }
        },
        onError: (msg) => {
          settledSync = true;
          sp.listening = false;
          sp.errorMsg = msg;
          renderQuizPanel();
        },
        onEnd: () => {
          settledSync = true;
          if (sp.listening) {
            sp.listening = false;
            renderQuizPanel();
          }
        }
      });

      if (!settledSync) {
        sp.listening = Boolean(started);
        renderQuizPanel();
      }
    });

    speakBox.append(micBtn);

    const liveStatus = document.createElement("p");
    liveStatus.id = "quiz-speak-live";
    liveStatus.className = "speak-live-text";
    if (sp.listening && sp.interim) {
      liveStatus.textContent = `듣는 중: "${sp.interim}"`;
    } else if (sp.listening) {
      liveStatus.textContent = "마이크가 켜졌어요. 또박또박 영어로 말해 보세요!";
    } else {
      liveStatus.hidden = true;
    }
    speakBox.append(liveStatus);

    if (sp.errorMsg) {
      const errP = document.createElement("p");
      errP.className = "speak-error-text";
      errP.textContent = sp.errorMsg;
      speakBox.append(errP);
    }

    if (sp.lastEval && !answered) {
      const heardP = document.createElement("p");
      heardP.className = "speak-heard-text";
      heardP.textContent = `들은 말: "${sp.lastEval.transcript}" · 조금만 더 또박또박 다시 말해 보세요!`;
      speakBox.append(heardP);

      const chipRow = document.createElement("div");
      chipRow.className = "speak-word-chips";
      sp.lastEval.wordFeedback.forEach((wf) => {
        const chip = document.createElement("span");
        chip.className = `speak-word-chip ${wf.matched ? "is-ok" : "is-miss"}`;
        chip.textContent = wf.word;
        chipRow.append(chip);
      });
      speakBox.append(chipRow);
    }

    if (!answered) {
      const fallbackRow = document.createElement("div");
      fallbackRow.className = "speak-quiz-fallback-row";

      const toggleTypeBtn = document.createElement("button");
      toggleTypeBtn.type = "button";
      toggleTypeBtn.className = "speak-fallback-link";
      toggleTypeBtn.textContent = sp.showTypingFallback
        ? "직접 입력 닫기"
        : "마이크가 안 될 때 · 직접 입력으로 풀기";
      toggleTypeBtn.addEventListener("click", () => {
        stopEnglishRecognition();
        sp.listening = false;
        sp.showTypingFallback = !sp.showTypingFallback;
        renderQuizPanel();
      });

      const skipBtn = document.createElement("button");
      skipBtn.type = "button";
      skipBtn.className = "speak-fallback-link is-skip";
      skipBtn.textContent = "넘어가기 (오답 처리)";
      skipBtn.addEventListener("click", () => {
        stopEnglishRecognition();
        sp.listening = false;
        submitQuizAnswer(false, "__speak_skipped__", "(넘어가기)");
      });

      fallbackRow.append(toggleTypeBtn, skipBtn);
      speakBox.append(fallbackRow);

      if (sp.showTypingFallback) {
        const fbForm = document.createElement("form");
        fbForm.className = "exam-spell-form";

        const fbInput = document.createElement("input");
        fbInput.type = "text";
        fbInput.className = "exam-spell-input";
        fbInput.autocomplete = "off";
        fbInput.autocapitalize = "none";
        fbInput.spellcheck = false;
        fbInput.placeholder = "영어 표현·단어를 직접 입력하세요";

        const fbSubmit = document.createElement("button");
        fbSubmit.type = "submit";
        fbSubmit.className = "quiz-next-btn";
        fbSubmit.textContent = "정답 확인";

        fbForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const raw = fbInput.value.trim();
          if (!raw) return;
          const correct = normalizeSpellAnswer(raw) === normalizeSpellAnswer(q.target.en);
          submitQuizAnswer(correct, correct ? q.target.id : "__speak_wrong__", raw);
        });

        fbForm.append(fbInput, fbSubmit);
        speakBox.append(fbForm);
      }
    }

    els.quizBox.append(speakBox);
  } else {
    const optionsGrid = document.createElement("div");
    optionsGrid.className = q.mode === "source-mc" ? "social-source-options" : "quiz-options";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      if (!labels.isNativeStudy && (q.mode === "ko-to-en" || q.mode === "image-to-en")) {
        btn.classList.add("is-english");
      }
      btn.textContent = opt.label;
      btn.disabled = answered;

      if (answered) {
        if (opt.id === q.target.id) {
          btn.classList.add("is-correct");
        } else if (opt.id === quiz.selectedOptionId) {
          btn.classList.add("is-wrong");
        }
      } else if (quiz.pendingOptionId === opt.id) {
        btn.classList.add("is-picked");
        btn.setAttribute("aria-pressed", "true");
      }

      btn.addEventListener("click", () => {
        if (quiz.selectedOptionId !== null) return;
        quiz.pendingOptionId = opt.id;
        quiz.pendingOptionLabel = opt.label;
        renderQuizPanel();
      });

      optionsGrid.append(btn);
    });

    els.quizBox.append(optionsGrid);

    if (!answered) {
      const confirmRow = document.createElement("div");
      confirmRow.className = "mc-confirm-row";

      const confirmBtn = document.createElement("button");
      confirmBtn.type = "button";
      confirmBtn.id = "btn-quiz-mc-confirm";
      confirmBtn.className = "quiz-next-btn mc-confirm-btn";
      confirmBtn.disabled = !quiz.pendingOptionId;
      confirmBtn.textContent = quiz.pendingOptionId ? "정답 확인" : "보기를 먼저 골라 주세요";
      confirmBtn.addEventListener("click", () => {
        if (quiz.selectedOptionId !== null || !quiz.pendingOptionId) return;
        const pickedId = quiz.pendingOptionId;
        const pickedLabel = quiz.pendingOptionLabel || "";
        quiz.pendingOptionId = null;
        quiz.pendingOptionLabel = "";
        submitQuizAnswer(pickedId === q.target.id, pickedId, pickedLabel);
      });

      confirmRow.append(confirmBtn);
      els.quizBox.append(confirmRow);
    }
  }

  if (answered) {
    const feedback = document.createElement("div");
    feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

    const msgWrap = document.createElement("div");
    const msg = document.createElement("span");
    if (q.mode === "ox-judge") {
      msg.textContent = isCorrect
        ? `정답이에요! (${q.oxAnswer})`
        : `아쉬워요! 정답은 "${q.oxAnswer}"예요.`;
    } else if (q.mode === "source-mc") {
      msg.textContent = isCorrect
        ? `정답이에요! (${q.target.ko})`
        : `아쉬워요! 정답은 "${q.target.ko}"예요.`;
    } else if (q.mode === "speak-check") {
      msg.textContent = isCorrect
        ? `🎤 멋지게 말했어요! 정답! (${q.target.en} = ${q.target.ko})`
        : `아쉬워요! 정답은 "${q.target.en}"예요. 복습할 카드에 담아 두었어요.`;
    } else {
      const revealAnswer =
        q.mode === "ko-to-en" || q.mode === "image-to-en" || q.mode === "spell-type" || q.mode === "sentence-order"
          ? q.target.en
          : q.target.ko;
      msg.textContent = isCorrect
        ? `정답이에요! (${q.target.en} = ${q.target.ko})`
        : labels.isNativeStudy
        ? `아쉬워요! 정답은 "${revealAnswer}"예요.`
        : `아쉬워요! 정답은 "${revealAnswer}"예요. 복습할 카드에 담아 두었어요.`;
    }
    msgWrap.append(msg);
    if (q.explain) {
      const exp = document.createElement("p");
      exp.className = "grammar-explain-text";
      exp.textContent = q.explain;
      msgWrap.append(exp);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    if (!quiz.retryPhase) {
      if (quiz.index < quiz.questions.length - 1) {
        nextBtn.textContent = "다음 문제";
      } else if (
        quiz.score >= QUIZ_PASS_SCORE &&
        quiz.wrongQueue.length > 0 &&
        !quiz.finalized
      ) {
        nextBtn.textContent = `틀린 문제 다시 풀기 (${quiz.wrongQueue.length}문제)`;
      } else {
        nextBtn.textContent = "결과 보기";
      }
    } else if (quiz.retryIndex < quiz.retryQuestions.length - 1) {
      nextBtn.textContent = "다음 오답 문제";
    } else if (quiz.retryMissedNext.length > 0) {
      nextBtn.textContent = `남은 오답 다시 풀기 (${quiz.retryMissedNext.length}문제)`;
    } else {
      nextBtn.textContent = "완료! 결과 보기";
    }
    nextBtn.addEventListener("click", () => {
      stopEnglishRecognition();
      if (!quiz.retryPhase) {
        if (quiz.index < quiz.questions.length - 1) {
          quiz.index += 1;
          resetSessionAnswerUi(quiz);
        } else if (
          quiz.score >= QUIZ_PASS_SCORE &&
          quiz.wrongQueue.length > 0 &&
          !quiz.finalized
        ) {
          quiz.retryPhase = true;
          quiz.retryQuestions = quiz.wrongQueue.map(cloneQuestionForRetry);
          quiz.retryIndex = 0;
          quiz.retryRound = 1;
          quiz.retryMissedNext = [];
          quiz.retryTotalCount = quiz.wrongQueue.length;
          quiz.retryClearedCount = 0;
          resetSessionAnswerUi(quiz);
        } else {
          quiz.finished = true;
        }
      } else if (quiz.retryIndex < quiz.retryQuestions.length - 1) {
        quiz.retryIndex += 1;
        resetSessionAnswerUi(quiz);
      } else if (quiz.retryMissedNext.length > 0) {
        quiz.retryQuestions = quiz.retryMissedNext;
        quiz.retryMissedNext = [];
        quiz.retryIndex = 0;
        quiz.retryRound += 1;
        resetSessionAnswerUi(quiz);
      } else {
        quiz.retryPhase = false;
        quiz.finished = true;
      }
      renderQuizPanel();
    });

    feedback.append(msgWrap, nextBtn);
    els.quizBox.append(feedback);
  }
}

function normalizeSpellAnswer(value) {
  const base = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[.!?,'"’]+$/g, "")
    .replace(/\s+/g, " ");
  return isKnowledgeSubject() ? base.replace(/\s+/g, "") : base;
}

function buildFinalExam(examConfig = getActiveExamConfig()) {
  const activeCourse = getActiveCourse();
  const cfg = examConfig || getActiveExamConfig(activeCourse);
  const courseLessons = cfg ? cfg.lessons : activeCourse.lessons;
  const targetExamId = cfg ? cfg.examId : activeCourse.examId;
  const isMini = Boolean(cfg && cfg.kind === "mini");
  const targetTotal = cfg && cfg.questionCount ? cfg.questionCount : FINAL_EXAM_TOTAL_QUESTIONS;
  const passPct = cfg && cfg.passPct ? cfg.passPct : FINAL_EXAM_PASS_PCT;
  const requiresPassword = cfg ? cfg.requiresPassword !== false : true;
  const allItems = courseLessons.flatMap((l) => l.items);
  const prevExamIds = new Set(
    Array.isArray(state.lastExamItemIds[targetExamId])
      ? state.lastExamItemIds[targetExamId]
      : []
  );

  if (isNativeStudySubject()) {
    const questions = buildSocialQuestionsForLessons(courseLessons, {
      totalCount: targetTotal,
      oxCount: isMini ? 4 : 6,
      sourceCount: isMini ? 4 : 6,
      spellCount: isMini ? 2 : 4,
      prevExamIds
    });
    return {
      examId: targetExamId,
      kind: cfg ? cfg.kind : "comprehensive",
      passPct,
      requiresPassword,
      examTitle: cfg ? cfg.title : "종합 시험",
      shortTitle: cfg ? cfg.shortTitle : "종합 시험",
      rangeLabel: cfg ? cfg.rangeLabel : "1~6단원",
      lessons: courseLessons,
      questions,
      index: 0,
      score: 0,
      selectedOptionId: null,
      submittedAnswer: "",
      isCurrentCorrect: false,
      orderPickedIndices: [],
      finished: false,
      finalized: false,
      spokenQuestionIndex: -1,
      answers: [],
      wrongQueue: [],
      retryPhase: false,
      retryQuestions: [],
      retryIndex: 0,
      retryRound: 1,
      retryMissedNext: [],
      retryTotalCount: 0,
      retryClearedCount: 0,
      pendingPassMeta: null
    };
  }

  const pickedQuestions = [];
  const usedIds = new Set();

  // Distribute targetTotal questions across all units (mini: 2 units -> 6 each; major: 6 units -> 3~4 each)
  const perLesson = Math.max(1, Math.floor(targetTotal / courseLessons.length));
  const extraCount = Math.max(0, targetTotal - perLesson * courseLessons.length);
  const bonusLessonIds = new Set(
    shuffleArray(courseLessons)
      .slice(0, extraCount)
      .map((l) => l.id)
  );

  const usedEnKeys = new Set();
  const usedKoKeys = new Set();
  const canPickTarget = (target) => {
    const enKey = normalizeOptionKey(target.en);
    const koKey = normalizeOptionKey(target.ko);
    return !usedIds.has(target.id) && !usedEnKeys.has(enKey) && !usedKoKeys.has(koKey);
  };
  const markTargetPicked = (target) => {
    usedIds.add(target.id);
    usedEnKeys.add(normalizeOptionKey(target.en));
    usedKoKeys.add(normalizeOptionKey(target.ko));
  };

  courseLessons.forEach((lesson) => {
    const freshItems = lesson.items.filter((i) => !prevExamIds.has(i.id) && canPickTarget(i));
    const availAll = lesson.items.filter((i) => canPickTarget(i));
    const sourceItems = freshItems.length >= (isMini ? 4 : 2) ? freshItems : availAll;

    const expressions = shuffleArray(sourceItems.filter((i) => i.type === "expression"));
    const words = shuffleArray(sourceItems.filter((i) => i.type === "word"));
    const desiredCount = perLesson + (bonusLessonIds.has(lesson.id) ? 1 : 0);
    const exprQuota = isMini ? 2 : 1;
    const chosen = [
      ...expressions.slice(0, exprQuota),
      ...words.slice(0, Math.max(0, desiredCount - exprQuota))
    ].slice(0, desiredCount);

    if (chosen.length < desiredCount) {
      const remainingFresh = shuffleArray(freshItems).filter(
        (item) => !chosen.some((c) => c.id === item.id)
      );
      chosen.push(...remainingFresh.slice(0, desiredCount - chosen.length));
    }

    if (chosen.length < desiredCount) {
      const remainingAll = shuffleArray(availAll).filter(
        (item) => !chosen.some((c) => c.id === item.id)
      );
      chosen.push(...remainingAll.slice(0, desiredCount - chosen.length));
    }

    chosen.forEach((target) => {
      if (canPickTarget(target)) {
        markTargetPicked(target);
        pickedQuestions.push({
          lessonId: lesson.id,
          lessonNumber: lesson.number,
          lessonTitleKo: lesson.titleKo,
          target
        });
      }
    });
  });

  if (pickedQuestions.length < targetTotal) {
    const allEntries = courseLessons.flatMap((lesson) =>
      lesson.items.map((target) => ({
        lessonId: lesson.id,
        lessonNumber: lesson.number,
        lessonTitleKo: lesson.titleKo,
        target
      }))
    );
    const extraPool = [
      ...shuffleArray(allEntries.filter((e) => !prevExamIds.has(e.target.id))),
      ...shuffleArray(allEntries.filter((e) => prevExamIds.has(e.target.id)))
    ];
    for (const entry of extraPool) {
      if (pickedQuestions.length >= targetTotal) break;
      if (canPickTarget(entry.target)) {
        markTargetPicked(entry.target);
        pickedQuestions.push(entry);
      }
    }
  }

  // Pick word items for spelling typing (mini: 3, major: 4) and expression items for sentence ordering (mini: 0, major: 2)
  const knowledgeMode = isKnowledgeSubject();
  const spellQuota = isMini ? 3 : 4;
  const spellIndices = new Set();
  const singleWordIndices = [];
  const multiWordIndices = [];
  pickedQuestions.forEach((entry, idx) => {
    if (entry.target.type === "word") {
      const trimmed = entry.target.en.trim();
      const isCleanSingle = knowledgeMode
        ? !/\s/.test(trimmed) && trimmed.length <= 6
        : /^[a-zA-Z]+$/.test(trimmed);
      if (isCleanSingle) {
        singleWordIndices.push(idx);
      } else {
        multiWordIndices.push(idx);
      }
    }
  });
  shuffleArray(singleWordIndices)
    .concat(shuffleArray(multiWordIndices))
    .slice(0, spellQuota)
    .forEach((idx) => spellIndices.add(idx));

  const orderQuota = isMini ? 0 : 2;
  const orderIndices = new Set();
  if (orderQuota > 0) {
    const exprIndices = [];
    pickedQuestions.forEach((entry, idx) => {
      if (
        !spellIndices.has(idx) &&
        entry.target.type === "expression" &&
        entry.target.en.trim().split(/\s+/).length >= 3
      ) {
        exprIndices.push(idx);
      }
    });
    shuffleArray(exprIndices)
      .slice(0, orderQuota)
      .forEach((idx) => orderIndices.add(idx));
  }

  const mcModes = isMini
    ? ["en-to-ko", "ko-to-en", "listen-to-ko", "en-to-ko", "ko-to-en", "image-to-en"]
    : ["en-to-ko", "ko-to-en", "listen-to-ko", "image-to-en"];
  let mcCursor = 0;

  const builtQuestions = pickedQuestions.map((entry, idx) => {
    if (spellIndices.has(idx)) {
      const trimmedEn = entry.target.en.trim();
      return {
        lessonId: entry.lessonId,
        lessonNumber: entry.lessonNumber,
        lessonTitleKo: entry.lessonTitleKo,
        target: entry.target,
        mode: "spell-type",
        firstLetterHint: knowledgeMode ? getKoreanChosung(trimmedEn) : trimmedEn.charAt(0),
        options: []
      };
    }

    if (orderIndices.has(idx)) {
      const words = entry.target.en.trim().split(/\s+/);
      let shuffledWords = shuffleArray(words);
      if (words.length >= 2 && shuffledWords.join(" ") === words.join(" ")) {
        shuffledWords = [...words.slice(1), words[0]];
      }
      return {
        lessonId: entry.lessonId,
        lessonNumber: entry.lessonNumber,
        lessonTitleKo: entry.lessonTitleKo,
        target: entry.target,
        mode: "sentence-order",
        targetWords: words,
        shuffledWords,
        options: []
      };
    }

    const mode = mcModes[mcCursor % mcModes.length];
    mcCursor += 1;
    const options = buildUniqueMcOptions(entry.target, allItems, mode);

    return {
      lessonId: entry.lessonId,
      lessonNumber: entry.lessonNumber,
      lessonTitleKo: entry.lessonTitleKo,
      target: entry.target,
      mode,
      options
    };
  });

  const questions = shuffleArray(builtQuestions);

  return {
    examId: targetExamId,
    kind: cfg ? cfg.kind : "comprehensive",
    passPct,
    requiresPassword,
    examTitle: cfg ? cfg.title : "종합 시험",
    shortTitle: cfg ? cfg.shortTitle : "종합 시험",
    rangeLabel: cfg ? cfg.rangeLabel : "1~6단원",
    lessons: courseLessons,
    questions,
    index: 0,
    score: 0,
    selectedOptionId: null,
    submittedAnswer: "",
    isCurrentCorrect: false,
    orderPickedIndices: [],
    finished: false,
    finalized: false,
    spokenQuestionIndex: -1,
    answers: [],
    wrongQueue: [],
    retryPhase: false,
    retryQuestions: [],
    retryIndex: 0,
    retryRound: 1,
    retryMissedNext: [],
    retryTotalCount: 0,
    retryClearedCount: 0,
    pendingPassMeta: null
  };
}

function getSyncedExamRecordText(record, examConfig = getActiveExamConfig()) {
  const label = examConfig ? `${examConfig.title} 기록` : "종합 시험 기록";
  if (record.inProgress) {
    const bestSuffix =
      record.attempts > 0 ? ` · 이전 최고 ${record.bestScore}/${record.total}` : "";
    return `${label} · 풀이 중 ${record.lastScore}/${record.total} (${record.answered}문제 진행)${bestSuffix}`;
  }
  return `${label} · 최근 ${record.lastScore}/${record.total} · 최고 ${record.bestScore}/${record.total} · ${record.attempts}회 완료`;
}

function createSyncedExamRecordBanner(examConfig = getActiveExamConfig()) {
  const cfg = examConfig || getActiveExamConfig();
  const record = cfg ? state.quizResults[cfg.examId] : null;
  if (!record) return null;

  const strip = document.createElement("div");
  strip.id = "exam-synced-record";
  strip.className = "quiz-synced-record";

  const summary = document.createElement("span");
  summary.id = "exam-synced-record-text";
  summary.textContent = getSyncedExamRecordText(record, cfg);
  strip.append(summary);

  if (record.updatedAt) {
    const timeEl = document.createElement("span");
    timeEl.id = "exam-synced-record-time";
    timeEl.className = "quiz-synced-time";
    timeEl.textContent = formatShortTime(record.updatedAt);
    strip.append(timeEl);
  }

  return strip;
}

const EXAM_SKILL_META = {
  vocab: {
    label: "어휘·뜻 (영↔한)",
    practiceLabel: "플래시카드 복습 →"
  },
  listening: {
    label: "듣기 이해",
    practiceLabel: "발음·목록 듣기 →"
  },
  image: {
    label: "이미지 연상",
    practiceLabel: "이미지 트레이닝 →"
  },
  spelling: {
    label: "스펠링 쓰기 (주관식)",
    practiceLabel: "단어 스펠링 연습 →"
  },
  sentence: {
    label: "문장 어순 (주관식)",
    practiceLabel: "문장 만들기 연습 →"
  },
  ox: {
    label: "OX 오개념 판별",
    practiceLabel: "OX 오개념 깨기 →"
  },
  source: {
    label: "자료·사료 해석",
    practiceLabel: "자료 해석 퀴즈 →"
  },
  concept: {
    label: "핵심 개념 이해",
    practiceLabel: "요점·도식 노트 →"
  },
  term: {
    label: "핵심 용어 쓰기 (주관식)",
    practiceLabel: "분류·연표 연습 →"
  },
  sci_ox: {
    label: "과학 OX 오개념 판별",
    practiceLabel: "분류·OX 탐구 →"
  },
  sci_inquiry: {
    label: "탐구·실험 해석",
    practiceLabel: "탐구·실험 퀴즈 →"
  },
  sci_concept: {
    label: "핵심 원리 이해",
    practiceLabel: "원리·도식 노트 →"
  },
  sci_term: {
    label: "과학 용어 쓰기 (주관식)",
    practiceLabel: "미니 가상 실험실 →"
  },
  kor_ox: {
    label: "국어 OX 판별",
    practiceLabel: "OX 국어 판별 →"
  },
  kor_reading: {
    label: "지문 독해",
    practiceLabel: "지문 독해 퀴즈 →"
  },
  kor_concept: {
    label: "핵심 개념·어휘",
    practiceLabel: "개념·구조 노트 →"
  },
  kor_term: {
    label: "핵심 낱말 쓰기 (주관식)",
    practiceLabel: "분류·짝짓기 →"
  },
  han_ox: {
    label: "훈음·한자어 OX 판별",
    practiceLabel: "OX 한자 판별 →"
  },
  han_context: {
    label: "한자어 문맥 이해",
    practiceLabel: "한자어 문맥 퀴즈 →"
  },
  han_meaning: {
    label: "한자 훈음·유래",
    practiceLabel: "한자·유래 노트 →"
  },
  han_word: {
    label: "한자어 쓰기 (주관식)",
    practiceLabel: "획순 따라쓰기 →"
  },
  eco_ox: {
    label: "경제 OX 판별",
    practiceLabel: "OX 경제 판별 →"
  },
  eco_case: {
    label: "실생활 금융 사례",
    practiceLabel: "실생활 금융 퀴즈 →"
  },
  eco_concept: {
    label: "경제·금융 원리",
    practiceLabel: "경제·금융 노트 →"
  },
  eco_term: {
    label: "경제 용어 쓰기 (주관식)",
    practiceLabel: "경제 시뮬레이션 →"
  },
  cod_ox: {
    label: "코딩 OX 판별",
    practiceLabel: "OX 코딩 판별 →"
  },
  cod_logic: {
    label: "알고리즘 추론",
    practiceLabel: "알고리즘 추론 퀴즈 →"
  },
  cod_concept: {
    label: "코딩·논리 원리",
    practiceLabel: "코딩·논리 노트 →"
  },
  cod_term: {
    label: "코딩 용어 쓰기 (주관식)",
    practiceLabel: "로봇 블록 코딩 →"
  }
};

function mapExamModeToSkillKey(mode) {
  if (isCodingSubject()) {
    if (mode === "ox-judge") return "cod_ox";
    if (mode === "source-mc") return "cod_logic";
    if (mode === "spell-type") return "cod_term";
    return "cod_concept";
  }
  if (isEconomySubject()) {
    if (mode === "ox-judge") return "eco_ox";
    if (mode === "source-mc") return "eco_case";
    if (mode === "spell-type") return "eco_term";
    return "eco_concept";
  }
  if (isHanjaSubject()) {
    if (mode === "ox-judge") return "han_ox";
    if (mode === "source-mc") return "han_context";
    if (mode === "spell-type") return "han_word";
    return "han_meaning";
  }
  if (isKoreanSubject()) {
    if (mode === "ox-judge") return "kor_ox";
    if (mode === "source-mc") return "kor_reading";
    if (mode === "spell-type") return "kor_term";
    return "kor_concept";
  }
  if (isScienceSubject()) {
    if (mode === "ox-judge") return "sci_ox";
    if (mode === "source-mc") return "sci_inquiry";
    if (mode === "spell-type") return "sci_term";
    return "sci_concept";
  }
  if (isSocialSubject()) {
    if (mode === "ox-judge") return "ox";
    if (mode === "source-mc") return "source";
    if (mode === "spell-type") return "term";
    return "concept";
  }
  if (mode === "listen-to-ko") return "listening";
  if (mode === "image-to-en") return "image";
  if (mode === "spell-type") return "spelling";
  if (mode === "sentence-order") return "sentence";
  return "vocab";
}

function computeExamSkillStats(answers) {
  const buckets = new Map();
  Object.keys(EXAM_SKILL_META).forEach((key) => {
    buckets.set(key, { key, label: EXAM_SKILL_META[key].label, correct: 0, total: 0 });
  });

  (answers || []).forEach((ans) => {
    const key = mapExamModeToSkillKey(ans.mode);
    const bucket = buckets.get(key);
    if (!bucket) return;
    bucket.total += 1;
    if (ans.correct) bucket.correct += 1;
  });

  return Array.from(buckets.values())
    .filter((b) => b.total > 0)
    .map((b) => ({
      ...b,
      pct: Math.round((b.correct / Math.max(1, b.total)) * 100)
    }));
}

function jumpToTargetedPractice({ courseId, lessonId, skillKey }) {
  stopSpeech();
  if (courseId && state.activeLevelId !== courseId) {
    selectLevel(courseId);
  }
  const activeCourse = getActiveCourse();
  if (lessonId) {
    const targetLesson = activeCourse.lessons.find((l) => l.id === lessonId);
    if (targetLesson && isLessonUnlocked(targetLesson, activeCourse)) {
      selectLesson(lessonId);
    }
  }

  const lesson = getActiveLesson();
  if (isNativeStudySubject()) {
    if (
      (skillKey === "ox" ||
        skillKey === "sci_ox" ||
        skillKey === "kor_ox" ||
        skillKey === "han_ox" ||
        skillKey === "eco_ox" ||
        skillKey === "cod_ox") &&
      isTabUnlockedForLesson("sentences", lesson.id)
    ) {
      switchMode("sentences");
    } else if (
      (skillKey === "source" ||
        skillKey === "sci_inquiry" ||
        skillKey === "kor_reading" ||
        skillKey === "han_context" ||
        skillKey === "eco_case" ||
        skillKey === "cod_logic") &&
      isTabUnlockedForLesson("grammar", lesson.id)
    ) {
      switchMode("grammar");
    } else if (
      (skillKey === "term" ||
        skillKey === "sci_term" ||
        skillKey === "kor_term" ||
        skillKey === "han_word" ||
        skillKey === "eco_term" ||
        skillKey === "cod_term") &&
      isTabUnlockedForLesson("list", lesson.id)
    ) {
      switchMode("list");
    } else {
      switchMode("flashcards");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (skillKey === "image") {
    state.cardStudyMode = "image";
    state.filter = "all";
    saveState();
    switchMode("flashcards");
  } else if (skillKey === "listening") {
    if (isTabUnlockedForLesson("list", lesson.id)) {
      switchMode("list");
    } else {
      state.cardStudyMode = "normal";
      state.filter = "all";
      saveState();
      switchMode("flashcards");
    }
  } else if (skillKey === "sentence") {
    if (isTabUnlockedForLesson("sentences", lesson.id)) {
      switchMode("sentences");
    } else {
      state.cardStudyMode = "normal";
      state.filter = "expression";
      saveState();
      switchMode("flashcards");
    }
  } else if (skillKey === "spelling") {
    if (isTabUnlockedForLesson("spelling", lesson.id)) {
      switchMode("spelling");
    } else if (isTabUnlockedForLesson("quiz", lesson.id)) {
      switchMode("quiz");
    } else {
      state.cardStudyMode = "normal";
      state.filter = "word";
      saveState();
      switchMode("flashcards");
    }
  } else {
    state.cardStudyMode = "normal";
    state.filter = state.reviewSet.size > 0 ? "review" : "all";
    saveState();
    switchMode("flashcards");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildExamDiagnosticSection({ courseId, unitBreakdown, skillBreakdown, lessons, compact = false }) {
  const wrap = document.createElement("div");
  wrap.className = compact ? "exam-diag-card is-compact" : "exam-diag-card";

  const head = document.createElement("div");
  head.className = "exam-diag-head";

  const title = document.createElement("h4");
  title.className = "exam-section-title";
  title.textContent = "영역별 통계 진단 & 맞춤 추가 연습";
  head.append(title);

  const skills = Array.isArray(skillBreakdown) ? [...skillBreakdown] : [];
  const units = Array.isArray(unitBreakdown) ? [...unitBreakdown] : [];

  const weakSkills = skills
    .filter((s) => s.pct < 80)
    .sort((a, b) => a.pct - b.pct);
  const weakUnits = units
    .map((u, idx) => ({
      ...u,
      lessonNumber: u.lessonNumber || idx + 1,
      pct: Math.round((u.correct / Math.max(1, u.total)) * 100)
    }))
    .filter((u) => u.pct < 80)
    .sort((a, b) => a.pct - b.pct);

  const summaryEl = document.createElement("p");
  summaryEl.className = "exam-diag-summary";
  const parts = [];
  if (weakSkills.length > 0) {
    const topWeakSkills = weakSkills
      .slice(0, 2)
      .map((s) => `${s.label}(${s.pct}%)`)
      .join(", ");
    parts.push(`${topWeakSkills} 영역`);
  }
  if (weakUnits.length > 0) {
    const topWeakUnit = weakUnits[0];
    parts.push(`${topWeakUnit.lessonNumber}단원(${topWeakUnit.pct}%)`);
  }

  if (parts.length > 0) {
    summaryEl.textContent = `📊 진단: ${parts.join("과 ")}의 정답률이 낮아 추가 연습이 필요해요. 아래 버튼을 누르면 바로 연습으로 이동해요.`;
    summaryEl.classList.add("is-needs-work");
  } else if (skills.every((s) => s.pct === 100) && units.every((u) => u.correct === u.total)) {
    summaryEl.textContent = "🏆 진단: 모든 영역과 단원에서 100% 완벽하게 맞혔어요!";
    summaryEl.classList.add("is-perfect");
  } else {
    summaryEl.textContent = "👍 진단: 전반적으로 고르게 잘 풀었어요! 틀린 표현만 한 번 더 복습해 보세요.";
  }

  wrap.append(head, summaryEl);

  if (skills.length > 0) {
    const skillList = document.createElement("div");
    skillList.className = "exam-skill-list";

    const sortedSkills = [...skills].sort((a, b) => a.pct - b.pct);
    sortedSkills.forEach((s) => {
      const row = document.createElement("div");
      row.className = "exam-skill-row";

      const meta = EXAM_SKILL_META[s.key] || {
        label: s.label,
        practiceLabel: "추가 연습 →"
      };
      const tier = s.pct < 60 ? "low" : s.pct < 80 ? "mid" : "high";

      const topRow = document.createElement("div");
      topRow.className = "exam-skill-top";

      const labelWrap = document.createElement("div");
      labelWrap.className = "exam-skill-label-wrap";

      const nameEl = document.createElement("span");
      nameEl.className = "exam-skill-name";
      nameEl.textContent = meta.label;

      const statusTag = document.createElement("span");
      statusTag.className = `exam-skill-tag is-${tier}`;
      statusTag.textContent = tier === "low" ? "부족" : tier === "mid" ? "보통" : "우수";

      labelWrap.append(nameEl, statusTag);

      const scoreText = document.createElement("span");
      scoreText.className = "exam-skill-score";
      scoreText.textContent = `${s.correct}/${s.total} (${s.pct}%)`;

      topRow.append(labelWrap, scoreText);

      const barRow = document.createElement("div");
      barRow.className = "exam-skill-bar-row";

      const track = document.createElement("div");
      track.className = "exam-skill-bar-track";
      const fill = document.createElement("div");
      fill.className = `exam-skill-bar-fill is-${tier}`;
      fill.style.width = `${s.pct}%`;
      track.append(fill);

      const linkBtn = document.createElement("button");
      linkBtn.type = "button";
      linkBtn.className = "exam-practice-link-btn";
      if (tier !== "high") {
        linkBtn.classList.add("is-recommended");
      }
      linkBtn.dataset.skillKey = s.key;
      linkBtn.textContent = meta.practiceLabel;
      linkBtn.addEventListener("click", () => {
        jumpToTargetedPractice({
          courseId,
          lessonId: weakUnits[0] ? weakUnits[0].lessonId : undefined,
          skillKey: s.key
        });
      });

      barRow.append(track, linkBtn);
      row.append(topRow, barRow);
      skillList.append(row);
    });

    wrap.append(skillList);
  }

  if (weakUnits.length > 0) {
    const unitWrap = document.createElement("div");
    unitWrap.className = "exam-weak-units-wrap";

    const unitLabel = document.createElement("span");
    unitLabel.className = "exam-weak-units-label";
    unitLabel.textContent = "부족한 단원 바로 복습:";

    const unitRow = document.createElement("div");
    unitRow.className = "exam-weak-units-row";

    weakUnits.slice(0, 3).forEach((u) => {
      const matchedLesson = Array.isArray(lessons)
        ? lessons.find((l) => l.id === u.lessonId || l.number === u.lessonNumber)
        : null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "exam-weak-unit-btn";
      btn.textContent = `${u.lessonNumber}단원${
        matchedLesson ? ` (${matchedLesson.titleKo})` : ""
      } · ${u.correct}/${u.total} (${u.pct}%) 복습 →`;
      btn.addEventListener("click", () => {
        jumpToTargetedPractice({
          courseId,
          lessonId: u.lessonId || (matchedLesson && matchedLesson.id),
          skillKey: weakSkills[0] ? weakSkills[0].key : "vocab"
        });
      });
      unitRow.append(btn);
    });

    unitWrap.append(unitLabel, unitRow);
    wrap.append(unitWrap);
  }

  return wrap;
}

function renderExamPanel() {
  if (!els.examShell) return;
  els.examShell.innerHTML = "";

  const activeCourse = getActiveCourse();
  const examConfigs = getCourseExamConfigs(activeCourse);
  const miniConfigs = getCourseMiniExamConfigs(activeCourse);
  const majorConfigs = getCourseMajorExamConfigs(activeCourse);
  const examConfig = getActiveExamConfig(activeCourse);
  const examLessons = examConfig ? examConfig.lessons : activeCourse.lessons;
  const totalExamQuestions =
    examConfig && examConfig.questionCount ? examConfig.questionCount : FINAL_EXAM_TOTAL_QUESTIONS;

  if (examConfigs.length > 1 && !state.exam) {
    const selectorWrap = document.createElement("div");
    selectorWrap.className = "exam-selector-wrap";

    const buildGroup = (groupLabel, configs, gridClass) => {
      if (!configs || configs.length === 0) return;
      const group = document.createElement("div");
      group.className = "exam-selector-group";

      const heading = document.createElement("p");
      heading.className = "exam-selector-heading";
      heading.textContent = groupLabel;

      const grid = document.createElement("div");
      grid.className = gridClass;
      grid.setAttribute("role", "tablist");
      grid.setAttribute("aria-label", groupLabel);

      configs.forEach((cfg) => {
        const unlocked = isExamConfigUnlocked(cfg);
        const passed = isExamConfigPassed(cfg);
        const isActive = examConfig && cfg.examId === examConfig.examId;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "exam-range-btn";
        if (cfg.kind === "mini") btn.classList.add("is-mini");
        btn.dataset.examId = cfg.examId;
        btn.classList.toggle("is-active", isActive);
        btn.classList.toggle("is-passed", passed);
        btn.classList.toggle("is-locked", !unlocked);
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(isActive));

        const titleSpan = document.createElement("span");
        titleSpan.className = "exam-range-title";
        titleSpan.textContent = cfg.kind === "mini" ? cfg.rangeLabel : cfg.title;

        const statusSpan = document.createElement("span");
        statusSpan.className = "exam-range-status";
        if (passed) {
          statusSpan.textContent = "✓ 합격";
        } else if (unlocked) {
          statusSpan.textContent = cfg.requiresPassword ? "응시 가능" : "바로 응시";
        } else {
          statusSpan.textContent = "🔒 잠김";
        }

        btn.append(titleSpan, statusSpan);
        btn.addEventListener("click", () => {
          if (state.activeExamId === cfg.examId) return;
          state.activeExamId = cfg.examId;
          updateExamTabLabel();
          renderExamPanel();
        });
        grid.append(btn);
      });

      group.append(heading, grid);
      selectorWrap.append(group);
    };

    buildGroup(
      `쪽지시험 (2단원마다 · 단어·표현 ${MINI_EXAM_TOTAL_QUESTIONS}문제 · ${MINI_EXAM_PASS_PCT}점 합격)`,
      miniConfigs,
      "exam-mini-grid"
    );
    buildGroup(
      majorConfigs.length > 1
        ? `정기 시험 (6단원마다 · 종합 ${FINAL_EXAM_TOTAL_QUESTIONS}문제 · ${FINAL_EXAM_PASS_PCT}점 합격)`
        : `종합 시험 (1~6단원 · ${FINAL_EXAM_TOTAL_QUESTIONS}문제 · ${FINAL_EXAM_PASS_PCT}점 합격)`,
      majorConfigs,
      majorConfigs.length > 1 ? "exam-range-switcher" : "exam-range-switcher is-single"
    );

    els.examShell.append(selectorWrap);
  }

  const recordBanner = createSyncedExamRecordBanner(examConfig);
  if (recordBanner) {
    els.examShell.append(recordBanner);
  }

  const card = document.createElement("div");
  card.className = "exam-card";

  // 1. Locked until all units in this exam config are checked
  if (examConfig && !isExamConfigUnlocked(examConfig) && !state.exam) {
    const completedCount = examLessons.filter((lesson) => isHomeworkChecked(lesson.id)).length;
    const remainingCount = examLessons.length - completedCount;

    const hero = document.createElement("div");
    hero.className = "exam-hero";

    const kicker = document.createElement("p");
    kicker.className = "exam-kicker";
    kicker.textContent = examConfig.kicker;

    const title = document.createElement("h3");
    title.className = "exam-title";
    title.textContent = examConfig.title;

    const desc = document.createElement("p");
    desc.className = "exam-desc";
    desc.textContent = examConfig.lockDesc;

    const chips = document.createElement("div");
    chips.className = "exam-meta-chips";
    const metaLabels = examConfig.metaChips || [
      `총 ${totalExamQuestions}문제 (객관식 · 주관식)`,
      "듣기 · 뜻 · 그림 · 스펠링 · 문장",
      "100점 환산 · 부모님 비밀번호"
    ];
    metaLabels.forEach((label) => {
      const chip = document.createElement("span");
      chip.className = "exam-meta-chip";
      chip.textContent = label;
      chips.append(chip);
    });

    hero.append(kicker, title, desc, chips);

    const grid = document.createElement("div");
    grid.className = "exam-status-grid";

    examLessons.forEach((lesson) => {
      const done = isHomeworkChecked(lesson.id);
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "exam-unit-pill";
      pill.classList.toggle("is-done", done);

      const dot = document.createElement("span");
      dot.className = "exam-unit-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.textContent = done ? "✓" : String(lesson.number);

      const textWrap = document.createElement("span");
      textWrap.className = "exam-unit-text";

      const num = document.createElement("span");
      num.className = "exam-unit-num";
      num.textContent = done ? `${lesson.number}단원 완료` : `${lesson.number}단원 남음`;

      const name = document.createElement("span");
      name.className = "exam-unit-name";
      name.textContent = lesson.titleKo;

      textWrap.append(num, name);
      pill.append(dot, textWrap);
      pill.addEventListener("click", () => {
        selectLesson(lesson.id);
        switchMode("quiz");
      });
      grid.append(pill);
    });

    const lockNote = document.createElement("p");
    lockNote.className = "exam-lock-note";
    lockNote.textContent = `아직 ${remainingCount}개 단원이 남았어요. 남은 단원을 눌러 숙제 확인 체크를 완료해 주세요.`;

    card.append(hero, grid, lockNote);
    els.examShell.append(card);
    return;
  }

  // 2. Unlocked: instant start (mini-quiz) or parent password gate (midterm/final/comprehensive)
  if (!state.exam) {
    const hero = document.createElement("div");
    hero.className = "exam-hero";

    const kicker = document.createElement("p");
    kicker.className = "exam-kicker";
    kicker.textContent = examConfig ? examConfig.readyKicker : `${activeCourse.badge} 완료!`;

    const title = document.createElement("h3");
    title.className = "exam-title";
    title.textContent = examConfig ? examConfig.readyTitle : `${activeCourse.badge} 시험 준비 완료`;

    const desc = document.createElement("p");
    desc.className = "exam-desc";
    desc.textContent = examConfig
      ? examConfig.readyDesc
      : "모든 단원을 끝냈어요! 부모님과 함께 비밀번호를 입력하고 시험을 시작해 보세요.";

    const chips = document.createElement("div");
    chips.className = "exam-meta-chips";
    const readyMetaLabels =
      examConfig && examConfig.metaChips
        ? examConfig.metaChips
        : [`총 ${totalExamQuestions}문제 (객관식 · 주관식)`, "듣기 · 뜻 · 그림 · 스펠링 · 문장", "100점 환산"];
    const activeStudentForMeta = getActiveStudent();
    const examAlreadyAwarded = Boolean(
      examConfig &&
        (isExamConfigPassed(examConfig) ||
          rewardsController.hasExamReward({
            subjectKind: activeStudentForMeta.subjectKind || "english",
            courseId: activeCourse.id,
            examId: examConfig.examId
          }))
    );
    readyMetaLabels.forEach((label) => {
      const chip = document.createElement("span");
      chip.className = "exam-meta-chip";
      chip.textContent = label;
      chips.append(chip);
    });
    const rewardChip = document.createElement("span");
    rewardChip.className = "exam-meta-chip";
    rewardChip.textContent = examAlreadyAwarded
      ? "⭐ 별 지급 완료 (재응시 미지급)"
      : "⭐ 최초 합격 1회 별 지급";
    chips.append(rewardChip);

    hero.append(kicker, title, desc, chips);

    if (examConfig && examConfig.requiresPassword === false) {
      const instantWrap = document.createElement("div");
      instantWrap.className = "exam-instant-start";

      const startBtn = document.createElement("button");
      startBtn.type = "button";
      startBtn.id = "btn-start-exam";
      startBtn.className = "exam-start-btn is-instant";
      startBtn.textContent = "쪽지시험 바로 시작";
      startBtn.addEventListener("click", () => {
        state.exam = buildFinalExam(examConfig);
        renderExamPanel();
      });

      instantWrap.append(startBtn);
      card.append(hero, instantWrap);
      els.examShell.append(card);
      return;
    }

    const form = document.createElement("form");
    form.id = "exam-gate-form";
    form.className = "exam-gate-form";

    const label = document.createElement("label");
    label.className = "exam-gate-label";
    label.setAttribute("for", "input-exam-password");
    label.textContent = "응시 비밀번호를 입력해 주세요";

    const row = document.createElement("div");
    row.className = "exam-password-row";

    const input = document.createElement("input");
    input.type = "password";
    input.id = "input-exam-password";
    input.className = "exam-password-input";
    input.setAttribute("inputmode", "numeric");
    input.setAttribute("autocomplete", "off");
    input.placeholder = "부모님 비밀번호 입력";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.id = "btn-start-exam";
    submitBtn.className = "exam-start-btn";
    submitBtn.textContent = "시험 시작";

    row.append(input, submitBtn);

    const errorEl = document.createElement("p");
    errorEl.id = "exam-password-error";
    errorEl.className = "exam-error-msg";
    errorEl.hidden = true;
    errorEl.setAttribute("role", "alert");

    form.append(label, row, errorEl);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (input.value.trim() !== FINAL_EXAM_PASSWORD) {
        errorEl.textContent = "비밀번호가 맞지 않아요. 부모님께 비밀번호를 확인해 주세요.";
        errorEl.hidden = false;
        input.focus();
        input.select();
        return;
      }
      state.exam = buildFinalExam(examConfig);
      renderExamPanel();
    });

    card.append(hero, form);
    els.examShell.append(card);
    return;
  }

  const exam = state.exam;

  // 3. Result report card
  if (exam.finished) {
    const total = exam.questions.length;
    const pct = Math.round((exam.score / total) * 100);
    const passPct = exam.passPct || FINAL_EXAM_PASS_PCT;
    const isPass = pct >= passPct;
    let gradeText = "FAIL · 재시험 필요";
    if (pct === 100) {
      gradeText = "만점 합격! 🏆";
    } else if (pct >= passPct) {
      gradeText = "합격! 🏅";
    }

    const reportHead = document.createElement("div");
    reportHead.className = "exam-report-head";

    const badge = document.createElement("span");
    badge.className = "exam-grade-badge";
    badge.classList.toggle("is-pass", isPass);
    badge.classList.toggle("is-fail", !isPass);
    badge.textContent = gradeText;

    const scoreEl = document.createElement("p");
    scoreEl.className = "exam-report-score";
    scoreEl.textContent = `${exam.score} / ${total} (${pct}점)`;

    const activeCourse = getActiveCourse();
    const reportLessons = exam.lessons || examLessons;
    const subEl = document.createElement("p");
    subEl.className = "exam-report-sub";
    subEl.textContent = isPass
      ? exam.kind === "mini"
        ? `${activeCourse.badge} ${exam.shortTitle}에서 ${passPct}점 이상으로 합격했어요! 다음 단원이 열리고 점수가 실시간으로 기록되었어요.`
        : `${activeCourse.badge} ${exam.shortTitle || "종합 시험"}에서 ${passPct}점 이상으로 합격했어요! 점수가 실시간으로 기록되었어요.`
      : `${passPct}점 이상이어야 합격이에요. 아래 재시험 버튼으로 새로운 문제에 다시 도전하세요!`;

    reportHead.append(badge, scoreEl, subEl);

    if (isPass && exam.retryTotalCount > 0) {
      const retryBadge = document.createElement("p");
      retryBadge.className = "retry-cleared-badge";
      retryBadge.textContent = `✅ 틀린 ${exam.retryTotalCount}문제까지 모두 다시 풀어 정복했어요!`;
      reportHead.append(retryBadge);
    }

    if (isPass && exam.rewardSummary) {
      const rw = exam.rewardSummary;
      const rewardBanner = document.createElement("div");
      rewardBanner.className = `exam-reward-banner${rw.totalAdded > 0 ? "" : " is-repeat"}`;

      const rwHead = document.createElement("div");
      rwHead.className = "exam-reward-head";
      const rwTitle = document.createElement("p");
      rwTitle.className = "exam-reward-title";
      rwTitle.textContent =
        rw.totalAdded > 0
          ? `⭐ +${rw.totalAdded}별 적립 완료!`
          : "⭐ 이미 통과한 시험이에요 (별은 최초 1회만 지급)";
      const rwBal = document.createElement("span");
      rwBal.className = "exam-reward-balance";
      rwBal.textContent = `현재 보유 별: ${rw.newBalance}별`;
      rwHead.append(rwTitle, rwBal);
      rewardBanner.append(rwHead);

      if (rw.totalAdded > 0 && Array.isArray(rw.breakdown) && rw.breakdown.length > 0) {
        const chipsWrap = document.createElement("div");
        chipsWrap.className = "exam-reward-chips";
        rw.breakdown.forEach((b) => {
          const chip = document.createElement("span");
          chip.className = "exam-reward-chip";
          chip.textContent = `${b.label} +${b.amount}별`;
          chipsWrap.append(chip);
        });
        rewardBanner.append(chipsWrap);
      }

      const shopBtn = document.createElement("button");
      shopBtn.type = "button";
      shopBtn.className = "exam-reward-shop-btn";
      shopBtn.textContent = "🎁 보상 상점 보기";
      shopBtn.addEventListener("click", () => rewardsController.openModal("shop"));
      rewardBanner.append(shopBtn);

      reportHead.append(rewardBanner);
    }

    const breakdownTitle = document.createElement("h4");
    breakdownTitle.className = "exam-section-title";
    breakdownTitle.textContent = "단원별 맞힌 개수";

    const breakdownGrid = document.createElement("div");
    breakdownGrid.className = "exam-breakdown-grid";

    reportLessons.forEach((lesson) => {
      const unitAnswers = exam.answers.filter((a) => a.lessonId === lesson.id);
      const unitCorrect = unitAnswers.filter((a) => a.correct).length;
      const box = document.createElement("div");
      box.className = "exam-breakdown-item";

      const unitName = document.createElement("span");
      unitName.className = "exam-breakdown-unit";
      unitName.textContent = `${lesson.number}단원 · ${lesson.titleKo}`;

      const unitScore = document.createElement("span");
      unitScore.className = "exam-breakdown-score";
      unitScore.textContent = `${unitCorrect} / ${unitAnswers.length || FINAL_EXAM_QUESTIONS_PER_UNIT}`;

      box.append(unitName, unitScore);
      breakdownGrid.append(box);
    });

    card.append(reportHead, breakdownTitle, breakdownGrid);

    const examUnitBreakdown = reportLessons.map((lesson) => {
      const unitAnswers = exam.answers.filter((a) => a.lessonId === lesson.id);
      return {
        lessonId: lesson.id,
        lessonNumber: lesson.number,
        correct: unitAnswers.filter((a) => a.correct).length,
        total: unitAnswers.length || FINAL_EXAM_QUESTIONS_PER_UNIT
      };
    });
    const examSkillBreakdown = computeExamSkillStats(exam.answers);
    card.append(
      buildExamDiagnosticSection({
        courseId: activeCourse.id,
        unitBreakdown: examUnitBreakdown,
        skillBreakdown: examSkillBreakdown,
        lessons: reportLessons
      })
    );

    const wrongAnswers = exam.answers.filter((a) => !a.correct);
    if (wrongAnswers.length === 0) {
      const perfect = document.createElement("p");
      perfect.className = "exam-perfect-note";
      perfect.textContent = `${total}문제를 모두 맞혔어요! 정말 대단해요!`;
      card.append(perfect);
    } else {
      const wrongTitle = document.createElement("h4");
      wrongTitle.className = "exam-section-title";
      wrongTitle.textContent = `다시 볼 문제 (${wrongAnswers.length})`;

      const wrongList = document.createElement("div");
      wrongList.className = "exam-wrong-list";

      wrongAnswers.forEach((ans) => {
        const row = document.createElement("div");
        row.className = "exam-wrong-row";

        const text = document.createElement("div");
        text.className = "exam-wrong-text";

        const en = document.createElement("span");
        en.className = "exam-wrong-en";
        en.textContent = ans.item.en;

        const ko = document.createElement("span");
        ko.className = "exam-wrong-ko";
        ko.textContent = `${ans.lessonNumber}단원 · ${ans.item.ko}`;

        text.append(en, ko);
        row.append(text);

        if (!isNativeStudySubject()) {
          const speakBtn = document.createElement("button");
          speakBtn.type = "button";
          speakBtn.className = "mini-speak-btn";
          speakBtn.dataset.speakId = `exam-wrong-${ans.item.id}`;
          speakBtn.textContent = getSubjectLabels().speakBtn;
          speakBtn.addEventListener("click", () => {
            speakSingle(ans.item.en, `exam-wrong-${ans.item.id}`);
          });
          row.append(speakBtn);
        }

        wrongList.append(row);
      });

      card.append(wrongTitle, wrongList);
    }

    const actions = document.createElement("div");
    actions.className = "exam-report-actions";

    const retakeBtn = document.createElement("button");
    retakeBtn.type = "button";
    retakeBtn.id = "btn-retake-exam";
    retakeBtn.className = "quiz-restart-btn";
    retakeBtn.textContent =
      exam.requiresPassword === false
        ? isPass
          ? "다시 풀어 보기 (새 문제로 출제)"
          : "재시험 보기 (새 문제로 출제)"
        : isPass
        ? "다시 시험 보기 (새 문제로 출제 · 비밀번호 입력)"
        : "재시험 보기 (새 문제로 출제 · 비밀번호 입력)";
    retakeBtn.addEventListener("click", () => {
      stopSpeech();
      state.exam = null;
      renderExamPanel();
    });

    actions.append(retakeBtn);
    card.append(actions);
    els.examShell.append(card);
    return;
  }

  // 4. Active exam question
  const q = exam.retryPhase
    ? exam.retryQuestions[exam.retryIndex]
    : exam.questions[exam.index];
  const answered = exam.selectedOptionId !== null;
  const isCorrect =
    q.mode === "spell-type" || q.mode === "sentence-order" || q.mode === "ox-judge"
      ? Boolean(exam.isCurrentCorrect)
      : exam.selectedOptionId === q.target.id;

  const finalizeExamRecord = (meta, patch, nowIso) => {
    const {
      activeCourse,
      examId,
      matchedCfg,
      entryPassPct,
      wasExamPassedBefore,
      wasCoursePassedBefore,
      isFirstAttempt,
      prevBest,
      prevAttempts,
      total,
      pct
    } = meta;

    exam.finalized = true;

    const nextRecord = {
      lastScore: exam.score,
      total,
      bestScore: Math.max(prevBest, exam.score),
      attempts: prevAttempts + 1,
      inProgress: false,
      answered: total,
      updatedAt: nowIso
    };
    state.quizResults[examId] = nextRecord;
    patch[`quizResults/${examId}`] = nextRecord;

    const examLessonsForRecord = exam.lessons || examLessons;
    const unitBreakdown = examLessonsForRecord.map((l) => {
      const unitAns = exam.answers.filter((a) => a.lessonId === l.id);
      return {
        lessonId: l.id,
        lessonNumber: l.number,
        correct: unitAns.filter((a) => a.correct).length,
        total: unitAns.length || FINAL_EXAM_QUESTIONS_PER_UNIT
      };
    });
    const skillBreakdown = computeExamSkillStats(exam.answers);
    const wrongItems = exam.answers
      .filter((a) => !a.correct)
      .map((a) => ({
        id: a.item.id,
        en: a.item.en,
        ko: a.item.ko,
        lessonNumber: a.lessonNumber
      }));
    const historyId = `ex-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const historyEntry = {
      id: historyId,
      courseId: activeCourse.id,
      courseBadge:
        examConfigs.length > 1 && matchedCfg
          ? `${activeCourse.badge} · ${matchedCfg.shortTitle}`
          : activeCourse.badge,
      courseTitle:
        examConfigs.length > 1 && matchedCfg
          ? `${activeCourse.title} (${matchedCfg.title})`
          : activeCourse.title,
      examId,
      passPct: entryPassPct,
      score: exam.score,
      total,
      pct,
      retriedWrongCount: exam.retryTotalCount || 0,
      gradeText: pct === 100 ? "만점 합격! 🏆" : pct >= entryPassPct ? "합격! 🏅" : "FAIL · 재시험 필요",
      unitBreakdown,
      skillBreakdown,
      wrongItems,
      finishedAt: nowIso
    };
    state.examHistory[historyId] = historyEntry;
    patch[`examHistory/${historyId}`] = historyEntry;

    if (pct >= entryPassPct) {
      const activeStudent = getActiveStudent();
      const subjectKind = activeStudent.subjectKind || "english";
      const examKind = exam.kind || (matchedCfg && matchedCfg.kind) || "comprehensive";
      const isLevelCompleted = examKind !== "mini" && isCoursePassed(activeCourse);
      exam.rewardSummary = rewardsController.awardForExamPass({
        subjectKind,
        subjectName: activeStudent.subjectName || "영어",
        courseId: activeCourse.id,
        courseBadge: activeCourse.badge,
        examId,
        examTitle: (matchedCfg && matchedCfg.shortTitle) || exam.shortTitle || "종합 시험",
        examKind,
        pct,
        isFirstAttempt,
        isLevelCompleted,
        alreadyPassedBefore: wasExamPassedBefore,
        wasCourseAlreadyPassed: wasCoursePassedBefore
      });
      celebrateBurst({ intensity: "big", palette: subjectKind });
      showFloatingPraise({
        text: pct === 100 ? "🏆 만점 합격!" : "🏅 시험 합격!",
        tone: "gold"
      });
    }

    state.lastExamItemIds[examId] = exam.questions.map((item) => item.target.id);

    state.lastFinalExamDetail = {
      examId,
      score: exam.score,
      total,
      unitBreakdown,
      wrongItemIds: wrongItems.map((w) => w.id),
      finishedAt: nowIso
    };
  };

  const submitExamAnswer = (correct, selectedId, submittedText = "") => {
    exam.selectedOptionId = selectedId;
    exam.submittedAnswer = submittedText;
    exam.isCurrentCorrect = Boolean(correct);

    const patch = {};
    const activeCourse = getActiveCourse();
    const examId = exam.examId || activeCourse.examId;
    const nowIso = new Date().toISOString();

    if (exam.retryPhase) {
      if (correct) {
        exam.retryClearedCount += 1;
        const allRetryDone =
          exam.retryIndex >= exam.retryQuestions.length - 1 &&
          exam.retryMissedNext.length === 0;
        if (allRetryDone && !exam.finalized && exam.pendingPassMeta) {
          finalizeExamRecord(exam.pendingPassMeta, patch, nowIso);
        } else {
          showFloatingPraise({ text: "✨ 오답 정복!", tone: "correct" });
        }
      } else {
        exam.retryMissedNext.push(cloneQuestionForRetry(q));
        pulseElement(els.examShell, "wrong");
        showFloatingPraise({ text: "한 번 더 도전!", tone: "wrong" });
      }
    } else {
      if (correct) {
        exam.score += 1;
      } else {
        exam.wrongQueue.push(q);
        if (q.mode !== "ox-judge" && q.mode !== "source-mc") {
          state.reviewSet.add(q.target.id);
          state.masteredSet.delete(q.target.id);
          patch[`review/${q.target.id}`] = true;
          patch[`mastered/${q.target.id}`] = null;
        }
      }

      exam.answers.push({
        lessonId: q.lessonId,
        lessonNumber: q.lessonNumber,
        lessonTitleKo: q.lessonTitleKo,
        mode: q.mode,
        item: q.target,
        correct: Boolean(correct)
      });

      const answeredCount = exam.index + 1;
      const total = exam.questions.length;
      const isLastQuestion = answeredCount >= total;
      const prev = state.quizResults[examId];
      const prevBest = prev ? prev.bestScore : 0;
      const prevAttempts = prev ? prev.attempts : 0;

      if (!isLastQuestion) {
        const nextRecord = {
          lastScore: exam.score,
          total,
          bestScore: prevBest,
          attempts: prevAttempts,
          inProgress: true,
          answered: answeredCount,
          updatedAt: nowIso
        };
        state.quizResults[examId] = nextRecord;
        patch[`quizResults/${examId}`] = nextRecord;
      } else if (!exam.finalized) {
        const matchedCfg = examConfigs.find((c) => c.examId === examId) || examConfig;
        const entryPassPct = exam.passPct || (matchedCfg && matchedCfg.passPct) || FINAL_EXAM_PASS_PCT;
        const wasExamPassedBefore = matchedCfg
          ? isExamConfigPassed(matchedCfg)
          : Boolean(
              prev &&
                prev.total > 0 &&
                (Number(prev.attempts || 0) > 0 || !prev.inProgress) &&
                Math.round((prev.bestScore / prev.total) * 100) >= entryPassPct
            );
        const wasCoursePassedBefore = isCoursePassed(activeCourse);
        const hasPreviousExamAttempt =
          prevAttempts > 0 ||
          Object.values(state.examHistory || {}).some((h) => h && h.examId === examId);
        const isFirstAttempt = !hasPreviousExamAttempt;
        const pct = Math.round((exam.score / Math.max(1, total)) * 100);
        const meta = {
          activeCourse,
          examId,
          matchedCfg,
          entryPassPct,
          wasExamPassedBefore,
          wasCoursePassedBefore,
          isFirstAttempt,
          prevBest,
          prevAttempts,
          total,
          pct
        };

        if (pct >= entryPassPct && exam.wrongQueue.length > 0) {
          exam.pendingPassMeta = meta;
          const nextRecord = {
            lastScore: exam.score,
            total,
            bestScore: prevBest,
            attempts: prevAttempts,
            inProgress: true,
            answered: total,
            updatedAt: nowIso
          };
          state.quizResults[examId] = nextRecord;
          patch[`quizResults/${examId}`] = nextRecord;
          showFloatingPraise({ text: "점수 통과! 오답만 마저 풀어요", tone: "correct" });
        } else {
          finalizeExamRecord(meta, patch, nowIso);
        }
      }
    }

    saveState();
    renderHeaderAndNav();
    renderUnitBanner();
    updateExamTabLabel();
    speakSingle(q.target.en, "exam-listen");
    renderExamPanel();
    sendFirebasePatch(patch);
  };

  const headerRow = document.createElement("div");
  headerRow.className = "exam-header-row";

  const prog = document.createElement("span");
  prog.className = "quiz-progress-text";
  prog.textContent = exam.retryPhase
    ? `오답 ${exam.retryIndex + 1} / ${exam.retryQuestions.length}`
    : `문제 ${exam.index + 1} / ${exam.questions.length}`;

  const metaGroup = document.createElement("div");
  metaGroup.className = "exam-header-meta";

  const scorePill = document.createElement("span");
  scorePill.className = "quiz-score-pill";
  scorePill.textContent = exam.retryPhase
    ? `남은 오답: ${Math.max(0, exam.retryTotalCount - exam.retryClearedCount)}문제`
    : `현재 맞힌 개수: ${exam.score}`;

  const quitBtn = document.createElement("button");
  quitBtn.type = "button";
  quitBtn.id = "btn-quit-exam";
  quitBtn.className = "exam-quit-btn";
  quitBtn.textContent = "그만두기";
  quitBtn.addEventListener("click", () => {
    const examLabel = exam.shortTitle || "종합 시험";
    const examWithParticle = examLabel.endsWith("시험") ? `${examLabel}을` : `${examLabel}를`;
    const pwdNote =
      exam.requiresPassword === false ? "" : " (다시 시작하려면 비밀번호가 필요합니다)";
    const ok = exam.retryPhase
      ? window.confirm(
          `오답 다시 풀기를 종료할까요? 틀린 문제를 모두 맞히기 전에는 시험 통과가 저장되지 않습니다.${pwdNote}`
        )
      : window.confirm(`진행 중인 ${examWithParticle} 종료할까요?${pwdNote}`);
    if (!ok) return;
    stopSpeech();
    state.exam = null;
    renderExamPanel();
  });

  metaGroup.append(scorePill, quitBtn);
  headerRow.append(prog, metaGroup);

  const progBar = document.createElement("div");
  progBar.className = "exam-progress-bar";
  const progFill = document.createElement("div");
  progFill.className = "exam-progress-fill";
  if (exam.retryPhase) {
    progFill.style.width = `${Math.round(
      (exam.retryClearedCount / Math.max(1, exam.retryTotalCount)) * 100
    )}%`;
  } else {
    const doneSteps = exam.index + (answered ? 1 : 0);
    progFill.style.width = `${Math.round((doneSteps / exam.questions.length) * 100)}%`;
  }
  progBar.append(progFill);

  const promptCard = document.createElement("div");
  promptCard.className = "quiz-prompt-card";

  const examLabels = getSubjectLabels();
  const originBadge = document.createElement("span");
  originBadge.className = "exam-unit-origin";
  originBadge.textContent = examLabels.isKnowledge
    ? `${q.lessonNumber}단원 · ${q.lessonTitleKo}`
    : `Lesson ${q.lessonNumber} · ${q.lessonTitleKo}`;

  const kindLabel = document.createElement("p");
  kindLabel.className = "quiz-kind-label";
  if (q.mode === "ox-judge") {
    kindLabel.textContent = examLabels.oxPrompt;
  } else if (q.mode === "source-mc") {
    kindLabel.textContent = examLabels.sourcePrompt;
  } else if (q.mode === "spell-type") {
    kindLabel.textContent = examLabels.spellPrompt;
  } else if (q.mode === "sentence-order") {
    kindLabel.textContent = examLabels.orderPrompt;
  } else if (q.mode === "en-to-ko") {
    kindLabel.textContent = examLabels.enToKoPrompt;
  } else if (q.mode === "ko-to-en") {
    kindLabel.textContent = examLabels.koToEnPrompt;
  } else if (q.mode === "image-to-en") {
    kindLabel.textContent = examLabels.imageToEnPrompt;
  } else {
    kindLabel.textContent = examLabels.listenToKoPrompt;
  }

  promptCard.append(originBadge, kindLabel);

  if (q.mode === "ox-judge") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text social-quiz-ox-text";
    promptText.textContent = q.oxStatement;
    promptCard.append(promptText);
  } else if (q.mode === "source-mc") {
    const accentCls = isCodingSubject()
      ? " is-coding"
      : isEconomySubject()
      ? " is-economy"
      : isHanjaSubject()
      ? " is-hanja"
      : isKoreanSubject()
      ? " is-korean"
      : isScienceSubject()
      ? " is-science"
      : "";
    const srcWrap = document.createElement("div");
    srcWrap.className = `social-source-box is-inline${accentCls}`;
    const srcTag = document.createElement("span");
    srcTag.className = `social-source-tag${accentCls}`;
    srcTag.textContent = q.sourceTag || "📋 자료";
    const srcBody = document.createElement("p");
    srcBody.className = "social-source-text";
    srcBody.textContent = q.sourceBox;
    srcWrap.append(srcTag, srcBody);

    const qText = document.createElement("p");
    qText.className = "social-source-question";
    qText.textContent = `Q. ${q.questionText}`;

    promptCard.append(srcWrap, qText);
  } else if (q.mode === "spell-type") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text";
    promptText.textContent = q.target.ko;

    const hintPill = document.createElement("div");
    hintPill.className = "exam-spell-hint";
    hintPill.textContent = `${examLabels.spellHintPrefix}: ${q.firstLetterHint}`;

    promptCard.append(promptText, hintPill);
  } else if (q.mode === "sentence-order") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text";
    promptText.textContent = q.target.ko;
    promptCard.append(promptText);
  } else if (q.mode === "en-to-ko") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text is-english";
    promptText.textContent = q.target.en;
    promptCard.append(promptText);

    if (!examLabels.isNativeStudy) {
      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "mini-speak-btn";
      speakBtn.dataset.speakId = "exam-listen";
      speakBtn.textContent = examLabels.listenBtn;
      speakBtn.addEventListener("click", () => speakSingle(q.target.en, "exam-listen"));
      promptCard.append(speakBtn);
    }
  } else if (q.mode === "ko-to-en") {
    const promptText = document.createElement("p");
    promptText.className = "quiz-prompt-text";
    promptText.textContent = q.target.ko;
    promptCard.append(promptText);
  } else if (q.mode === "image-to-en") {
    const courseLessons = getActiveLessons();
    const targetLesson = courseLessons.find((l) => l.id === q.lessonId) || courseLessons[0];
    const sceneBox = document.createElement("div");
    sceneBox.className = "quiz-scene-frame";
    sceneBox.innerHTML = renderSceneSvg(q.target, targetLesson);

    const cue = document.createElement("p");
    cue.className = "quiz-scene-cue";
    cue.textContent = q.target.sceneHint || "";

    promptCard.append(sceneBox);
    if (q.target.sceneHint) {
      promptCard.append(cue);
    }
  } else {
    if (answered || !supportsPronunciation) {
      const revealedText = document.createElement("p");
      revealedText.className = "quiz-prompt-text is-english";
      revealedText.textContent = q.target.en;
      promptCard.append(revealedText);
    }

    if (supportsPronunciation) {
      const listenBtn = document.createElement("button");
      listenBtn.type = "button";
      listenBtn.className = "exam-listen-btn";
      listenBtn.dataset.speakId = "exam-listen";
      listenBtn.textContent = examLabels.speakBtn;
      listenBtn.addEventListener("click", () => speakSingle(q.target.en, "exam-listen"));
      promptCard.append(listenBtn);
    }
  }

  if (exam.retryPhase) {
    const pctNow = Math.round((exam.score / Math.max(1, exam.questions.length)) * 100);
    card.append(
      headerRow,
      progBar,
      createRetryWrongBanner({
        round: exam.retryRound,
        cleared: exam.retryClearedCount,
        total: exam.retryTotalCount,
        desc: `점수는 통과했어요! (${exam.score}/${exam.questions.length} · ${pctNow}점) 틀린 문제를 모두 맞혀야 시험 통과 인정과 다음 단계 열림이 반영돼요.`
      }),
      promptCard
    );
  } else {
    card.append(headerRow, progBar, promptCard);
  }

  if (q.mode === "ox-judge") {
    const oxGrid = document.createElement("div");
    oxGrid.className = "social-ox-choices is-compact";
    [
      { val: "O", icon: "⭕", sub: "맞는 설명이에요" },
      { val: "X", icon: "❌", sub: "틀린 설명이에요" }
    ].forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `social-ox-btn is-${opt.val.toLowerCase()}`;
      btn.dataset.oxValue = opt.val;
      btn.disabled = answered;
      if (answered) {
        if (opt.val === q.oxAnswer) {
          btn.classList.add("is-correct");
        } else if (opt.val === exam.selectedOptionId) {
          btn.classList.add("is-wrong");
        }
      }
      btn.innerHTML = `<span class="social-ox-symbol">${opt.icon}</span><span class="social-ox-label">${opt.sub}</span>`;
      btn.addEventListener("click", () => {
        if (exam.selectedOptionId !== null) return;
        submitExamAnswer(opt.val === q.oxAnswer, opt.val, opt.val);
      });
      oxGrid.append(btn);
    });
    card.append(oxGrid);
  } else if (q.mode === "spell-type") {
    const spellForm = document.createElement("form");
    spellForm.className = "exam-spell-form";

    const spellInput = document.createElement("input");
    spellInput.type = "text";
    spellInput.id = "exam-spell-input";
    spellInput.className = "exam-spell-input";
    spellInput.autocomplete = "off";
    spellInput.autocapitalize = "none";
    spellInput.spellcheck = false;
    spellInput.placeholder = examLabels.spellPlaceholder(q.firstLetterHint);
    spellInput.value = answered ? exam.submittedAnswer : "";
    spellInput.disabled = answered;
    if (answered) {
      spellInput.classList.add(isCorrect ? "is-correct" : "is-wrong");
    }

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.id = "btn-exam-spell-submit";
    submitBtn.className = "quiz-next-btn";
    submitBtn.textContent = "정답 확인";
    submitBtn.disabled = answered;

    spellForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (exam.selectedOptionId !== null) return;
      const rawInput = spellInput.value.trim();
      if (!rawInput) return;
      const correct = normalizeSpellAnswer(rawInput) === normalizeSpellAnswer(q.target.en);
      submitExamAnswer(correct, correct ? q.target.id : "__spell_wrong__", rawInput);
    });

    spellForm.append(spellInput, submitBtn);
    card.append(spellForm);
  } else if (q.mode === "sentence-order") {
    const orderWrap = document.createElement("div");
    orderWrap.className = "exam-order-wrap";

    const tray = document.createElement("div");
    tray.className = "exam-order-tray";
    if (answered) {
      tray.classList.add(isCorrect ? "is-correct" : "is-wrong");
    }

    if (exam.orderPickedIndices.length === 0) {
      const placeholder = document.createElement("span");
      placeholder.className = "exam-order-placeholder";
      placeholder.textContent = "아래 단어 블록을 순서대로 눌러 문장을 만드세요";
      tray.append(placeholder);
    } else {
      exam.orderPickedIndices.forEach((wordIdx, posIdx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "sentence-word-chip is-selected";
        chip.textContent = q.shuffledWords[wordIdx];
        chip.disabled = answered;
        chip.addEventListener("click", () => {
          if (answered) return;
          exam.orderPickedIndices.splice(posIdx, 1);
          renderExamPanel();
        });
        tray.append(chip);
      });
    }

    const bank = document.createElement("div");
    bank.className = "exam-order-bank";
    q.shuffledWords.forEach((word, wordIdx) => {
      const used = exam.orderPickedIndices.includes(wordIdx);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sentence-word-chip";
      chip.textContent = word;
      chip.disabled = answered || used;
      chip.classList.toggle("is-used", used);
      chip.addEventListener("click", () => {
        if (answered || used) return;
        exam.orderPickedIndices.push(wordIdx);
        renderExamPanel();
      });
      bank.append(chip);
    });

    const actionRow = document.createElement("div");
    actionRow.className = "exam-order-actions";

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "secondary-btn";
    clearBtn.textContent = "다시 고르기";
    clearBtn.disabled = answered || exam.orderPickedIndices.length === 0;
    clearBtn.addEventListener("click", () => {
      exam.orderPickedIndices = [];
      renderExamPanel();
    });

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.id = "btn-exam-order-submit";
    checkBtn.className = "quiz-next-btn";
    checkBtn.textContent = "정답 확인";
    checkBtn.disabled = answered || exam.orderPickedIndices.length !== q.shuffledWords.length;
    checkBtn.addEventListener("click", () => {
      if (exam.selectedOptionId !== null) return;
      const built = exam.orderPickedIndices.map((idx) => q.shuffledWords[idx]).join(" ");
      const correct = normalizeSpellAnswer(built) === normalizeSpellAnswer(q.target.en);
      submitExamAnswer(correct, correct ? q.target.id : "__order_wrong__", built);
    });

    actionRow.append(clearBtn, checkBtn);
    orderWrap.append(tray, bank, actionRow);
    card.append(orderWrap);
  } else {
    const optionsGrid = document.createElement("div");
    optionsGrid.className = q.mode === "source-mc" ? "social-source-options" : "quiz-options";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      if (!examLabels.isNativeStudy && (q.mode === "ko-to-en" || q.mode === "image-to-en")) {
        btn.classList.add("is-english");
      }
      btn.textContent = opt.label;
      btn.disabled = answered;

      if (answered) {
        if (opt.id === q.target.id) {
          btn.classList.add("is-correct");
        } else if (opt.id === exam.selectedOptionId) {
          btn.classList.add("is-wrong");
        }
      } else if (exam.pendingOptionId === opt.id) {
        btn.classList.add("is-picked");
        btn.setAttribute("aria-pressed", "true");
      }

      btn.addEventListener("click", () => {
        if (exam.selectedOptionId !== null) return;
        exam.pendingOptionId = opt.id;
        exam.pendingOptionLabel = opt.label;
        renderExamPanel();
      });

      optionsGrid.append(btn);
    });

    card.append(optionsGrid);

    if (!answered) {
      const confirmRow = document.createElement("div");
      confirmRow.className = "mc-confirm-row";

      const confirmBtn = document.createElement("button");
      confirmBtn.type = "button";
      confirmBtn.id = "btn-exam-mc-confirm";
      confirmBtn.className = "quiz-next-btn mc-confirm-btn";
      confirmBtn.disabled = !exam.pendingOptionId;
      confirmBtn.textContent = exam.pendingOptionId ? "정답 확인" : "보기를 먼저 골라 주세요";
      confirmBtn.addEventListener("click", () => {
        if (exam.selectedOptionId !== null || !exam.pendingOptionId) return;
        const pickedId = exam.pendingOptionId;
        const pickedLabel = exam.pendingOptionLabel || "";
        exam.pendingOptionId = null;
        exam.pendingOptionLabel = "";
        submitExamAnswer(pickedId === q.target.id, pickedId, pickedLabel);
      });

      confirmRow.append(confirmBtn);
      card.append(confirmRow);
    }
  }

  if (answered) {
    const feedback = document.createElement("div");
    feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;

    const msgWrap = document.createElement("div");
    const msg = document.createElement("span");
    if (q.mode === "ox-judge") {
      msg.textContent = isCorrect
        ? `정답이에요! (${q.oxAnswer})`
        : `아쉬워요! 정답은 "${q.oxAnswer}"예요.`;
    } else if (q.mode === "source-mc") {
      msg.textContent = isCorrect
        ? `정답이에요! (${q.target.ko})`
        : `아쉬워요! 정답은 "${q.target.ko}"예요.`;
    } else {
      const revealAnswer =
        q.mode === "ko-to-en" || q.mode === "image-to-en" || q.mode === "spell-type" || q.mode === "sentence-order"
          ? q.target.en
          : q.target.ko;
      msg.textContent = isCorrect
        ? `정답이에요! (${q.target.en} = ${q.target.ko})`
        : examLabels.isNativeStudy
        ? `아쉬워요! 정답은 "${revealAnswer}"예요.`
        : `아쉬워요! 정답은 "${revealAnswer}"예요. 복습할 카드에 담아 두었어요.`;
    }
    msgWrap.append(msg);
    if (q.explain) {
      const exp = document.createElement("p");
      exp.className = "grammar-explain-text";
      exp.textContent = q.explain;
      msgWrap.append(exp);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "quiz-next-btn";
    if (!exam.retryPhase) {
      if (exam.index < exam.questions.length - 1) {
        nextBtn.textContent = "다음 문제";
      } else if (
        exam.pendingPassMeta &&
        exam.wrongQueue.length > 0 &&
        !exam.finalized
      ) {
        nextBtn.textContent = `틀린 문제 다시 풀기 (${exam.wrongQueue.length}문제)`;
      } else {
        nextBtn.textContent = "시험 결과 보기";
      }
    } else if (exam.retryIndex < exam.retryQuestions.length - 1) {
      nextBtn.textContent = "다음 오답 문제";
    } else if (exam.retryMissedNext.length > 0) {
      nextBtn.textContent = `남은 오답 다시 풀기 (${exam.retryMissedNext.length}문제)`;
    } else {
      nextBtn.textContent = "완료! 시험 결과 보기";
    }
    nextBtn.addEventListener("click", () => {
      if (!exam.retryPhase) {
        if (exam.index < exam.questions.length - 1) {
          exam.index += 1;
          resetSessionAnswerUi(exam);
        } else if (
          exam.pendingPassMeta &&
          exam.wrongQueue.length > 0 &&
          !exam.finalized
        ) {
          exam.retryPhase = true;
          exam.retryQuestions = exam.wrongQueue.map(cloneQuestionForRetry);
          exam.retryIndex = 0;
          exam.retryRound = 1;
          exam.retryMissedNext = [];
          exam.retryTotalCount = exam.wrongQueue.length;
          exam.retryClearedCount = 0;
          resetSessionAnswerUi(exam);
        } else {
          exam.finished = true;
        }
      } else if (exam.retryIndex < exam.retryQuestions.length - 1) {
        exam.retryIndex += 1;
        resetSessionAnswerUi(exam);
      } else if (exam.retryMissedNext.length > 0) {
        exam.retryQuestions = exam.retryMissedNext;
        exam.retryMissedNext = [];
        exam.retryIndex = 0;
        exam.retryRound += 1;
        resetSessionAnswerUi(exam);
      } else {
        exam.retryPhase = false;
        exam.finished = true;
      }
      renderExamPanel();
    });

    feedback.append(msgWrap, nextBtn);
    card.append(feedback);
  }

  els.examShell.append(card);

  const spokenKey = exam.retryPhase
    ? `r${exam.retryRound}-${exam.retryIndex}`
    : `m-${exam.index}`;
  if (!answered && q.mode === "listen-to-ko" && supportsPronunciation && exam.spokenQuestionIndex !== spokenKey) {
    exam.spokenQuestionIndex = spokenKey;
    speakSingle(q.target.en, "exam-listen");
  }
}

function getGradeLabelForPct(pct) {
  if (pct >= 90) return "최우수 🏅";
  if (pct >= 80) return "우수 🌟";
  if (pct >= 70) return "통과 👍";
  return "복습 필요 💪";
}

function renderRecordsPanel() {
  if (!els.recordsShell) return;
  els.recordsShell.innerHTML = "";

  const intro = document.createElement("div");
  intro.className = "records-intro-card";

  const kicker = document.createElement("p");
  kicker.className = "records-intro-kicker";
  kicker.textContent = "스스로 학습 & 부모님 확인 리포트";

  const activeStudent = getActiveStudent();
  const activeCourses = getActiveCourses();

  const introTitle = document.createElement("h3");
  introTitle.className = "records-intro-title";
  introTitle.textContent = `${activeStudent.name}(${activeStudent.gradeLabel}) 전체 레벨 시험 기록`;

  const introDesc = document.createElement("p");
  introDesc.className = "records-intro-desc";
  introDesc.textContent =
    "종합 시험을 볼 때마다 점수와 단원별 결과, 틀린 표현이 누적 저장되어 아이와 부모님이 함께 확인할 수 있어요. (새 과정이 추가되어도 자동으로 함께 관리됩니다)";

  intro.append(kicker, introTitle, introDesc);
  els.recordsShell.append(intro);

  const allHistory = Object.values(state.examHistory).sort((a, b) =>
    String(b.finishedAt || "").localeCompare(String(a.finishedAt || ""))
  );

  // Course summary grid (dynamically scales for Level 1, Level 2, Level 3, etc.)
  const courseGrid = document.createElement("div");
  courseGrid.className = "records-course-grid";

  activeCourses.forEach((course) => {
    const courseCard = document.createElement("article");
    courseCard.className = "records-course-card";
    if (course.id === state.activeLevelId) {
      courseCard.classList.add("is-active-course");
    }

    const head = document.createElement("div");
    head.className = "records-course-head";

    const badge = document.createElement("span");
    badge.className = "records-course-badge";
    badge.textContent = course.badge;

    const checkedCount = getCheckedLessonsCount(course);
    const hwStatus = document.createElement("span");
    hwStatus.className = "record-history-date";
    hwStatus.textContent = `숙제 ${checkedCount}/${course.lessons.length}단원`;

    head.append(badge, hwStatus);

    const cTitle = document.createElement("h4");
    cTitle.className = "records-course-title";
    cTitle.textContent = course.title;

    const courseConfigs = getCourseExamConfigs(course);
    const courseExamIds = new Set(courseConfigs.map((c) => c.examId));
    const courseHistory = allHistory.filter(
      (h) => h.courseId === course.id || courseExamIds.has(h.examId)
    );
    const examSummaries = courseConfigs
      .map((c) => state.quizResults[c.examId])
      .filter(Boolean);
    const bestScore =
      courseHistory.length > 0
        ? Math.max(...courseHistory.map((h) => h.score))
        : examSummaries.length > 0
        ? Math.max(...examSummaries.map((s) => s.bestScore || 0))
        : null;
    const bestTotal =
      courseHistory.length > 0
        ? courseHistory[0].total
        : examSummaries.length > 0
        ? examSummaries[0].total
        : FINAL_EXAM_TOTAL_QUESTIONS;
    const attemptsCount = Math.max(
      courseHistory.length,
      examSummaries.reduce((sum, s) => sum + (s.attempts || 0), 0)
    );

    const quizTotalBest = course.lessons.reduce(
      (sum, l) => sum + ((state.quizResults[l.id] && state.quizResults[l.id].bestScore) || 0),
      0
    );
    const quizTotalMax = course.lessons.length * QUIZ_QUESTION_COUNT;

    const grammarTotalBest = course.lessons.reduce(
      (sum, l) =>
        sum +
        ((state.quizResults[`grammar-${l.id}`] && state.quizResults[`grammar-${l.id}`].bestScore) ||
          0),
      0
    );
    const grammarTotalMax = course.lessons.length * 5;

    const stats = document.createElement("div");
    stats.className = "records-course-stats";

    const examStat = document.createElement("div");
    examStat.className = "records-stat-box";
    examStat.innerHTML = `<span class="records-stat-label">종합 시험 최고</span><span class="records-stat-value">${
      bestScore !== null
        ? `${bestScore}/${bestTotal} (${Math.round((bestScore / bestTotal) * 100)}점) · ${attemptsCount}회`
        : "미응시"
    }</span>`;

    const quizStat = document.createElement("div");
    quizStat.className = "records-stat-box";
    quizStat.innerHTML = `<span class="records-stat-label">단원 퀴즈 / 문법</span><span class="records-stat-value">${quizTotalBest}/${quizTotalMax} · ${grammarTotalBest}/${grammarTotalMax}</span>`;

    stats.append(examStat, quizStat);

    const jumpBtn = document.createElement("button");
    jumpBtn.type = "button";
    jumpBtn.className = "records-jump-btn";
    jumpBtn.textContent =
      course.id === state.activeLevelId ? "현재 선택된 과정" : `${course.badge} 학습으로 이동`;
    jumpBtn.disabled = course.id === state.activeLevelId;
    jumpBtn.addEventListener("click", () => {
      selectLevel(course.id);
    });

    courseCard.append(head, cTitle, stats, jumpBtn);
    courseGrid.append(courseCard);
  });

  els.recordsShell.append(courseGrid);

  // Filter + History Header
  const sectionHead = document.createElement("div");
  sectionHead.className = "records-section-head";

  const secTitle = document.createElement("h4");
  secTitle.className = "records-section-title";
  secTitle.textContent = `누적 종합 시험 기록 (${allHistory.length}건)`;

  const filterRow = document.createElement("div");
  filterRow.className = "records-filter-row";

  const filterOptions = [
    { id: "all", label: `전체 (${allHistory.length})` },
    ...activeCourses.map((c) => {
      const cnt = allHistory.filter((h) => h.courseId === c.id || h.examId === c.examId).length;
      return { id: c.id, label: `${c.badge} (${cnt})` };
    })
  ];

  filterOptions.forEach((opt) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "filter-pill";
    pill.classList.toggle("is-active", state.recordsFilter === opt.id);
    pill.textContent = opt.label;
    pill.addEventListener("click", () => {
      state.recordsFilter = opt.id;
      renderRecordsPanel();
    });
    filterRow.append(pill);
  });

  sectionHead.append(secTitle, filterRow);
  els.recordsShell.append(sectionHead);

  const filtered =
    state.recordsFilter === "all"
      ? allHistory
      : allHistory.filter((h) => {
          const matchedCourse = activeCourses.find((c) => c.id === state.recordsFilter);
          return (
            h.courseId === state.recordsFilter ||
            (matchedCourse && h.examId === matchedCourse.examId)
          );
        });

  if (filtered.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";
    const emptyTitle = document.createElement("p");
    emptyTitle.className = "empty-title";
    emptyTitle.textContent = "아직 완료된 종합 시험 기록이 없어요.";
    const emptyDesc = document.createElement("p");
    emptyDesc.className = "empty-desc";
    emptyDesc.textContent =
      "각 과정의 1~6단원 숙제 확인 체크를 마치고 종합 시험을 끝까지 풀면 이곳에 영구 기록으로 남아요.";
    emptyBox.append(emptyTitle, emptyDesc);
    els.recordsShell.append(emptyBox);
    return;
  }

  function buildCumulativeExamStatsCard(entries, courses) {
    const box = document.createElement("section");
    box.className = "exam-diag-card cumulative-stats-card";

    const totalExams = entries.length;
    const totalCorrect = entries.reduce((sum, e) => sum + (e.score || 0), 0);
    const totalQuestions = entries.reduce((sum, e) => sum + (e.total || 0), 0);
    const totalWrong = Math.max(0, totalQuestions - totalCorrect);
    const avgPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const head = document.createElement("div");
    head.className = "exam-diag-head";
    const hTitle = document.createElement("h4");
    hTitle.className = "exam-section-title";
    hTitle.textContent = `전체 시험 누적 통계 (${totalExams}회 합산)`;
    head.append(hTitle);

    const summary = document.createElement("p");
    summary.className = "exam-diag-summary";
    if (totalWrong > 0) {
      summary.classList.add("is-needs-work");
    } else {
      summary.classList.add("is-perfect");
    }
    summary.textContent = `📊 ${totalExams}번의 시험에서 총 ${totalQuestions}문제 중 ${totalCorrect}문제 맞히고 ${totalWrong}문제 틀렸어요 (평균 ${avgPct}점).`;

    box.append(head, summary);

    // Aggregate unit accuracy across all entries
    const unitMap = new Map();
    entries.forEach((e) => {
      (e.unitBreakdown || []).forEach((u, idx) => {
        const num = u.lessonNumber || idx + 1;
        const prev = unitMap.get(num) || {
          lessonNumber: num,
          lessonId: u.lessonId || "",
          courseId: e.courseId,
          correct: 0,
          total: 0
        };
        prev.correct += u.correct || 0;
        prev.total += u.total || 0;
        if (!prev.lessonId && u.lessonId) prev.lessonId = u.lessonId;
        unitMap.set(num, prev);
      });
    });

    const unitStats = Array.from(unitMap.values()).sort((a, b) => a.lessonNumber - b.lessonNumber);
    if (unitStats.length > 0) {
      const unitList = document.createElement("div");
      unitList.className = "exam-skill-list";
      const allLessons = courses.flatMap((c) => c.lessons || []);

      unitStats.forEach((u) => {
        const pctVal = u.total > 0 ? Math.round((u.correct / u.total) * 100) : 0;
        const tier = pctVal < 60 ? "low" : pctVal < 80 ? "mid" : "high";
        const matched = allLessons.find((l) => l.id === u.lessonId || l.number === u.lessonNumber);

        const row = document.createElement("div");
        row.className = "exam-skill-row";

        const topRow = document.createElement("div");
        topRow.className = "exam-skill-top";

        const labelWrap = document.createElement("div");
        labelWrap.className = "exam-skill-label-wrap";
        const nameEl = document.createElement("span");
        nameEl.className = "exam-skill-name";
        nameEl.textContent = `${u.lessonNumber}단원${matched ? ` · ${matched.titleKo}` : ""}`;
        const tag = document.createElement("span");
        tag.className = `exam-skill-tag is-${tier}`;
        tag.textContent = tier === "low" ? "부족" : tier === "mid" ? "보통" : "우수";
        labelWrap.append(nameEl, tag);

        const scoreEl = document.createElement("span");
        scoreEl.className = "exam-skill-score";
        scoreEl.textContent = `${u.correct}/${u.total} (${pctVal}%) · 오답 ${Math.max(0, u.total - u.correct)}개`;
        topRow.append(labelWrap, scoreEl);

        const barRow = document.createElement("div");
        barRow.className = "exam-skill-bar-row";
        const track = document.createElement("div");
        track.className = "exam-skill-bar-track";
        const fill = document.createElement("div");
        fill.className = `exam-skill-bar-fill is-${tier}`;
        fill.style.width = `${pctVal}%`;
        track.append(fill);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "exam-practice-link-btn";
        if (tier !== "high") btn.classList.add("is-recommended");
        btn.textContent = `${u.lessonNumber}단원 복습 →`;
        btn.addEventListener("click", () => {
          jumpToTargetedPractice({
            courseId: u.courseId,
            lessonId: u.lessonId || (matched && matched.id),
            skillKey: "vocab"
          });
        });

        barRow.append(track, btn);
        row.append(topRow, barRow);
        unitList.append(row);
      });

      box.append(unitList);
    }

    // Aggregate wrong items by Word vs Expression across all entries
    const allItemsById = new Map();
    courses.forEach((c) => {
      (c.lessons || []).forEach((l) => {
        (l.items || []).forEach((it) => allItemsById.set(it.id, it));
      });
    });

    let wrongWords = 0;
    let wrongExprs = 0;
    entries.forEach((e) => {
      (e.wrongItems || []).forEach((w) => {
        const found = allItemsById.get(w.id);
        if (found && found.type === "expression") {
          wrongExprs += 1;
        } else {
          wrongWords += 1;
        }
      });
    });

    if (wrongWords > 0 || wrongExprs > 0) {
      const weakWrap = document.createElement("div");
      weakWrap.className = "exam-weak-units-wrap";
      const lbl = document.createElement("span");
      lbl.className = "exam-weak-units-label";
      lbl.textContent = `누적 오답 유형 (총 ${wrongWords + wrongExprs}개): 단어 ${wrongWords}개 · 문장/표현 ${wrongExprs}개`;
      const row = document.createElement("div");
      row.className = "exam-weak-units-row";

      if (wrongWords > 0) {
        const wBtn = document.createElement("button");
        wBtn.type = "button";
        wBtn.className = "exam-weak-unit-btn";
        wBtn.textContent = `단어 오답 ${wrongWords}개 복습하기 →`;
        wBtn.addEventListener("click", () => {
          jumpToTargetedPractice({ courseId: entries[0]?.courseId, skillKey: "spelling" });
        });
        row.append(wBtn);
      }
      if (wrongExprs > 0) {
        const eBtn = document.createElement("button");
        eBtn.type = "button";
        eBtn.className = "exam-weak-unit-btn";
        eBtn.textContent = `문장·표현 오답 ${wrongExprs}개 연습하기 →`;
        eBtn.addEventListener("click", () => {
          jumpToTargetedPractice({ courseId: entries[0]?.courseId, skillKey: "sentence" });
        });
        row.append(eBtn);
      }

      weakWrap.append(lbl, row);
      box.append(weakWrap);
    }

    return box;
  }

  els.recordsShell.append(buildCumulativeExamStatsCard(filtered, activeCourses));

  const historyList = document.createElement("div");
  historyList.className = "records-history-list";

  filtered.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "record-history-card";

    const head = document.createElement("div");
    head.className = "record-history-head";

    const meta = document.createElement("div");
    meta.className = "record-history-meta";

    const cBadge = document.createElement("span");
    cBadge.className = "records-course-badge";
    cBadge.textContent = entry.courseBadge || entry.courseTitle || "종합 시험";

    const dateEl = document.createElement("span");
    dateEl.className = "record-history-date";
    dateEl.textContent = formatShortTime(entry.finishedAt) || "방금 전";

    meta.append(cBadge, dateEl);

    const pct = Number.isFinite(entry.pct)
      ? entry.pct
      : Math.round((entry.score / Math.max(1, entry.total)) * 100);
    const entryPassPct =
      entry.passPct ||
      (entry.examId && entry.examId.includes("-mini-")
        ? MINI_EXAM_PASS_PCT
        : FINAL_EXAM_PASS_PCT);
    const gradeBadge = document.createElement("span");
    gradeBadge.className = "exam-grade-badge";
    gradeBadge.classList.toggle("is-pass", pct >= entryPassPct);
    gradeBadge.classList.toggle("is-fail", pct < entryPassPct);
    gradeBadge.textContent = entry.gradeText || getGradeLabelForPct(pct);

    head.append(meta, gradeBadge);

    const scoreRow = document.createElement("div");
    scoreRow.className = "record-history-score-row";

    const scoreEl = document.createElement("p");
    scoreEl.className = "record-history-score";
    scoreEl.textContent = `${entry.score} / ${entry.total} (${pct}점)`;

    scoreRow.append(scoreEl);
    card.append(head, scoreRow);

    if (Array.isArray(entry.unitBreakdown) && entry.unitBreakdown.length > 0) {
      const chips = document.createElement("div");
      chips.className = "record-unit-chips";
      entry.unitBreakdown.forEach((u, idx) => {
        const chip = document.createElement("span");
        chip.className = "record-unit-chip";
        const num = u.lessonNumber || idx + 1;
        chip.textContent = `${num}단원 ${u.correct}/${u.total}`;
        chips.append(chip);
      });
      card.append(chips);
    }

    if (
      (Array.isArray(entry.skillBreakdown) && entry.skillBreakdown.length > 0) ||
      (Array.isArray(entry.unitBreakdown) && entry.unitBreakdown.length > 0)
    ) {
      const matchedCourse = activeCourses.find((c) => c.id === entry.courseId) || activeCourses[0];
      card.append(
        buildExamDiagnosticSection({
          courseId: entry.courseId,
          unitBreakdown: entry.unitBreakdown || [],
          skillBreakdown: entry.skillBreakdown || [],
          lessons: matchedCourse ? matchedCourse.lessons : [],
          compact: true
        })
      );
    }

    if (Array.isArray(entry.wrongItems) && entry.wrongItems.length > 0) {
      const details = document.createElement("details");
      details.className = "record-wrong-details";
      const summary = document.createElement("summary");
      summary.textContent = `틀렸던 문제 다시 보기 (${entry.wrongItems.length})`;
      const wrongList = document.createElement("div");
      wrongList.className = "record-wrong-list";

      entry.wrongItems.forEach((w) => {
        const row = document.createElement("div");
        row.className = "exam-wrong-row";
        const text = document.createElement("div");
        text.className = "exam-wrong-text";
        const en = document.createElement("span");
        en.className = "exam-wrong-en";
        en.textContent = w.en;
        const ko = document.createElement("span");
        ko.className = "exam-wrong-ko";
        ko.textContent = w.lessonNumber ? `${w.lessonNumber}단원 · ${w.ko}` : w.ko;
        text.append(en, ko);

        const speakBtn = document.createElement("button");
        speakBtn.type = "button";
        speakBtn.className = "mini-speak-btn";
        speakBtn.dataset.speakId = `rec-wrong-${entry.id}-${w.id}`;
        speakBtn.textContent = "발음 듣기";
        speakBtn.addEventListener("click", () => {
          speakSingle(w.en, `rec-wrong-${entry.id}-${w.id}`);
        });

        row.append(text, speakBtn);
        wrongList.append(row);
      });

      details.append(summary, wrongList);
      card.append(details);
    }

    historyList.append(card);
  });

  els.recordsShell.append(historyList);
}

function renderAll() {
  renderHeaderAndNav();
  renderUnitBanner();
  renderModeTabs();
  renderFlashcards();
  renderListPanel();
  if (state.activeMode === "sentences") {
    renderSentencesPanel();
  } else if (state.activeMode === "grammar") {
    renderGrammarPanel();
  } else if (state.activeMode === "spelling") {
    const activeLesson = getActiveLesson();
    const alreadyMounted =
      Boolean(els.spellingShell && els.spellingShell.childElementCount > 0) &&
      Boolean(state.spelling && state.spelling.lessonId === activeLesson.id);
    if (!alreadyMounted) {
      renderSpellingPanel();
    }
  } else if (state.activeMode === "quiz") {
    renderQuizPanel();
  } else if (state.activeMode === "exam") {
    const passwordInputFocused =
      document.activeElement && document.activeElement.id === "input-exam-password";
    if (passwordInputFocused) {
      const record = state.quizResults[getActiveExamId()];
      const textEl = document.getElementById("exam-synced-record-text");
      const timeEl = document.getElementById("exam-synced-record-time");
      if (record && textEl) {
        textEl.textContent = getSyncedExamRecordText(record);
        if (timeEl && record.updatedAt) {
          timeEl.textContent = formatShortTime(record.updatedAt);
        }
      }
    } else {
      renderExamPanel();
    }
  } else if (state.activeMode === "records") {
    renderRecordsPanel();
  }
}

// Actions
function selectStudent(studentId) {
  const nextStudent = STUDENTS[studentId];
  if (!nextStudent || state.activeStudentId === nextStudent.id) return;
  stopSpeech();
  lastListSpoken = null;
  closeRealtimeStream();

  state.activeStudentId = nextStudent.id;
  saveActiveStudentId(nextStudent.id);

  const loaded = loadStateForStudent(nextStudent);
  state.activeLevelId = loaded.activeLevelId;
  state.activeLessonId = loaded.activeLessonId;
  state.cardStudyMode = loaded.cardStudyMode;
  state.masteredSet = new Set(loaded.masteredIds);
  state.reviewSet = new Set(loaded.reviewIds);
  state.quizPassedSet = new Set(loaded.quizPassedUnits);
  state.homeworkChecks = loaded.homeworkChecks;
  state.quizResults = loaded.quizResults;
  state.examHistory = loaded.examHistory || {};
  state.stepProgress = loaded.stepProgress || {};
  state.lastExamItemIds = loaded.lastExamItemIds || {};
  state.lastFinalExamDetail = loaded.lastFinalExamDetail;
  state.syncUrl = loaded.syncUrl;
  state.rate = loaded.rate;
  state.repeatTwice = loaded.repeatTwice;

  state.activeMode = "flashcards";
  state.filter = "all";
  state.recordsFilter = "all";
  state.activeExamId = null;
  state.sentences = null;
  state.grammar = null;
  state.spelling = null;
  state.quiz = null;
  state.exam = null;
  state.rawRemoteTree = {};
  state.remoteTree = emptyFirebaseTree();
  state.mutationSeq += 1;
  state.inFlightMutations = 0;
  state.syncStatus = "idle";
  state.syncMessage = "";
  state.lastSyncedAt = null;
  if (els.syncRulesNotice) {
    els.syncRulesNotice.hidden = true;
  }

  resetCardOrderForLesson(false);
  rewardsController.setStudent(nextStudent, { connect: Boolean(getActiveSyncUrl()) });
  renderAll();
  syncTunyAmbient();

  if (getActiveSyncUrl()) {
    fetchRemoteSnapshot({ mergeIfRemoteEmpty: true, silent: false }).then(() => {
      connectRealtimeStream({ mergeIfRemoteEmpty: false });
    });
  }
}

function selectLevel(levelId) {
  const courses = getActiveCourses();
  const course = courses.find((c) => c.id === levelId);
  if (!course || state.activeLevelId === course.id) return;
  if (!isCourseUnlocked(course, courses)) return;
  stopSpeech();
  lastListSpoken = null;
  state.activeLevelId = course.id;
  state.activeLessonId = course.lessons[0].id;
  state.activeExamId = null;
  state.filter = "all";
  state.sentences = null;
  state.grammar = null;
  state.spelling = null;
  state.quiz = null;
  state.exam = null;
  if (!isTabUnlockedForLesson(state.activeMode, state.activeLessonId)) {
    state.activeMode = "flashcards";
  }
  resetCardOrderForLesson(false);
  saveState();
  renderAll();
  syncTunyAmbient();
}

function setCardStudyMode(mode) {
  const nextMode = mode === "image" ? "image" : "normal";
  if (state.cardStudyMode === nextMode) return;
  stopSpeech();
  state.cardStudyMode = nextMode;
  state.isFlipped = false;
  saveState();
  renderFlashcards();
}

function selectLesson(lessonId) {
  if (state.activeLessonId === lessonId) return;
  const activeCourse = getActiveCourse();
  const targetLesson = activeCourse.lessons.find((l) => l.id === lessonId);
  if (!targetLesson || !isLessonUnlocked(targetLesson, activeCourse)) return;

  stopSpeech();
  lastListSpoken = null;
  state.activeLessonId = lessonId;
  state.filter = "all";
  state.sentences = null;
  state.grammar = null;
  state.spelling = null;
  state.quiz = null;
  if (!isTabUnlockedForLesson(state.activeMode, lessonId)) {
    state.activeMode = "flashcards";
  }
  resetCardOrderForLesson(false);
  saveState();
  renderAll();
  syncTunyAmbient();
}

function switchMode(mode) {
  if (state.activeMode === mode) return;
  const lesson = getActiveLesson();
  if (!isTabUnlockedForLesson(mode, lesson.id)) {
    const labels = getSubjectLabels(getActiveStudent(), lesson);
    const quizChain = requiresSpellingStep()
      ? `${labels.flashcardsTab} → ${labels.listTab} → ${labels.sentencesTab} → ${labels.grammarTab} → ${labels.spellingTab}`
      : `${labels.flashcardsTab} → ${labels.listTab} → ${labels.sentencesTab} → ${labels.grammarTab}`;
    const stepMessages = {
      list: `🔒 먼저 [${labels.flashcardsTab}]를 완료해야 [${labels.listTab}]가 열려요!`,
      sentences: `🔒 먼저 [${labels.listTab}]를 완료해야 [${labels.sentencesTab}]가 열려요!`,
      grammar: `🔒 먼저 [${labels.sentencesTab}]를 완료해야 [${labels.grammarTab}]가 열려요!`,
      spelling: `🔒 먼저 [${labels.grammarTab}]를 완료해야 [${labels.spellingTab}]가 열려요!`,
      quiz: `🔒 [${quizChain}]를 모두 완료해야 [숙제 확인]이 열려요!`
    };
    showLockNotice(stepMessages[mode] || "🔒 이전 학습 단계를 먼저 완료해 주세요!");
    return;
  }
  hideLockNotice();
  stopSpeech();
  state.activeMode = mode;
  renderModeTabs();
  if (mode === "flashcards") {
    renderFlashcards();
  } else if (mode === "list") {
    renderListPanel();
  } else if (mode === "sentences") {
    renderSentencesPanel();
  } else if (mode === "grammar") {
    renderGrammarPanel();
  } else if (mode === "spelling") {
    renderSpellingPanel();
  } else if (mode === "quiz") {
    renderQuizPanel();
  } else if (mode === "exam") {
    renderExamPanel();
  } else if (mode === "records") {
    renderRecordsPanel();
  }
  syncTunyAmbient();
}

function flipFlashcard() {
  const cards = getOrderedCards();
  if (!cards.length) return;
  state.isFlipped = !state.isFlipped;
  els.flashcard.classList.toggle("is-flipped", state.isFlipped);
  els.flashcard.setAttribute("aria-pressed", String(state.isFlipped));
}

function moveCard(delta) {
  const cards = getOrderedCards();
  if (!cards.length) return;
  const nextIndex = state.cardIndex + delta;
  if (nextIndex < 0 || nextIndex >= cards.length) return;
  stopSpeech();
  tunyMascot.setListening(false);
  state.cardIndex = nextIndex;
  state.isFlipped = false;
  renderFlashcards();
}

function toggleHomeworkCheck(lessonId, source = "직접 체크") {
  const currentlyChecked = isHomeworkChecked(lessonId);
  const nextChecked = !currentlyChecked;
  let patchValue = null;

  if (nextChecked && !areLessonStepsComplete(lessonId)) {
    showLockNotice(getSubjectLabels().stepLockMsg);
    return;
  }

  if (nextChecked) {
    const entry = {
      checked: true,
      checkedAt: new Date().toISOString(),
      by: source
    };
    state.homeworkChecks[lessonId] = entry;
    patchValue = entry;
  } else {
    delete state.homeworkChecks[lessonId];
  }

  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  renderModeTabs();
  if (state.activeMode === "quiz") {
    renderHomeworkChecklistBoard();
  } else if (state.activeMode === "exam") {
    renderExamPanel();
  }

  sendFirebasePatch({
    [`homeworkChecks/${lessonId}`]: patchValue
  });
}

function markCurrentCard(status) {
  const cards = getOrderedCards();
  const item = cards[state.cardIndex];
  if (!item) return;

  let newlyMastered = false;
  const patch = {};
  if (status === "mastered") {
    if (state.masteredSet.has(item.id)) {
      state.masteredSet.delete(item.id);
      patch[`mastered/${item.id}`] = null;
      patch[`review/${item.id}`] = null;
    } else {
      newlyMastered = true;
      state.masteredSet.add(item.id);
      state.reviewSet.delete(item.id);
      patch[`mastered/${item.id}`] = true;
      patch[`review/${item.id}`] = null;
    }
  } else if (status === "review") {
    if (state.reviewSet.has(item.id)) {
      state.reviewSet.delete(item.id);
      patch[`mastered/${item.id}`] = null;
      patch[`review/${item.id}`] = null;
    } else {
      state.reviewSet.add(item.id);
      state.masteredSet.delete(item.id);
      patch[`review/${item.id}`] = true;
      patch[`mastered/${item.id}`] = null;
    }
  }

  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  renderFlashcards();
  renderListPanel();
  if (newlyMastered && !isNativeStudySubject()) {
    tunyMascot.celebrate(state.isFlipped ? "back" : "front", 1500);
  }
  sendFirebasePatch(patch);
}

function toggleMasteredFromList(itemId) {
  if (!state.masteredSet.has(itemId) && !isListMasterUnlocked(itemId)) {
    return;
  }
  const patch = {};
  if (state.masteredSet.has(itemId)) {
    state.masteredSet.delete(itemId);
    patch[`mastered/${itemId}`] = null;
    patch[`review/${itemId}`] = null;
  } else {
    state.masteredSet.add(itemId);
    state.reviewSet.delete(itemId);
    patch[`mastered/${itemId}`] = true;
    patch[`review/${itemId}`] = null;
  }
  saveState();
  renderHeaderAndNav();
  renderUnitBanner();
  renderFlashcards();
  renderListPanel();
  sendFirebasePatch(patch);
}

// Sync Modal Logic
function setModalFeedback(message, tone = "info") {
  if (!message) {
    els.syncModalFeedback.hidden = true;
    els.syncModalFeedback.textContent = "";
    els.syncModalFeedback.classList.remove("is-success", "is-error", "is-info");
    return;
  }
  els.syncModalFeedback.hidden = false;
  els.syncModalFeedback.textContent = message;
  els.syncModalFeedback.classList.remove("is-success", "is-error", "is-info");
  els.syncModalFeedback.classList.add(`is-${tone}`);
}

function openSyncModal() {
  const activeUrl = getActiveSyncUrl();
  els.inputSyncUrl.value = activeUrl;
  els.btnCopySyncLink.hidden = !activeUrl;
  els.btnClearSync.hidden = !state.syncUrl;
  setModalFeedback("");
  els.syncModal.hidden = false;
  els.inputSyncUrl.focus();
}

function closeSyncModal() {
  els.syncModal.hidden = true;
}

async function handleSaveSyncUrl() {
  const candidate = normalizeFirebaseDbUrl(els.inputSyncUrl.value);
  if (!isValidFirebaseDbUrl(candidate)) {
    setModalFeedback(
      "https://...-default-rtdb.asia-southeast1.firebasedatabase.app 형식의 올바른 Firebase Realtime Database URL을 입력해 주세요.",
      "error"
    );
    return;
  }

  els.btnSaveSync.disabled = true;
  setModalFeedback("Firebase Realtime Database와 연결을 확인하고 있어요...", "info");

  try {
    let tree = await requestFirebaseGet(candidate);
    if (isFirebaseTreeEmpty(tree) && hasAnyLocalProgress()) {
      const mergePatch = buildFullMergePatch();
      await requestFirebasePatch(candidate, mergePatch);
      tree = applyFirebaseStreamEvent(tree, "patch", "/", mergePatch);
    }

    state.syncUrl = candidate;
    state.syncStatus = "synced";
    state.syncMessage = "";
    state.lastSyncedAt = new Date();
    saveState();
    applyFirebaseTreeToState(tree);

    connectRealtimeStream({ mergeIfRemoteEmpty: false });
    rewardsController.setStudent(getActiveStudent(), { connect: true });
    startFallbackPollLoop();

    els.inputSyncUrl.value = candidate;
    els.btnCopySyncLink.hidden = false;
    els.btnClearSync.hidden = false;
    setModalFeedback(
      "연결되었어요! 이제 아래 '다른 기기 연결 링크 복사'로 가족에게 보내면 실시간으로 체크가 공유됩니다.",
      "success"
    );
  } catch {
    setModalFeedback(
      "연결에 실패했어요. Realtime Database 규칙(Rules) 탭에 firebase/database.rules.json을 게시했는지 확인해 주세요.",
      "error"
    );
  } finally {
    els.btnSaveSync.disabled = false;
  }
}

async function handleCopySyncLink() {
  const syncUrl = getActiveSyncUrl();
  if (!syncUrl) return;
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set("student", state.activeStudentId);
  shareUrl.searchParams.set("fb", syncUrl);
  const textToCopy = shareUrl.toString();

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(textToCopy);
      setModalFeedback("연결 링크를 복사했어요! 가족 카톡방에 붙여넣기 하세요.", "success");
      return;
    }
  } catch {
    // Fall through to prompt fallback
  }

  window.prompt("아래 링크를 복사해서 가족 기기에서 열어 주세요:", textToCopy);
}

function handleClearSync() {
  closeRealtimeStream();
  state.syncUrl = "";
  state.syncStatus = "idle";
  state.syncMessage = "";
  state.lastSyncedAt = null;
  saveState();
  rewardsController.setStudent(getActiveStudent(), { connect: Boolean(getActiveSyncUrl()) });
  startFallbackPollLoop();
  renderSyncBar();
  renderUnitBanner();
  els.inputSyncUrl.value = getActiveSyncUrl();
  els.btnCopySyncLink.hidden = !getActiveSyncUrl();
  els.btnClearSync.hidden = true;
  setModalFeedback("이 기기의 Firebase 연결을 해제했어요. (기록은 기기에 남아 있습니다)", "info");
}

// Event Listeners
els.btnRateToggle?.addEventListener("click", () => {
  state.rate = state.rate === 0.75 ? 1 : 0.75;
  saveState();
  renderHeaderAndNav();
});

els.btnSyncNow.addEventListener("click", async () => {
  await Promise.all([
    fetchRemoteSnapshot({ silent: false }),
    rewardsController.refresh({ silent: true })
  ]);
  if (!state.streamConnected && getActiveSyncUrl()) {
    connectRealtimeStream({ mergeIfRemoteEmpty: false });
  }
});

async function copyFirebaseRulesToClipboard() {
  const rulesText = getFirebaseRulesTemplate();
  let copied = false;
  const clipPromise =
    navigator.clipboard && typeof navigator.clipboard.writeText === "function"
      ? navigator.clipboard.writeText(rulesText).then(
          () => true,
          () => false
        )
      : null;
  if (clipPromise) {
    copied = await clipPromise;
  }
  if (!copied) {
    const ta = document.createElement("textarea");
    ta.value = rulesText;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    ta.remove();
  }
  if (copied) {
    setModalFeedback(
      "최신 Firebase 규칙을 복사했어요! Firebase 콘솔 → Realtime Database → 규칙 탭에 붙여 넣고 '게시'를 누르세요.",
      "success"
    );
  } else {
    window.prompt("아래 Firebase 규칙을 복사해 콘솔 규칙 탭에 붙여 넣으세요:", rulesText);
  }
}

els.btnSyncSettings.addEventListener("click", openSyncModal);
els.btnCloseSyncModal.addEventListener("click", closeSyncModal);
els.btnSaveSync.addEventListener("click", handleSaveSyncUrl);
els.btnCopySyncLink.addEventListener("click", handleCopySyncLink);
els.btnClearSync.addEventListener("click", handleClearSync);
els.btnCopyFirebaseRules?.addEventListener("click", copyFirebaseRulesToClipboard);
els.btnCopyFirebaseRulesNotice?.addEventListener("click", copyFirebaseRulesToClipboard);

els.syncModal.addEventListener("click", (event) => {
  if (event.target === els.syncModal) {
    closeSyncModal();
  }
});

els.btnHomeworkCheck.addEventListener("click", () => {
  const lesson = getActiveLesson();
  toggleHomeworkCheck(lesson.id, "직접 체크");
});

els.btnResetUnit.addEventListener("click", () => {
  const lesson = getActiveLesson();
  const unitLabel = getSubjectLabels(getActiveStudent(), lesson).unitPrefix(lesson);
  const confirmed = window.confirm(
    `${unitLabel} (${lesson.titleKo})의 단계 완료·숙제 체크·퀴즈 기록을 초기화할까요?`
  );
  if (!confirmed) return;

  stopSpeech();
  const itemIds = lesson.items.map((item) => item.id);
  const patch = {
    [`homeworkChecks/${lesson.id}`]: null,
    [`quizPassed/${lesson.id}`]: null,
    [`quizResults/${lesson.id}`]: null,
    [`quizResults/grammar-${lesson.id}`]: null,
    [`stepProgress/${lesson.id}`]: null
  };
  itemIds.forEach((id) => {
    state.masteredSet.delete(id);
    state.reviewSet.delete(id);
    patch[`mastered/${id}`] = null;
    patch[`review/${id}`] = null;
  });
  state.quizPassedSet.delete(lesson.id);
  delete state.homeworkChecks[lesson.id];
  delete state.quizResults[lesson.id];
  delete state.quizResults[`grammar-${lesson.id}`];
  delete state.stepProgress[lesson.id];
  resetSocialSessionForLesson(lesson.id);
  resetScienceSessionForLesson(lesson.id);
  resetKoreanSessionForLesson(lesson.id);
  resetHanjaSessionForLesson(lesson.id);
  resetEconomySessionForLesson(lesson.id);
  resetCodingSessionForLesson(lesson.id);
  state.activeMode = "flashcards";
  state.sentences = null;
  state.grammar = null;
  state.spelling = null;
  state.quiz = null;
  state.exam = null;
  resetCardOrderForLesson(false);
  saveState();
  renderAll();
  sendFirebasePatch(patch);
});

els.btnCardModeNormal?.addEventListener("click", () => setCardStudyMode("normal"));
els.btnCardModeImage?.addEventListener("click", () => setCardStudyMode("image"));

els.tabFlashcards.addEventListener("click", () => switchMode("flashcards"));
els.tabList.addEventListener("click", () => switchMode("list"));
els.tabSentences?.addEventListener("click", () => switchMode("sentences"));
els.tabGrammar?.addEventListener("click", () => switchMode("grammar"));
els.tabSpelling?.addEventListener("click", () => switchMode("spelling"));
els.tabQuiz.addEventListener("click", () => switchMode("quiz"));
els.tabExam.addEventListener("click", () => switchMode("exam"));
els.tabRecords?.addEventListener("click", () => switchMode("records"));

els.filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    stopSpeech();
    state.filter = pill.dataset.filter;
    resetCardOrderForLesson(false);
    renderFlashcards();
  });
});

els.btnShuffle.addEventListener("click", () => {
  stopSpeech();
  resetCardOrderForLesson(true);
  renderFlashcards();
});

els.btnShowAllCards.addEventListener("click", () => {
  state.filter = "all";
  resetCardOrderForLesson(false);
  renderFlashcards();
});

els.flashcard.addEventListener("click", () => {
  flipFlashcard();
});

els.flashcard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    flipFlashcard();
  }
});

els.btnSpeakFront.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.en, "card-front");
});

els.tunyStageFront?.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.en, "card-front");
});

els.tunyStageBack?.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.en, "card-back-word");
});

els.tunyStageList?.addEventListener("click", () => {
  if (state.isAutoplaying) {
    stopSpeech();
    return;
  }
  if (lastListSpoken && lastListSpoken.text) {
    speakSingle(lastListSpoken.text, lastListSpoken.targetId);
    return;
  }
  startAutoplay();
});

if (els.btnPracticeSpeakFront) {
  els.btnPracticeSpeakFront.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isKnowledgeSubject() || !supportsSpeechRecognition) return;
    const item = getOrderedCards()[state.cardIndex];
    if (!item) return;

    const btn = els.btnPracticeSpeakFront;
    const fb = els.cardSpeechFeedback;
    const labelSpan = btn.querySelector("span:last-child");

    if (btn.classList.contains("is-listening")) {
      const delivered = stopEnglishRecognition({ deliverInterim: true });
      if (!delivered) {
        btn.classList.remove("is-listening");
        tunyMascot.setListening(false);
        if (labelSpan) labelSpan.textContent = "따라 말하기";
        if (fb && fb.classList.contains("is-listening")) {
          fb.hidden = true;
        }
      }
      return;
    }

    stopSpeech({ releaseForMic: true });
    btn.classList.add("is-listening");
    tunyMascot.setListening(true);
    if (labelSpan) labelSpan.textContent = "듣는 중...";
    if (fb) {
      fb.hidden = false;
      fb.className = "card-speech-feedback is-listening";
      fb.textContent = "🎤 영어로 또박또박 말해 보세요!";
    }

    const started = startEnglishRecognition({
      onInterim: (text) => {
        if (fb) {
          fb.hidden = false;
          fb.textContent = `듣는 중: "${text}"`;
        }
      },
      onResult: (transcripts) => {
        btn.classList.remove("is-listening");
        tunyMascot.setListening(false);
        if (labelSpan) labelSpan.textContent = "따라 말하기";
        const res = evaluateSpokenEnglish(transcripts, item.en);
        if (fb) {
          fb.hidden = false;
          if (res.matched) {
            fb.className = "card-speech-feedback is-ok";
            fb.textContent = `✅ 잘 말했어요! ("${res.transcript}")`;
            tunyMascot.celebrate("front", 2200);
          } else {
            fb.className = "card-speech-feedback is-retry";
            fb.textContent = `🔄 들은 말: "${res.transcript}" — 다시 말해 보세요!`;
          }
        }
      },
      onError: (msg) => {
        btn.classList.remove("is-listening");
        tunyMascot.setListening(false);
        if (labelSpan) labelSpan.textContent = "따라 말하기";
        if (fb) {
          fb.hidden = false;
          fb.className = "card-speech-feedback is-retry";
          fb.textContent = msg;
        }
      },
      onEnd: () => {
        btn.classList.remove("is-listening");
        tunyMascot.setListening(false);
        if (labelSpan) labelSpan.textContent = "따라 말하기";
        if (fb && fb.classList.contains("is-listening")) {
          fb.hidden = true;
        }
      }
    });

    if (!started) {
      btn.classList.remove("is-listening");
      tunyMascot.setListening(false);
      if (labelSpan) labelSpan.textContent = "따라 말하기";
      if (fb && fb.classList.contains("is-listening")) {
        fb.hidden = true;
      }
    }
  });
}

els.btnSpeakBackWord.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.en, "card-back-word");
});

els.btnSpeakExample.addEventListener("click", (event) => {
  event.stopPropagation();
  const item = getOrderedCards()[state.cardIndex];
  if (item) speakSingle(item.exampleEn, "card-example");
});

els.btnPrevCard.addEventListener("click", () => moveCard(-1));
els.btnNextCard.addEventListener("click", () => moveCard(1));
els.btnMarkReview.addEventListener("click", () => markCurrentCard("review"));
els.btnMarkMastered.addEventListener("click", () => markCurrentCard("mastered"));

els.btnAutoplay.addEventListener("click", () => {
  if (state.isAutoplaying) {
    stopSpeech();
  } else {
    startAutoplay();
  }
});

els.toggleRepeat.addEventListener("change", () => {
  state.repeatTwice = els.toggleRepeat.checked;
  saveState();
});

els.btnCompleteList?.addEventListener("click", () => {
  markListStepComplete(getActiveLesson());
});

document.addEventListener("keydown", (event) => {
  if (rewardsController.isModalOpen()) {
    if (event.key === "Escape") {
      event.preventDefault();
      rewardsController.closeModal();
    }
    return;
  }

  if (!els.syncModal.hidden) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeSyncModal();
    }
    return;
  }

  if (state.activeMode !== "flashcards") return;
  const tag = event.target && event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (event.target && event.target.closest("button")) return;

  if (event.key === " " || event.code === "Space") {
    if (document.activeElement !== els.flashcard) {
      event.preventDefault();
      flipFlashcard();
    }
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveCard(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveCard(1);
  } else if (event.key === "s" || event.key === "S") {
    const item = getOrderedCards()[state.cardIndex];
    if (item) {
      event.preventDefault();
      speakSingle(item.en, state.isFlipped ? "card-back-word" : "card-front");
    }
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (state.showLanding) {
    applyLandingWeekdaySchedule();
    landingWeather.refresh({ force: false });
    refreshLandingRewardBadges();
    if (landingRewardStudentId) {
      rewardsController.refresh({ silent: true });
    }
    return;
  }
  if (getActiveSyncUrl()) {
    fetchRemoteSnapshot({ silent: true });
    rewardsController.refresh({ silent: true });
    if (!state.streamConnected) {
      connectRealtimeStream({ mergeIfRemoteEmpty: false });
    }
  }
});

window.addEventListener("focus", () => {
  if (state.showLanding) {
    applyLandingWeekdaySchedule();
    refreshLandingRewardBadges();
    if (landingRewardStudentId) {
      rewardsController.refresh({ silent: true });
    }
    return;
  }
  if (getActiveSyncUrl()) {
    fetchRemoteSnapshot({ silent: true });
    rewardsController.refresh({ silent: true });
    if (!state.streamConnected) {
      connectRealtimeStream({ mergeIfRemoteEmpty: false });
    }
  }
});

const landingWeather = initLandingWeather({
  backdropEl: els.landingWeatherBackdrop,
  pillEl: els.landingWeatherPill,
  metaThemeEl: els.metaThemeColor
});

const WEEKDAY_SCHEDULE_META = {
  mon: { dayName: "월요일", summary: "영어 + 국어" },
  tue: { dayName: "화요일", summary: "영어 + 사회" },
  wed: { dayName: "수요일", summary: "영어 + 과학" },
  thu: { dayName: "목요일", summary: "영어 + 한자" },
  fri: { dayName: "금요일", summary: "영어 + 경제금융" },
  sat: { dayName: "토요일", summary: "논리코딩" },
  sun: { dayName: "일요일", summary: "논리코딩" }
};

let landingComingNoticeTimer = null;
let selectedLandingWeekday = null;

function getSeoulWeekdayKey() {
  try {
    const params = new URLSearchParams(window.location.search);
    const forced = String(params.get("day") || "").trim().toLowerCase();
    if (WEEKDAY_SCHEDULE_META[forced]) {
      return forced;
    }
  } catch {
    // ignore URL parsing errors
  }
  try {
    const shortName = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Seoul",
      weekday: "short"
    })
      .format(new Date())
      .toLowerCase()
      .slice(0, 3);
    if (WEEKDAY_SCHEDULE_META[shortName]) {
      return shortName;
    }
  } catch {
    // fallback to local clock below
  }
  const fallbackKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  return fallbackKeys[new Date().getDay()] || "mon";
}

function applyLandingWeekdaySchedule() {
  const realTodayKey = getSeoulWeekdayKey();
  const dayKey = selectedLandingWeekday || realTodayKey;
  const isRealToday = dayKey === realTodayKey;
  const meta = WEEKDAY_SCHEDULE_META[dayKey] || WEEKDAY_SCHEDULE_META.mon;
  const isWeekend = dayKey === "sat" || dayKey === "sun";

  document.querySelectorAll("#student-landing .week-day-pill[data-week-day]").forEach((pill) => {
    const pillDay = pill.dataset.weekDay;
    const isSelected = pillDay === dayKey;
    pill.classList.toggle("is-real-today", pillDay === realTodayKey);
    pill.classList.toggle("is-selected", isSelected);
    pill.setAttribute("aria-selected", String(isSelected));
  });

  if (els.landingSchedulePill) {
    els.landingSchedulePill.textContent = isRealToday
      ? `오늘(${meta.dayName}) · ${meta.summary}`
      : `${meta.dayName} · ${meta.summary}`;
    els.landingSchedulePill.dataset.weekday = dayKey;
  }

  document.querySelectorAll("#student-landing .student-subject-card").forEach((card) => {
    const todayGrid = card.querySelector('[data-role="today-grid"]');
    const otherGrid = card.querySelector('[data-role="other-grid"]');
    const todayLabelEl = card.querySelector('[data-role="today-label"]');
    const todayCountEl = card.querySelector('[data-role="today-count"]');
    const buttons = Array.from(card.querySelectorAll(".subject-entry-btn[data-day-rule]")).sort(
      (a, b) => Number(a.dataset.order || 0) - Number(b.dataset.order || 0)
    );

    const todayBtns = [];
    const otherBtns = [];
    buttons.forEach((btn) => {
      const rule = btn.dataset.dayRule;
      const isToday =
        rule === "weekday" ? !isWeekend : rule === "weekend" ? isWeekend : rule === dayKey;
      btn.classList.toggle("is-today-active", isToday);
      btn.classList.toggle("is-off-day", !isToday);
      const tag = btn.querySelector(".subject-day-tag");
      if (tag) {
        tag.textContent = isToday ? btn.dataset.todaySub || "오늘" : btn.dataset.dayLabel || "";
      }
      if (isToday) {
        todayBtns.push(btn);
      } else {
        otherBtns.push(btn);
      }
    });

    if (todayGrid) {
      todayGrid.classList.toggle("is-single", todayBtns.length === 1);
      todayBtns.forEach((btn) => todayGrid.append(btn));
    }
    if (otherGrid) {
      otherGrid.classList.toggle("has-5", otherBtns.length === 5);
      otherGrid.classList.toggle("has-6", otherBtns.length === 6);
      otherBtns.forEach((btn) => otherGrid.append(btn));
    }
    if (todayLabelEl) {
      todayLabelEl.textContent = isRealToday ? "오늘의 학습" : `${meta.dayName} 학습`;
    }
    if (todayCountEl) {
      todayCountEl.textContent = isWeekend ? "주말 특훈" : `${todayBtns.length}과목`;
    }
  });
}

function showLandingComingNotice(subjectName) {
  if (!els.landingComingNotice) return;
  if (landingComingNoticeTimer) {
    clearTimeout(landingComingNoticeTimer);
    landingComingNoticeTimer = null;
  }
  els.landingComingNotice.textContent = `${subjectName} 과목은 순서대로 준비 중이에요. 곧 만나요!`;
  els.landingComingNotice.hidden = false;
  landingComingNoticeTimer = setTimeout(() => {
    if (els.landingComingNotice) {
      els.landingComingNotice.hidden = true;
    }
    landingComingNoticeTimer = null;
  }, 3200);
}

function syncLandingVisibility() {
  if (els.studentLanding) {
    els.studentLanding.hidden = !state.showLanding;
  }
  if (els.appWorkspace) {
    els.appWorkspace.hidden = state.showLanding;
  }
  landingWeather.setActive(state.showLanding);
  syncTunyAmbient();
  if (state.showLanding) {
    document.title = "한신휴플러스 공부방";
    applyLandingWeekdaySchedule();
  } else {
    const student = getActiveStudent();
    document.title = `${student.appTitle} | 한신휴플러스 공부방`;
  }
}

function enterStudentWorkspace(studentId) {
  const nextStudent = STUDENTS[studentId] || STUDENTS.yuha;
  const switching = state.activeStudentId !== nextStudent.id;
  landingRewardStudentId = null;
  lastRenderedFlashcardItemId = null;
  state.showLanding = false;

  if (switching) {
    selectStudent(nextStudent.id);
    syncLandingVisibility();
    startFallbackPollLoop();
    return;
  }

  syncLandingVisibility();

  saveActiveStudentId(nextStudent.id);
  resetCardOrderForLesson(false);
  rewardsController.setStudent(nextStudent, { connect: Boolean(getActiveSyncUrl()) });
  renderAll();
  if (getActiveSyncUrl()) {
    fetchRemoteSnapshot({ mergeIfRemoteEmpty: true, silent: false }).then(() => {
      connectRealtimeStream({ mergeIfRemoteEmpty: false });
    });
    startFallbackPollLoop();
  }
}

if (els.btnEnterYuha) {
  els.btnEnterYuha.addEventListener("click", () => enterStudentWorkspace("yuha"));
}
if (els.btnEnterYuhaKorean) {
  els.btnEnterYuhaKorean.addEventListener("click", () => enterStudentWorkspace("yuha_korean"));
}
if (els.btnEnterYuhaSocial) {
  els.btnEnterYuhaSocial.addEventListener("click", () => enterStudentWorkspace("yuha_social"));
}
if (els.btnEnterYuhaScience) {
  els.btnEnterYuhaScience.addEventListener("click", () => enterStudentWorkspace("yuha_science"));
}
if (els.btnEnterYuhaHanja) {
  els.btnEnterYuhaHanja.addEventListener("click", () => enterStudentWorkspace("yuha_hanja"));
}
if (els.btnEnterYuhaEconomy) {
  els.btnEnterYuhaEconomy.addEventListener("click", () => enterStudentWorkspace("yuha_economy"));
}
if (els.btnEnterYuhaCoding) {
  els.btnEnterYuhaCoding.addEventListener("click", () => enterStudentWorkspace("yuha_coding"));
}
if (els.btnEnterChana) {
  els.btnEnterChana.addEventListener("click", () => enterStudentWorkspace("chana"));
}
if (els.btnEnterChanaKorean) {
  els.btnEnterChanaKorean.addEventListener("click", () => enterStudentWorkspace("chana_korean"));
}
if (els.btnEnterChanaSocial) {
  els.btnEnterChanaSocial.addEventListener("click", () => enterStudentWorkspace("chana_social"));
}
if (els.btnEnterChanaScience) {
  els.btnEnterChanaScience.addEventListener("click", () => enterStudentWorkspace("chana_science"));
}
if (els.btnEnterChanaHanja) {
  els.btnEnterChanaHanja.addEventListener("click", () => enterStudentWorkspace("chana_hanja"));
}
if (els.btnEnterChanaEconomy) {
  els.btnEnterChanaEconomy.addEventListener("click", () => enterStudentWorkspace("chana_economy"));
}
if (els.btnEnterChanaCoding) {
  els.btnEnterChanaCoding.addEventListener("click", () => enterStudentWorkspace("chana_coding"));
}
document.querySelectorAll("#student-landing .week-day-pill[data-week-day]").forEach((pill) => {
  pill.addEventListener("click", () => {
    const clickedDay = pill.dataset.weekDay;
    selectedLandingWeekday = clickedDay === getSeoulWeekdayKey() ? null : clickedDay;
    applyLandingWeekdaySchedule();
  });
});
document.querySelectorAll("#student-landing [data-coming]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const subjectName = btn.dataset.coming || "해당";
    showLandingComingNotice(subjectName);
  });
});
if (els.btnBackLanding) {
  els.btnBackLanding.addEventListener("click", () => {
    stopSpeech();
    landingRewardStudentId = null;
    selectedLandingWeekday = null;
    state.showLanding = true;
    rewardsController.closeModal();
    rewardsController.disconnect();
    syncLandingVisibility();
    refreshLandingRewardBadges();
  });
}

// Initialize
syncLandingVisibility();
applyLandingWeekdaySchedule();
if (state.showLanding) {
  refreshLandingRewardBadges();
} else {
  resetCardOrderForLesson(false);
  rewardsController.setStudent(getActiveStudent(), { connect: Boolean(getActiveSyncUrl()) });
  renderAll();
  if (getActiveSyncUrl()) {
    fetchRemoteSnapshot({ mergeIfRemoteEmpty: true, silent: false }).then(() => {
      connectRealtimeStream({ mergeIfRemoteEmpty: false });
    });
    startFallbackPollLoop();
  }
}


