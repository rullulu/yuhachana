// 영어 원어민 발음 MP3 재생 엔진 (iPhone 진동모드/무음모드 대응 + speechSynthesis 폴백)

export const supportsAudioPlayback =
  typeof window !== "undefined" && typeof window.Audio === "function";

const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA";

const utf8Encoder = typeof TextEncoder === "function" ? new TextEncoder() : null;

export function normalizeSpeechKey(text) {
  return String(text || "")
    .trim()
    .replace(/\s+/g, " ");
}

function encodeUtf8Bytes(str) {
  if (utf8Encoder) {
    return utf8Encoder.encode(str);
  }
  const encoded = unescape(encodeURIComponent(str));
  const bytes = new Uint8Array(encoded.length);
  for (let i = 0; i < encoded.length; i += 1) {
    bytes[i] = encoded.charCodeAt(i);
  }
  return bytes;
}

export function hashSpeechText(text) {
  const normalized = normalizeSpeechKey(text);
  if (!normalized) return "";
  const bytes = encodeUtf8Bytes(normalized);

  // Two independent 32-bit FNV-1a passes -> 64-bit hex digest
  let h1 = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i += 1) {
    h1 ^= bytes[i];
    h1 = Math.imul(h1, 0x01000193);
  }

  let h2 = 0x9e3779b1;
  for (let i = bytes.length - 1; i >= 0; i -= 1) {
    h2 ^= bytes[i];
    h2 = Math.imul(h2, 0x01000193);
  }

  return (
    (h1 >>> 0).toString(16).padStart(8, "0") +
    (h2 >>> 0).toString(16).padStart(8, "0")
  );
}

export function getEnglishAudioUrl(text) {
  const hash = hashSpeechText(text);
  if (!hash) return "";
  return `./audio/${hash.slice(0, 2)}/${hash}.mp3?v=${encodeURIComponent(audioAssetVersion)}`;
}

export function setIosAudioSessionType(type = "playback", { force = false } = {}) {
  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.audioSession &&
      typeof navigator.audioSession === "object"
    ) {
      if (force && type === "playback") {
        navigator.audioSession.type = "auto";
        navigator.audioSession.type = "playback";
        return true;
      }
      if (navigator.audioSession.type !== type) {
        navigator.audioSession.type = type;
      }
      return true;
    }
  } catch {
    // Ignore unsupported audioSession transitions
  }
  return false;
}

const PLAYBACK_KEEPALIVE_MS = 15000;
let audioRouteDirty = false;
let micRecoveryTimerId = null;
let keepAliveCtx = null;
let keepAliveSource = null;
let keepAliveGain = null;
let keepAliveTimerId = null;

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

function clearMicRecoveryTimer() {
  if (micRecoveryTimerId !== null) {
    const { clearTimer } = getTimerFns();
    clearTimer(micRecoveryTimerId);
    micRecoveryTimerId = null;
  }
}

function clearKeepAliveTimer() {
  if (keepAliveTimerId !== null) {
    const { clearTimer } = getTimerFns();
    clearTimer(keepAliveTimerId);
    keepAliveTimerId = null;
  }
}

function stopPlaybackSessionKeepAlive({ close = false } = {}) {
  clearKeepAliveTimer();
  if (keepAliveSource) {
    try {
      keepAliveSource.stop();
    } catch {
      // ignore stop errors
    }
    try {
      keepAliveSource.disconnect();
    } catch {
      // ignore disconnect errors
    }
    keepAliveSource = null;
  }
  if (keepAliveGain) {
    try {
      keepAliveGain.disconnect();
    } catch {
      // ignore disconnect errors
    }
    keepAliveGain = null;
  }
  if (keepAliveCtx) {
    if (close) {
      const ctx = keepAliveCtx;
      keepAliveCtx = null;
      try {
        const p = ctx.close();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {
        // ignore close errors
      }
    } else if (keepAliveCtx.state === "running") {
      try {
        const p = keepAliveCtx.suspend();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {
        // ignore suspend errors
      }
    }
  }
}

function armPlaybackSessionKeepAlive(durationMs = PLAYBACK_KEEPALIVE_MS) {
  if (
    typeof window === "undefined" ||
    typeof navigator === "undefined" ||
    !navigator.audioSession
  ) {
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  try {
    if (!keepAliveCtx || keepAliveCtx.state === "closed") {
      keepAliveCtx = new AudioCtx();
      keepAliveSource = null;
      keepAliveGain = null;
    }
    if (keepAliveCtx.state === "suspended" || keepAliveCtx.state === "interrupted") {
      const p = keepAliveCtx.resume();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    if (!keepAliveSource) {
      const sampleRate = keepAliveCtx.sampleRate || 22050;
      const buffer = keepAliveCtx.createBuffer(1, sampleRate, sampleRate);
      const source = keepAliveCtx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      const gain = keepAliveCtx.createGain();
      gain.gain.value = 0;
      source.connect(gain);
      gain.connect(keepAliveCtx.destination);
      source.start(0);
      keepAliveSource = source;
      keepAliveGain = gain;
    }
    clearKeepAliveTimer();
    const { setTimer } = getTimerFns();
    keepAliveTimerId = setTimer(() => {
      keepAliveTimerId = null;
      stopPlaybackSessionKeepAlive();
    }, durationMs);
    keepAliveTimerId?.unref?.();
  } catch {
    // Keep-alive is best-effort and must never block <audio> playback
  }
}

export function markIosAudioRouteDirty() {
  clearMicRecoveryTimer();
  audioRouteDirty = true;
  stopPlaybackSessionKeepAlive({ close: true });
}

export function recoverIosAudioAfterMic() {
  audioRouteDirty = true;
  clearMicRecoveryTimer();
  setIosAudioSessionType("playback", { force: true });
  const { setTimer } = getTimerFns();
  micRecoveryTimerId = setTimer(() => {
    micRecoveryTimerId = null;
    setIosAudioSessionType("playback", { force: true });
  }, 350);
  micRecoveryTimerId?.unref?.();
}

if (typeof window !== "undefined") {
  setIosAudioSessionType("playback");
}

if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      stopPlaybackSessionKeepAlive();
    } else if (document.visibilityState === "visible") {
      audioRouteDirty = true;
    }
  });
}

if (
  typeof navigator !== "undefined" &&
  navigator.audioSession &&
  typeof navigator.audioSession.addEventListener === "function"
) {
  navigator.audioSession.addEventListener("statechange", () => {
    if (navigator.audioSession.state === "interrupted") {
      stopPlaybackSessionKeepAlive();
      audioRouteDirty = true;
    }
  });
}

let audioAssetVersion = "3";
let manifestPromise = null;
let manifestLoaded = false;
let manifestAvailable = true;
const manifestHashes = new Set();
const prefetchedHashes = new Set();

export function preloadEnglishAudioManifest(version = "1") {
  if (manifestPromise) return manifestPromise;
  if (typeof fetch !== "function") {
    manifestLoaded = true;
    manifestAvailable = false;
    manifestPromise = Promise.resolve(false);
    return manifestPromise;
  }

  manifestPromise = fetch(`./audio/manifest.json?v=${encodeURIComponent(version)}`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (data?.v !== undefined && data?.v !== null) {
        audioAssetVersion = String(data.v);
      }
      const list = Array.isArray(data?.hashes) ? data.hashes : [];
      manifestHashes.clear();
      for (const h of list) {
        if (typeof h === "string" && h) manifestHashes.add(h);
      }
      manifestLoaded = true;
      manifestAvailable = manifestHashes.size > 0;
      return manifestAvailable;
    })
    .catch(() => {
      manifestLoaded = true;
      manifestAvailable = false;
      return false;
    });

  return manifestPromise;
}

export function hasPrebuiltEnglishAudio(text) {
  if (!supportsAudioPlayback) return false;
  const hash = hashSpeechText(text);
  if (!hash) return false;
  if (manifestLoaded) {
    return manifestHashes.has(hash);
  }
  return manifestAvailable;
}

let englishAudioEl = null;
let silentPrimerEl = null;
let playbackId = 0;
let activeCleanup = null;
let stallTimerId = null;

function clearStallTimer() {
  if (stallTimerId !== null) {
    const clearFn =
      typeof window !== "undefined" && typeof window.clearTimeout === "function"
        ? window.clearTimeout
        : clearTimeout;
    clearFn(stallTimerId);
    stallTimerId = null;
  }
}

function getEnglishAudioElement() {
  if (!supportsAudioPlayback) return null;
  if (!englishAudioEl) {
    englishAudioEl = new window.Audio();
    englishAudioEl.preload = "auto";
    englishAudioEl.playsInline = true;
    if (typeof englishAudioEl.setAttribute === "function") {
      englishAudioEl.setAttribute("playsinline", "");
      englishAudioEl.setAttribute("webkit-playsinline", "");
    }
  }
  return englishAudioEl;
}

function applyPlaybackRate(el, rate) {
  el.preservesPitch = true;
  el.webkitPreservesPitch = true;
  el.playbackRate = rate;
}

function discardEnglishAudioElement() {
  if (!englishAudioEl) return;
  const oldEl = englishAudioEl;
  englishAudioEl = null;
  try {
    oldEl.pause();
  } catch {
    // ignore pause errors
  }
  try {
    if (typeof oldEl.removeAttribute === "function") {
      oldEl.removeAttribute("src");
    } else {
      oldEl.src = "";
    }
    if (typeof oldEl.load === "function") {
      oldEl.load();
    }
  } catch {
    // ignore release errors
  }
}

export function stopEnglishAudio({ releaseForMic = false } = {}) {
  playbackId += 1;
  clearStallTimer();
  if (activeCleanup) {
    const cleanup = activeCleanup;
    activeCleanup = null;
    cleanup();
  }
  if (releaseForMic) {
    clearMicRecoveryTimer();
    stopPlaybackSessionKeepAlive({ close: true });
    audioRouteDirty = true;
    if (silentPrimerEl) {
      const primer = silentPrimerEl;
      silentPrimerEl = null;
      try {
        primer.pause();
      } catch {
        // ignore pause errors
      }
      try {
        if (typeof primer.removeAttribute === "function") {
          primer.removeAttribute("src");
        } else {
          primer.src = "";
        }
        if (typeof primer.load === "function") {
          primer.load();
        }
      } catch {
        // ignore release errors
      }
    }
  }
  if (englishAudioEl) {
    try {
      englishAudioEl.pause();
    } catch {
      // ignore pause errors
    }
    if (releaseForMic) {
      try {
        if (typeof englishAudioEl.removeAttribute === "function") {
          englishAudioEl.removeAttribute("src");
        } else {
          englishAudioEl.src = "";
        }
        if (typeof englishAudioEl.load === "function") {
          englishAudioEl.load();
        }
      } catch {
        // ignore release errors
      }
    }
  }
}

export function playEnglishAudio(text, { rate = 1, onFallback } = {}) {
  clearMicRecoveryTimer();
  if (audioRouteDirty) {
    audioRouteDirty = false;
    stopPlaybackSessionKeepAlive({ close: true });
    discardEnglishAudioElement();
    setIosAudioSessionType("playback", { force: true });
  } else {
    setIosAudioSessionType("playback");
  }

  if (!hasPrebuiltEnglishAudio(text)) {
    if (typeof onFallback === "function") onFallback();
    return Promise.resolve(false);
  }

  const el = getEnglishAudioElement();
  const url = getEnglishAudioUrl(text);
  if (!el || !url) {
    if (typeof onFallback === "function") onFallback();
    return Promise.resolve(false);
  }

  const targetRate = Math.min(1.5, Math.max(0.5, Number(rate) || 1));

  stopEnglishAudio({ releaseForMic: false });
  const myId = ++playbackId;

  return new Promise((resolve) => {
    let settled = false;

    const removeListeners = () => {
      el.removeEventListener("loadedmetadata", handleRateSync);
      el.removeEventListener("playing", handlePlaying);
      el.removeEventListener("ended", handleEnded);
      el.removeEventListener("error", handleError);
    };

    const cleanup = () => {
      clearStallTimer();
      removeListeners();
      if (activeCleanup === cancelCleanup) {
        activeCleanup = null;
      }
    };

    const settle = (value, triggerFallback = false) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (triggerFallback && typeof onFallback === "function") {
        onFallback();
      }
      resolve(value);
    };

    const cancelCleanup = () => {
      if (!settled) {
        settled = true;
        removeListeners();
        clearStallTimer();
        resolve(true);
      }
    };

    const handleRateSync = () => {
      if (myId !== playbackId) return;
      applyPlaybackRate(el, targetRate);
    };

    const handlePlaying = () => {
      if (myId !== playbackId) return;
      clearStallTimer();
      applyPlaybackRate(el, targetRate);
    };

    const handleEnded = () => {
      if (myId !== playbackId) return;
      settle(true, false);
    };

    const handleError = () => {
      if (myId !== playbackId) return;
      settle(false, true);
    };

    activeCleanup = cancelCleanup;
    el.addEventListener("loadedmetadata", handleRateSync);
    el.addEventListener("playing", handlePlaying);
    el.addEventListener("ended", handleEnded);
    el.addEventListener("error", handleError);

    el.muted = false;
    el.volume = 1;
    el.src = url;
    applyPlaybackRate(el, targetRate);

    const setTimerFn =
      typeof window !== "undefined" && typeof window.setTimeout === "function"
        ? window.setTimeout
        : setTimeout;
    stallTimerId = setTimerFn(() => {
      if (myId !== playbackId) return;
      try {
        el.pause();
      } catch {
        // ignore
      }
      settle(false, true);
    }, 12000);

    // Call play() synchronously inside the tap gesture chain (critical for iOS Safari)
    let playPromise;
    try {
      playPromise = el.play();
    } catch {
      settle(false, true);
      return;
    }

    // Keep playback session warm synchronously in the gesture so side volume buttons control media
    armPlaybackSessionKeepAlive(PLAYBACK_KEEPALIVE_MS);

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        if (myId !== playbackId || err?.name === "AbortError") {
          settle(true, false);
          return;
        }
        settle(false, true);
      });
    }
  });
}

export function primeSilentAudioForSpeechFallback() {
  setIosAudioSessionType("playback");
  if (!supportsAudioPlayback) return;
  try {
    if (!silentPrimerEl) {
      silentPrimerEl = new window.Audio();
      silentPrimerEl.preload = "auto";
      silentPrimerEl.playsInline = true;
      if (typeof silentPrimerEl.setAttribute === "function") {
        silentPrimerEl.setAttribute("playsinline", "");
        silentPrimerEl.setAttribute("webkit-playsinline", "");
      }
      silentPrimerEl.src = SILENT_WAV_DATA_URI;
    }
    silentPrimerEl.currentTime = 0;
    const p = silentPrimerEl.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  } catch {
    // Silent primer is best-effort for fallback TTS only
  }
}

export function getEnglishAudioProgress() {
  if (!englishAudioEl || englishAudioEl.paused || englishAudioEl.ended) {
    return { active: false, currentTime: 0, duration: 0, rate: 1 };
  }
  const duration =
    Number.isFinite(englishAudioEl.duration) && englishAudioEl.duration > 0
      ? englishAudioEl.duration
      : 0;
  return {
    active: true,
    currentTime: Number(englishAudioEl.currentTime) || 0,
    duration,
    rate: Number(englishAudioEl.playbackRate) || 1
  };
}

export function prefetchEnglishAudio(text) {
  if (!supportsAudioPlayback || !manifestLoaded || typeof fetch !== "function") return;
  const hash = hashSpeechText(text);
  if (!hash || !manifestHashes.has(hash) || prefetchedHashes.has(hash)) return;
  prefetchedHashes.add(hash);
  fetch(getEnglishAudioUrl(text)).catch(() => {});
}
