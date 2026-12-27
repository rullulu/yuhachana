// 첫 화면 실시간 날씨 배경 모듈 (인천 서해구 고정 · 스튜디오 풍경 아트 · Canvas 파티클 · Open-Meteo API)

export const INCHEON_SEOHAE_LOCATION = {
  name: "인천 서해구",
  lat: 37.5455,
  lon: 126.676
};

const WEATHER_ASSET_VERSION = "v=53";
const CACHE_KEY = "yuhachana_weather_seohae_v1";
const CACHE_TTL_MS = 20 * 60 * 1000;
const STALE_FALLBACK_MAX_MS = 6 * 60 * 60 * 1000;
const DEFAULT_WORKSPACE_THEME_COLOR = "#faf7f2";
const GOLDEN_HOUR_WINDOW_MIN = 50;

export const WEATHER_THEME_META = {
  "sunny-day": {
    themeColorDay: "#79aad3",
    themeColorNight: "#171d34",
    artDay: "sunny-day.webp",
    artNight: "clear-night.webp",
    darkChrome: false
  },
  sunset: {
    themeColorDay: "#8881a3",
    themeColorNight: "#8881a3",
    artDay: "sunset.webp",
    artNight: "sunset.webp",
    darkChrome: false
  },
  "clear-night": {
    themeColorDay: "#171d34",
    themeColorNight: "#171d34",
    artDay: "clear-night.webp",
    artNight: "clear-night.webp",
    darkChrome: true
  },
  "partly-cloudy-day": {
    themeColorDay: "#5e97cf",
    themeColorNight: "#18273c",
    artDay: "partly-cloudy-day.webp",
    artNight: "cloudy-night.webp",
    darkChrome: false
  },
  "cloudy-day": {
    themeColorDay: "#b4c2ca",
    themeColorNight: "#18273c",
    artDay: "cloudy-day.webp",
    artNight: "cloudy-night.webp",
    darkChrome: false
  },
  "cloudy-night": {
    themeColorDay: "#18273c",
    themeColorNight: "#18273c",
    artDay: "cloudy-night.webp",
    artNight: "cloudy-night.webp",
    darkChrome: true
  },
  fog: {
    themeColorDay: "#cbd3db",
    themeColorNight: "#465061",
    artDay: "fog.webp",
    artNight: "fog.webp",
    darkChrome: false
  },
  rain: {
    themeColorDay: "#728ca0",
    themeColorNight: "#2a3b50",
    artDay: "rain-day.webp",
    artNight: "rain-night.webp",
    darkChrome: false
  },
  snow: {
    themeColorDay: "#afbed0",
    themeColorNight: "#263756",
    artDay: "snow-day.webp",
    artNight: "snow-night.webp",
    darkChrome: false
  },
  thunder: {
    themeColorDay: "#1a2741",
    themeColorNight: "#1a2741",
    artDay: "thunder.webp",
    artNight: "thunder.webp",
    darkChrome: true
  }
};

export const WEATHER_SVG_ICONS = {
  "sunny-day": `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="#f59e0b" stroke="#f59e0b"/><path d="M12 2.8v2.1M12 19.1v2.1M4.93 4.93l1.48 1.48M17.59 17.59l1.48 1.48M2.8 12h2.1M19.1 12h2.1M4.93 19.07l1.48-1.48M17.59 6.41l1.48-1.48" stroke="#f59e0b"/></svg>`,
  sunset: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5v2.2M5.6 9.1l1.5 1.5M18.4 9.1l-1.5 1.5" stroke="#f97316"/><path d="M7.5 16a4.5 4.5 0 0 1 9 0" fill="#fb923c" stroke="#f97316"/><path d="M3 16h18M6.5 19.5h11" stroke="#ea580c"/></svg>`,
  "clear-night": `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M19.4 14.3A7.6 7.6 0 0 1 9.7 4.6a7.8 7.8 0 1 0 9.7 9.7Z" fill="#fde68a" stroke="#fef3c7" stroke-width="1.2" stroke-linejoin="round"/><circle cx="17.8" cy="6.2" r="1" fill="#fef9c3"/><circle cx="20.4" cy="9.2" r="0.7" fill="#fef9c3"/></svg>`,
  "partly-cloudy-day": `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15.8" cy="8.2" r="3" fill="#f59e0b" stroke="#f59e0b" stroke-width="1.4"/><path d="M15.8 2.8v1.2M20.6 8.2h1.2M19.3 4.7l-.8.8M12.3 4.7l.8.8" stroke="#f59e0b" stroke-width="1.5"/><path d="M7.2 18.8h9.2a3.3 3.3 0 0 0 .4-6.56 4.5 4.5 0 0 0-8.65-1.08A3.8 3.8 0 0 0 7.2 18.8Z" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/></svg>`,
  "cloudy-day": `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M7 18h10.2a3.8 3.8 0 0 0 .5-7.56 5.2 5.2 0 0 0-9.92-1.26A4.2 4.2 0 0 0 7 18Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  "cloudy-night": `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M18.4 10.6a4.4 4.4 0 0 1-4.8-5.1 4.6 4.6 0 1 0 4.8 5.1Z" fill="#fde68a" opacity="0.92"/><path d="M6.8 18.6h9.8a3.4 3.4 0 0 0 .45-6.77 4.6 4.6 0 0 0-8.84-1.05A3.9 3.9 0 0 0 6.8 18.6Z" fill="#cbd5e1" stroke="#f1f5f9" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  fog: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4.5 8.5h15" opacity="0.72"/><path d="M3.5 12.5h13" opacity="0.9"/><path d="M7.5 12.5h13" opacity="0.55"/><path d="M5.5 16.5h13" opacity="0.78"/></svg>`,
  rain: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.8 14.2h10.4a3.4 3.4 0 0 0 .45-6.77 4.6 4.6 0 0 0-8.84-1.05A3.8 3.8 0 0 0 6.8 14.2Z" fill="#cbd5e1" stroke="currentColor" stroke-width="1.4" opacity="0.92"/><path d="M8.5 17l-1.2 3M12.6 17l-1.2 3M16.7 17l-1.2 3" stroke="#60a5fa" stroke-width="1.8"/></svg>`,
  snow: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M12 5.8l-1.6-1.4M12 5.8l1.6-1.4M12 18.2l-1.6 1.4M12 18.2l1.6 1.4" stroke-width="1.4"/></svg>`,
  thunder: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.8 13.8h10.4a3.4 3.4 0 0 0 .45-6.77 4.6 4.6 0 0 0-8.84-1.05A3.8 3.8 0 0 0 6.8 13.8Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.3" opacity="0.92"/><path d="M13 13l-2.6 4.4h3l-1.8 4.1 4.1-5.2h-2.9L14.8 13H13Z" fill="#fde047" stroke="#fef08a" stroke-width="0.9"/></svg>`
};

const PREVIEW_PRESETS = {
  "sunny-day": { theme: "sunny-day", isNight: false, icon: "☀️", labelKo: "맑음", labelEn: "Sunny", temp: 22 },
  sunset: { theme: "sunset", isNight: false, icon: "🌅", labelKo: "노을", labelEn: "Sunset", temp: 14 },
  "clear-night": { theme: "clear-night", isNight: true, icon: "🌙", labelKo: "맑은 밤", labelEn: "Clear", temp: 1 },
  "partly-cloudy-day": { theme: "partly-cloudy-day", isNight: false, icon: "⛅", labelKo: "구름 조금", labelEn: "Partly Cloudy", temp: 18 },
  "cloudy-day": { theme: "cloudy-day", isNight: false, icon: "☁️", labelKo: "흐림", labelEn: "Cloudy", temp: 12 },
  "cloudy-night": { theme: "cloudy-night", isNight: true, icon: "☁️", labelKo: "흐린 밤", labelEn: "Cloudy", temp: 6 },
  fog: { theme: "fog", isNight: false, icon: "🌫️", labelKo: "안개", labelEn: "Foggy", temp: 8 },
  rain: { theme: "rain", isNight: false, icon: "🌧️", labelKo: "비", labelEn: "Rainy", temp: 11 },
  snow: { theme: "snow", isNight: false, icon: "❄️", labelKo: "눈", labelEn: "Snowy", temp: -2 },
  thunder: { theme: "thunder", isNight: true, icon: "⛈️", labelKo: "천둥번개", labelEn: "Stormy", temp: 19 }
};

export function resolveWeatherArt(theme, isNight) {
  const meta = WEATHER_THEME_META[theme] || WEATHER_THEME_META["sunny-day"];
  const file = isNight ? meta.artNight : meta.artDay;
  return `./assets/weather/${file}?${WEATHER_ASSET_VERSION}`;
}

function parseWallClockMinutes(iso) {
  const match = String(iso || "").match(/T(\d{2}):(\d{2})/);
  if (!match) return null;
  const hh = Number(match[1]);
  const mm = Number(match[2]);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return null;
  return hh * 60 + mm;
}

function isGoldenHour(nowIso, sunriseIso, sunsetIso) {
  const nowMin = parseWallClockMinutes(nowIso);
  if (nowMin === null) return false;
  const sunriseMin = parseWallClockMinutes(sunriseIso);
  const sunsetMin = parseWallClockMinutes(sunsetIso);
  if (sunriseMin !== null && Math.abs(nowMin - sunriseMin) <= GOLDEN_HOUR_WINDOW_MIN) {
    return true;
  }
  if (sunsetMin !== null && Math.abs(nowMin - sunsetMin) <= GOLDEN_HOUR_WINDOW_MIN) {
    return true;
  }
  return false;
}

export function classifyWeatherCode(
  weatherCode,
  { isDay = 1, nowIso = "", sunriseIso = "", sunsetIso = "" } = {}
) {
  const code = Number(weatherCode);
  const dayFlag = Number(isDay) !== 0;
  const isNight = !dayFlag;

  if (code === 95 || code === 96 || code === 99) {
    return {
      theme: "thunder",
      isNight,
      icon: "⛈️",
      labelKo: "천둥번개",
      labelEn: "Stormy"
    };
  }

  if (
    code === 71 ||
    code === 73 ||
    code === 75 ||
    code === 77 ||
    code === 85 ||
    code === 86
  ) {
    return {
      theme: "snow",
      isNight,
      icon: "❄️",
      labelKo: "눈",
      labelEn: "Snowy"
    };
  }

  if (
    (code >= 51 && code <= 57) ||
    (code >= 61 && code <= 67) ||
    code === 80 ||
    code === 81 ||
    code === 82
  ) {
    return {
      theme: "rain",
      isNight,
      icon: "🌧️",
      labelKo: "비",
      labelEn: "Rainy"
    };
  }

  if (code === 45 || code === 48) {
    return {
      theme: "fog",
      isNight,
      icon: "🌫️",
      labelKo: "안개",
      labelEn: "Foggy"
    };
  }

  if (code === 3) {
    if (dayFlag) {
      return {
        theme: "cloudy-day",
        isNight: false,
        icon: "☁️",
        labelKo: "흐림",
        labelEn: "Cloudy"
      };
    }
    return {
      theme: "cloudy-night",
      isNight: true,
      icon: "☁️",
      labelKo: "흐린 밤",
      labelEn: "Cloudy"
    };
  }

  if (code === 2) {
    if (isGoldenHour(nowIso, sunriseIso, sunsetIso)) {
      return {
        theme: "sunset",
        isNight: false,
        icon: "🌅",
        labelKo: "노을",
        labelEn: "Sunset"
      };
    }
    if (dayFlag) {
      return {
        theme: "partly-cloudy-day",
        isNight: false,
        icon: "⛅",
        labelKo: "구름 조금",
        labelEn: "Partly Cloudy"
      };
    }
    return {
      theme: "cloudy-night",
      isNight: true,
      icon: "☁️",
      labelKo: "구름 많은 밤",
      labelEn: "Cloudy"
    };
  }

  if (isGoldenHour(nowIso, sunriseIso, sunsetIso)) {
    return {
      theme: "sunset",
      isNight: false,
      icon: "🌅",
      labelKo: "노을",
      labelEn: "Sunset"
    };
  }
  if (dayFlag) {
    return {
      theme: "sunny-day",
      isNight: false,
      icon: "☀️",
      labelKo: "맑음",
      labelEn: "Sunny"
    };
  }
  return {
    theme: "clear-night",
    isNight: true,
    icon: "🌙",
    labelKo: "맑은 밤",
    labelEn: "Clear"
  };
}

function getKstHour(nowDate = new Date()) {
  try {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Seoul",
      hour: "numeric",
      hour12: false
    }).format(nowDate);
    const parsed = Number(formatted);
    if (Number.isFinite(parsed)) {
      return parsed % 24;
    }
  } catch {
    // Fallback to fixed UTC+9 arithmetic
  }
  return (nowDate.getUTCHours() + 9) % 24;
}

export function computeTimeFallbackWeather(nowDate = new Date()) {
  const hour = getKstHour(nowDate);
  if ((hour >= 6 && hour < 7) || (hour >= 17 && hour < 19)) {
    return {
      location: INCHEON_SEOHAE_LOCATION.name,
      theme: "sunset",
      isNight: false,
      icon: "🌅",
      labelKo: "노을",
      labelEn: "Evening",
      temp: null,
      fetchedAt: 0,
      source: "fallback"
    };
  }
  if (hour >= 7 && hour < 17) {
    return {
      location: INCHEON_SEOHAE_LOCATION.name,
      theme: "sunny-day",
      isNight: false,
      icon: "☀️",
      labelKo: "맑음",
      labelEn: "Sunny",
      temp: null,
      fetchedAt: 0,
      source: "fallback"
    };
  }
  return {
    location: INCHEON_SEOHAE_LOCATION.name,
    theme: "clear-night",
    isNight: true,
    icon: "🌙",
    labelKo: "맑은 밤",
    labelEn: "Clear",
    temp: null,
    fetchedAt: 0,
    source: "fallback"
  };
}

export function formatWeatherPill(info) {
  const safe = info || computeTimeFallbackWeather();
  const location = safe.location || INCHEON_SEOHAE_LOCATION.name;
  const icon = safe.icon || "☀️";
  const theme = WEATHER_SVG_ICONS[safe.theme] ? safe.theme : "sunny-day";
  const iconSvg = WEATHER_SVG_ICONS[theme];
  const hasTemp = safe.temp !== null && safe.temp !== undefined && Number.isFinite(Number(safe.temp));
  const roundedTemp = hasTemp ? Math.round(Number(safe.temp)) : null;
  const tempText = hasTemp ? `${roundedTemp}°` : null;
  const labelKo = String(safe.labelKo || "맑음");
  const text = hasTemp
    ? `${location} · ${tempText} · ${labelKo}`
    : `${location} · ${labelKo}`;
  return {
    icon,
    iconSvg,
    location,
    tempText,
    labelKo,
    text,
    ariaLabel: hasTemp
      ? `${location} 현재 기온 ${roundedTemp}도, ${labelKo}. 눌러서 새로고침`
      : `${location} ${labelKo}. 눌러서 현재 날씨 불러오기`
  };
}

function getPreviewOverride() {
  if (typeof window === "undefined" || !window.location) return null;
  try {
    const raw = new URLSearchParams(window.location.search).get("weather");
    if (!raw) return null;
    const key = raw.trim().toLowerCase();
    const forceNight = key.endsWith("-night") && !PREVIEW_PRESETS[key];
    const forceDay = key.endsWith("-day") && !PREVIEW_PRESETS[key];
    const baseKey = forceNight
      ? key.slice(0, -"-night".length)
      : forceDay
        ? key.slice(0, -"-day".length)
        : key;
    const preset = PREVIEW_PRESETS[baseKey];
    if (!preset) return null;
    const isNight = forceNight ? true : forceDay ? false : preset.isNight;
    const nightLabelMap = {
      비: "비 오는 밤",
      눈: "눈 오는 밤",
      안개: "안개 낀 밤",
      흐림: "흐린 밤",
      맑음: "맑은 밤"
    };
    const labelKo = forceNight
      ? nightLabelMap[preset.labelKo] || `${preset.labelKo} 밤`
      : preset.labelKo;
    return {
      location: INCHEON_SEOHAE_LOCATION.name,
      theme: preset.theme,
      isNight,
      icon: preset.icon,
      labelKo,
      labelEn: preset.labelEn,
      temp: preset.temp,
      fetchedAt: Date.now(),
      source: "preview"
    };
  } catch {
    return null;
  }
}

function readCachedWeather() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.theme || !WEATHER_THEME_META[parsed.theme]) {
      return null;
    }
    const age = Date.now() - Number(parsed.fetchedAt || 0);
    if (!Number.isFinite(age) || age < 0 || age > STALE_FALLBACK_MAX_MS) {
      return null;
    }
    return {
      info: {
        location: INCHEON_SEOHAE_LOCATION.name,
        theme: parsed.theme,
        isNight: Boolean(parsed.isNight),
        icon: String(parsed.icon || "☀️"),
        labelKo: String(parsed.labelKo || "맑음"),
        labelEn: String(parsed.labelEn || "Sunny"),
        temp: Number.isFinite(Number(parsed.temp)) ? Number(parsed.temp) : null,
        fetchedAt: Number(parsed.fetchedAt || 0),
        source: "cache"
      },
      isFresh: age < CACHE_TTL_MS
    };
  } catch {
    return null;
  }
}

function writeCachedWeather(info) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        theme: info.theme,
        isNight: Boolean(info.isNight),
        icon: info.icon,
        labelKo: info.labelKo,
        labelEn: info.labelEn,
        temp: info.temp,
        fetchedAt: info.fetchedAt
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

// ---------------------------------------------------------------------------
// 60fps HTML5 Canvas Atmospheric Particle Engine
// ---------------------------------------------------------------------------

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function createWeatherCanvasEngine(canvasEl) {
  if (
    !canvasEl ||
    typeof window === "undefined" ||
    typeof canvasEl.getContext !== "function"
  ) {
    return {
      setScene() {},
      start() {},
      stop() {}
    };
  }

  const ctx = canvasEl.getContext("2d");
  if (!ctx) {
    return {
      setScene() {},
      start() {},
      stop() {}
    };
  }

  const reducedMotionMq =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let running = false;
  let lastTs = 0;
  let elapsed = 0;
  let currentTheme = "clear-night";
  let currentNight = true;
  let sceneSig = "";

  let stars = [];
  let sparkles = [];
  let shootingStar = null;
  let nextMeteorIn = rand(4.5, 9.5);
  let rainDrops = [];
  let snowFlakes = [];
  let motes = [];
  let wisps = [];
  let flashAlpha = 0;
  let nextFlashIn = rand(6.5, 11.5);
  let flashX = 0.5;

  function resize() {
    if (!canvasEl) return;
    width = Math.max(window.innerWidth || 0, 1);
    height = Math.max(window.innerHeight || 0, 1);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.round(width * dpr);
    canvasEl.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedStars(count, maxYRatio, sparkleCount) {
    stars = [];
    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random(),
        y: Math.random() * maxYRatio,
        r: rand(0.65, 1.85),
        baseAlpha: rand(0.28, 0.88),
        speed: rand(0.9, 2.6),
        phase: rand(0, Math.PI * 2),
        warm: Math.random() < 0.25
      });
    }
    sparkles = [];
    for (let i = 0; i < sparkleCount; i += 1) {
      sparkles.push({
        x: rand(0.08, 0.92),
        y: rand(0.06, Math.min(0.46, maxYRatio)),
        size: rand(4.5, 8),
        speed: rand(0.7, 1.5),
        phase: rand(0, Math.PI * 2)
      });
    }
    shootingStar = null;
    nextMeteorIn = rand(6, 12);
  }

  function seedMotes(count, warmColor) {
    motes = [];
    for (let i = 0; i < count; i += 1) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        r: rand(2.2, 8.5),
        vy: rand(0.008, 0.022),
        vx: rand(-0.006, 0.006),
        alpha: rand(0.09, 0.26),
        phase: rand(0, Math.PI * 2),
        warm: warmColor
      });
    }
  }

  function seedWisps(count, maxYRatio, alphaMin, alphaMax) {
    wisps = [];
    for (let i = 0; i < count; i += 1) {
      wisps.push({
        x: rand(-0.35, 1.05),
        y: rand(0.06, maxYRatio),
        rx: rand(0.28, 0.48),
        ry: rand(0.06, 0.13),
        speed: rand(0.004, 0.011),
        alpha: rand(alphaMin, alphaMax)
      });
    }
  }

  function seedRain(count) {
    rainDrops = [];
    for (let i = 0; i < count; i += 1) {
      const plane = i % 3; // 0 far, 1 mid, 2 near
      rainDrops.push({
        x: Math.random(),
        y: Math.random(),
        len: plane === 0 ? rand(12, 18) : plane === 1 ? rand(20, 28) : rand(30, 42),
        speed: plane === 0 ? rand(0.55, 0.72) : plane === 1 ? rand(0.82, 1.05) : rand(1.18, 1.48),
        alpha: plane === 0 ? rand(0.14, 0.22) : plane === 1 ? rand(0.24, 0.34) : rand(0.32, 0.46),
        width: plane === 0 ? 0.85 : plane === 1 ? 1.1 : 1.45
      });
    }
  }

  function seedSnow(count) {
    snowFlakes = [];
    for (let i = 0; i < count; i += 1) {
      const plane = i % 3; // 0 distant crisp, 1 mid soft, 2 near bokeh
      snowFlakes.push({
        x: Math.random(),
        y: Math.random(),
        plane,
        r: plane === 0 ? rand(1.1, 1.9) : plane === 1 ? rand(2.2, 3.6) : rand(4.8, 7.6),
        speedY: plane === 0 ? rand(0.032, 0.052) : plane === 1 ? rand(0.052, 0.082) : rand(0.075, 0.115),
        swayAmp: plane === 0 ? rand(6, 12) : plane === 1 ? rand(14, 24) : rand(20, 34),
        swayFreq: rand(0.5, 1.25),
        phase: rand(0, Math.PI * 2),
        alpha: plane === 0 ? rand(0.45, 0.7) : plane === 1 ? rand(0.62, 0.88) : rand(0.28, 0.48)
      });
    }
  }

  function buildScene(theme, isNight) {
    stars = [];
    sparkles = [];
    shootingStar = null;
    rainDrops = [];
    snowFlakes = [];
    motes = [];
    wisps = [];
    flashAlpha = 0;

    if (theme === "clear-night") {
      seedStars(55, 0.65, 5);
    } else if (theme === "cloudy-night") {
      seedStars(20, 0.45, 2);
      seedWisps(4, 0.44, 0.045, 0.095);
    } else if (theme === "sunny-day") {
      seedMotes(24, "255, 248, 214");
    } else if (theme === "sunset") {
      seedMotes(24, "255, 214, 178");
    } else if (theme === "partly-cloudy-day" || theme === "cloudy-day") {
      seedWisps(5, 0.46, 0.055, 0.11);
    } else if (theme === "fog") {
      seedWisps(6, 0.92, 0.08, 0.16);
    } else if (theme === "rain") {
      seedRain(65);
    } else if (theme === "snow") {
      seedSnow(60);
    } else if (theme === "thunder") {
      seedRain(75);
      nextFlashIn = rand(7.5, 12.5);
    }
    void isNight;
  }

  function drawCrossStar(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(255, 251, 235, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.14, -size * 0.14, size, 0);
    ctx.quadraticCurveTo(size * 0.14, size * 0.14, 0, size);
    ctx.quadraticCurveTo(-size * 0.14, size * 0.14, -size, 0);
    ctx.quadraticCurveTo(-size * 0.14, -size * 0.14, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawWisps(dt, tintRgb) {
    for (let i = 0; i < wisps.length; i += 1) {
      const w = wisps[i];
      w.x += w.speed * dt;
      if (w.x - w.rx > 1.2) {
        w.x = -w.rx - 0.15;
      }
      const cx = w.x * width;
      const cy = w.y * height;
      const rx = w.rx * width;
      const ry = w.ry * height;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / Math.max(rx, 1));
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, `rgba(${tintRgb}, ${w.alpha})`);
      g.addColorStop(0.55, `rgba(${tintRgb}, ${(w.alpha * 0.45).toFixed(3)})`);
      g.addColorStop(1, `rgba(${tintRgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawStars(dt, allowMeteor) {
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const twinkle = 0.55 + 0.45 * Math.sin(elapsed * s.speed + s.phase);
      const a = s.baseAlpha * twinkle;
      ctx.fillStyle = s.warm
        ? `rgba(255, 241, 204, ${a.toFixed(3)})`
        : `rgba(235, 245, 255, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < sparkles.length; i += 1) {
      const sp = sparkles[i];
      const pulse = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(elapsed * sp.speed + sp.phase), 2);
      drawCrossStar(sp.x * width, sp.y * height, sp.size * (0.75 + 0.25 * pulse), pulse * 0.85);
    }

    if (!allowMeteor) return;
    if (shootingStar) {
      shootingStar.age += dt;
      const p = shootingStar.age / shootingStar.dur;
      if (p >= 1) {
        shootingStar = null;
        nextMeteorIn = rand(7.5, 13);
      } else {
        const hx = shootingStar.x + shootingStar.vx * shootingStar.age;
        const hy = shootingStar.y + shootingStar.vy * shootingStar.age;
        const tx = hx - shootingStar.vx * 0.24;
        const ty = hy - shootingStar.vy * 0.24;
        const alpha = Math.sin(p * Math.PI) * 0.92;
        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, "rgba(255, 255, 255, 0)");
        grad.addColorStop(0.75, `rgba(219, 234, 254, ${(alpha * 0.65).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 253, 240, ${alpha.toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.9;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 255, 245, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(hx, hy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (dt > 0) {
      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0) {
        shootingStar = {
          x: rand(width * 0.14, width * 0.78),
          y: rand(height * 0.04, height * 0.22),
          vx: -rand(290, 420),
          vy: rand(165, 240),
          age: 0,
          dur: rand(0.68, 0.92)
        };
      }
    }
  }

  function drawRain(dt, isDarkTheme) {
    const angleRad = (14 * Math.PI) / 180;
    const dxNorm = -Math.sin(angleRad);
    const dyNorm = Math.cos(angleRad);
    const rgb = isDarkTheme ? "206, 226, 255" : "241, 248, 255";

    ctx.lineCap = "round";
    for (let i = 0; i < rainDrops.length; i += 1) {
      const d = rainDrops[i];
      d.y += d.speed * dt;
      d.x += dxNorm * d.speed * 0.42 * dt;
      if (d.y > 1.08) {
        d.y = rand(-0.14, -0.02);
        d.x = rand(-0.08, 1.18);
      } else if (d.x < -0.1) {
        d.x = 1.14;
      }

      const edgeFade =
        d.y < 0.08 ? Math.max(0, d.y / 0.08) : d.y > 0.88 ? Math.max(0, (1.02 - d.y) / 0.14) : 1;
      const a = d.alpha * edgeFade;
      if (a <= 0.01) continue;

      const x1 = d.x * width;
      const y1 = d.y * height;
      const x2 = x1 + dxNorm * d.len;
      const y2 = y1 + dyNorm * d.len;
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, `rgba(${rgb}, 0)`);
      grad.addColorStop(1, `rgba(${rgb}, ${a.toFixed(3)})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = d.width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  function drawSnow(dt) {
    for (let i = 0; i < snowFlakes.length; i += 1) {
      const f = snowFlakes[i];
      f.y += f.speedY * dt;
      if (f.y > 1.06) {
        f.y = rand(-0.06, -0.01);
        f.x = Math.random();
      }
      const x = f.x * width + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp;
      const y = f.y * height;
      const edgeFade = f.y > 0.9 ? Math.max(0, (1.04 - f.y) / 0.14) : 1;
      const a = f.alpha * edgeFade;
      if (a <= 0.01) continue;

      if (f.plane === 2) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, f.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${a.toFixed(3)})`);
        g.addColorStop(0.45, `rgba(235, 245, 255, ${(a * 0.45).toFixed(3)})`);
        g.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawMotes(dt, isSunset) {
    // Subtle pulsing solar/horizon luminescence
    const pulse = 0.78 + 0.22 * Math.sin(elapsed * 0.55);
    if (isSunset) {
      const gx = width * 0.5;
      const gy = height * 0.78;
      const r = Math.max(width, height) * 0.52;
      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
      g.addColorStop(0, `rgba(255, 214, 153, ${(0.18 * pulse).toFixed(3)})`);
      g.addColorStop(0.55, `rgba(255, 168, 132, ${(0.08 * pulse).toFixed(3)})`);
      g.addColorStop(1, "rgba(255, 168, 132, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    } else {
      const gx = width * 0.94;
      const gy = height * 0.14;
      const r = Math.max(width, height) * 0.44;
      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
      g.addColorStop(0, `rgba(255, 249, 214, ${(0.24 * pulse).toFixed(3)})`);
      g.addColorStop(0.5, `rgba(255, 236, 179, ${(0.09 * pulse).toFixed(3)})`);
      g.addColorStop(1, "rgba(255, 236, 179, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }

    for (let i = 0; i < motes.length; i += 1) {
      const m = motes[i];
      m.y -= m.vy * dt;
      m.x += (m.vx + Math.sin(elapsed * 0.6 + m.phase) * 0.004) * dt;
      if (m.y < -0.05) {
        m.y = 1.05;
        m.x = Math.random();
      }
      if (m.x < -0.05) m.x = 1.05;
      if (m.x > 1.05) m.x = -0.05;
      const shimmer = 0.65 + 0.35 * Math.sin(elapsed * 1.1 + m.phase);
      const a = m.alpha * shimmer;
      const x = m.x * width;
      const y = m.y * height;
      const g = ctx.createRadialGradient(x, y, 0, x, y, m.r);
      g.addColorStop(0, `rgba(${m.warm}, ${a.toFixed(3)})`);
      g.addColorStop(1, `rgba(${m.warm}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function renderFrame(dt) {
    if (!width || !height) resize();
    ctx.clearRect(0, 0, width, height);

    if (currentTheme === "clear-night") {
      drawStars(dt, dt > 0);
    } else if (currentTheme === "cloudy-night") {
      drawStars(dt, false);
      drawWisps(dt, "196, 214, 240");
    } else if (currentTheme === "sunny-day") {
      drawMotes(dt, false);
    } else if (currentTheme === "sunset") {
      drawMotes(dt, true);
    } else if (currentTheme === "partly-cloudy-day" || currentTheme === "cloudy-day") {
      drawWisps(dt, "255, 255, 255");
    } else if (currentTheme === "fog") {
      drawWisps(dt, currentNight ? "180, 198, 222" : "248, 250, 252");
    } else if (currentTheme === "rain") {
      drawRain(dt, currentNight);
    } else if (currentTheme === "snow") {
      drawSnow(dt);
    } else if (currentTheme === "thunder") {
      drawRain(dt, true);
      if (dt > 0) {
        nextFlashIn -= dt;
        if (nextFlashIn <= 0) {
          flashAlpha = rand(0.16, 0.24);
          flashX = rand(0.24, 0.78);
          nextFlashIn = rand(8.5, 14);
        }
        if (flashAlpha > 0.002) {
          flashAlpha *= Math.pow(0.08, dt);
        } else {
          flashAlpha = 0;
        }
      }
      if (flashAlpha > 0.005) {
        const g = ctx.createRadialGradient(
          width * flashX,
          height * 0.16,
          0,
          width * flashX,
          height * 0.16,
          Math.max(width, height) * 0.56
        );
        g.addColorStop(0, `rgba(219, 234, 254, ${flashAlpha.toFixed(3)})`);
        g.addColorStop(0.5, `rgba(186, 214, 255, ${(flashAlpha * 0.45).toFixed(3)})`);
        g.addColorStop(1, "rgba(186, 214, 255, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
    }
  }

  function tick(ts) {
    if (!running) return;
    if (document.hidden) {
      lastTs = ts;
      rafId = window.requestAnimationFrame(tick);
      return;
    }
    const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
    lastTs = ts;
    elapsed += dt;
    renderFrame(dt);
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    resize();
    if (reducedMotionMq && reducedMotionMq.matches) {
      renderFrame(0);
      return;
    }
    running = true;
    lastTs = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function setScene(theme, isNight) {
    const sig = `${theme}:${isNight ? "night" : "day"}`;
    if (sig === sceneSig) return;
    sceneSig = sig;
    currentTheme = theme;
    currentNight = Boolean(isNight);
    buildScene(currentTheme, currentNight);
    if (width && height) {
      renderFrame(0);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (!running) renderFrame(0);
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && running) {
      lastTs = 0;
    }
  });

  return { setScene, start, stop };
}

function resolveDarkChrome(theme, isNight) {
  const meta = WEATHER_THEME_META[theme];
  if (!meta) return Boolean(isNight);
  if (theme === "fog" || theme === "rain" || theme === "snow") {
    return Boolean(isNight);
  }
  return Boolean(meta.darkChrome);
}

function resolveThemeColor(theme, isNight) {
  const meta = WEATHER_THEME_META[theme] || WEATHER_THEME_META["sunny-day"];
  return isNight ? meta.themeColorNight : meta.themeColorDay;
}

function renderPillTextNodes(textEl, formatted) {
  if (!textEl) return;
  textEl.textContent = "";
  const appendSep = () => {
    const sep = document.createElement("span");
    sep.className = "landing-weather-sep";
    sep.setAttribute("aria-hidden", "true");
    sep.textContent = "·";
    textEl.append(sep);
  };
  const loc = document.createElement("span");
  loc.className = "landing-weather-loc";
  loc.textContent = formatted.location;
  textEl.append(loc);

  if (formatted.tempText) {
    appendSep();
    const temp = document.createElement("strong");
    temp.className = "landing-weather-temp";
    temp.textContent = formatted.tempText;
    textEl.append(temp);
  }

  appendSep();
  const cond = document.createElement("span");
  cond.className = "landing-weather-cond";
  cond.textContent = formatted.labelKo;
  textEl.append(cond);
}

export function initLandingWeather({ backdropEl, pillEl, metaThemeEl } = {}) {
  const preview = getPreviewOverride();
  const artEl = backdropEl ? backdropEl.querySelector("#landing-weather-art") : null;
  const canvasEl = backdropEl ? backdropEl.querySelector("#landing-weather-canvas") : null;
  const canvasEngine = createWeatherCanvasEngine(canvasEl);

  let current = preview || null;
  let isActive = false;
  let fetchInFlight = null;
  let lastArtUrl = "";

  function applyChrome() {
    if (!current || typeof document === "undefined") return;
    const isDark = resolveDarkChrome(current.theme, current.isNight);
    document.body.classList.toggle("is-weather-dark", isActive && isDark);
    if (metaThemeEl) {
      metaThemeEl.setAttribute(
        "content",
        isActive ? resolveThemeColor(current.theme, current.isNight) : DEFAULT_WORKSPACE_THEME_COLOR
      );
    }
  }

  function updateArtImage(theme, isNight) {
    if (!artEl) return;
    const url = resolveWeatherArt(theme, isNight);
    if (url === lastArtUrl) {
      if (artEl.complete && artEl.naturalWidth > 0) {
        artEl.classList.add("is-loaded");
      }
      return;
    }
    lastArtUrl = url;
    artEl.classList.remove("is-loaded");
    const markLoaded = () => {
      if (lastArtUrl === url) {
        artEl.classList.add("is-loaded");
      }
    };
    artEl.onload = markLoaded;
    artEl.onerror = () => {
      if (lastArtUrl === url) {
        artEl.classList.remove("is-loaded");
      }
    };
    artEl.src = url;
    if (artEl.complete && artEl.naturalWidth > 0) {
      markLoaded();
    }
  }

  function render() {
    if (!current) return;
    if (backdropEl) {
      backdropEl.dataset.theme = current.theme;
      backdropEl.classList.toggle("is-night", Boolean(current.isNight));
    }
    updateArtImage(current.theme, Boolean(current.isNight));
    canvasEngine.setScene(current.theme, Boolean(current.isNight));

    if (pillEl) {
      const formatted = formatWeatherPill(current);
      const iconEl = pillEl.querySelector(".landing-weather-icon");
      const textEl = pillEl.querySelector(".landing-weather-text");
      if (iconEl) iconEl.innerHTML = formatted.iconSvg;
      renderPillTextNodes(textEl, formatted);
      pillEl.setAttribute("aria-label", formatted.ariaLabel);
      pillEl.title = `${INCHEON_SEOHAE_LOCATION.name} 현재 날씨 (눌러서 새로고침)`;
    }
    applyChrome();
  }

  function setRefreshing(busy) {
    if (pillEl) {
      pillEl.classList.toggle("is-refreshing", Boolean(busy));
    }
  }

  async function refresh({ force = false } = {}) {
    if (preview) {
      current = preview;
      render();
      return current;
    }

    const cached = readCachedWeather();
    if (!force && cached && cached.isFresh) {
      current = cached.info;
      render();
      return current;
    }

    if (fetchInFlight) return fetchInFlight;
    if (typeof fetch !== "function") {
      current = cached ? cached.info : computeTimeFallbackWeather();
      render();
      return current;
    }

    setRefreshing(true);
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${INCHEON_SEOHAE_LOCATION.lat}` +
      `&longitude=${INCHEON_SEOHAE_LOCATION.lon}` +
      `&current=temperature_2m,is_day,weather_code,cloud_cover` +
      `&daily=sunrise,sunset` +
      `&timezone=Asia%2FSeoul` +
      `&forecast_days=1`;

    fetchInFlight = fetch(url, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const cur = data && data.current;
        if (!cur || !Number.isFinite(Number(cur.weather_code))) {
          throw new Error("Invalid Open-Meteo payload");
        }
        const sunriseIso = Array.isArray(data?.daily?.sunrise) ? data.daily.sunrise[0] : "";
        const sunsetIso = Array.isArray(data?.daily?.sunset) ? data.daily.sunset[0] : "";
        const classified = classifyWeatherCode(cur.weather_code, {
          isDay: cur.is_day,
          nowIso: cur.time || "",
          sunriseIso,
          sunsetIso
        });
        current = {
          location: INCHEON_SEOHAE_LOCATION.name,
          ...classified,
          temp: Number.isFinite(Number(cur.temperature_2m)) ? Number(cur.temperature_2m) : null,
          fetchedAt: Date.now(),
          source: "live"
        };
        writeCachedWeather(current);
        render();
        return current;
      })
      .catch(() => {
        if (!current) {
          current = cached ? cached.info : computeTimeFallbackWeather();
        }
        render();
        return current;
      })
      .finally(() => {
        fetchInFlight = null;
        setRefreshing(false);
      });

    return fetchInFlight;
  }

  function setActive(landingVisible) {
    isActive = Boolean(landingVisible);
    if (typeof document !== "undefined") {
      document.body.classList.toggle("is-landing-view", isActive);
    }
    if (backdropEl) {
      backdropEl.hidden = !isActive;
    }
    applyChrome();
    if (isActive) {
      canvasEngine.start();
      if (!preview) {
        const cached = readCachedWeather();
        if (!cached || !cached.isFresh) {
          refresh({ force: false });
        }
      }
    } else {
      canvasEngine.stop();
    }
  }

  if (preview) {
    current = preview;
  } else {
    const cached = readCachedWeather();
    current = cached ? cached.info : computeTimeFallbackWeather();
  }
  render();

  if (pillEl) {
    pillEl.addEventListener("click", () => {
      refresh({ force: true });
    });
  }

  return {
    refresh,
    setActive,
    getState: () => (current ? { ...current } : null)
  };
}
