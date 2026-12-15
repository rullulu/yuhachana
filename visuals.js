// Pure geometric SVG scene library for Level 1 & Level 2 (144 unique scenes)
// No external image URLs, no emojis — crisp, accessible vector illustrations only.

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getPalette(lesson) {
  const accent = (lesson && lesson.accent) || "#1d6fa5";
  const soft = (lesson && lesson.accentSoft) || "#e8f3fb";
  const ink = (lesson && lesson.accentInk) || "#123b5d";
  return { accent, soft, ink };
}

function backdrop(soft, variant = "sky") {
  if (variant === "warm") {
    return `
      <rect width="240" height="132" rx="14" fill="#fffaf3"/>
      <rect x="0" y="96" width="240" height="36" fill="${soft}"/>
      <circle cx="204" cy="28" r="14" fill="#ffe7b8" opacity="0.85"/>
    `;
  }
  if (variant === "night") {
    return `
      <rect width="240" height="132" rx="14" fill="#1e2a4a"/>
      <rect x="0" y="98" width="240" height="34" fill="#2c3c66"/>
      <circle cx="36" cy="24" r="2" fill="#fde68a"/>
      <circle cx="72" cy="18" r="1.5" fill="#fde68a"/>
      <circle cx="164" cy="22" r="2" fill="#fde68a"/>
      <circle cx="206" cy="30" r="1.5" fill="#fde68a"/>
    `;
  }
  if (variant === "park") {
    return `
      <rect width="240" height="132" rx="14" fill="#f3f9ff"/>
      <path d="M0 92 Q70 80 140 92 T240 88 L240 132 L0 132 Z" fill="#d7f0da"/>
      <circle cx="34" cy="26" r="12" fill="#fde68a"/>
    `;
  }
  return `
    <rect width="240" height="132" rx="14" fill="${soft}"/>
    <circle cx="34" cy="26" r="28" fill="#ffffff" opacity="0.5"/>
    <circle cx="212" cy="108" r="34" fill="#ffffff" opacity="0.45"/>
    <rect x="12" y="106" width="216" height="4" rx="2" fill="#ffffff" opacity="0.7"/>
  `;
}

function qBadge(x, y, fill = "#ef4444") {
  return `
    <g transform="translate(${x},${y})">
      <circle r="13" fill="${fill}" stroke="#ffffff" stroke-width="2.5"/>
      <text x="0" y="5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#ffffff">?</text>
    </g>
  `;
}

function sparkle(x, y, s = 8, color = "#f59e0b") {
  return `<path d="M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y} L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28} L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z" fill="${color}"/>`;
}

function kid(x, y, shirt = "#3b82f6", hair = "#2d2420", scale = 1, expression = "smile") {
  const mouth =
    expression === "worried"
      ? `<path d="M-4 6 Q0 2 4 6" fill="none" stroke="#3b2f2f" stroke-width="1.8" stroke-linecap="round"/>`
      : expression === "open"
      ? `<ellipse cx="0" cy="5" rx="3.5" ry="2.5" fill="#b91c1c"/>`
      : `<path d="M-4 4 Q0 8 4 4" fill="none" stroke="#3b2f2f" stroke-width="1.8" stroke-linecap="round"/>`;
  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <path d="M-16 38 C-16 20 16 20 16 38 Z" fill="${shirt}" stroke="#1f2937" stroke-width="1.8"/>
      <rect x="-5" y="12" width="10" height="8" rx="3" fill="#ffd9b8"/>
      <circle cx="0" cy="0" r="14" fill="#ffe1c4" stroke="#1f2937" stroke-width="1.8"/>
      <path d="M-14 -3 C-14 -16 14 -16 14 -3 C10 -9 -10 -9 -14 -3 Z" fill="${hair}"/>
      <circle cx="-5" cy="-1" r="1.7" fill="#1f2937"/>
      <circle cx="5" cy="-1" r="1.7" fill="#1f2937"/>
      <circle cx="-8" cy="3" r="2.2" fill="#fca5a5" opacity="0.6"/>
      <circle cx="8" cy="3" r="2.2" fill="#fca5a5" opacity="0.6"/>
      ${mouth}
    </g>
  `;
}

function globe(cx, cy, r = 28) {
  return `
    <g transform="translate(${cx},${cy})">
      <circle r="${r}" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>
      <path d="M-${r * 0.55} -${r * 0.4} Q-${r * 0.15} -${r * 0.65} ${r * 0.15} -${r * 0.25} Q-${r * 0.05} ${r * 0.2} -${r * 0.45} ${r * 0.15} Z" fill="#4ade80"/>
      <path d="M${r * 0.22} -${r * 0.2} Q${r * 0.68} -${r * 0.25} ${r * 0.55} ${r * 0.35} Q${r * 0.2} ${r * 0.55} ${r * 0.12} ${r * 0.1} Z" fill="#34d399"/>
      <ellipse cx="0" cy="0" rx="${r}" ry="${r * 0.38}" fill="none" stroke="#dbeafe" stroke-width="1.3" opacity="0.8"/>
      <line x1="0" y1="-${r}" x2="0" y2="${r}" stroke="#dbeafe" stroke-width="1.3" opacity="0.8"/>
      <path d="M0 ${r} L0 ${r + 9} M-14 ${r + 9} L14 ${r + 9}" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
    </g>
  `;
}

function taegeukgi(x, y, w = 84, h = 56) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const r = h * 0.25;
  return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#dc2626"/>
      <path d="M${cx - r} ${cy} A${r} ${r} 0 0 0 ${cx + r} ${cy} A${r / 2} ${r / 2} 0 0 1 ${cx} ${cy} A${r / 2} ${r / 2} 0 0 0 ${cx - r} ${cy} Z" fill="#2563eb"/>
      <g stroke="#1e293b" stroke-width="2.2" stroke-linecap="round">
        <line x1="${x + 11}" y1="${y + 13}" x2="${x + 21}" y2="${y + 7}"/>
        <line x1="${x + 13}" y1="${y + 17}" x2="${x + 23}" y2="${y + 11}"/>
        <line x1="${x + w - 21}" y1="${y + 7}" x2="${x + w - 11}" y2="${y + 13}"/>
        <line x1="${x + w - 23}" y1="${y + 11}" x2="${x + w - 13}" y2="${y + 17}"/>
        <line x1="${x + 11}" y1="${y + h - 13}" x2="${x + 21}" y2="${y + h - 7}"/>
        <line x1="${x + w - 21}" y1="${y + h - 7}" x2="${x + w - 11}" y2="${y + h - 13}"/>
      </g>
    </g>
  `;
}

function clockFace(cx, cy, r = 34, hourAngle = 0, minAngle = 0, shadeSector = false) {
  const hx = cx + Math.sin((hourAngle * Math.PI) / 180) * (r * 0.52);
  const hy = cy - Math.cos((hourAngle * Math.PI) / 180) * (r * 0.52);
  const mx = cx + Math.sin((minAngle * Math.PI) / 180) * (r * 0.76);
  const my = cy - Math.cos((minAngle * Math.PI) / 180) * (r * 0.76);
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#e2e8f0"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#334155" stroke-width="2.4"/>
      ${
        shadeSector === "half"
          ? `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z" fill="#a78bfa" opacity="0.38"/>`
          : shadeSector === "quarter"
          ? `<path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="#8b5cf6" opacity="0.42"/>`
          : ""
      }
      <line x1="${cx}" y1="${cy - r + 4}" x2="${cx}" y2="${cy - r + 8}" stroke="#64748b" stroke-width="2"/>
      <line x1="${cx + r - 4}" y1="${cy}" x2="${cx + r - 8}" y2="${cy}" stroke="#64748b" stroke-width="2"/>
      <line x1="${cx}" y1="${cy + r - 4}" x2="${cx}" y2="${cy + r - 8}" stroke="#64748b" stroke-width="2"/>
      <line x1="${cx - r + 4}" y1="${cy}" x2="${cx - r + 8}" y2="${cy}" stroke="#64748b" stroke-width="2"/>
      <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="3.2" fill="#1e293b"/>
    </g>
  `;
}

function foodPlate(cx, cy, rx = 56, ry = 28) {
  return `
    <ellipse cx="${cx}" cy="${cy + 4}" rx="${rx + 4}" ry="${ry + 3}" fill="#cbd5e1" opacity="0.5"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.78}" ry="${ry * 0.72}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
  `;
}

function starShape(cx, cy, r = 10, fill = "#facc15") {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
}

function heartShape(cx, cy, s = 10, fill = "#f43f5e") {
  return `<path d="M${cx} ${cy + s * 0.7} C${cx - s * 1.1} ${cy} ${cx - s * 0.9} ${cy - s * 0.9} ${cx} ${cy - s * 0.35} C${cx + s * 0.9} ${cy - s * 0.9} ${cx + s * 1.1} ${cy} ${cx} ${cy + s * 0.7} Z" fill="${fill}"/>`;
}

function building(x, y, w, h, wall = "#fff7ed", roof = "#fb923c", windows = 2) {
  let winSvg = "";
  const cols = windows;
  const gap = w / (cols + 1);
  for (let c = 1; c <= cols; c += 1) {
    winSvg += `<rect x="${x + gap * c - 6}" y="${y + 12}" width="12" height="12" rx="2" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>`;
  }
  return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${wall}" stroke="#334155" stroke-width="1.8"/>
      <path d="M${x - 4} ${y + 2} L${x + w / 2} ${y - 16} L${x + w + 4} ${y + 2} Z" fill="${roof}" stroke="#334155" stroke-width="1.8" stroke-linejoin="round"/>
      ${winSvg}
      <rect x="${x + w / 2 - 8}" y="${y + h - 22}" width="16" height="22" rx="2" fill="#7c2d12"/>
    </g>
  `;
}

function renderSceneBody(key, palette) {
  const { accent, soft, ink } = palette;
  switch (key) {
    // ================= LEVEL 1 · LESSON 1 =================
    case "l1_e1":
      return `
        ${backdrop(soft)}
        ${kid(64, 70, accent, "#312e81", 1.05)}
        ${globe(168, 66, 26)}
        ${qBadge(118, 32, accent)}
        <path d="M84 52 Q102 44 114 48" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="4 3"/>
      `;
    case "l1_e2":
      return `
        ${backdrop(soft)}
        ${taegeukgi(112, 34, 90, 58)}
        ${kid(66, 72, "#2563eb", "#1e293b", 1.05)}
        <path d="M86 58 L108 58" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
        ${sparkle(196, 28, 7, "#f59e0b")}
      `;
    case "l1_e3":
      return `
        ${backdrop(soft, "warm")}
        ${kid(74, 70, "#2563eb", "#1f2937", 1)}
        ${kid(166, 70, "#ec4899", "#5b21b6", 1)}
        <path d="M92 84 Q120 74 148 84" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
        <circle cx="120" cy="80" r="8" fill="#fcd34d" stroke="#b45309" stroke-width="1.8"/>
        ${sparkle(120, 32, 9, "#f59e0b")}
        ${sparkle(96, 42, 5, "#fb7185")}
        ${sparkle(144, 42, 5, "#60a5fa")}
      `;
    case "l1_e4":
      return `
        ${backdrop(soft)}
        <rect x="44" y="28" width="152" height="72" rx="12" fill="#ffffff" stroke="${accent}" stroke-width="2.4"/>
        <rect x="60" y="42" width="28" height="32" rx="6" fill="${soft}" stroke="${accent}" stroke-width="1.8"/>
        <rect x="96" y="42" width="28" height="32" rx="6" fill="${soft}" stroke="${accent}" stroke-width="1.8"/>
        <rect x="132" y="42" width="28" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="74" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="${ink}">A</text>
        <text x="110" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="${ink}">B</text>
        <text x="146" y="64" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#b45309">C</text>
        ${qBadge(178, 36, "#f59e0b")}
        <path d="M166 86 L184 68" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
      `;
    case "l1_w1":
      return `
        ${backdrop(soft)}
        ${taegeukgi(64, 28, 112, 74)}
        ${sparkle(46, 40, 7, "#3b82f6")}
        ${sparkle(194, 40, 7, "#ef4444")}
      `;
    case "l1_w2":
      return `
        ${backdrop(soft)}
        <rect x="62" y="28" width="116" height="74" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="62" y="28" width="28" height="74" rx="4" fill="#dc2626"/>
        <rect x="150" y="28" width="28" height="74" rx="4" fill="#dc2626"/>
        <path d="M120 42 L124 54 L136 52 L129 63 L137 69 L124 72 L122 86 L118 86 L116 72 L103 69 L111 63 L104 52 L116 54 Z" fill="#dc2626"/>
      `;
    case "l1_w3":
      return `
        ${backdrop(soft)}
        <rect x="62" y="28" width="116" height="74" rx="6" fill="#1e3a8a" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="62" y="28" width="48" height="36" fill="#1d4ed8"/>
        <line x1="62" y1="28" x2="110" y2="64" stroke="#ffffff" stroke-width="5"/>
        <line x1="110" y1="28" x2="62" y2="64" stroke="#ffffff" stroke-width="5"/>
        <line x1="86" y1="28" x2="86" y2="64" stroke="#ef4444" stroke-width="5"/>
        <line x1="62" y1="46" x2="110" y2="46" stroke="#ef4444" stroke-width="5"/>
        ${starShape(86, 82, 7, "#ffffff")}
        ${starShape(148, 44, 5, "#ffffff")}
        ${starShape(164, 58, 4.5, "#ffffff")}
        ${starShape(146, 76, 5.5, "#ffffff")}
        ${starShape(132, 60, 4.5, "#ffffff")}
      `;
    case "l1_w4":
      return `
        ${backdrop(soft)}
        <rect x="62" y="28" width="116" height="74" rx="6" fill="#da251d" stroke="#991b1b" stroke-width="2"/>
        ${starShape(120, 65, 22, "#facc15")}
      `;
    case "l1_w5":
      return `
        ${backdrop(soft)}
        <rect x="44" y="34" width="84" height="58" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
        <rect x="44" y="34" width="28" height="58" rx="3" fill="#2563eb"/>
        <rect x="100" y="34" width="28" height="58" rx="3" fill="#dc2626"/>
        <path d="M168 20 L164 58 L152 102 L162 102 Q168 84 174 102 L184 102 L172 58 Z" fill="#475569"/>
        <line x1="158" y1="74" x2="178" y2="74" stroke="#334155" stroke-width="3"/>
      `;
    case "l1_w6":
      return `
        ${backdrop(soft)}
        ${globe(120, 58, 36)}
        <circle cx="96" cy="46" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="140" cy="54" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="116" cy="74" r="5" fill="#ec4899" stroke="#ffffff" stroke-width="1.5"/>
      `;
    case "l1_w7":
      return `
        ${backdrop(soft, "warm")}
        ${kid(96, 72, "#2563eb", "#1f2937", 1.05)}
        ${kid(144, 72, "#f59e0b", "#78350f", 1.05)}
        ${heartShape(120, 32, 11, "#f43f5e")}
      `;
    case "l1_w8":
      return `
        ${backdrop(soft)}
        <rect x="48" y="48" width="66" height="48" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
        <rect x="54" y="54" width="54" height="10" rx="3" fill="#ffffff" opacity="0.85"/>
        <path d="M158 26 L186 38 L186 68 C186 84 158 98 158 98 C158 98 130 84 130 68 L130 38 Z" fill="#facc15" stroke="#b45309" stroke-width="2.2"/>
        <text x="158" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#78350f">5</text>
      `;

    // ================= LEVEL 1 · LESSON 2 =================
    case "l2_e1":
      return `
        ${backdrop(soft)}
        <rect x="42" y="26" width="96" height="78" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <rect x="42" y="26" width="96" height="20" rx="8" fill="${accent}"/>
        <rect x="110" y="54" width="22" height="42" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>
        <circle cx="178" cy="64" r="24" fill="#ffffff" stroke="${accent}" stroke-width="2"/>
        <circle cx="178" cy="64" r="10" fill="#1e293b"/>
        ${qBadge(196, 30, accent)}
      `;
    case "l2_e2":
      return `
        ${backdrop(soft, "park")}
        ${kid(80, 68, "#16a34a", "#1f2937", 1.05)}
        <circle cx="146" cy="92" r="15" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
        <polygon points="146,84 152,89 150,96 142,96 140,89" fill="#1f2937"/>
        <rect x="174" y="42" width="38" height="58" fill="none" stroke="#475569" stroke-width="2.5"/>
        <path d="M104 94 L126 92" stroke="#16a34a" stroke-width="3" stroke-dasharray="4 3"/>
      `;
    case "l2_e3":
      return `
        ${backdrop(soft)}
        <rect x="34" y="92" width="172" height="16" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
        <g transform="translate(112,56)">
          <circle cx="0" cy="-24" r="12" fill="#ffe1c4" stroke="#1f2937" stroke-width="2"/>
          <path d="M-12 -27 C-10 -38 10 -38 12 -27 Z" fill="#1e293b"/>
          <path d="M-16 -10 L14 -10 L18 22 L-18 22 Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>
          <path d="M-10 -10 L0 4 L10 -10" fill="none" stroke="#1e293b" stroke-width="2"/>
          <rect x="-17" y="4" width="34" height="5" fill="#111827"/>
          <path d="M16 -2 L42 -16" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
          <path d="M16 -2 L42 -16" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
        </g>
        ${sparkle(174, 34, 8, "#f59e0b")}
      `;
    case "l2_e4":
      return `
        ${backdrop(soft, "warm")}
        ${kid(120, 74, "#f59e0b", "#451a03", 1.15)}
        ${starShape(64, 38, 11, "#facc15")}
        ${starShape(178, 38, 11, "#ec4899")}
        <circle cx="88" cy="30" r="6" fill="#38bdf8"/>
        <path d="M93 30 L93 16 L104 19 L104 33" fill="none" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="152" cy="30" r="5" fill="#4ade80"/>
      `;
    case "l2_w1":
      return `
        ${backdrop(soft)}
        <rect x="46" y="22" width="148" height="88" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <rect x="46" y="22" width="148" height="22" rx="8" fill="#16a34a"/>
        <rect x="148" y="48" width="38" height="56" rx="6" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
        <circle cx="167" cy="68" r="7" fill="#ef4444"/>
        <circle cx="167" cy="88" r="7" fill="#ef4444"/>
        <rect x="56" y="54" width="84" height="10" rx="3" fill="#e2e8f0"/>
        <rect x="56" y="72" width="84" height="10" rx="3" fill="#e2e8f0"/>
        <rect x="56" y="90" width="84" height="10" rx="3" fill="#e2e8f0"/>
      `;
    case "l2_w2":
      return `
        ${backdrop(soft)}
        <rect x="34" y="34" width="172" height="64" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="54" cy="66" r="10" fill="#22c55e"/>
        <circle cx="78" cy="66" r="10" fill="#22c55e"/>
        <circle cx="102" cy="66" r="10" fill="#22c55e"/>
        <circle cx="126" cy="66" r="10" fill="#22c55e"/>
        <circle cx="150" cy="66" r="10" fill="#22c55e"/>
        <circle cx="174" cy="66" r="10" fill="#22c55e"/>
        <circle cx="194" cy="66" r="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
      `;
    case "l2_w3":
      return `
        ${backdrop(soft)}
        <g transform="translate(88,66) rotate(-18)">
          <rect x="-26" y="-5" width="52" height="10" rx="4" fill="#64748b"/>
          <rect x="-32" y="-18" width="12" height="36" rx="4" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/>
          <rect x="20" y="-18" width="12" height="36" rx="4" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/>
        </g>
        <path d="M148 88 C148 34 198 34 198 88" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
        <rect x="142" y="84" width="12" height="18" rx="4" fill="#334155"/>
        <rect x="192" y="84" width="12" height="18" rx="4" fill="#334155"/>
      `;
    case "l2_w4":
      return `
        ${backdrop(soft)}
        <rect x="52" y="34" width="76" height="58" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <line x1="64" y1="52" x2="116" y2="52" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="64" y1="64" x2="116" y2="64" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="64" y1="76" x2="116" y2="76" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="78" cy="70" r="5" fill="#16a34a"/>
        <circle cx="102" cy="58" r="5" fill="#16a34a"/>
        <path d="M150 56 A22 22 0 1 1 154 80" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
        <polygon points="146,48 158,56 146,64" fill="#16a34a"/>
      `;
    case "l2_w5":
      return `
        ${backdrop(soft, "warm")}
        <rect x="52" y="96" width="136" height="10" rx="2" fill="#94a3b8"/>
        <rect x="62" y="48" width="116" height="48" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <path d="M48 48 L120 20 L192 48 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <rect x="74" y="52" width="12" height="42" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
        <rect x="102" y="52" width="12" height="42" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
        <rect x="128" y="52" width="12" height="42" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
        <rect x="154" y="52" width="12" height="42" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
      `;
    case "l2_w6":
      return `
        ${backdrop(soft)}
        <rect x="52" y="24" width="136" height="84" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
        <line x1="56" y1="64" x2="184" y2="64" stroke="#92400e" stroke-width="3"/>
        <rect x="66" y="34" width="14" height="28" rx="2" fill="#ef4444"/>
        <rect x="84" y="32" width="16" height="30" rx="2" fill="#3b82f6"/>
        <rect x="104" y="36" width="14" height="26" rx="2" fill="#22c55e"/>
        <rect x="124" y="33" width="16" height="29" rx="2" fill="#f59e0b"/>
        <rect x="148" y="38" width="22" height="24" rx="2" fill="#8b5cf6" transform="rotate(-10 158 50)"/>
        <rect x="72" y="72" width="44" height="28" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
        <line x1="94" y1="72" x2="94" y2="100" stroke="#94a3b8" stroke-width="1.5"/>
      `;
    case "l2_w7":
      return `
        ${backdrop(soft, "park")}
        <circle cx="80" cy="84" r="20" fill="none" stroke="#1e293b" stroke-width="3.5"/>
        <circle cx="158" cy="84" r="20" fill="none" stroke="#1e293b" stroke-width="3.5"/>
        <polyline points="80,84 112,56 144,56 158,84" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linejoin="round"/>
        <polyline points="112,56 118,84 80,84" fill="none" stroke="#ef4444" stroke-width="3"/>
        <line x1="140" y1="44" x2="152" y2="44" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <line x1="104" y1="48" x2="120" y2="48" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      `;
    case "l2_w8":
      return `
        ${backdrop(soft, "park")}
        ${kid(74, 70, "#10b981", "#1f2937", 1)}
        <path d="M90 80 Q114 90 138 78" fill="none" stroke="#ea580c" stroke-width="2.5"/>
        <g transform="translate(154,82)">
          <ellipse cx="0" cy="4" rx="18" ry="10" fill="#d97706"/>
          <circle cx="-14" cy="-8" r="10" fill="#d97706"/>
          <ellipse cx="-18" cy="-6" rx="4" ry="7" fill="#92400e"/>
          <circle cx="-17" cy="-10" r="1.8" fill="#1e293b"/>
          <line x1="-10" y1="12" x2="-10" y2="22" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <line x1="10" y1="12" x2="10" y2="22" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
        </g>
      `;

    // ================= LEVEL 1 · LESSON 3 =================
    case "l3_e1":
      return `
        ${backdrop(soft)}
        <g transform="translate(148,74)">
          <rect x="-18" y="-34" width="36" height="30" rx="5" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <rect x="-22" y="-4" width="44" height="10" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
          <line x1="-16" y1="6" x2="-16" y2="28" stroke="#78350f" stroke-width="4"/>
          <line x1="16" y1="6" x2="16" y2="28" stroke="#78350f" stroke-width="4"/>
        </g>
        ${kid(72, 72, accent, "#1f2937", 1)}
        ${qBadge(116, 30, accent)}
      `;
    case "l3_e2":
      return `
        ${backdrop(soft)}
        <circle cx="120" cy="64" r="36" fill="#22c55e" stroke="#ffffff" stroke-width="4"/>
        <polyline points="102,65 115,78 142,48" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${sparkle(64, 34, 8, "#22c55e")}
        ${sparkle(178, 38, 7, "#f59e0b")}
      `;
    case "l3_e3":
      return `
        ${backdrop(soft)}
        <circle cx="120" cy="64" r="36" fill="#fef2f2" stroke="#ef4444" stroke-width="7"/>
        <line x1="94" y1="38" x2="146" y2="90" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
      `;
    case "l3_e4":
      return `
        ${backdrop(soft, "warm")}
        ${kid(76, 72, "#f97316", "#1f2937", 1, "worried")}
        <rect x="96" y="64" width="46" height="36" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
        <line x1="96" y1="80" x2="142" y2="80" stroke="#fde68a" stroke-width="3"/>
        ${kid(172, 72, "#3b82f6", "#451a03", 1)}
        ${qBadge(120, 30, "#ea580c")}
      `;
    case "l3_w1":
      return `
        ${backdrop(soft)}
        <rect x="44" y="42" width="52" height="56" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
        <rect x="52" y="48" width="36" height="10" rx="2" fill="#ffffff"/>
        <path d="M108 62 L152 62" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
        <polygon points="148,52 166,62 148,72" fill="${accent}"/>
        <path d="M156 84 L112 84" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 4"/>
        <polygon points="116,78 104,84 116,90" fill="#94a3b8"/>
      `;
    case "l3_w2":
      return `
        ${backdrop(soft)}
        <rect x="64" y="28" width="96" height="72" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="74" y="38" width="76" height="46" rx="4" fill="#e0f2fe"/>
        <path d="M148 84 L182 36 L192 43 L158 91 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/>
        <polygon points="148,84 158,91 143,96" fill="#ffe4b5"/>
      `;
    case "l3_w3":
      return `
        ${backdrop(soft)}
        <rect x="54" y="24" width="132" height="84" rx="12" fill="#0f766e" stroke="#ffffff" stroke-width="3"/>
        <circle cx="92" cy="46" r="8" fill="#ffffff"/>
        <rect x="82" y="57" width="20" height="32" rx="5" fill="#ffffff"/>
        <line x1="120" y1="36" x2="120" y2="96" stroke="#ffffff" stroke-width="2.5" opacity="0.7"/>
        <circle cx="148" cy="46" r="8" fill="#ffffff"/>
        <polygon points="148,56 135,88 161,88" fill="#ffffff"/>
      `;
    case "l3_w4":
      return `
        ${backdrop(soft)}
        <rect x="54" y="22" width="132" height="88" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
        <rect x="64" y="32" width="112" height="68" rx="4" fill="#bae6fd"/>
        <circle cx="152" cy="48" r="9" fill="#fde047"/>
        <polygon points="64,100 100,56 134,100" fill="#4ade80"/>
        <polygon points="104,100 138,62 176,100" fill="#22c55e"/>
      `;
    case "l3_w5":
      return `
        ${backdrop(soft)}
        <rect x="96" y="42" width="48" height="58" rx="12" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
        <rect x="100" y="22" width="8" height="24" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>
        <rect x="112" y="18" width="8" height="26" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>
        <rect x="124" y="20" width="8" height="24" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>
        <rect x="136" y="28" width="8" height="20" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>
        <circle cx="120" cy="64" r="38" fill="none" stroke="#ef4444" stroke-width="6"/>
        <line x1="92" y1="36" x2="148" y2="92" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
      `;
    case "l3_w6":
      return `
        ${backdrop(soft)}
        <polygon points="56,56 76,56 98,38 98,92 76,74 56,74" fill="#475569"/>
        <path d="M112 52 A16 16 0 0 1 112 78" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M126 42 A28 28 0 0 1 126 88" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="88" y1="34" x2="144" y2="92" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
        <rect x="164" y="34" width="12" height="56" rx="6" fill="#ffe1c4" stroke="#92400e" stroke-width="2"/>
      `;
    case "l3_w7":
      return `
        ${backdrop(soft)}
        <rect x="64" y="22" width="112" height="86" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <polygon points="64,22 98,34 98,96 64,108" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <polygon points="176,22 142,34 142,96 176,108" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <path d="M104 60 Q120 50 136 60" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <path d="M106 74 Q120 64 134 74" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      `;
    case "l3_w8":
      return `
        ${backdrop(soft)}
        <rect x="78" y="20" width="84" height="92" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
        <rect x="86" y="28" width="68" height="82" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
        <circle cx="142" cy="70" r="5" fill="#fde047"/>
        <path d="M44 68 L74 68" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
        <polygon points="68,60 80,68 68,76" fill="#ef4444"/>
        <path d="M196 68 L166 68" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
        <polygon points="172,60 160,68 172,76" fill="#ef4444"/>
      `;

    // ================= LEVEL 1 · LESSON 4 =================
    case "l4_e1":
      return `
        ${backdrop(soft)}
        <path d="M62 66 A54 44 0 0 1 170 66 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/>
        <line x1="116" y1="66" x2="116" y2="104" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        <path d="M116 104 A8 8 0 0 1 100 104" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
        ${qBadge(178, 34, accent)}
      `;
    case "l4_e2":
      return `
        ${backdrop(soft)}
        ${kid(120, 68, accent, "#1f2937", 1.05)}
        <rect x="96" y="76" width="48" height="36" rx="10" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
        <path d="M120 20 L120 38" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        <polygon points="112,34 120,46 128,34" fill="${accent}"/>
      `;
    case "l4_e3":
      return `
        ${backdrop(soft)}
        <path d="M58 64 A48 40 0 0 1 154 64 Z" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
        <line x1="106" y1="64" x2="106" y2="104" stroke="#475569" stroke-width="4"/>
        <line x1="146" y1="68" x2="162" y2="76" stroke="#9d174d" stroke-width="2"/>
        <rect x="160" y="64" width="48" height="24" rx="6" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
        <text x="184" y="81" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#be185d">Jina</text>
      `;
    case "l4_e4":
      return `
        ${backdrop(soft)}
        ${kid(74, 72, "#ec4899", "#1f2937", 1)}
        <rect x="134" y="42" width="28" height="58" rx="8" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
        <rect x="140" y="32" width="16" height="10" rx="3" fill="#0284c7"/>
        ${qBadge(184, 34, accent)}
      `;
    case "l4_w1":
      return `
        ${backdrop(soft)}
        <path d="M66 64 A54 44 0 0 1 174 64 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
        <path d="M92 64 A28 44 0 0 1 148 64 Z" fill="#60a5fa"/>
        <line x1="120" y1="64" x2="120" y2="106" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
        <line x1="50" y1="22" x2="44" y2="34" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="186" y1="20" x2="180" y2="32" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="204" y1="42" x2="198" y2="54" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      `;
    case "l4_w2":
      return `
        ${backdrop(soft)}
        <path d="M62 76 C62 34 156 34 156 76 Z" fill="#e11d48" stroke="#881337" stroke-width="2.2"/>
        <path d="M136 74 L192 78 C196 86 156 88 124 82 Z" fill="#9f1239"/>
        ${starShape(108, 56, 8, "#fde047")}
      `;
    case "l4_w3":
      return `
        ${backdrop(soft)}
        <path d="M90 32 L150 32 L176 58 L162 74 L148 60 L148 102 L92 102 L92 60 L78 74 L64 58 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="120" y1="34" x2="120" y2="102" stroke="#7c2d12" stroke-width="2.5" stroke-dasharray="4 3"/>
        <rect x="98" y="72" width="14" height="16" rx="2" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>
        <rect x="128" y="72" width="14" height="16" rx="2" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>
      `;
    case "l4_w4":
      return `
        ${backdrop(soft)}
        <path d="M98 34 C98 22 142 22 142 34" fill="none" stroke="#1e293b" stroke-width="4"/>
        <rect x="78" y="34" width="84" height="72" rx="20" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2"/>
        <rect x="92" y="62" width="56" height="32" rx="10" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.8"/>
        <line x1="94" y1="74" x2="146" y2="74" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="4 2"/>
      `;
    case "l4_w5":
      return `
        ${backdrop(soft)}
        <g transform="translate(88,68) rotate(-8)">
          <rect x="-18" y="-22" width="32" height="44" rx="14" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
          <rect x="10" y="-4" width="12" height="20" rx="6" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
          <rect x="-18" y="14" width="32" height="10" rx="4" fill="#fbcfe8"/>
        </g>
        <g transform="translate(154,68) rotate(8)">
          <rect x="-14" y="-22" width="32" height="44" rx="14" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
          <rect x="-22" y="-4" width="12" height="20" rx="6" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
          <rect x="-14" y="14" width="32" height="10" rx="4" fill="#fbcfe8"/>
        </g>
      `;
    case "l4_w6":
      return `
        ${backdrop(soft)}
        <circle cx="84" cy="68" r="24" fill="#e0f2fe" stroke="#1e293b" stroke-width="4"/>
        <circle cx="156" cy="68" r="24" fill="#e0f2fe" stroke="#1e293b" stroke-width="4"/>
        <path d="M108 66 Q120 58 132 66" fill="none" stroke="#1e293b" stroke-width="4"/>
        <line x1="48" y1="54" x2="62" y2="62" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <line x1="192" y1="54" x2="178" y2="62" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      `;
    case "l4_w7":
      return `
        ${backdrop(soft)}
        <rect x="94" y="34" width="52" height="72" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <rect x="98" y="58" width="44" height="44" rx="8" fill="#38bdf8" opacity="0.65"/>
        <rect x="104" y="20" width="32" height="14" rx="4" fill="#0369a1"/>
        <line x1="102" y1="54" x2="114" y2="54" stroke="#0369a1" stroke-width="2"/>
        <line x1="102" y1="68" x2="114" y2="68" stroke="#0369a1" stroke-width="2"/>
        <line x1="102" y1="82" x2="114" y2="82" stroke="#0369a1" stroke-width="2"/>
      `;
    case "l4_w8":
      return `
        ${backdrop(soft)}
        <path d="M150 40 L170 22 L178 30 L158 48 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.8"/>
        <path d="M126 42 L138 20 L148 24 L136 46 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
        <rect x="64" y="48" width="112" height="46" rx="14" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2.2"/>
        <line x1="72" y1="62" x2="168" y2="62" stroke="#ddd6fe" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="164" cy="62" r="4" fill="#fde047"/>
      `;

    // ================= LEVEL 1 · LESSON 5 =================
    case "l5_e1":
      return `
        ${backdrop(soft, "warm")}
        ${kid(84, 70, "#ea580c", "#1f2937", 1.05)}
        <rect x="116" y="42" width="56" height="54" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="2.2"/>
        <line x1="126" y1="56" x2="162" y2="56" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
        <line x1="126" y1="70" x2="156" y2="70" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
        <line x1="126" y1="84" x2="150" y2="84" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
        ${qBadge(182, 34, "#ea580c")}
      `;
    case "l5_e2":
      return `
        ${backdrop(soft, "warm")}
        ${foodPlate(120, 82, 60, 26)}
        <ellipse cx="120" cy="76" rx="40" ry="18" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
        <circle cx="104" cy="74" r="3.5" fill="#ea580c"/>
        <circle cx="122" cy="70" r="3.5" fill="#16a34a"/>
        <circle cx="136" cy="76" r="3.5" fill="#ea580c"/>
        <circle cx="114" cy="82" r="3" fill="#16a34a"/>
        <path d="M100 44 Q94 34 102 24 M124 42 Q118 32 126 22" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="170" y1="52" x2="188" y2="86" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
      `;
    case "l5_e3":
      return `
        ${backdrop(soft, "warm")}
        ${kid(74, 72, "#dc2626", "#1f2937", 1)}
        ${foodPlate(152, 82, 46, 22)}
        <ellipse cx="144" cy="78" rx="14" ry="8" fill="#7c2d12"/>
        <ellipse cx="162" cy="80" rx="14" ry="8" fill="#9a3412"/>
        <circle cx="152" cy="72" r="4" fill="#22c55e"/>
        <path d="M98 62 L124 62" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>
        <polygon points="120,56 132,62 120,68" fill="#ea580c"/>
      `;
    case "l5_e4":
      return `
        ${backdrop(soft, "warm")}
        <rect x="44" y="68" width="152" height="36" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
        <ellipse cx="86" cy="74" rx="22" ry="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <ellipse cx="154" cy="74" rx="22" ry="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="86" cy="72" r="6" fill="#ef4444"/>
        <circle cx="154" cy="72" r="6" fill="#22c55e"/>
        ${sparkle(120, 34, 9, "#ea580c")}
        ${heartShape(88, 38, 8, "#f43f5e")}
        ${heartShape(152, 38, 8, "#f43f5e")}
      `;
    case "l5_w1":
      return `
        ${backdrop(soft, "warm")}
        <path d="M62 66 C62 104 178 104 178 66 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
        <path d="M66 66 C80 40 160 40 174 66 Z" fill="#fde047" stroke="#eab308" stroke-width="1.5"/>
        <circle cx="96" cy="58" r="4" fill="#ea580c"/>
        <circle cx="118" cy="52" r="4" fill="#16a34a"/>
        <circle cx="142" cy="58" r="4" fill="#ea580c"/>
        <circle cx="128" cy="63" r="3.5" fill="#16a34a"/>
      `;
    case "l5_w2":
      return `
        ${backdrop(soft, "warm")}
        <path d="M64 68 C64 106 176 106 176 68 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.2"/>
        <path d="M74 68 Q94 56 120 68 Q144 56 166 68" fill="none" stroke="#fef08a" stroke-width="6" stroke-linecap="round"/>
        <line x1="112" y1="30" x2="112" y2="66" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
        <line x1="124" y1="28" x2="124" y2="66" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
        <line x1="104" y1="28" x2="164" y2="20" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="104" y1="36" x2="164" y2="30" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
      `;
    case "l5_w3":
      return `
        ${backdrop(soft, "park")}
        <path d="M64 68 C64 104 176 104 176 68 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
        <circle cx="96" cy="60" r="16" fill="#4ade80"/>
        <circle cx="122" cy="54" r="18" fill="#22c55e"/>
        <circle cx="146" cy="60" r="16" fill="#4ade80"/>
        <circle cx="104" cy="56" r="6" fill="#ef4444"/>
        <circle cx="136" cy="58" r="6" fill="#ef4444"/>
        <circle cx="120" cy="46" r="5" fill="#fde047"/>
      `;
    case "l5_w4":
      return `
        ${backdrop(soft, "warm")}
        ${foodPlate(120, 72, 64, 34)}
        <path d="M78 68 C78 52 152 48 158 66 C162 84 94 90 78 68 Z" fill="#9a3412" stroke="#451a03" stroke-width="2"/>
        <line x1="94" y1="62" x2="118" y2="76" stroke="#451a03" stroke-width="2.5"/>
        <line x1="116" y1="58" x2="140" y2="72" stroke="#451a03" stroke-width="2.5"/>
        <rect x="114" y="60" width="12" height="10" rx="2" fill="#fef08a"/>
      `;
    case "l5_w5":
      return `
        ${backdrop(soft, "warm")}
        ${foodPlate(120, 82, 62, 24)}
        <path d="M74 74 Q92 48 110 74 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <path d="M104 72 Q122 44 140 72 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <path d="M132 76 Q150 50 168 76 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      `;
    case "l5_w6":
      return `
        ${backdrop(soft, "warm")}
        <circle cx="120" cy="66" r="34" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
        <path d="M108 66 L108 82 L134 82 C140 82 142 64 132 62 L124 62 L126 48 C126 43 118 44 116 52 L112 64 Z" fill="#f97316"/>
        ${sparkle(68, 36, 9, "#f59e0b")}
        ${sparkle(172, 36, 9, "#ef4444")}
        ${starShape(168, 86, 8, "#eab308")}
      `;
    case "l5_w7":
      return `
        ${backdrop(soft, "warm")}
        <path d="M108 40 C86 58 84 96 132 98 C114 82 114 58 134 44 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
        <path d="M120 40 Q124 24 136 22" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        <path d="M158 88 C148 76 154 56 168 48 C164 62 178 62 176 78 C174 88 164 92 158 88 Z" fill="#f97316"/>
      `;
    case "l5_w8":
      return `
        ${backdrop(soft, "warm")}
        <polygon points="78,72 122,72 114,104 86,104" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <path d="M72 72 C72 48 128 48 128 72 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="2"/>
        <circle cx="100" cy="48" r="7" fill="#dc2626"/>
        <circle cx="166" cy="56" r="20" fill="#a855f7" stroke="#6b21a8" stroke-width="2"/>
        <path d="M166 56 A8 8 0 0 1 174 48 A14 14 0 0 1 154 56" fill="none" stroke="#ffffff" stroke-width="3"/>
        <line x1="166" y1="76" x2="166" y2="106" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      `;

    // ================= LEVEL 1 · LESSON 6 =================
    case "l6_e1":
      return `
        ${backdrop(soft)}
        <rect x="74" y="28" width="92" height="72" rx="10" fill="#ffffff" stroke="${accent}" stroke-width="2.2"/>
        <rect x="74" y="28" width="92" height="20" rx="8" fill="${accent}"/>
        <rect x="86" y="56" width="30" height="32" rx="5" fill="#e0e7ff" stroke="${accent}" stroke-width="2"/>
        <path d="M126 70 L94 70" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        <polygon points="100,63 88,70 100,77" fill="${accent}"/>
        ${qBadge(178, 34, accent)}
      `;
    case "l6_e2":
      return `
        ${backdrop(soft, "park")}
        <circle cx="68" cy="56" r="24" fill="#22c55e"/>
        <rect x="64" y="76" width="8" height="26" fill="#78350f"/>
        <circle cx="176" cy="60" r="20" fill="#4ade80"/>
        <rect x="172" y="76" width="8" height="24" fill="#78350f"/>
        <rect x="104" y="74" width="46" height="8" rx="2" fill="#d97706"/>
        <line x1="110" y1="82" x2="110" y2="96" stroke="#78350f" stroke-width="4"/>
        <line x1="144" y1="82" x2="144" y2="96" stroke="#78350f" stroke-width="4"/>
      `;
    case "l6_e3":
      return `
        ${backdrop(soft, "night")}
        <rect x="48" y="22" width="112" height="62" rx="6" fill="#e0f2fe" stroke="#94a3b8" stroke-width="3"/>
        ${starShape(104, 52, 14, "#f59e0b")}
        <polygon points="172,56 198,56 194,102 176,102" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="179" cy="52" r="7" fill="#fef08a"/>
        <circle cx="188" cy="48" r="8" fill="#fde047"/>
        <circle cx="195" cy="54" r="6" fill="#fef08a"/>
      `;
    case "l6_e4":
      return `
        ${backdrop(soft)}
        <circle cx="120" cy="66" r="32" fill="#fde047" stroke="#ca8a04" stroke-width="2.4"/>
        <circle cx="108" cy="60" r="3.5" fill="#1e293b"/>
        <circle cx="132" cy="60" r="3.5" fill="#1e293b"/>
        <path d="M106 72 Q120 84 134 72" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
        ${heartShape(68, 42, 9, "#f43f5e")}
        ${sparkle(170, 38, 9, "#6366f1")}
        ${qBadge(178, 86, accent)}
      `;
    case "l6_w1":
      return `
        ${backdrop(soft)}
        <rect x="40" y="34" width="160" height="68" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <rect x="52" y="46" width="42" height="44" rx="6" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
        <rect x="102" y="46" width="42" height="44" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="152" y="46" width="36" height="44" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <path d="M124 22 L76 22" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        <polygon points="82,15 68,22 82,29" fill="${accent}"/>
      `;
    case "l6_w2":
      return `
        ${backdrop(soft, "park")}
        <path d="M46 92 Q112 52 178 44" fill="none" stroke="${accent}" stroke-width="4" stroke-dasharray="6 5"/>
        <polygon points="172,36 190,42 174,52" fill="${accent}"/>
        <ellipse cx="64" cy="84" rx="8" ry="4" fill="#475569" transform="rotate(-20 64 84)"/>
        <ellipse cx="98" cy="70" rx="8" ry="4" fill="#475569" transform="rotate(-15 98 70)"/>
        <ellipse cx="136" cy="54" rx="8" ry="4" fill="#475569" transform="rotate(-10 136 54)"/>
      `;
    case "l6_w3":
      return `
        ${backdrop(soft)}
        <circle cx="88" cy="66" r="24" fill="#334155"/>
        <circle cx="88" cy="66" r="16" fill="#bae6fd"/>
        <circle cx="152" cy="66" r="24" fill="#334155"/>
        <circle cx="152" cy="66" r="16" fill="#bae6fd"/>
        <rect x="108" y="58" width="24" height="14" rx="4" fill="#1e293b"/>
        <circle cx="88" cy="66" r="6" fill="#22c55e"/>
        <circle cx="152" cy="66" r="6" fill="#22c55e"/>
      `;
    case "l6_w4":
      return `
        ${backdrop(soft, "warm")}
        <circle cx="120" cy="66" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
        <path d="M120 66 L120 30 A36 36 0 1 1 88 84 Z" fill="#f97316"/>
        <circle cx="134" cy="54" r="5" fill="#dc2626"/>
        <circle cx="136" cy="76" r="5" fill="#dc2626"/>
        <circle cx="110" cy="84" r="4" fill="#16a34a"/>
      `;
    case "l6_w5":
      return `
        ${backdrop(soft, "warm")}
        <rect x="50" y="34" width="140" height="68" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
        ${starShape(88, 68, 16, "#eab308")}
        ${starShape(126, 56, 14, "#d97706")}
        ${starShape(156, 74, 15, "#eab308")}
      `;
    case "l6_w6":
      return `
        ${backdrop(soft)}
        ${building(118, 42, 76, 62, "#fff7ed", "#e11d48", 2)}
        ${kid(74, 72, "#6366f1", "#1f2937", 1)}
        <rect x="86" y="72" width="24" height="20" rx="3" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
        <line x1="98" y1="72" x2="98" y2="92" stroke="#ef4444" stroke-width="3"/>
      `;
    case "l6_w7":
      return `
        ${backdrop(soft)}
        <rect x="44" y="88" width="152" height="12" rx="4" fill="#92400e"/>
        <rect x="74" y="54" width="84" height="34" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <line x1="116" y1="54" x2="116" y2="88" stroke="#94a3b8" stroke-width="2"/>
        <path d="M58 88 L58 40 L78 28 L94 40 L64 46" fill="#facc15" stroke="#b45309" stroke-width="2"/>
        <polyline points="128,68 134,74 146,60" fill="none" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
      `;
    case "l6_w8":
      return `
        ${backdrop(soft)}
        <rect x="64" y="64" width="112" height="28" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <line x1="158" y1="22" x2="178" y2="76" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
        <polygon points="168,72 190,72 196,94 162,94" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        ${sparkle(84, 42, 9, "#38bdf8")}
        ${sparkle(120, 38, 11, "#6366f1")}
      `;

    // ================= LEVEL 2 · LESSON 1 =================
    case "lv2_l1_e1":
      return `
        ${backdrop(soft)}
        <polygon points="48,46 84,38 118,46 118,98 84,90 48,98" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <path d="M58 76 L108 60" stroke="${accent}" stroke-width="3" stroke-dasharray="4 3"/>
        ${building(136, 46, 68, 56, "#e0f2fe", accent, 2)}
        ${qBadge(170, 26, accent)}
      `;
    case "lv2_l1_e2":
      return `
        ${backdrop(soft)}
        <rect x="44" y="24" width="152" height="84" rx="10" fill="#334155"/>
        <rect x="60" y="34" width="38" height="24" rx="4" fill="#94a3b8"/>
        <rect x="136" y="34" width="38" height="24" rx="4" fill="#94a3b8"/>
        <rect x="60" y="74" width="38" height="24" rx="4" fill="#94a3b8"/>
        <rect x="136" y="74" width="38" height="24" rx="4" fill="#94a3b8"/>
        <polyline points="118,104 118,64 78,64" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="82,55 66,64 82,73" fill="#38bdf8"/>
      `;
    case "lv2_l1_e3":
      return `
        ${backdrop(soft)}
        ${building(48, 46, 64, 58, "#fee2e2", "#dc2626", 2)}
        <rect x="66" y="36" width="28" height="16" rx="3" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
        ${building(126, 46, 64, 58, "#e0f2fe", accent, 2)}
        <line x1="112" y1="74" x2="126" y2="74" stroke="${accent}" stroke-width="5"/>
      `;
    case "lv2_l1_e4":
      return `
        ${backdrop(soft)}
        ${kid(74, 72, accent, "#1e293b", 1)}
        ${clockFace(156, 64, 28, 30, 120)}
        ${qBadge(188, 32, accent)}
      `;
    case "lv2_l1_w1":
      return `
        ${backdrop(soft)}
        <circle cx="120" cy="66" r="40" fill="#0284c7" stroke="#ffffff" stroke-width="3"/>
        <polyline points="104,88 104,58 140,58" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="134,47 152,58 134,69" fill="#ffffff"/>
      `;
    case "lv2_l1_w2":
      return `
        ${backdrop(soft)}
        ${building(42, 42, 54, 62, "#fef3c7", "#f59e0b", 2)}
        <rect x="106" y="28" width="28" height="78" fill="#475569"/>
        ${building(144, 42, 54, 62, "#e0f2fe", accent, 2)}
        <line x1="100" y1="68" x2="140" y2="68" stroke="#fde047" stroke-width="4"/>
      `;
    case "lv2_l1_w3":
      return `
        ${backdrop(soft)}
        ${building(38, 42, 48, 62, "#e2e8f0", "#64748b", 1)}
        ${building(96, 52, 48, 52, "#fef08a", accent, 2)}
        ${building(154, 42, 48, 62, "#e2e8f0", "#64748b", 1)}
      `;
    case "lv2_l1_w4":
      return `
        ${backdrop(soft)}
        ${building(56, 40, 88, 64, "#fee2e2", "#dc2626", 2)}
        <rect x="80" y="26" width="40" height="24" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
        <polyline points="80,26 100,40 120,26" fill="none" stroke="#dc2626" stroke-width="2"/>
        <rect x="160" y="64" width="22" height="40" rx="10" fill="#dc2626"/>
      `;
    case "lv2_l1_w5":
      return `
        ${backdrop(soft)}
        <rect x="74" y="26" width="92" height="78" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="86" y="40" width="68" height="32" rx="6" fill="#bae6fd"/>
        <circle cx="96" cy="88" r="6" fill="#fde047"/>
        <circle cx="144" cy="88" r="6" fill="#fde047"/>
      `;
    case "lv2_l1_w6":
      return `
        ${backdrop(soft)}
        <rect x="34" y="42" width="172" height="58" rx="8" fill="#334155"/>
        <rect x="48" y="54" width="20" height="34" rx="3" fill="#ffffff"/>
        <rect x="78" y="54" width="20" height="34" rx="3" fill="#ffffff"/>
        <rect x="108" y="54" width="20" height="34" rx="3" fill="#ffffff"/>
        <rect x="138" y="54" width="20" height="34" rx="3" fill="#ffffff"/>
        <rect x="168" y="54" width="20" height="34" rx="3" fill="#ffffff"/>
      `;
    case "lv2_l1_w7":
      return `
        ${backdrop(soft)}
        <path d="M52 96 L52 44 L188 44" fill="none" stroke="#475569" stroke-width="26" stroke-linejoin="round"/>
        <circle cx="96" cy="68" r="14" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
        <line x1="96" y1="82" x2="96" y2="104" stroke="#475569" stroke-width="4"/>
      `;
    case "lv2_l1_w8":
      return `
        ${backdrop(soft, "warm")}
        ${building(68, 44, 104, 60, "#fff7ed", "#ea580c", 2)}
        <path d="M96 76 C96 60 144 60 144 76 Z" fill="#d97706"/>
        <line x1="108" y1="66" x2="104" y2="74" stroke="#fde68a" stroke-width="2"/>
        <line x1="120" y1="65" x2="120" y2="74" stroke="#fde68a" stroke-width="2"/>
        <line x1="132" y1="66" x2="136" y2="74" stroke="#fde68a" stroke-width="2"/>
      `;

    // ================= LEVEL 2 · LESSON 2 =================
    case "lv2_l2_e1":
      return `
        ${backdrop(soft)}
        ${clockFace(86, 66, 30, 270, 0)}
        <rect x="134" y="34" width="60" height="60" rx="10" fill="#ffffff" stroke="${accent}" stroke-width="2"/>
        <circle cx="158" cy="72" r="7" fill="${accent}"/>
        <path d="M164 72 L164 48 L180 52" fill="none" stroke="${accent}" stroke-width="3.5"/>
        ${qBadge(188, 28, accent)}
      `;
    case "lv2_l2_e2":
      return `
        ${backdrop(soft, "warm")}
        ${clockFace(120, 64, 38, 285, 180)}
        ${sparkle(60, 36, 9, "#f59e0b")}
        ${sparkle(182, 36, 9, "#8b5cf6")}
      `;
    case "lv2_l2_e3":
      return `
        ${backdrop(soft)}
        <rect x="46" y="42" width="68" height="48" rx="6" fill="${accent}"/>
        <rect x="54" y="50" width="52" height="12" rx="3" fill="#ffffff"/>
        <rect x="130" y="36" width="64" height="62" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <circle cx="148" cy="60" r="5" fill="#22c55e"/>
        <circle cx="164" cy="60" r="5" fill="#22c55e"/>
        <circle cx="180" cy="60" r="5" fill="#22c55e"/>
        <circle cx="148" cy="78" r="5" fill="#22c55e"/>
        ${qBadge(190, 28, accent)}
      `;
    case "lv2_l2_e4":
      return `
        ${backdrop(soft)}
        <rect x="44" y="38" width="96" height="58" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
        <line x1="68" y1="38" x2="68" y2="96" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="92" y1="38" x2="92" y2="96" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="116" y1="38" x2="116" y2="96" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="61" y="38" width="14" height="32" fill="#1e293b"/>
        <rect x="85" y="38" width="14" height="32" fill="#1e293b"/>
        <rect x="109" y="38" width="14" height="32" fill="#1e293b"/>
        <circle cx="174" cy="66" r="24" fill="${accent}"/>
        <text x="174" y="75" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#ffffff">×3</text>
      `;
    case "lv2_l2_w1":
      return `
        ${backdrop(soft)}
        <rect x="34" y="34" width="172" height="64" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="52" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="74" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="96" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="118" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="140" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="162" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="184" cy="66" r="9" fill="#8b5cf6"/>
        ${starShape(120, 28, 10, "#eab308")}
      `;
    case "lv2_l2_w2":
      return `
        ${backdrop(soft)}
        <rect x="34" y="34" width="172" height="64" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="52" cy="66" r="9" fill="#e2e8f0"/>
        <circle cx="74" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="96" cy="66" r="9" fill="#e2e8f0"/>
        <circle cx="118" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="140" cy="66" r="9" fill="#e2e8f0"/>
        <circle cx="162" cy="66" r="9" fill="#8b5cf6"/>
        <circle cx="184" cy="66" r="9" fill="#e2e8f0"/>
      `;
    case "lv2_l2_w3":
      return `
        ${backdrop(soft)}
        <rect x="44" y="32" width="152" height="68" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <circle cx="88" cy="66" r="16" fill="#22c55e"/>
        <circle cx="152" cy="66" r="16" fill="#22c55e"/>
        <text x="120" y="73" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="${ink}">×2</text>
      `;
    case "lv2_l2_w4":
      return `
        ${backdrop(soft)}
        ${clockFace(120, 64, 38, 90, 180, "half")}
      `;
    case "lv2_l2_w5":
      return `
        ${backdrop(soft)}
        <rect x="48" y="24" width="144" height="84" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <rect x="58" y="34" width="38" height="22" rx="4" fill="#93c5fd"/>
        <rect x="102" y="34" width="38" height="22" rx="4" fill="#fde047"/>
        <rect x="146" y="34" width="36" height="22" rx="4" fill="#86efac"/>
        <rect x="58" y="64" width="38" height="22" rx="4" fill="#fda4af"/>
        <rect x="102" y="64" width="38" height="22" rx="4" fill="#c4b5fd"/>
        <rect x="146" y="64" width="36" height="22" rx="4" fill="#fdba74"/>
      `;
    case "lv2_l2_w6":
      return `
        ${backdrop(soft, "warm")}
        <circle cx="120" cy="84" r="24" fill="#fb923c"/>
        <line x1="48" y1="84" x2="192" y2="84" stroke="#f59e0b" stroke-width="4"/>
        ${clockFace(172, 46, 22, 180, 0)}
      `;
    case "lv2_l2_w7":
      return `
        ${backdrop(soft, "night")}
        <path d="M74 34 A18 18 0 1 0 92 54 A14 14 0 1 1 74 34 Z" fill="#fde047"/>
        ${clockFace(144, 66, 32, 0, 0)}
      `;
    case "lv2_l2_w8":
      return `
        ${backdrop(soft)}
        ${clockFace(120, 64, 38, 0, 90, "quarter")}
      `;

    // ================= LEVEL 2 · LESSON 3 =================
    case "lv2_l3_e1":
      return `
        ${backdrop(soft)}
        ${kid(86, 72, "#fb923c", "#1f2937", 1.05, "worried")}
        <path d="M76 54 Q86 48 96 54" fill="none" stroke="#ea580c" stroke-width="2.5"/>
        ${kid(156, 72, "#3b82f6", "#451a03", 1)}
        ${qBadge(120, 30, "#ea580c")}
      `;
    case "lv2_l3_e2":
      return `
        ${backdrop(soft)}
        ${kid(88, 72, "#f97316", "#1f2937", 1.05, "worried")}
        <rect x="74" y="84" width="28" height="10" rx="5" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
        <rect x="160" y="24" width="16" height="72" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <circle cx="168" cy="88" r="11" fill="#ef4444" stroke="#334155" stroke-width="2"/>
        <rect x="165" y="36" width="6" height="46" rx="3" fill="#ef4444"/>
      `;
    case "lv2_l3_e3":
      return `
        ${backdrop(soft)}
        <rect x="44" y="72" width="152" height="32" rx="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
        <rect x="52" y="54" width="38" height="20" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
        <circle cx="116" cy="54" r="14" fill="#ffe1c4" stroke="#1e293b" stroke-width="2"/>
        <text x="166" y="42" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#0284c7">Zzz</text>
      `;
    case "lv2_l3_e4":
      return `
        ${backdrop(soft)}
        <polygon points="94,36 146,36 138,100 102,100" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2"/>
        <rect x="108" y="46" width="12" height="12" rx="2" fill="#ffffff"/>
        <rect x="122" y="52" width="12" height="12" rx="2" fill="#ffffff"/>
        <circle cx="120" cy="66" r="40" fill="none" stroke="#ef4444" stroke-width="6"/>
        <line x1="92" y1="38" x2="148" y2="94" stroke="#ef4444" stroke-width="6"/>
      `;
    case "lv2_l3_w1":
      return `
        ${backdrop(soft)}
        ${kid(120, 74, "#f97316", "#1f2937", 1.15, "worried")}
        <polyline points="72,38 86,44 78,52 92,56" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
        <polyline points="168,38 154,44 162,52 148,56" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
      `;
    case "lv2_l3_w2":
      return `
        ${backdrop(soft)}
        ${kid(120, 62, "#fbbf24", "#1f2937", 1.1, "worried")}
        <circle cx="120" cy="96" r="16" fill="none" stroke="#ea580c" stroke-width="3.5" stroke-dasharray="4 3"/>
        <circle cx="120" cy="96" r="8" fill="#ef4444" opacity="0.6"/>
      `;
    case "lv2_l3_w3":
      return `
        ${backdrop(soft)}
        <path d="M90 36 C80 36 74 52 80 74 L92 104 L106 80 L120 104 L132 74 C138 52 132 36 122 36 C114 36 110 42 106 42 C102 42 98 36 90 36 Z" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
        <polyline points="148,36 138,48 152,54 140,66" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      `;
    case "lv2_l3_w4":
      return `
        ${backdrop(soft)}
        ${kid(94, 72, "#0ea5e9", "#1f2937", 1.05, "open")}
        <path d="M124 64 Q142 54 152 68" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M126 78 Q148 76 164 84" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/>
      `;
    case "lv2_l3_w5":
      return `
        ${backdrop(soft)}
        <rect x="64" y="38" width="48" height="62" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="72" y="24" width="32" height="14" rx="4" fill="#0284c7"/>
        <rect x="84" y="54" width="8" height="26" fill="#ef4444"/>
        <rect x="75" y="63" width="26" height="8" fill="#ef4444"/>
        <rect x="136" y="72" width="38" height="16" rx="8" fill="#f97316" stroke="#7c2d12" stroke-width="1.8"/>
        <rect x="155" y="72" width="19" height="16" rx="8" fill="#ffffff" stroke="#7c2d12" stroke-width="1.8"/>
      `;
    case "lv2_l3_w6":
      return `
        ${backdrop(soft)}
        <rect x="110" y="20" width="20" height="76" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <circle cx="120" cy="96" r="14" fill="#ef4444" stroke="#334155" stroke-width="2.2"/>
        <rect x="116" y="38" width="8" height="48" rx="4" fill="#ef4444"/>
        <line x1="134" y1="34" x2="146" y2="34" stroke="#64748b" stroke-width="2"/>
        <line x1="134" y1="50" x2="146" y2="50" stroke="#64748b" stroke-width="2"/>
        <line x1="134" y1="66" x2="146" y2="66" stroke="#64748b" stroke-width="2"/>
      `;
    case "lv2_l3_w7":
      return `
        ${backdrop(soft)}
        <g transform="translate(120,66) rotate(-32)">
          <rect x="-46" y="-13" width="92" height="26" rx="13" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
          <rect x="-16" y="-12" width="32" height="24" rx="4" fill="#ffffff"/>
        </g>
        <g transform="translate(120,66) rotate(32)">
          <rect x="-46" y="-13" width="92" height="26" rx="13" fill="#fb923c" stroke="#c2410c" stroke-width="2" opacity="0.9"/>
          <rect x="-16" y="-12" width="32" height="24" rx="4" fill="#ffffff"/>
        </g>
      `;
    case "lv2_l3_w8":
      return `
        ${backdrop(soft)}
        <rect x="58" y="30" width="124" height="76" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.4"/>
        <rect x="114" y="40" width="12" height="34" rx="2" fill="#ef4444"/>
        <rect x="103" y="51" width="34" height="12" rx="2" fill="#ef4444"/>
        <rect x="106" y="82" width="28" height="24" rx="3" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.5"/>
      `;

    // ================= LEVEL 2 · LESSON 4 =================
    case "lv2_l4_e1":
      return `
        ${backdrop(soft)}
        <rect x="74" y="38" width="68" height="62" rx="16" fill="${accent}" stroke="#065f46" stroke-width="2.2"/>
        <rect x="86" y="64" width="44" height="26" rx="8" fill="#6ee7b7"/>
        <path d="M164 78 Q186 58 192 28 Q166 40 164 78 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      `;
    case "lv2_l4_e2":
      return `
        ${backdrop(soft)}
        <path d="M52 76 C52 38 136 38 136 76 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
        <path d="M120 74 L168 78 C170 85 138 86 112 81 Z" fill="#1e40af"/>
        <rect x="158" y="34" width="48" height="30" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <text x="182" y="55" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#854d0e">$?</text>
      `;
    case "lv2_l4_e3":
      return `
        ${backdrop(soft)}
        <rect x="48" y="42" width="52" height="50" rx="10" fill="#34d399" stroke="#065f46" stroke-width="2"/>
        <rect x="140" y="42" width="52" height="50" rx="10" fill="#fb7185" stroke="#9f1239" stroke-width="2"/>
        <circle cx="74" cy="28" r="9" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        <circle cx="154" cy="28" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        <circle cx="174" cy="28" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        <circle cx="164" cy="18" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
      `;
    case "lv2_l4_e4":
      return `
        ${backdrop(soft)}
        <path d="M88 32 L144 32 L166 56 L154 70 L142 58 L142 98 L90 98 L90 58 L78 70 L66 56 Z" fill="#0d9488" stroke="#134e4a" stroke-width="2"/>
        <rect x="160" y="34" width="38" height="32" rx="6" fill="#ffffff" stroke="#0d9488" stroke-width="2.2"/>
        <text x="179" y="56" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="18" fill="#0f766e">M</text>
      `;
    case "lv2_l4_w1":
      return `
        ${backdrop(soft, "warm")}
        <circle cx="90" cy="64" r="24" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
        <rect x="144" y="78" width="44" height="12" rx="5" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        <rect x="144" y="62" width="44" height="12" rx="5" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        <rect x="144" y="46" width="44" height="12" rx="5" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        <rect x="144" y="30" width="44" height="12" rx="5" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
      `;
    case "lv2_l4_w2":
      return `
        ${backdrop(soft)}
        <rect x="64" y="42" width="60" height="52" rx="8" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
        <circle cx="158" cy="76" r="18" fill="#fde047" stroke="#b45309" stroke-width="2"/>
        <text x="158" y="83" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="18" fill="#92400e">1</text>
      `;
    case "lv2_l4_w3":
      return `
        ${backdrop(soft)}
        <rect x="44" y="46" width="40" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
        <rect x="96" y="34" width="48" height="60" rx="10" fill="${accent}" stroke="#065f46" stroke-width="2.4"/>
        <rect x="156" y="46" width="40" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
        <text x="64" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#64748b">S</text>
        <text x="120" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#ffffff">M</text>
        <text x="176" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#64748b">L</text>
      `;
    case "lv2_l4_w4":
      return `
        ${backdrop(soft)}
        <path d="M84 22 L156 22 L156 106 L146 98 L136 106 L126 98 L116 106 L106 98 L96 106 L84 98 Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <line x1="96" y1="42" x2="144" y2="42" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
        <line x1="96" y1="58" x2="144" y2="58" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
        <line x1="96" y1="74" x2="144" y2="74" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      `;
    case "lv2_l4_w5":
      return `
        ${backdrop(soft)}
        <path d="M62 54 L148 28 L178 46 L166 86 L80 104 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <circle cx="160" cy="46" r="6" fill="#ffffff"/>
        <text x="118" y="74" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#ffffff" transform="rotate(-14 118 70)">-20%</text>
      `;
    case "lv2_l4_w6":
      return `
        ${backdrop(soft)}
        ${kid(120, 56, "#0d9488", "#1f2937", 1)}
        <rect x="48" y="84" width="144" height="24" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
        <rect x="136" y="64" width="38" height="24" rx="4" fill="#334155"/>
        <rect x="142" y="68" width="26" height="10" rx="2" fill="#bbf7d0"/>
      `;
    case "lv2_l4_w7":
      return `
        ${backdrop(soft)}
        <rect x="58" y="42" width="66" height="40" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="2"/>
        <circle cx="91" cy="62" r="10" fill="#22c55e" opacity="0.5"/>
        <circle cx="152" cy="70" r="16" fill="#facc15" stroke="#b45309" stroke-width="2"/>
        <circle cx="174" cy="82" r="14" fill="#fde047" stroke="#b45309" stroke-width="2"/>
      `;
    case "lv2_l4_w8":
      return `
        ${backdrop(soft)}
        <rect x="58" y="40" width="124" height="64" rx="12" fill="#92400e" stroke="#451a03" stroke-width="2.4"/>
        <rect x="74" y="28" width="46" height="16" rx="3" fill="#4ade80" stroke="#16a34a" stroke-width="1.5"/>
        <rect x="128" y="30" width="42" height="14" rx="3" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
        <rect x="132" y="62" width="52" height="22" rx="6" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
        <circle cx="144" cy="73" r="4" fill="#fde047"/>
      `;

    // ================= LEVEL 2 · LESSON 5 =================
    case "lv2_l5_e1":
      return `
        ${backdrop(soft)}
        <rect x="44" y="26" width="152" height="78" rx="8" fill="#1e3a8a" stroke="#92400e" stroke-width="4"/>
        <text x="74" y="64" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#93c5fd">1+2</text>
        ${heartShape(126, 62, 12, "#f43f5e")}
        ${starShape(166, 62, 11, "#fde047")}
        ${qBadge(188, 28, accent)}
      `;
    case "lv2_l5_e2":
      return `
        ${backdrop(soft)}
        <polygon points="84,42 104,42 118,96 70,96" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>
        <polygon points="74,76 114,76 118,96 70,96" fill="#38bdf8"/>
        <circle cx="92" cy="56" r="4" fill="#ffffff"/>
        <circle cx="100" cy="48" r="3" fill="#ffffff"/>
        <circle cx="164" cy="64" r="24" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
        <path d="M156 66 L156 76 L174 76 L176 62 L166 62 L168 52 L160 56 Z" fill="#f97316"/>
      `;
    case "lv2_l5_e3":
      return `
        ${backdrop(soft)}
        <rect x="52" y="34" width="60" height="60" rx="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>
        <rect x="112" y="34" width="60" height="60" rx="8" fill="#34d399" stroke="#065f46" stroke-width="2"/>
        <circle cx="112" cy="64" r="10" fill="#60a5fa"/>
        <text x="82" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#ffffff">×</text>
        <text x="142" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#ffffff">=</text>
        ${sparkle(182, 34, 8, "#f59e0b")}
      `;
    case "lv2_l5_e4":
      return `
        ${backdrop(soft)}
        <rect x="44" y="42" width="76" height="48" rx="5" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <line x1="54" y1="54" x2="94" y2="54" stroke="#4ade80" stroke-width="3"/>
        <line x1="54" y1="66" x2="108" y2="66" stroke="#38bdf8" stroke-width="3"/>
        <line x1="54" y1="78" x2="86" y2="78" stroke="#facc15" stroke-width="3"/>
        <rect x="142" y="42" width="48" height="44" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <circle cx="156" cy="60" r="5" fill="#fef08a"/>
        <circle cx="176" cy="60" r="5" fill="#fef08a"/>
        <line x1="166" y1="28" x2="166" y2="42" stroke="#334155" stroke-width="3"/>
        <circle cx="166" cy="26" r="4" fill="#ef4444"/>
      `;
    case "lv2_l5_w1":
      return `
        ${backdrop(soft)}
        <ellipse cx="100" cy="64" rx="40" ry="14" fill="none" stroke="${accent}" stroke-width="2.5" transform="rotate(30 100 64)"/>
        <ellipse cx="100" cy="64" rx="40" ry="14" fill="none" stroke="#8b5cf6" stroke-width="2.5" transform="rotate(-30 100 64)"/>
        <circle cx="100" cy="64" r="8" fill="${accent}"/>
        <polygon points="154,38 170,38 184,96 140,96" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.2"/>
      `;
    case "lv2_l5_w2":
      return `
        ${backdrop(soft, "warm")}
        <rect x="64" y="34" width="112" height="66" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
        <circle cx="64" cy="34" r="8" fill="#d97706"/>
        <circle cx="176" cy="34" r="8" fill="#d97706"/>
        <circle cx="64" cy="100" r="8" fill="#d97706"/>
        <circle cx="176" cy="100" r="8" fill="#d97706"/>
        <line x1="84" y1="54" x2="156" y2="54" stroke="#b45309" stroke-width="3"/>
        <line x1="84" y1="68" x2="156" y2="68" stroke="#b45309" stroke-width="3"/>
        <line x1="84" y1="82" x2="136" y2="82" stroke="#b45309" stroke-width="3"/>
      `;
    case "lv2_l5_w3":
      return `
        ${backdrop(soft)}
        <rect x="68" y="34" width="16" height="62" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <rect x="68" y="64" width="16" height="32" rx="8" fill="#38bdf8"/>
        <rect x="98" y="34" width="16" height="62" rx="8" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
        <rect x="98" y="56" width="16" height="40" rx="8" fill="#fb7185"/>
        <circle cx="158" cy="56" r="22" fill="#e0f2fe" stroke="#334155" stroke-width="4"/>
        <line x1="174" y1="72" x2="192" y2="92" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
      `;
    case "lv2_l5_w4":
      return `
        ${backdrop(soft)}
        <rect x="64" y="24" width="104" height="84" rx="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.5"/>
        <rect x="168" y="34" width="12" height="16" rx="2" fill="#facc15"/>
        <rect x="168" y="56" width="12" height="16" rx="2" fill="#ef4444"/>
        <rect x="168" y="78" width="12" height="16" rx="2" fill="#22c55e"/>
        <text x="116" y="74" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#ffffff">A-Z</text>
      `;
    case "lv2_l5_w5":
      return `
        ${backdrop(soft)}
        <rect x="66" y="24" width="96" height="84" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <line x1="82" y1="46" x2="132" y2="46" stroke="#94a3b8" stroke-width="3"/>
        <polyline points="136,42 142,48 152,36" fill="none" stroke="#22c55e" stroke-width="3"/>
        <line x1="82" y1="68" x2="132" y2="68" stroke="#94a3b8" stroke-width="3"/>
        <polyline points="136,64 142,70 152,58" fill="none" stroke="#22c55e" stroke-width="3"/>
        <path d="M164 42 L182 32 L190 42 L172 52 Z" fill="#facc15"/>
      `;
    case "lv2_l5_w6":
      return `
        ${backdrop(soft)}
        <rect x="70" y="24" width="100" height="84" rx="8" fill="#fde047" stroke="#ca8a04" stroke-width="2.4"/>
        <circle cx="70" cy="40" r="5" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
        <circle cx="70" cy="58" r="5" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
        <circle cx="70" cy="76" r="5" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
        <circle cx="70" cy="94" r="5" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
        <rect x="92" y="38" width="60" height="18" rx="4" fill="#ffffff"/>
      `;
    case "lv2_l5_w7":
      return `
        ${backdrop(soft)}
        <rect x="48" y="26" width="144" height="54" rx="4" fill="#14532d" stroke="#92400e" stroke-width="4"/>
        <rect x="64" y="84" width="38" height="22" rx="4" fill="#d97706"/>
        <rect x="138" y="84" width="38" height="22" rx="4" fill="#d97706"/>
      `;
    case "lv2_l5_w8":
      return `
        ${backdrop(soft)}
        <rect x="52" y="34" width="136" height="70" rx="6" fill="#ffffff" stroke="${accent}" stroke-width="2.5"/>
        <rect x="68" y="72" width="16" height="20" fill="#60a5fa"/>
        <rect x="92" y="60" width="16" height="32" fill="#34d399"/>
        <rect x="116" y="48" width="16" height="44" fill="#fbbf24"/>
        <circle cx="158" cy="58" r="14" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
        ${sparkle(158, 34, 6, "#f59e0b")}
      `;

    // ================= LEVEL 2 · LESSON 6 =================
    case "lv2_l6_e1":
      return `
        ${backdrop(soft, "warm")}
        <rect x="46" y="32" width="76" height="68" rx="8" fill="#ffffff" stroke="${accent}" stroke-width="2.2"/>
        <rect x="46" y="32" width="76" height="18" rx="6" fill="${accent}"/>
        <circle cx="164" cy="64" r="28" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <polygon points="148,66 184,56 168,72" fill="#ef4444"/>
        ${qBadge(190, 30, accent)}
      `;
    case "lv2_l6_e2":
      return `
        ${backdrop(soft)}
        <rect x="0" y="82" width="240" height="50" fill="#38bdf8"/>
        <path d="M40 82 Q88 34 136 82 Q184 34 232 82" fill="none" stroke="#f43f5e" stroke-width="4"/>
        <line x1="88" y1="50" x2="88" y2="82" stroke="#ffffff" stroke-width="3"/>
        <line x1="184" y1="50" x2="184" y2="82" stroke="#ffffff" stroke-width="3"/>
        <rect x="52" y="88" width="38" height="24" rx="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
      `;
    case "lv2_l6_e3":
      return `
        ${backdrop(soft)}
        <rect x="64" y="42" width="112" height="58" rx="10" fill="#334155"/>
        <circle cx="120" cy="70" r="20" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
        <circle cx="120" cy="70" r="8" fill="#0f172a"/>
        <rect x="86" y="34" width="22" height="10" rx="3" fill="#ec4899"/>
        ${sparkle(164, 34, 8, "#facc15")}
      `;
    case "lv2_l6_e4":
      return `
        ${backdrop(soft, "night")}
        <polygon points="56,96 96,42 136,96" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <polygon points="84,96 96,68 108,96" fill="#14532d"/>
        <path d="M164 96 C154 80 162 64 174 54 C172 68 184 72 182 88 Z" fill="#f97316"/>
        ${qBadge(192, 32, accent)}
      `;
    case "lv2_l6_w1":
      return `
        ${backdrop(soft)}
        <rect x="40" y="34" width="160" height="68" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <rect x="52" y="46" width="36" height="44" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="96" y="46" width="42" height="44" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="146" y="46" width="42" height="44" rx="6" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
        <path d="M116 22 L164 22" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        <polygon points="158,15 172,22 158,29" fill="${accent}"/>
      `;
    case "lv2_l6_w2":
      return `
        ${backdrop(soft, "warm")}
        <rect x="0" y="88" width="240" height="44" fill="#fde68a"/>
        <line x1="120" y1="48" x2="120" y2="96" stroke="#78350f" stroke-width="4"/>
        <path d="M72 52 A50 38 0 0 1 168 52 Z" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
        <path d="M96 52 A24 38 0 0 1 144 52 Z" fill="#fde047"/>
      `;
    case "lv2_l6_w3":
      return `
        ${backdrop(soft)}
        ${globe(104, 66, 34)}
        <path d="M126 38 Q162 24 186 44" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="5 4"/>
        <polygon points="174,36 196,46 178,52" fill="${accent}"/>
      `;
    case "lv2_l6_w4":
      return `
        ${backdrop(soft)}
        <rect x="56" y="70" width="94" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <rect x="158" y="34" width="22" height="68" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
        <polygon points="62,38 118,28 98,48" fill="#3b82f6"/>
      `;
    case "lv2_l6_w5":
      return `
        ${backdrop(soft)}
        <rect x="108" y="20" width="24" height="18" rx="4" fill="none" stroke="#334155" stroke-width="4"/>
        <rect x="82" y="38" width="76" height="60" rx="12" fill="${accent}" stroke="#831843" stroke-width="2.2"/>
        <line x1="104" y1="42" x2="104" y2="94" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
        <line x1="136" y1="42" x2="136" y2="94" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
        <circle cx="96" cy="102" r="5" fill="#1e293b"/>
        <circle cx="144" cy="102" r="5" fill="#1e293b"/>
      `;
    case "lv2_l6_w6":
      return `
        ${backdrop(soft)}
        <rect x="74" y="38" width="32" height="10" rx="4" fill="#334155"/>
        <rect x="56" y="46" width="128" height="60" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <circle cx="120" cy="76" r="22" fill="#bae6fd" stroke="#ffffff" stroke-width="4"/>
        <circle cx="120" cy="76" r="10" fill="#0f172a"/>
        <circle cx="164" cy="58" r="5" fill="#fde047"/>
      `;
    case "lv2_l6_w7":
      return `
        ${backdrop(soft, "warm")}
        <rect x="0" y="64" width="240" height="32" fill="#38bdf8"/>
        <path d="M0 92 Q80 80 160 92 T240 88 L240 132 L0 132 Z" fill="#fde68a"/>
        <path d="M108 106 Q120 92 132 106 Z" fill="#fb7185"/>
      `;
    case "lv2_l6_w8":
      return `
        ${backdrop(soft, "warm")}
        <rect x="46" y="28" width="148" height="76" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <line x1="120" y1="36" x2="120" y2="96" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="56" y="38" width="54" height="56" rx="4" fill="#bae6fd"/>
        <polygon points="56,94 82,62 110,94" fill="#34d399"/>
        <rect x="164" y="36" width="20" height="22" rx="2" fill="#fda4af" stroke="#e11d48" stroke-width="1.5"/>
        <line x1="132" y1="74" x2="180" y2="74" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="132" y1="86" x2="174" y2="86" stroke="#cbd5e1" stroke-width="3"/>
      `;

    default:
      return `
        ${backdrop(soft)}
        ${sparkle(82, 46, 10, accent)}
        ${starShape(120, 68, 22, "#fde047")}
        ${sparkle(158, 46, 10, accent)}
      `;
  }
}

function renderEmojiSceneBody(emoji, palette) {
  const { accent, soft } = palette;
  return `
    ${backdrop(soft)}
    <circle cx="120" cy="66" r="38" fill="#ffffff" stroke="${accent}" stroke-width="2.4" stroke-opacity="0.32"/>
    <circle cx="120" cy="66" r="31" fill="${soft}" opacity="0.65"/>
    <text x="120" y="71" text-anchor="middle" dominant-baseline="middle" font-size="40">${esc(emoji)}</text>
  `;
}

export function renderSceneSvg(item, lesson, options = {}) {
  const palette = getPalette(lesson);
  const key = (item && item.sceneKey) || "";
  const labelText = (item && (item.sceneHint || item.ko)) || "학습 장면 일러스트";
  const compactClass = options.compact ? " is-compact" : "";
  const body =
    !key && item && item.emoji
      ? renderEmojiSceneBody(item.emoji, palette)
      : renderSceneBody(key, palette);

  return `<svg class="scene-svg${compactClass}" viewBox="0 0 240 132" role="img" aria-label="${esc(
    labelText
  )}">${body}</svg>`;
}
