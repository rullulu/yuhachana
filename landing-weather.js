// 첫 화면 실시간 날씨 배경 모듈 (인천 서해구 고정 · Open-Meteo 무료 API · 오프라인 시간대 폴백)

export const INCHEON_SEOHAE_LOCATION = {
  name: "인천 서해구",
  lat: 37.5455,
  lon: 126.676
};

const CACHE_KEY = "yuhachana_weather_seohae_v1";
const CACHE_TTL_MS = 20 * 60 * 1000;
const STALE_FALLBACK_MAX_MS = 6 * 60 * 60 * 1000;
const DEFAULT_WORKSPACE_THEME_COLOR = "#faf7f2";
const GOLDEN_HOUR_WINDOW_MIN = 50;

export const WEATHER_THEME_META = {
  "sunny-day": {
    themeColorDay: "#b8e1ff",
    themeColorNight: "#0f2042",
    darkChrome: false
  },
  sunset: {
    themeColorDay: "#ffd3b2",
    themeColorNight: "#ffb899",
    darkChrome: false
  },
  "clear-night": {
    themeColorDay: "#0f1e3f",
    themeColorNight: "#0f1e3f",
    darkChrome: true
  },
  "partly-cloudy-day": {
    themeColorDay: "#c6dcf2",
    themeColorNight: "#1b2847",
    darkChrome: false
  },
  "cloudy-day": {
    themeColorDay: "#cfd8e3",
    themeColorNight: "#1e293b",
    darkChrome: false
  },
  "cloudy-night": {
    themeColorDay: "#1b253d",
    themeColorNight: "#1b253d",
    darkChrome: true
  },
  fog: {
    themeColorDay: "#dce1e7",
    themeColorNight: "#243044",
    darkChrome: false
  },
  rain: {
    themeColorDay: "#b9cde0",
    themeColorNight: "#182840",
    darkChrome: false
  },
  snow: {
    themeColorDay: "#dce9f5",
    themeColorNight: "#1b2c48",
    darkChrome: false
  },
  thunder: {
    themeColorDay: "#232a46",
    themeColorNight: "#171c33",
    darkChrome: true
  }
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

  // Clear / mainly clear (0, 1, or unknown fallback)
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
  const hasTemp = safe.temp !== null && safe.temp !== undefined && Number.isFinite(Number(safe.temp));
  const text = hasTemp
    ? `${location} · ${Math.round(Number(safe.temp))}°C · ${safe.labelKo} · ${safe.labelEn}`
    : `${location} · ${safe.labelKo} · ${safe.labelEn}`;
  return {
    icon,
    text,
    ariaLabel: hasTemp
      ? `${location} 현재 기온 ${Math.round(Number(safe.temp))}도, ${safe.labelKo}. 눌러서 새로고침`
      : `${location} ${safe.labelKo}. 눌러서 현재 날씨 불러오기`
  };
}

function getPreviewOverride() {
  if (typeof window === "undefined" || !window.location) return null;
  try {
    const raw = new URLSearchParams(window.location.search).get("weather");
    if (!raw) return null;
    const key = raw.trim().toLowerCase();
    const forceNight = key.endsWith("-night") && !PREVIEW_PRESETS[key];
    const baseKey = forceNight ? key.slice(0, -"-night".length) : key;
    const preset = PREVIEW_PRESETS[baseKey];
    if (!preset) return null;
    return {
      location: INCHEON_SEOHAE_LOCATION.name,
      theme: preset.theme,
      isNight: forceNight ? true : preset.isNight,
      icon: preset.icon,
      labelKo: forceNight ? `${preset.labelKo} 밤` : preset.labelKo,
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

function createEl(tag, className, styleProps = {}) {
  const el = document.createElement(tag);
  el.className = className;
  Object.entries(styleProps).forEach(([k, v]) => {
    if (k.startsWith("--")) {
      el.style.setProperty(k, String(v));
    } else {
      el.style[k] = String(v);
    }
  });
  return el;
}

const STAR_COORDS = [
  [8, 7, 3, 0],
  [18, 12, 2, 0.8],
  [28, 6, 3, 1.4],
  [41, 9, 2, 0.4],
  [54, 5, 3, 1.9],
  [66, 11, 2, 0.6],
  [77, 7, 3, 1.2],
  [89, 14, 2.5, 2.1],
  [12, 22, 2, 1.6],
  [92, 27, 2, 0.9],
  [6, 38, 2.5, 2.4],
  [94, 42, 3, 1.1],
  [10, 82, 2, 0.5],
  [24, 89, 3, 1.7],
  [39, 93, 2, 2.2],
  [62, 91, 2.5, 0.3],
  [79, 87, 2, 1.5],
  [90, 79, 3, 0.7]
];

const CLOUD_LAYOUTS = [
  { top: "7%", width: "220px", height: "64px", dur: "44s", delay: "-6s", opacity: "0.78" },
  { top: "17%", width: "170px", height: "50px", dur: "58s", delay: "-28s", opacity: "0.6" },
  { top: "78%", width: "250px", height: "70px", dur: "52s", delay: "-18s", opacity: "0.55" },
  { top: "86%", width: "190px", height: "56px", dur: "64s", delay: "-40s", opacity: "0.45" }
];

function appendStars(layer, list) {
  list.forEach(([x, y, size, delay]) => {
    layer.append(
      createEl("span", "weather-star", {
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`
      })
    );
  });
}

function appendClouds(layer, count, isNight) {
  CLOUD_LAYOUTS.slice(0, count).forEach((cfg) => {
    const cloud = createEl("div", `weather-cloud${isNight ? " is-night" : ""}`, {
      top: cfg.top,
      width: cfg.width,
      height: cfg.height,
      opacity: cfg.opacity,
      animationDuration: cfg.dur,
      animationDelay: cfg.delay
    });
    layer.append(cloud);
  });
}

function appendRainDrops(layer, count) {
  for (let i = 0; i < count; i += 1) {
    const left = ((i * 37 + 9) % 98) + 1;
    const height = 16 + (i % 4) * 5;
    const dur = (0.95 + (i % 5) * 0.14).toFixed(2);
    const delay = (-((i * 0.37) % 1.8)).toFixed(2);
    const opacity = (0.28 + (i % 3) * 0.1).toFixed(2);
    layer.append(
      createEl("span", "weather-drop", {
        left: `${left}%`,
        height: `${height}px`,
        opacity,
        animationDuration: `${dur}s`,
        animationDelay: `${delay}s`
      })
    );
  }
}

function appendSnowFlakes(layer, count, isNight) {
  for (let i = 0; i < count; i += 1) {
    const left = ((i * 29 + 5) % 96) + 2;
    const size = 4 + (i % 4) * 1.4;
    const dur = (6.8 + (i % 6) * 1.1).toFixed(1);
    const delay = (-((i * 0.93) % 9.5)).toFixed(2);
    const drift = ((i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 6)).toFixed(0);
    const opacity = isNight ? (0.48 + (i % 3) * 0.14).toFixed(2) : (0.62 + (i % 3) * 0.12).toFixed(2);
    layer.append(
      createEl("span", "weather-flake", {
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        opacity,
        animationDuration: `${dur}s`,
        animationDelay: `${delay}s`,
        "--flake-drift": `${drift}px`
      })
    );
  }
}

function populateBackdropParticles(backdropEl, theme, isNight) {
  if (!backdropEl) return;
  const sig = `${theme}:${isNight ? "night" : "day"}`;
  if (backdropEl.dataset.renderedSignature === sig) return;
  backdropEl.dataset.renderedSignature = sig;

  const layer = backdropEl.querySelector(".weather-particles");
  if (!layer) return;
  layer.innerHTML = "";

  if (theme === "sunny-day") {
    layer.append(createEl("div", "weather-orb is-sun"));
    [
      { left: "16%", top: "18%", size: "110px", delay: "0s" },
      { left: "78%", top: "74%", size: "140px", delay: "-4s" },
      { left: "12%", top: "78%", size: "80px", delay: "-2s" }
    ].forEach((b) => {
      layer.append(
        createEl("span", "weather-bokeh", {
          left: b.left,
          top: b.top,
          width: b.size,
          height: b.size,
          animationDelay: b.delay
        })
      );
    });
    return;
  }

  if (theme === "sunset") {
    layer.append(createEl("div", "weather-orb is-sunset"));
    appendClouds(layer, 2, false);
    return;
  }

  if (theme === "clear-night") {
    layer.append(createEl("div", "weather-orb is-moon"));
    appendStars(layer, STAR_COORDS);
    return;
  }

  if (theme === "partly-cloudy-day") {
    layer.append(createEl("div", "weather-orb is-sun is-soft"));
    appendClouds(layer, 3, false);
    return;
  }

  if (theme === "cloudy-day") {
    appendClouds(layer, 4, false);
    return;
  }

  if (theme === "cloudy-night") {
    layer.append(createEl("div", "weather-orb is-moon is-soft"));
    appendStars(layer, STAR_COORDS.slice(0, 6));
    appendClouds(layer, 4, true);
    return;
  }

  if (theme === "fog") {
    [
      { top: "14%", dur: "34s", delay: "-4s" },
      { top: "48%", dur: "42s", delay: "-18s" },
      { top: "78%", dur: "38s", delay: "-10s" }
    ].forEach((m) => {
      layer.append(
        createEl("div", `weather-mist${isNight ? " is-night" : ""}`, {
          top: m.top,
          animationDuration: m.dur,
          animationDelay: m.delay
        })
      );
    });
    return;
  }

  if (theme === "rain") {
    appendClouds(layer, 2, isNight);
    appendRainDrops(layer, 24);
    return;
  }

  if (theme === "snow") {
    appendSnowFlakes(layer, 26, isNight);
    return;
  }

  if (theme === "thunder") {
    appendClouds(layer, 2, true);
    appendRainDrops(layer, 24);
    layer.append(createEl("div", "weather-flash"));
  }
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

export function initLandingWeather({ backdropEl, pillEl, metaThemeEl } = {}) {
  const preview = getPreviewOverride();
  let current = preview || null;
  let isActive = false;
  let fetchInFlight = null;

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

  function render() {
    if (!current) return;
    if (backdropEl) {
      backdropEl.dataset.theme = current.theme;
      backdropEl.classList.toggle("is-night", Boolean(current.isNight));
      populateBackdropParticles(backdropEl, current.theme, Boolean(current.isNight));
    }
    if (pillEl) {
      const formatted = formatWeatherPill(current);
      const iconEl = pillEl.querySelector(".landing-weather-icon");
      const textEl = pillEl.querySelector(".landing-weather-text");
      if (iconEl) iconEl.textContent = formatted.icon;
      if (textEl) textEl.textContent = formatted.text;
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
    if (isActive && !preview) {
      const cached = readCachedWeather();
      if (!cached || !cached.isFresh) {
        refresh({ force: false });
      }
    }
  }

  // Initial synchronous paint (cached -> fallback) so there is zero flash on load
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
