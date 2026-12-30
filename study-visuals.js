// 맞춤 일러스트 SVG 라이브러리 (한자 그림 유래 픽토그램 · 경제금융 인포그래픽 · 국어 구조 도식)
// 모든 SVG <defs> ID는 lessonId 기반으로 고유화하여 diagram-viewer.js 라이트박스에서도 안전하게 표시

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeId(raw) {
  return String(raw || "x").replace(/[^a-zA-Z0-9_-]/g, "_");
}

function wrapTextLines(text, maxChars = 14) {
  const s = String(text || "").trim();
  if (!s || s.length <= maxChars) return [s];
  const words = s.split(/\s+/);
  const lines = [];
  let cur = "";
  words.forEach((w) => {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length <= maxChars) cur = next;
    else {
      if (cur) lines.push(cur);
      cur = w;
    }
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 2);
}

// ============================================================================
// 1. 한자 115자 그림 유래 픽토그램 (40x40 vector art)
// ============================================================================
const PICTO_ART = {
  sun: `<circle cx="20" cy="20" r="8" fill="#f59e0b"/><path d="M20 5v4M20 31v4M5 20h4M31 20h4M9.5 9.5l2.8 2.8M27.7 27.7l2.8 2.8M30.5 9.5l-2.8 2.8M12.3 27.7l-2.8 2.8" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>`,
  moon: `<path d="M26 9a11 11 0 1 0 5 18.8A9 9 0 0 1 26 9Z" fill="#eab308" stroke="#ca8a04" stroke-width="1.4" stroke-linejoin="round"/><circle cx="28" cy="13" r="1.5" fill="#fef08a"/>`,
  fire: `<path d="M20 6c3 5 9 8.5 9 15a9 9 0 0 1-18 0c0-3.8 2.2-6.5 4.2-8.2.2 2.2 1.4 3.4 2.5 3.4-.5-3.2.8-6.9 2.3-10.2Z" fill="#f97316"/><path d="M20 18c1.7 2.4 4.2 4.1 4.2 7a4.2 4.2 0 0 1-8.4 0c0-2.1 1.6-4.1 4.2-7Z" fill="#fde047"/>`,
  water: `<path d="M20 6C14 14 10 19.5 10 24.5a10 10 0 0 0 20 0C30 19.5 26 14 20 6Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/><path d="M15.5 24.5a4.5 4.5 0 0 0 4.5 4.5" fill="none" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>`,
  river: `<path d="M7 14c5-4 8 4 13 0s8 4 13 0M7 22c5-4 8 4 13 0s8 4 13 0M7 30c5-4 8 4 13 0s8 4 13 0" fill="none" stroke="#0ea5e9" stroke-width="2.6" stroke-linecap="round"/>`,
  tree: `<rect x="17.5" y="23" width="5" height="11" rx="1.5" fill="#92400e"/><circle cx="20" cy="17" r="9" fill="#22c55e"/><circle cx="14.5" cy="18.5" r="5" fill="#16a34a"/><circle cx="25.5" cy="18.5" r="5" fill="#16a34a"/>`,
  sprout: `<path d="M20 33V19" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round"/><path d="M20 21c-6.5 0-10-4-10-9 5.5 0 10 3.2 10 9Z" fill="#4ade80" stroke="#15803d" stroke-width="1.2"/><path d="M20 18c6 0 10-3.8 10-8.5-5.5 0-10 3-10 8.5Z" fill="#22c55e" stroke="#15803d" stroke-width="1.2"/>`,
  mountain: `<path d="M4 31L14.5 12l5.5 9 4.5-6.5L36 31Z" fill="#16a34a" stroke="#14532d" stroke-width="1.4" stroke-linejoin="round"/><path d="M14.5 12l3 5.2-3 1.4-2.8-1.8Z" fill="#ecfdf5"/>`,
  earth: `<path d="M6 29h28M11 29c1.5-8 5-13 9-13s7.5 5 9 13" fill="#d97706" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="24" r="1.4" fill="#fef3c7"/><circle cx="25" cy="25" r="1.2" fill="#fef3c7"/>`,
  stone: `<path d="M9 28l4-11 9-4 9 5 2 10-7 4H14Z" fill="#94a3b8" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/><path d="M13 17l9-4 4 7-9 2Z" fill="#cbd5e1"/>`,
  gold: `<rect x="8" y="21" width="13" height="9" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.4"/><rect x="19" y="13" width="13" height="9" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/><path d="M12 11l1.5 3 1.5-3M28 28l1.2 2.2 1.2-2.2" stroke="#d97706" stroke-width="1.6" stroke-linecap="round"/>`,
  wind: `<path d="M6 15h19a3.5 3.5 0 1 0-3.5-3.5M6 21h23a3.5 3.5 0 1 1-3.5 3.5M6 27h14" fill="none" stroke="#06b6d4" stroke-width="2.4" stroke-linecap="round"/>`,
  cloud: `<path d="M11 26h19a5.5 5.5 0 0 0 .5-11 7.5 7.5 0 0 0-14.3-2A5 5 0 0 0 11 26Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 31c1-2 2-2 3 0M22 31c1-2 2-2 3 0" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round"/>`,
  lightning: `<path d="M22.5 6L11 21h8.5l-2 13L29 19h-8.5Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>`,
  temp: `<rect x="16" y="7" width="8" height="19" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><circle cx="20" cy="28" r="6" fill="#ef4444"/><rect x="18.3" y="13" width="3.4" height="12" rx="1.7" fill="#ef4444"/>`,
  snowflake: `<path d="M20 7v26M7 20h26M11 11l18 18M29 11L11 29" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#0284c7"/>`,
  leaf: `<path d="M9 28C11 14 21 8 31 10c1 10-5 20-19 18Z" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/><path d="M10 29c5-6 11-11 17-15" stroke="#fef3c7" stroke-width="1.8" stroke-linecap="round"/>`,
  flower: `<circle cx="20" cy="11" r="5" fill="#f472b6"/><circle cx="28.5" cy="17.5" r="5" fill="#f472b6"/><circle cx="25" cy="27" r="5" fill="#f472b6"/><circle cx="15" cy="27" r="5" fill="#f472b6"/><circle cx="11.5" cy="17.5" r="5" fill="#f472b6"/><circle cx="20" cy="20" r="4.5" fill="#fde047"/>`,
  animal: `<circle cx="13" cy="15" r="3.2" fill="#92400e"/><circle cx="20" cy="12" r="3.2" fill="#92400e"/><circle cx="27" cy="15" r="3.2" fill="#92400e"/><ellipse cx="20" cy="25" rx="7.5" ry="6.2" fill="#b45309"/>`,
  book: `<path d="M7 10c4-1.5 9-1.2 13 1.5V31c-4-2.4-9-2.7-13-1.2Z" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.6" stroke-linejoin="round"/><path d="M33 10c-4-1.5-9-1.2-13 1.5V31c4-2.4 9-2.7 13-1.2Z" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.6" stroke-linejoin="round"/>`,
  school: `<path d="M6 19l14-9 14 9v13H6Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="23" width="8" height="9" fill="#60a5fa"/><path d="M20 6v4M20 6h6l-1.5 2L26 10h-6" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2"/>`,
  wing: `<path d="M8 28c2-12 11-19 24-18-2 10-8 16-18 17l-6 4Z" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6" stroke-linejoin="round"/><path d="M13 24l12-8M16 26l10-6" stroke="#6366f1" stroke-width="1.4" stroke-linecap="round"/>`,
  person: `<circle cx="20" cy="11" r="5" fill="#fdba74" stroke="#c2410c" stroke-width="1.4"/><path d="M10 32c1-9 5.5-13 10-13s9 4 10 13Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.4" stroke-linejoin="round"/>`,
  family: `<circle cx="13" cy="13" r="4" fill="#60a5fa"/><circle cx="27" cy="13" r="4" fill="#f472b6"/><circle cx="20" cy="19" r="3.4" fill="#fbbf24"/><path d="M7 31c.6-6 3-9 6-9s5.4 3 6 9M21 31c.6-6 3-9 6-9s5.4 3 6 9" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/><path d="M15 31c.5-4.5 2.5-6.5 5-6.5s4.5 2 5 6.5" fill="#fde047"/>`,
  heart: `<path d="M20 33s-11-6.8-11-15a6.5 6.5 0 0 1 11-4.6A6.5 6.5 0 0 1 31 18c0 8.2-11 15-11 15Z" fill="#f43f5e" stroke="#be123c" stroke-width="1.5" stroke-linejoin="round"/>`,
  handshake: `<path d="M6 19l6-6 7 4 7-4 8 6-6 8-8 5-8-5Z" fill="#fde68a" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 21l7 5 7-5" fill="none" stroke="#b45309" stroke-width="1.6" stroke-linecap="round"/>`,
  nation: `<rect x="7" y="10" width="26" height="20" rx="3" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.6"/><circle cx="20" cy="20" r="5" fill="#ef4444"/><path d="M15 20a5 5 0 0 0 10 0c-2.5 1.8-2.5-1.8-5 0s-2.5 1.8-5 0Z" fill="#2563eb"/>`,
  castle: `<path d="M8 31V13h5v4h4v-4h6v4h4v-4h5v18Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/><rect x="17" y="23" width="6" height="8" fill="#475569"/>`,
  crown: `<path d="M7 27L9 12l6.5 6.5L20 10l4.5 8.5L31 12l2 15Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/><rect x="7" y="27" width="26" height="4" rx="1.5" fill="#d97706"/>`,
  scale: `<path d="M20 8v23M12 31h16M9 13h22" stroke="#4338ca" stroke-width="2" stroke-linecap="round"/><path d="M9 13l-4 9h8ZM31 13l-4 9h8Z" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.3" stroke-linejoin="round"/>`,
  shield: `<path d="M20 6l12 4.5v9.5c0 7-5 11.5-12 14-7-2.5-12-7-12-14v-9.5Z" fill="#a7f3d0" stroke="#047857" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 20l3.5 3.5L26 16" fill="none" stroke="#047857" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  bulb: `<path d="M20 7a9 9 0 0 0-5.8 15.9c1 1 1.8 2.3 1.8 3.6h8c0-1.3.8-2.6 1.8-3.6A9 9 0 0 0 20 7Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/><path d="M16 30h8M17.5 33h5" stroke="#a16207" stroke-width="2" stroke-linecap="round"/>`,
  speech: `<rect x="7" y="8" width="26" height="18" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><path d="M14 26l-3 6 7-6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" stroke-linejoin="round"/><path d="M13 15h14M13 20h10" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/>`,
  mouth: `<path d="M8 20c3-7 21-7 24 0-3 8-21 8-24 0Z" fill="#fda4af" stroke="#be123c" stroke-width="1.6"/><path d="M10 20h20" stroke="#ffffff" stroke-width="2"/>`,
  eye: `<path d="M5 20c4.2-7.5 25.8-7.5 30 0-4.2 7.5-25.8 7.5-30 0Z" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><circle cx="20" cy="20" r="5" fill="#0ea5e9"/><circle cx="20" cy="20" r="2.2" fill="#0f172a"/><circle cx="21.5" cy="18.3" r="1.2" fill="#ffffff"/>`,
  ear: `<path d="M14 14a7 7 0 0 1 13 3c0 5-3 6-4 9a4 4 0 0 1-7 1" fill="#fed7aa" stroke="#c2410c" stroke-width="1.9" stroke-linecap="round"/><path d="M18 15a3 3 0 0 1 5 2c0 2-2 3-2 5" fill="none" stroke="#c2410c" stroke-width="1.6" stroke-linecap="round"/>`,
  hand: `<path d="M12 22v-9a2 2 0 0 1 4 0v6m0-7a2 2 0 0 1 4 0v7m0-6a2 2 0 0 1 4 0v6m0-4a2 2 0 0 1 4 0v7c0 6-3.5 9-9 9s-8-4-9-9l-1-3a2 2 0 0 1 3-2Z" fill="#fde68a" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>`,
  road: `<path d="M15 7L7 33h26L25 7Z" fill="#64748b" stroke="#334155" stroke-width="1.4" stroke-linejoin="round"/><path d="M20 10v5M20 19v5M20 28v3" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>`,
  map: `<path d="M7 11l8-3 10 3 8-3v21l-8 3-10-3-8 3Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5" stroke-linejoin="round"/><path d="M15 8v21M25 11v21" stroke="#15803d" stroke-width="1.3"/>`,
  coin: `<circle cx="20" cy="20" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/><rect x="16" y="16" width="8" height="8" rx="1" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>`,
  clock: `<circle cx="20" cy="20" r="12" fill="#f8fafc" stroke="#4338ca" stroke-width="2"/><path d="M20 12v8l5.5 3.5" fill="none" stroke="#4338ca" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  arrowUp: `<path d="M20 7l10 11h-6v15h-8V18h-6Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.4" stroke-linejoin="round"/>`,
  arrowDown: `<path d="M20 33l10-11h-6V7h-8v15h-6Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.4" stroke-linejoin="round"/>`,
  arrowLeft: `<path d="M7 20l11-10v6h15v8H18v6Z" fill="#6366f1" stroke="#4338ca" stroke-width="1.4" stroke-linejoin="round"/>`,
  arrowRight: `<path d="M33 20L22 10v6H7v8h15v6Z" fill="#6366f1" stroke="#4338ca" stroke-width="1.4" stroke-linejoin="round"/>`,
  center: `<circle cx="20" cy="20" r="11" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/><circle cx="20" cy="20" r="4.5" fill="#ef4444"/><path d="M20 5v4M20 31v4M5 20h4M31 20h4" stroke="#4338ca" stroke-width="1.8" stroke-linecap="round"/>`,
  big: `<circle cx="20" cy="20" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><path d="M20 10v20M10 20h20" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>`,
  small: `<circle cx="20" cy="20" r="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/><circle cx="20" cy="20" r="12" fill="none" stroke="#ca8a04" stroke-width="1.3" stroke-dasharray="3 3"/>`,
  power: `<path d="M10 26l6-12 5 6 9-12" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="8" r="3" fill="#f97316"/>`,
  palette: `<circle cx="20" cy="20" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6"/><circle cx="15" cy="16" r="3" fill="#ffffff"/><circle cx="24" cy="16" r="3" fill="#2563eb"/><circle cx="20" cy="25" r="3" fill="#10b981"/>`,
  scroll: `<rect x="10" y="8" width="20" height="24" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/><path d="M14 14h12M14 19h12M14 24h8" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>`,
  star: `<path d="M20 6l4 8.5 9.2 1.2-6.8 6.4 1.8 9.2L20 26.8 11.8 31.3l1.8-9.2-6.8-6.4L16 14.5Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/>`
};

const HANJA_CHAR_PICTO_MAP = {
  // Numbers
  一: "num:1", 二: "num:2", 三: "num:3", 四: "num:4", 五: "num:5",
  六: "num:6", 七: "num:7", 八: "num:8", 九: "num:9", 十: "num:10",
  // Nature & Weather
  日: "sun", 月: "moon", 火: "fire", 水: "water", 木: "tree",
  金: "gold", 土: "earth", 山: "mountain", 川: "river", 石: "stone",
  風: "wind", 氣: "cloud", 溫: "temp", 熱: "fire", 光: "sun", 電: "lightning",
  春: "flower", 夏: "sun", 秋: "leaf", 冬: "snowflake",
  然: "sprout", 環: "map", 境: "mountain", 植: "sprout",
  // People & Family
  人: "person", 男: "person", 女: "person", 子: "family",
  父: "family", 母: "family", 兄: "family", 弟: "family",
  大: "big", 小: "small",
  // Body & Senses
  目: "eye", 耳: "ear", 口: "mouth", 手: "hand", 心: "heart",
  // Directions & Position
  上: "arrowUp", 下: "arrowDown", 中: "center", 左: "arrowLeft", 右: "arrowRight",
  長: "road", 道: "road", 路: "road", 通: "road", 先: "star", 未: "sprout",
  // Colors
  白: "palette", 青: "palette",
  // Learning, Reading & Writing
  學: "school", 習: "wing", 教: "book", 育: "sprout", 科: "bulb",
  校: "school", 室: "school", 文: "scroll", 書: "book", 章: "scroll",
  語: "speech", 讀: "book",
  // Nation, Society & Law
  國: "castle", 民: "family", 歷: "clock", 史: "scroll", 韓: "nation",
  社: "handshake", 會: "handshake", 法: "scale", 權: "crown", 利: "coin",
  王: "crown", 地: "earth", 圖: "map", 協: "handshake", 同: "handshake",
  和: "handshake", 平: "scale",
  // Character & Virtue
  孝: "heart", 禮: "star", 義: "scale", 智: "bulb", 信: "handshake",
  德: "star", 思: "bulb", 想: "bulb", 理: "bulb", 由: "road", 判: "scale",
  // Life & Economy
  生: "sprout", 命: "heart", 物: "animal", 動: "power", 力: "power",
  保: "shield", 經: "coin", 濟: "coin", 價: "coin", 值: "coin",
  時: "clock", 年: "clock",
  // Level 2 Nature, Sky, Water, Animals
  節: "clock", 宇: "star", 宙: "clock", 星: "star", 雲: "cloud", 空: "cloud",
  海: "river", 洋: "river", 江: "river", 河: "river",
  天: "sun", 雨: "water", 雪: "snowflake",
  花: "flower", 草: "sprout", 林: "tree", 森: "tree", 果: "flower",
  牛: "animal", 馬: "animal", 犬: "animal", 鳥: "wing", 魚: "water",
  // Level 2 Directions, Numbers, Colors, Time
  東: "arrowRight", 西: "arrowLeft", 南: "arrowDown", 北: "arrowUp", 前: "arrowUp",
  百: "num:10", 千: "num:10", 萬: "num:10", 億: "num:10", 半: "center",
  朝: "sun", 夕: "moon", 午: "sun", 夜: "moon", 今: "clock",
  赤: "palette", 黃: "palette", 黑: "palette", 方: "map", 圓: "center",
  過: "clock", 去: "arrowLeft", 現: "eye", 在: "center", 來: "arrowRight",
  // Level 2 Virtues, Arts, Health, Emotion, Body
  誠: "heart", 實: "sprout", 正: "scale", 勤: "power", 勉: "power",
  詩: "scroll", 歌: "speech", 音: "speech", 畫: "palette", 美: "flower",
  健: "shield", 身: "person", 體: "person", 病: "shield",
  愛: "heart", 樂: "star", 笑: "sun", 怒: "fire",
  足: "power", 面: "person", 頭: "bulb", 立: "person", 走: "power",
  // Level 2 Places, World, Tech, Safety, Challenge, Study, Transport
  都: "castle", 市: "coin", 農: "sprout", 村: "school", 家: "family",
  門: "school", 祖: "family", 孫: "family", 友: "handshake",
  世: "map", 界: "map", 交: "handshake", 外: "road",
  發: "bulb", 明: "sun", 機: "power", 工: "power", 造: "bulb",
  安: "shield", 全: "shield", 規: "scale", 守: "shield", 防: "shield",
  挑: "power", 戰: "power", 成: "crown", 功: "crown", 勝: "crown",
  寫: "scroll", 算: "bulb", 車: "road", 船: "river"
};

function buildNumberPictogram(n) {
  const count = Math.min(10, Math.max(1, Number(n) || 1));
  const bgColor = count <= 5 ? "#eef2ff" : "#fef3c7";
  const fgColor = count <= 5 ? "#4338ca" : "#b45309";
  return `<rect x="4" y="4" width="32" height="32" rx="10" fill="${bgColor}" stroke="${fgColor}" stroke-width="1.6"/><text x="20" y="25.5" text-anchor="middle" font-family="Lexend, Noto Sans KR, sans-serif" font-size="16" font-weight="800" fill="${fgColor}">${count}</text>`;
}

export function getHanjaCharPictogramSvg(char, size = 34) {
  const key = HANJA_CHAR_PICTO_MAP[char] || "star";
  const inner = key.startsWith("num:")
    ? buildNumberPictogram(key.slice(4))
    : PICTO_ART[key] || PICTO_ART.star;
  return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

export function renderHanjaIllustratedDiagramSvg(lessonId, pack) {
  const uid = safeId(lessonId);
  const chars = pack && Array.isArray(pack.characters) ? pack.characters.slice(0, 5) : [];
  if (chars.length === 0) {
    return `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="200" rx="16" fill="#eef2ff"/><text x="320" y="106" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="20" font-weight="700" fill="#312e81">한자 핵심 도식</text></svg>`;
  }

  const n = chars.length;
  const padX = 18;
  const gap = 11;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 60;
  const cardH = 182;
  const tilePalettes = [
    { bg: "#eef2ff", border: "#c7d2fe", badge: "#4338ca", glyph: "#1e1b4b", halo: "#e0e7ff" },
    { bg: "#f5f3ff", border: "#ddd6fe", badge: "#6d28d9", glyph: "#2e1065", halo: "#ede9fe" },
    { bg: "#eff6ff", border: "#bfdbfe", badge: "#1d4ed8", glyph: "#1e3a8a", halo: "#dbeafe" },
    { bg: "#fffbeb", border: "#fde68a", badge: "#b45309", glyph: "#78350f", halo: "#fef3c7" },
    { bg: "#f0fdfa", border: "#99f6e4", badge: "#0f766e", glyph: "#134e4a", halo: "#ccfbf1" }
  ];

  const tilesSvg = chars
    .map((c, idx) => {
      const x = padX + idx * (cardW + gap);
      const cx = x + cardW / 2;
      const pal = tilePalettes[idx % tilePalettes.length];
      const hunEum = `${c.hun || ""} ${c.eum || ""}`.trim();
      const key = HANJA_CHAR_PICTO_MAP[c.char] || "star";
      const pictoInner = key.startsWith("num:")
        ? buildNumberPictogram(key.slice(4))
        : PICTO_ART[key] || PICTO_ART.star;

      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="15" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.8" />
          <rect x="${(cx - 26).toFixed(1)}" y="${cardY + 10}" width="52" height="19" rx="9.5" fill="${pal.badge}" />
          <text x="${cx.toFixed(1)}" y="${cardY + 23.5}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">총 ${escapeXml(c.strokes || 0)}획</text>
          <circle cx="${cx.toFixed(1)}" cy="${cardY + 56}" r="22" fill="${pal.halo}" />
          <g transform="translate(${(cx - 18).toFixed(1)}, ${cardY + 38}) scale(0.9)">${pictoInner}</g>
          <text x="${cx.toFixed(1)}" y="${cardY + 123}" text-anchor="middle" font-family="Georgia, 'Noto Serif KR', 'AppleMyungjo', serif" font-size="44" font-weight="700" fill="${pal.glyph}">${escapeXml(c.char || "")}</text>
          <text x="${cx.toFixed(1)}" y="${cardY + 149}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="13.5" font-weight="700" fill="${pal.glyph}">${escapeXml(hunEum)}</text>
          <text x="${cx.toFixed(1)}" y="${cardY + 169}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11" font-weight="600" fill="#475569">부수 ${escapeXml(c.radical || "")}</text>
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="그림으로 외우는 핵심 한자 5자">
    <defs>
      <linearGradient id="hanBg-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8faff" />
        <stop offset="100%" stop-color="#eef2ff" />
      </linearGradient>
    </defs>
    <rect width="640" height="258" rx="18" fill="url(#hanBg-${uid})" stroke="#c7d2fe" stroke-width="1.6" />
    <text x="320" y="28" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="800" fill="#312e81">그림으로 외우는 핵심 한자 5자</text>
    <text x="320" y="48" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="600" fill="#64748b">그림 연상 + 글자 모양 + 훈음을 묶어 기억하고 2단계에서 낙관 도장을 찍어 보세요!</text>
    ${tilesSvg}
  </svg>`;
}

// ============================================================================
// 2. 경제금융 맞춤 인포그래픽 SVG (10종 씬 템플릿 → 24단원 전체 매핑)
// ============================================================================
const ECO_TEMPLATE_MAP = {
  "eco5-l1-1": "scale", "eco3-l1-3": "scale",
  "eco5-l1-2": "seesaw", "eco3-l1-8": "seesaw",
  "eco5-l1-3": "budget", "eco5-l1-4": "budget", "eco3-l1-2": "budget", "eco3-l1-4": "budget", "eco3-l1-5": "budget",
  "eco5-l1-5": "chart", "eco5-l1-10": "chart",
  "eco5-l1-6": "balloon",
  "eco5-l1-7": "payment", "eco3-l1-10": "payment",
  "eco5-l1-8": "town", "eco3-l1-11": "town", "eco3-l1-12": "town",
  "eco5-l1-9": "shop", "eco3-l1-6": "shop", "eco3-l1-7": "shop",
  "eco5-l1-11": "globe", "eco3-l1-1": "globe",
  "eco5-l1-12": "shield", "eco3-l1-9": "shield",
  // Level 2 Yuha (5th grade)
  "eco5-l2-1": "chart", "eco5-l2-2": "chart", "eco5-l2-3": "balloon",
  "eco5-l2-4": "scale", "eco5-l2-5": "globe", "eco5-l2-6": "town",
  "eco5-l2-7": "scale", "eco5-l2-8": "shield", "eco5-l2-9": "payment",
  "eco5-l2-10": "shield", "eco5-l2-11": "globe", "eco5-l2-12": "budget",
  // Level 2 Chana (3rd grade)
  "eco3-l2-1": "shop", "eco3-l2-2": "budget", "eco3-l2-3": "budget",
  "eco3-l2-4": "payment", "eco3-l2-5": "payment", "eco3-l2-6": "scale",
  "eco3-l2-7": "seesaw", "eco3-l2-8": "shop", "eco3-l2-9": "shield",
  "eco3-l2-10": "town", "eco3-l2-11": "globe", "eco3-l2-12": "budget"
};

function buildEcoSceneIllustration(kind) {
  switch (kind) {
    case "scale":
      return `
        <g transform="translate(205, 58)">
          <rect x="0" y="0" width="230" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <line x1="115" y1="16" x2="115" y2="74" stroke="#047857" stroke-width="4" stroke-linecap="round"/>
          <rect x="87" y="71" width="56" height="8" rx="4" fill="#065f46"/>
          <line x1="48" y1="30" x2="182" y2="42" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
          <circle cx="115" cy="36" r="6" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
          <path d="M48 30l-16 26h32Z" fill="#d1fae5" stroke="#047857" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="48" cy="49" r="7" fill="#10b981"/>
          <text x="48" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">선택</text>
          <path d="M182 42l-16 24h32Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="182" cy="59" r="7" fill="#f59e0b"/>
          <text x="182" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">포기</text>
        </g>`;
    case "seesaw":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <polygon points="125,52 108,78 142,78" fill="#047857"/>
          <line x1="36" y1="30" x2="214" y2="62" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
          <circle cx="58" cy="20" r="12" fill="#10b981"/><text x="58" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">수요↑</text>
          <circle cx="194" cy="46" r="12" fill="#0284c7"/><text x="194" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">공급</text>
          <path d="M125 14v18M118 22l7-8 7 8" stroke="#dc2626" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="148" y="25" font-size="11" font-weight="800" fill="#b91c1c">가격↑</text>
        </g>`;
    case "budget":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <g transform="translate(22, 16)">
            <ellipse cx="40" cy="36" rx="28" ry="22" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
            <circle cx="67" cy="36" r="6" fill="#f9a8d4" stroke="#db2777" stroke-width="1.6"/>
            <circle cx="52" cy="29" r="2.6" fill="#831843"/>
            <path d="M22 18l4-9 8 6" fill="#fbcfe8" stroke="#db2777" stroke-width="1.6"/>
            <rect x="33" y="13" width="14" height="4" rx="2" fill="#9d174d"/>
            <circle cx="40" cy="6" r="7" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
            <text x="40" y="9.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#78350f">₩</text>
            <rect x="24" y="54" width="8" height="8" rx="2" fill="#f472b6"/>
            <rect x="48" y="54" width="8" height="8" rx="2" fill="#f472b6"/>
          </g>
          <g transform="translate(115, 22)">
            <text x="0" y="10" font-size="11" font-weight="800" fill="#065f46">선저축 · 계획 지출</text>
            <rect x="0" y="18" width="114" height="16" rx="8" fill="#e2e8f0"/>
            <rect x="0" y="18" width="44" height="16" rx="8" fill="#10b981"/>
            <rect x="40" y="18" width="46" height="16" fill="#38bdf8"/>
            <rect x="86" y="18" width="28" height="16" rx="8" fill="#f59e0b"/>
            <text x="20" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">저축</text>
            <text x="63" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">필수</text>
            <text x="102" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">비상</text>
          </g>
        </g>`;
    case "chart":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <path d="M28 72h196M28 72V18" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
          <path d="M32 66 L212 42" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="6 4"/>
          <path d="M32 66 Q125 60 212 16" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
          <circle cx="212" cy="16" r="6" fill="#fbbf24" stroke="#b45309" stroke-width="1.6"/>
          <text x="164" y="22" font-size="11" font-weight="800" fill="#047857">복리·장기↑</text>
          <text x="150" y="61" font-size="10.5" font-weight="700" fill="#0369a1">단리</text>
          <circle cx="96" cy="59" r="3" fill="#059669"/>
          <circle cx="152" cy="43" r="4" fill="#059669"/>
        </g>`;
    case "balloon":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#fcd34d" stroke-width="1.4"/>
          <ellipse cx="76" cy="36" rx="22" ry="26" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
          <path d="M76 62c0 8-8 12-4 19" fill="none" stroke="#9f1239" stroke-width="2"/>
          <text x="76" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">물가↑</text>
          <path d="M118 45h30M140 38l8 7-8 7" stroke="#b45309" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="168" y="34" width="52" height="32" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="194" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">가치↓</text>
          <text x="194" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">같은 1,000원</text>
        </g>`;
    case "payment":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <rect x="26" y="22" width="98" height="52" rx="10" fill="#059669" stroke="#065f46" stroke-width="1.8"/>
          <rect x="26" y="32" width="98" height="10" fill="#064e3b"/>
          <rect x="38" y="50" width="24" height="12" rx="3" fill="#fde047"/>
          <text x="94" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#ecfdf5">CARD</text>
          <path d="M150 15h66v58l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-10 5Z" fill="#f8fafc" stroke="#64748b" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M162 29h42M162 40h34M162 51h26" stroke="#047857" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="136" cy="54" r="10" fill="#fbbf24" stroke="#b45309" stroke-width="1.6"/>
          <text x="136" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">₩</text>
        </g>`;
    case "town":
      return `
        <g transform="translate(185, 58)">
          <rect x="0" y="0" width="270" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <rect x="14" y="70" width="242" height="8" rx="4" fill="#94a3b8"/>
          <rect x="26" y="28" width="52" height="42" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
          <path d="M22 28l30-14 30 14Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
          <text x="52" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">도서관</text>
          <rect x="106" y="42" width="8" height="28" fill="#92400e"/>
          <circle cx="110" cy="34" r="18" fill="#4ade80" stroke="#15803d" stroke-width="1.6"/>
          <text x="110" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">공원</text>
          <rect x="150" y="24" width="58" height="46" rx="5" fill="#fecaca" stroke="#dc2626" stroke-width="1.6"/>
          <text x="179" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">소방서</text>
          <circle cx="234" cy="40" r="15" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
          <text x="234" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">세금</text>
        </g>`;
    case "shop":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <rect x="34" y="36" width="84" height="40" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <path d="M26 36l10-16h80l10 16Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
          <rect x="52" y="48" width="24" height="28" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
          <rect x="84" y="48" width="22" height="18" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>
          <g transform="translate(142, 22)">
            <rect x="0" y="24" width="22" height="30" rx="4" fill="#38bdf8"/><text x="11" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">매출</text>
            <rect x="30" y="36" width="22" height="18" rx="4" fill="#fb7185"/><text x="41" y="30" text-anchor="middle" font-size="9" font-weight="700" fill="#be123c">비용</text>
            <rect x="60" y="14" width="22" height="40" rx="4" fill="#10b981"/><text x="71" y="8" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">이윤</text>
          </g>
        </g>`;
    case "globe":
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <circle cx="52" cy="45" r="24" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
          <text x="52" y="51" text-anchor="middle" font-size="20" font-weight="800" fill="#78350f">₩</text>
          <circle cx="125" cy="45" r="26" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <ellipse cx="125" cy="45" rx="12" ry="26" fill="none" stroke="#0369a1" stroke-width="1.5"/>
          <line x1="99" y1="45" x2="151" y2="45" stroke="#0369a1" stroke-width="1.5"/>
          <circle cx="198" cy="45" r="24" fill="#34d399" stroke="#047857" stroke-width="2"/>
          <text x="198" y="51" text-anchor="middle" font-size="20" font-weight="800" fill="#064e3b">$</text>
          <path d="M80 34h14M80 56h14M156 34h14M156 56h14" stroke="#0f766e" stroke-width="2.6" stroke-linecap="round"/>
        </g>`;
    case "shield":
    default:
      return `
        <g transform="translate(195, 58)">
          <rect x="0" y="0" width="250" height="90" rx="16" fill="rgba(255,255,255,0.78)" stroke="#a7f3d0" stroke-width="1.4"/>
          <path d="M76 16l28 10v20c0 17-12 27-28 33-16-6-28-16-28-33V26Z" fill="#a7f3d0" stroke="#047857" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M64 46l9 9 18-18" fill="none" stroke="#047857" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="176" cy="40" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>
          <line x1="189" y1="53" x2="206" y2="70" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
          <text x="176" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">확인!</text>
        </g>`;
  }
}

export function renderEconomyIllustratedDiagramSvg(lessonId, pack) {
  const uid = safeId(lessonId);
  const diag = pack && pack.diagram;
  if (!diag || !Array.isArray(diag.columns) || diag.columns.length === 0) {
    return `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="200" rx="16" fill="#ecfdf5"/><text x="320" y="106" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="20" font-weight="700" fill="#065f46">경제금융 핵심 도식</text></svg>`;
  }

  const kind = ECO_TEMPLATE_MAP[lessonId] || "budget";
  const TONES = {
    emerald: { bg: "#ecfdf5", border: "#6ee7b7", badge: "#047857", text: "#065f46" },
    gold: { bg: "#fffbeb", border: "#fcd34d", badge: "#b45309", text: "#78350f" },
    sky: { bg: "#f0f9ff", border: "#7dd3fc", badge: "#0369a1", text: "#0c4a6e" },
    teal: { bg: "#f0fdfa", border: "#5eead4", badge: "#0f766e", text: "#115e59" }
  };

  const cols = diag.columns.slice(0, 3);
  const n = cols.length;
  const padX = 24;
  const gap = 14;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 160;
  const cardH = 98;
  const toneOrder = ["emerald", "gold", "sky"];

  const colsSvg = cols
    .map((col, idx) => {
      const x = padX + idx * (cardW + gap);
      const pal = TONES[col.tone] || TONES[toneOrder[idx % toneOrder.length]];
      const lines = Array.isArray(col.lines) ? col.lines.slice(0, 2) : [];
      const badgeW = Math.min(cardW - 24, Math.max(58, String(col.badge || "").length * 13 + 22));
      const linesSvg = lines
        .map(
          (line, lIdx) =>
            `<text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 64 + lIdx * 18}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="500" fill="#334155">${escapeXml(line)}</text>`
        )
        .join("");

      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="13" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.6" />
          <rect x="${(x + (cardW - badgeW) / 2).toFixed(1)}" y="${cardY + 9}" width="${badgeW.toFixed(1)}" height="20" rx="10" fill="${pal.badge}" />
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 23}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="10.5" font-weight="700" fill="#fff">${escapeXml(col.badge || "")}</text>
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 46}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="14.5" font-weight="800" fill="${pal.text}">${escapeXml(col.heading || "")}</text>
          ${linesSvg}
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 274" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(diag.title || "경제금융 핵심 도식")}">
    <defs>
      <linearGradient id="ecoBg-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f0fdf4" />
        <stop offset="55%" stop-color="#ecfdf5" />
        <stop offset="100%" stop-color="#fefce8" />
      </linearGradient>
    </defs>
    <rect width="640" height="274" rx="18" fill="url(#ecoBg-${uid})" stroke="#86efac" stroke-width="1.6" />
    <text x="320" y="28" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="800" fill="#065f46">${escapeXml(diag.title || "")}</text>
    <text x="320" y="48" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="600" fill="#475569">${escapeXml(diag.subtitle || "")}</text>
    ${buildEcoSceneIllustration(kind)}
    ${colsSvg}
  </svg>`;
}

// ============================================================================
// 3. 국어 맞춤 일러스트 구조 도식 SVG (6종 헤더 모티프 → 24단원 전체 매핑)
// ============================================================================
function detectKoreanMotif(title = "", subtitle = "") {
  const txt = `${title} ${subtitle}`;
  if (/대화|토론|토의|발표|의견|말하|듣기|높임/.test(txt)) return "speech";
  if (/이야기|갈등|인물|동화|시 |운율|비유|극|연극|상상/.test(txt)) return "story";
  if (/맞춤법|띄어쓰기|문장|어휘|관용|속담|품사|낱말|문법|규칙/.test(txt)) return "grammar";
  if (/매체|뉴스|광고|영상|인터넷|기사|디지털/.test(txt)) return "media";
  if (/일기|편지|쓰기|글쓰기|소개|감상|기록/.test(txt)) return "diary";
  return "book";
}

function buildKoreanMotifBanner(motif) {
  switch (motif) {
    case "speech":
      return `
        <g transform="translate(215, 58)">
          <rect x="0" y="0" width="210" height="58" rx="14" fill="rgba(255,255,255,0.82)" stroke="#f9a8d4" stroke-width="1.3"/>
          <rect x="20" y="10" width="76" height="30" rx="12" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
          <path d="M40 40l-6 9 13-9" fill="#fce7f3" stroke="#db2777" stroke-width="1.6" stroke-linejoin="round"/>
          <text x="58" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">내 생각</text>
          <rect x="114" y="14" width="76" height="30" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
          <path d="M168 44l6 8-13-8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6" stroke-linejoin="round"/>
          <text x="152" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">근거·공감</text>
        </g>`;
    case "story":
      return `
        <g transform="translate(205, 58)">
          <rect x="0" y="0" width="230" height="58" rx="14" fill="rgba(255,255,255,0.82)" stroke="#f9a8d4" stroke-width="1.3"/>
          <path d="M22 46 Q78 38 118 14 Q158 38 208 44" fill="none" stroke="#be185d" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="28" cy="44" r="5" fill="#f472b6"/><text x="28" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#831843">발단</text>
          <circle cx="118" cy="14" r="6" fill="#f59e0b"/><text x="118" y="32" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">절정</text>
          <circle cx="200" cy="42" r="5" fill="#8b5cf6"/><text x="200" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">결말</text>
        </g>`;
    case "grammar":
      return `
        <g transform="translate(205, 58)">
          <rect x="0" y="0" width="230" height="58" rx="14" fill="rgba(255,255,255,0.82)" stroke="#f9a8d4" stroke-width="1.3"/>
          <rect x="18" y="14" width="58" height="30" rx="8" fill="#fce7f3" stroke="#be185d" stroke-width="1.6"/>
          <text x="47" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#831843">낱말</text>
          <text x="86" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#be185d">+</text>
          <rect x="96" y="14" width="58" height="30" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="125" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">규칙</text>
          <text x="164" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#0f766e">=</text>
          <rect x="174" y="14" width="42" height="30" rx="8" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
          <text x="195" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">정확!</text>
        </g>`;
    case "media":
      return `
        <g transform="translate(205, 58)">
          <rect x="0" y="0" width="230" height="58" rx="14" fill="rgba(255,255,255,0.82)" stroke="#d8b4fe" stroke-width="1.3"/>
          <rect x="26" y="10" width="84" height="38" rx="7" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
          <path d="M58 21l18 8-18 8Z" fill="#0284c7"/>
          <rect x="132" y="12" width="74" height="34" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <path d="M142 23h54M142 32h38" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="194" cy="34" r="6" fill="#10b981"/>
        </g>`;
    case "diary":
      return `
        <g transform="translate(215, 58)">
          <rect x="0" y="0" width="210" height="58" rx="14" fill="rgba(255,255,255,0.82)" stroke="#f9a8d4" stroke-width="1.3"/>
          <rect x="26" y="10" width="110" height="38" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>
          <path d="M38 22h86M38 31h68M38 39h52" stroke="#fb7185" stroke-width="2" stroke-linecap="round"/>
          <path d="M150 40l26-26 8 8-26 26-11 3Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>
        </g>`;
    case "book":
    default:
      return `
        <g transform="translate(205, 58)">
          <rect x="0" y="0" width="230" height="58" rx="14" fill="rgba(255,255,255,0.82)" stroke="#f9a8d4" stroke-width="1.3"/>
          <path d="M40 12c16-4 34-2 48 6v28c-14-7-32-9-48-5Z" fill="#fce7f3" stroke="#be185d" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M136 12c-16-4-34-2-48 6v28c14-7 32-9 48-5Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.7" stroke-linejoin="round"/>
          <circle cx="176" cy="26" r="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
          <line x1="185" y1="36" x2="198" y2="48" stroke="#0369a1" stroke-width="4" stroke-linecap="round"/>
          <text x="176" y="30" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">핵심</text>
        </g>`;
  }
}

export function renderKoreanIllustratedDiagramSvg(lessonId, pack) {
  const uid = safeId(lessonId);
  const diag = pack && pack.diagram;
  if (!diag || !Array.isArray(diag.columns) || diag.columns.length === 0) {
    return `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="200" rx="16" fill="#fdf2f8"/><text x="320" y="106" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="20" font-weight="700" fill="#831843">국어 핵심 도식</text></svg>`;
  }

  const TONES = {
    rose: { bg: "#fdf2f8", border: "#f9a8d4", badge: "#be185d", text: "#831843" },
    plum: { bg: "#faf5ff", border: "#d8b4fe", badge: "#7e22ce", text: "#581c87" },
    amber: { bg: "#fffbeb", border: "#fcd34d", badge: "#b45309", text: "#78350f" },
    teal: { bg: "#f0fdfa", border: "#5eead4", badge: "#0f766e", text: "#115e59" },
    sky: { bg: "#f0f9ff", border: "#7dd3fc", badge: "#0369a1", text: "#0c4a6e" }
  };

  const motif = detectKoreanMotif(diag.title, diag.subtitle);
  const cols = diag.columns.slice(0, 4);
  const n = cols.length;
  const padX = 20;
  const gap = 12;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 126;
  const cardH = 124;
  const toneKeys = ["rose", "plum", "sky", "teal"];

  const colSvg = cols
    .map((col, idx) => {
      const x = padX + idx * (cardW + gap);
      const pal = TONES[col.tone] || TONES[toneKeys[idx % toneKeys.length]];
      const lines = Array.isArray(col.lines) ? col.lines.slice(0, 3) : [];
      const lineSvg = lines
        .map(
          (line, lIdx) =>
            `<text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 70 + lIdx * 19}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="${n >= 4 ? "11.2" : "12.5"}" font-weight="500" fill="#334155">${escapeXml(line)}</text>`
        )
        .join("");
      const badgeW = Math.min(cardW - 16, Math.max(54, String(col.badge || "").length * 11.5 + 18));
      const headLines = wrapTextLines(col.heading || "", n >= 4 ? 8 : 11);
      const headText = headLines[0] || "";
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.6" />
          <rect x="${(x + (cardW - badgeW) / 2).toFixed(1)}" y="${cardY + 10}" width="${badgeW.toFixed(1)}" height="21" rx="10.5" fill="${pal.badge}" />
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 24.5}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">${escapeXml(col.badge || "")}</text>
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 50}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="${n >= 4 ? "13.2" : "14.5"}" font-weight="800" fill="${pal.text}">${escapeXml(headText)}</text>
          ${lineSvg}
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 266" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(diag.title || "국어 핵심 도식")}">
    <defs>
      <linearGradient id="korBg-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff5f9" />
        <stop offset="100%" stop-color="#f5f3ff" />
      </linearGradient>
    </defs>
    <rect width="640" height="266" rx="18" fill="url(#korBg-${uid})" stroke="#fbcfe8" stroke-width="1.6" />
    <text x="320" y="28" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="800" fill="#831843">${escapeXml(diag.title || "")}</text>
    <text x="320" y="48" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="600" fill="#64748b">${escapeXml(diag.subtitle || "")}</text>
    ${buildKoreanMotifBanner(motif)}
    ${colSvg}
  </svg>`;
}

// ============================================================================
// 4. 논리코딩 핵심 도식 (6종 CS 인포그래픽 모티프 + 3열 개념 카드)
// ============================================================================
function buildCodingMotifBanner(motif) {
  switch (motif) {
    case "loop":
      return `
        <g transform="translate(175, 58)">
          <rect x="0" y="0" width="290" height="72" rx="14" fill="rgba(255,255,255,0.85)" stroke="#bae6fd" stroke-width="1.5"/>
          <path d="M58 36a18 18 0 0 1 18-18h138a18 18 0 0 1 0 36H84" fill="none" stroke="#0284c7" stroke-width="3.6" stroke-linecap="round"/>
          <polygon points="84,48 72,54 84,60" fill="#0284c7"/>
          <rect x="86" y="22" width="54" height="28" rx="8" fill="#0ea5e9"/>
          <text x="113" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">반복 ×N</text>
          <rect x="150" y="22" width="58" height="28" rx="8" fill="#38bdf8"/>
          <text x="179" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">실행 ▶</text>
          <circle cx="242" cy="36" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="242" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">끝?</text>
        </g>`;
    case "variable":
      return `
        <g transform="translate(175, 58)">
          <rect x="0" y="0" width="290" height="72" rx="14" fill="rgba(255,255,255,0.85)" stroke="#bae6fd" stroke-width="1.5"/>
          <rect x="28" y="16" width="90" height="42" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <rect x="38" y="8" width="44" height="16" rx="6" fill="#0369a1"/>
          <text x="60" y="19.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">score</text>
          <text x="73" y="43" text-anchor="middle" font-size="18" font-weight="800" fill="#0c4a6e">10</text>
          <path d="M128 37h34M154 29l9 8-9 8" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="145" y="24" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">+5</text>
          <rect x="174" y="16" width="90" height="42" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <rect x="184" y="8" width="44" height="16" rx="6" fill="#b45309"/>
          <text x="206" y="19.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">score</text>
          <text x="219" y="43" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">15</text>
        </g>`;
    case "binary":
      return `
        <g transform="translate(175, 58)">
          <rect x="0" y="0" width="290" height="72" rx="14" fill="rgba(255,255,255,0.85)" stroke="#bae6fd" stroke-width="1.5"/>
          <g font-family="Lexend, Noto Sans KR, sans-serif" text-anchor="middle">
            <rect x="26" y="14" width="50" height="44" rx="10" fill="#0284c7"/><text x="51" y="39" font-size="20" font-weight="800" fill="#fff">1</text><text x="51" y="53" font-size="9" font-weight="700" fill="#bae6fd">켜짐·8</text>
            <rect x="88" y="14" width="50" height="44" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/><text x="113" y="39" font-size="20" font-weight="800" fill="#475569">0</text><text x="113" y="53" font-size="9" font-weight="700" fill="#64748b">꺼짐·4</text>
            <rect x="150" y="14" width="50" height="44" rx="10" fill="#0ea5e9"/><text x="175" y="39" font-size="20" font-weight="800" fill="#fff">1</text><text x="175" y="53" font-size="9" font-weight="700" fill="#e0f2fe">켜짐·2</text>
            <rect x="212" y="14" width="50" height="44" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/><text x="237" y="39" font-size="20" font-weight="800" fill="#475569">0</text><text x="237" y="53" font-size="9" font-weight="700" fill="#64748b">꺼짐·1</text>
          </g>
        </g>`;
    case "debug":
      return `
        <g transform="translate(175, 58)">
          <rect x="0" y="0" width="290" height="72" rx="14" fill="rgba(255,255,255,0.85)" stroke="#bae6fd" stroke-width="1.5"/>
          <circle cx="72" cy="36" r="21" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <ellipse cx="72" cy="37" rx="9" ry="11" fill="#ef4444"/>
          <path d="M62 32l-7-4M82 32l7-4M62 41l-7 3M82 41l7 3M72 26v22" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>
          <path d="M108 36h56M156 28l9 8-9 8" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="136" cy="24" r="7" fill="none" stroke="#0369a1" stroke-width="2"/><line x1="141" y1="29" x2="146" y2="34" stroke="#0369a1" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="218" cy="36" r="21" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <path d="M208 36l7 7 13-15" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`;
    case "ai":
      return `
        <g transform="translate(175, 58)">
          <rect x="0" y="0" width="290" height="72" rx="14" fill="rgba(255,255,255,0.85)" stroke="#bae6fd" stroke-width="1.5"/>
          <line x1="58" y1="22" x2="145" y2="36" stroke="#38bdf8" stroke-width="2"/><line x1="58" y1="50" x2="145" y2="36" stroke="#38bdf8" stroke-width="2"/>
          <line x1="145" y1="36" x2="232" y2="22" stroke="#0ea5e9" stroke-width="2"/><line x1="145" y1="36" x2="232" y2="50" stroke="#0ea5e9" stroke-width="2"/>
          <circle cx="58" cy="22" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><circle cx="58" cy="50" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="58" y="26" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">글</text><text x="58" y="54" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">그림</text>
          <circle cx="145" cy="36" r="20" fill="#0284c7"/><text x="145" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">AI</text>
          <circle cx="232" cy="22" r="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><circle cx="232" cy="50" r="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="232" y="26" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">확인</text><text x="232" y="54" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">안전</text>
        </g>`;
    case "flowchart":
    default:
      return `
        <g transform="translate(175, 58)">
          <rect x="0" y="0" width="290" height="72" rx="14" fill="rgba(255,255,255,0.85)" stroke="#bae6fd" stroke-width="1.5"/>
          <rect x="18" y="20" width="66" height="32" rx="16" fill="#0ea5e9"/>
          <text x="51" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">START</text>
          <path d="M88 36h22M103 29l7 7-7 7" fill="none" stroke="#0369a1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <polygon points="148,14 186,36 148,58 110,36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="148" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">판단</text>
          <path d="M188 36h22M203 29l7 7-7 7" fill="none" stroke="#0369a1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="212" y="20" width="60" height="32" rx="8" fill="#0284c7"/>
          <text x="242" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">결과</text>
        </g>`;
  }
}

export function renderCodingIllustratedDiagramSvg(lessonId, pack) {
  const uid = safeId(lessonId);
  const diag = (pack && pack.diagram) || { title: "논리코딩 핵심 도식", subtitle: "", motif: "flowchart", columns: [] };
  const cols = Array.isArray(diag.columns) ? diag.columns.slice(0, 3) : [];
  const motif = diag.motif || "flowchart";
  const n = Math.max(1, cols.length);
  const padX = 20;
  const gap = 14;
  const cardW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cardY = 142;
  const cardH = 114;
  const pals = [
    { bg: "#f0f9ff", border: "#7dd3fc", badge: "#0369a1", text: "#0c4a6e" },
    { bg: "#ecfeff", border: "#67e8f9", badge: "#0e7490", text: "#164e63" },
    { bg: "#eef2ff", border: "#a5b4fc", badge: "#4338ca", text: "#312e81" }
  ];

  const colSvg = cols
    .map((col, idx) => {
      const x = padX + idx * (cardW + gap);
      const pal = pals[idx % pals.length];
      const badgeW = Math.min(cardW - 18, Math.max(58, String(col.badge || "").length * 11 + 22));
      const lines = (Array.isArray(col.lines) ? col.lines : []).slice(0, 2);
      const lineSvg = lines
        .map(
          (ln, li) =>
            `<text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 76 + li * 19}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="600" fill="#334155">${escapeXml(ln)}</text>`
        )
        .join("");
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${cardY}" width="${cardW.toFixed(1)}" height="${cardH}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.6" />
          <rect x="${(x + (cardW - badgeW) / 2).toFixed(1)}" y="${cardY + 10}" width="${badgeW.toFixed(1)}" height="21" rx="10.5" fill="${pal.badge}" />
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 24.5}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">${escapeXml(col.badge || "")}</text>
          <text x="${(x + cardW / 2).toFixed(1)}" y="${cardY + 52}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="14.5" font-weight="800" fill="${pal.text}">${escapeXml(col.heading || "")}</text>
          ${lineSvg}
        </g>`;
    })
    .join("");

  return `<svg viewBox="0 0 640 274" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(diag.title || "논리코딩 핵심 도식")}">
    <defs>
      <linearGradient id="codBg-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f0f9ff" />
        <stop offset="100%" stop-color="#eef2ff" />
      </linearGradient>
    </defs>
    <rect width="640" height="274" rx="18" fill="url(#codBg-${uid})" stroke="#bae6fd" stroke-width="1.6" />
    <text x="320" y="28" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="18" font-weight="800" fill="#0c4a6e">${escapeXml(diag.title || "")}</text>
    <text x="320" y="48" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="600" fill="#64748b">${escapeXml(diag.subtitle || "")}</text>
    ${buildCodingMotifBanner(motif)}
    ${colSvg}
  </svg>`;
}

// ============================================================================
// 5. Step 1 노트 카드용 듀오톤 미니 아이콘 배지 (경제·국어·코딩 공용)
// ============================================================================
export function getNoteIconSvg(subject, index = 0) {
  const ecoIcons = ["coin", "scale", "shield", "bulb"];
  const korIcons = ["book", "speech", "scroll", "star"];
  const codIcons = ["bulb", "power", "scale", "shield"];
  const list = subject === "economy" ? ecoIcons : subject === "coding" ? codIcons : korIcons;
  const key = list[index % list.length];
  return `<svg viewBox="0 0 40 40" width="26" height="26" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${PICTO_ART[key] || PICTO_ART.star}</svg>`;
}
