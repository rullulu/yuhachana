// 튜니(Tuny) 발음 애니메이션 컨트롤러 (5프레임 스프라이트 + 음절/오디오 싱크 + 자연스러운 눈 깜빡임)

export const TUNY_FRAMES = {
  IDLE: 0,
  BLINK: 1,
  TALK_MID: 2,
  TALK_WIDE: 3,
  HAPPY: 4
};

const OPEN_VOWEL_RE = /(?:a|o|u|aw|au|ou|ow|oi|oy|ai|ar|or)/i;

function extractSyllables(word) {
  const cleaned = String(word || "")
    .toLowerCase()
    .replace(/[^a-z']/g, "");
  if (!cleaned) return [];

  // Trim trailing silent 'e' on longer words (e.g., "cake", "name", "make")
  const core =
    cleaned.length > 3 && cleaned.endsWith("e") && !cleaned.endsWith("le")
      ? cleaned.slice(0, -1)
      : cleaned;

  const clusters = core.match(/[aeiouy]+/g);
  if (!clusters || clusters.length === 0) {
    return [{ wide: true }];
  }
  return clusters.map((cluster, idx) => ({
    wide: OPEN_VOWEL_RE.test(cluster) || (clusters.length === 1 && idx === 0)
  }));
}

/**
 * Builds a normalized [0..1] beak/wing animation track from an English word or sentence.
 * Frame codes: 0=idle(closed), 2=talk-mid, 3=talk-wide.
 */
export function buildSpeechFrameTrack(text) {
  const raw = String(text || "").trim();
  if (!raw) {
    return {
      segments: [{ t0: 0, t1: 1, frame: TUNY_FRAMES.IDLE, energy: 0 }],
      estimatedMs: 600
    };
  }

  const tokens = raw.split(/\s+/).filter(Boolean);
  const rawUnits = [];
  let totalWeight = 0;

  const pushUnit = (weight, frame, energy) => {
    rawUnits.push({ weight, frame, energy });
    totalWeight += weight;
  };

  // Brief natural lead-in before first chirp
  pushUnit(0.28, TUNY_FRAMES.IDLE, 0.1);

  tokens.forEach((token, tokenIdx) => {
    const syllables = extractSyllables(token);
    const hasMajorPause = /[.!?]$/.test(token);
    const hasMinorPause = /[,;:]$/.test(token);

    syllables.forEach((syl, sylIdx) => {
      const peakFrame =
        syl.wide || (syllables.length === 1 && tokenIdx % 2 === 0)
          ? TUNY_FRAMES.TALK_WIDE
          : TUNY_FRAMES.TALK_MID;

      if (peakFrame === TUNY_FRAMES.TALK_WIDE) {
        pushUnit(0.42, TUNY_FRAMES.TALK_MID, 0.55);
        pushUnit(0.95, TUNY_FRAMES.TALK_WIDE, 1.0);
        pushUnit(0.38, TUNY_FRAMES.TALK_MID, 0.5);
      } else {
        pushUnit(0.72, TUNY_FRAMES.TALK_MID, 0.68);
        pushUnit(0.42, TUNY_FRAMES.TALK_WIDE, 0.85);
        pushUnit(0.32, TUNY_FRAMES.TALK_MID, 0.45);
      }

      if (sylIdx < syllables.length - 1) {
        pushUnit(0.26, TUNY_FRAMES.IDLE, 0.15);
      }
    });

    if (tokenIdx < tokens.length - 1) {
      pushUnit(hasMajorPause ? 0.9 : hasMinorPause ? 0.65 : 0.42, TUNY_FRAMES.IDLE, 0.08);
    }
  });

  // Natural gentle close at the end of the utterance
  pushUnit(0.35, TUNY_FRAMES.IDLE, 0);

  let cursor = 0;
  const segments = rawUnits.map((u) => {
    const t0 = cursor / totalWeight;
    cursor += u.weight;
    const t1 = cursor / totalWeight;
    return { t0, t1, frame: u.frame, energy: u.energy };
  });

  const syllableCount = tokens.reduce((acc, t) => acc + Math.max(1, extractSyllables(t).length), 0);
  const estimatedMs = Math.max(680, Math.min(9500, syllableCount * 240 + tokens.length * 110 + 260));

  return { segments, estimatedMs };
}

export function sampleSpeechTrack(track, progress) {
  if (!track || !Array.isArray(track.segments) || track.segments.length === 0) {
    return { frame: TUNY_FRAMES.IDLE, energy: 0 };
  }
  const p = Math.max(0, Math.min(0.9999, Number(progress) || 0));
  for (let i = 0; i < track.segments.length; i += 1) {
    const seg = track.segments[i];
    if (p >= seg.t0 && p < seg.t1) {
      return { frame: seg.frame, energy: seg.energy };
    }
  }
  return { frame: TUNY_FRAMES.IDLE, energy: 0 };
}

export function mapTargetIdToTunySlot(targetId) {
  if (!targetId || typeof targetId !== "string") return null;
  if (targetId === "card-front") {
    return { slot: "front", badge: "발음 중" };
  }
  if (targetId === "card-back-word") {
    return { slot: "back", badge: "단어" };
  }
  if (targetId === "card-example") {
    return { slot: "back", badge: "예문" };
  }
  if (targetId.startsWith("row-")) {
    return { slot: "list", badge: "단어" };
  }
  if (targetId.startsWith("ex-")) {
    return { slot: "list", badge: "예문" };
  }
  return null;
}

const DEFAULT_LIST_PROMPT = "단어나 예문 소리를 누르면 튜니가 함께 읽어 줘요!";

export function createTunyMascotController({
  frontEl = null,
  backEl = null,
  listEl = null,
  listBubbleEl = null,
  getAudioProgress = null
} = {}) {
  const slots = {
    front: frontEl,
    back: backEl,
    list: listEl
  };

  const defaultBadges = {
    front: "튜니",
    back: "튜니",
    list: "발음 코치"
  };

  const reducedMotionMq =
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  let activeSpeakSlot = null;
  let activeTrack = null;
  let activeRate = 1;
  let speakStartedAt = 0;
  let rafId = 0;

  let blinkTimerId = null;
  let blinkResetId = null;
  let celebrateTimerId = null;
  let celebratingSlot = null;
  let ambientActive = false;
  let listeningActive = false;

  function getImg(slotName) {
    const el = slots[slotName];
    return el ? el.querySelector(".tuny-sprite-img") : null;
  }

  function getBadge(slotName) {
    const el = slots[slotName];
    return el ? el.querySelector(".tuny-stage-badge") : null;
  }

  function setSlotFrame(slotName, frame, energy = 0, tiltDeg = 0) {
    const el = slots[slotName];
    if (!el) return;
    const img = getImg(slotName);
    if (img) {
      img.dataset.frame = String(frame);
    }
    el.style.setProperty("--tuny-energy", energy.toFixed(3));
    el.style.setProperty("--tuny-tilt", `${tiltDeg.toFixed(2)}deg`);
  }

  function setBadgeText(slotName, text) {
    const badge = getBadge(slotName);
    if (badge) {
      badge.textContent = text;
    }
  }

  function updateListBubble(text, isSpeaking, modeLabel = "") {
    if (!listBubbleEl) return;
    listBubbleEl.classList.toggle("is-speaking", Boolean(isSpeaking));
    const tagEl = listBubbleEl.querySelector(".tuny-bubble-tag");
    const textEl = listBubbleEl.querySelector(".tuny-bubble-text");
    if (tagEl) {
      if (isSpeaking && modeLabel) {
        tagEl.hidden = false;
        tagEl.textContent = modeLabel;
      } else {
        tagEl.hidden = true;
      }
    }
    if (textEl) {
      textEl.textContent = text || DEFAULT_LIST_PROMPT;
    }
  }

  function clearCelebration() {
    if (celebrateTimerId !== null) {
      window.clearTimeout(celebrateTimerId);
      celebrateTimerId = null;
    }
    if (celebratingSlot) {
      const el = slots[celebratingSlot];
      if (el) el.classList.remove("is-celebrating");
      if (activeSpeakSlot !== celebratingSlot) {
        setSlotFrame(celebratingSlot, TUNY_FRAMES.IDLE, 0, 0);
        setBadgeText(celebratingSlot, defaultBadges[celebratingSlot]);
      }
      celebratingSlot = null;
    }
  }

  function stopSpeakingLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function tickSpeak(now) {
    if (!activeSpeakSlot || !activeTrack) {
      rafId = 0;
      return;
    }

    let progress = 0;
    const audioProg = typeof getAudioProgress === "function" ? getAudioProgress() : null;
    if (audioProg && audioProg.active && audioProg.duration > 0) {
      progress = Math.max(0, Math.min(0.999, audioProg.currentTime / audioProg.duration));
    } else {
      const expectedMs = Math.max(450, activeTrack.estimatedMs / Math.max(0.55, activeRate || 1));
      const elapsedMs = Math.max(0, now - speakStartedAt);
      progress = (elapsedMs % expectedMs) / expectedMs;
    }

    const sample = sampleSpeechTrack(activeTrack, progress);
    const waveTilt = sample.energy > 0.25 ? Math.sin(now * 0.015) * (3.2 * sample.energy) : 0;
    if (celebratingSlot !== activeSpeakSlot) {
      setSlotFrame(activeSpeakSlot, sample.frame, sample.energy, waveTilt);
    }

    rafId = window.requestAnimationFrame(tickSpeak);
  }

  function stopSpeaking() {
    stopSpeakingLoop();
    const prevSlot = activeSpeakSlot;
    activeSpeakSlot = null;
    activeTrack = null;

    Object.keys(slots).forEach((name) => {
      const el = slots[name];
      if (!el) return;
      el.classList.remove("is-speaking");
      if (celebratingSlot !== name) {
        setSlotFrame(name, TUNY_FRAMES.IDLE, 0, 0);
        setBadgeText(name, defaultBadges[name]);
      }
    });

    if (prevSlot === "list") {
      updateListBubble(DEFAULT_LIST_PROMPT, false, "");
    }
  }

  function startSpeaking({ targetId = null, slot = null, text = "", rate = 1, badge = null } = {}) {
    const mapped = slot ? { slot, badge: badge || "발음 중" } : mapTargetIdToTunySlot(targetId);
    if (!mapped || !slots[mapped.slot]) {
      stopSpeaking();
      return;
    }

    clearCelebration();
    stopSpeakingLoop();

    Object.keys(slots).forEach((name) => {
      const el = slots[name];
      if (!el) return;
      const isTarget = name === mapped.slot;
      el.classList.toggle("is-speaking", isTarget);
      if (!isTarget) {
        setSlotFrame(name, TUNY_FRAMES.IDLE, 0, 0);
        setBadgeText(name, defaultBadges[name]);
      }
    });

    activeSpeakSlot = mapped.slot;
    activeTrack = buildSpeechFrameTrack(text);
    activeRate = Number(rate) || 1;
    speakStartedAt = typeof performance !== "undefined" ? performance.now() : Date.now();

    const activeBadge = badge || mapped.badge || "발음 중";
    setBadgeText(mapped.slot, activeBadge);

    if (mapped.slot === "list") {
      updateListBubble(String(text || "").trim(), true, activeBadge === "예문" ? "예문 듣기" : "단어 발음");
    }

    if (reducedMotionMq && reducedMotionMq.matches) {
      setSlotFrame(mapped.slot, TUNY_FRAMES.TALK_MID, 0.35, 0);
      return;
    }

    setSlotFrame(mapped.slot, TUNY_FRAMES.TALK_MID, 0.55, 0);
    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      rafId = window.requestAnimationFrame(tickSpeak);
    }
  }

  function setListening(active) {
    listeningActive = Boolean(active);
    const el = slots.front;
    if (!el) return;
    el.classList.toggle("is-listening", listeningActive);
    if (listeningActive) {
      clearCelebration();
      setSlotFrame("front", TUNY_FRAMES.IDLE, 0.15, -4.5);
      setBadgeText("front", "듣는 중");
    } else if (activeSpeakSlot !== "front" && celebratingSlot !== "front") {
      setSlotFrame("front", TUNY_FRAMES.IDLE, 0, 0);
      setBadgeText("front", defaultBadges.front);
    }
  }

  function celebrate(slotName = "front", durationMs = 1900) {
    if (!slots[slotName] || typeof window === "undefined") return;
    clearCelebration();

    celebratingSlot = slotName;
    const el = slots[slotName];
    el.classList.add("is-celebrating");
    setSlotFrame(slotName, TUNY_FRAMES.HAPPY, 0.9, 0);
    setBadgeText(slotName, "최고예요!");

    celebrateTimerId = window.setTimeout(() => {
      celebrateTimerId = null;
      clearCelebration();
    }, durationMs);
  }

  function clearBlinkTimers() {
    if (blinkTimerId !== null) {
      window.clearTimeout(blinkTimerId);
      blinkTimerId = null;
    }
    if (blinkResetId !== null) {
      window.clearTimeout(blinkResetId);
      blinkResetId = null;
    }
  }

  function scheduleBlink() {
    clearBlinkTimers();
    if (!ambientActive || typeof window === "undefined") return;
    if (reducedMotionMq && reducedMotionMq.matches) return;

    const waitMs = 2800 + Math.floor(Math.random() * 2800);
    blinkTimerId = window.setTimeout(() => {
      blinkTimerId = null;
      if (!ambientActive || (typeof document !== "undefined" && document.hidden)) {
        scheduleBlink();
        return;
      }

      const blinkedSlots = [];
      Object.keys(slots).forEach((name) => {
        if (
          slots[name] &&
          activeSpeakSlot !== name &&
          celebratingSlot !== name &&
          !(name === "front" && listeningActive)
        ) {
          setSlotFrame(name, TUNY_FRAMES.BLINK, 0, 0);
          blinkedSlots.push(name);
        }
      });

      blinkResetId = window.setTimeout(() => {
        blinkResetId = null;
        blinkedSlots.forEach((name) => {
          if (
            activeSpeakSlot !== name &&
            celebratingSlot !== name &&
            !(name === "front" && listeningActive)
          ) {
            setSlotFrame(name, TUNY_FRAMES.IDLE, 0, 0);
          }
        });
        scheduleBlink();
      }, 150);
    }, waitMs);
  }

  function setAmbientActive(active) {
    const next = Boolean(active);
    if (next === ambientActive) return;
    ambientActive = next;
    if (ambientActive) {
      scheduleBlink();
    } else {
      clearBlinkTimers();
      stopSpeaking();
      setListening(false);
      clearCelebration();
    }
  }

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearBlinkTimers();
      } else if (ambientActive) {
        scheduleBlink();
      }
    });
  }

  return {
    startSpeaking,
    stopSpeaking,
    setListening,
    celebrate,
    setAmbientActive,
    getState: () => ({
      activeSpeakSlot,
      celebratingSlot,
      listeningActive,
      ambientActive
    })
  };
}
