// 공유 시각 효과 엔진 (컨페티 폭죽 · 떠다니는 칭찬/콤보 팝업 · 정답 바운스 / 오답 흔들림)
// zero-dependency · prefers-reduced-motion 존중 · pointer-events: none 안전 보장

const FX_PALETTES = {
  hanja: ["#4338ca", "#6366f1", "#f59e0b", "#dc2626", "#fbbf24"],
  economy: ["#059669", "#10b981", "#f59e0b", "#0d9488", "#fde047"],
  korean: ["#be185d", "#ec4899", "#8b5cf6", "#f59e0b", "#38bdf8"],
  social: ["#d97706", "#f59e0b", "#0284c7", "#16a34a", "#fb7185"],
  science: ["#0f766e", "#14b8a6", "#38bdf8", "#a855f7", "#facc15"],
  english: ["#2563eb", "#0ea5e9", "#f59e0b", "#10b981", "#ec4899"],
  coding: ["#0284c7", "#06b6d4", "#38bdf8", "#4338ca", "#fbbf24"],
  default: ["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4"]
};

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function drawFourPointStar(ctx, x, y, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function celebrateBurst({ intensity = "medium", palette = null, origin = null } = {}) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (prefersReducedMotion()) return;

  const colors =
    Array.isArray(palette) && palette.length > 0
      ? palette
      : FX_PALETTES[palette] || FX_PALETTES.default;

  const count = intensity === "big" ? 75 : intensity === "small" ? 22 : 42;
  const maxDuration = intensity === "big" ? 2200 : intensity === "small" ? 1150 : 1600;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const canvas = document.createElement("canvas");
  canvas.className = "study-fx-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  canvas.style.width = `${vw}px`;
  canvas.style.height = `${vh}px`;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const ox = origin && Number.isFinite(origin.x) ? origin.x : vw * 0.5;
  const oy = origin && Number.isFinite(origin.y) ? origin.y : vh * 0.36;

  const particles = Array.from({ length: count }, (_, idx) => {
    const spread = intensity === "big" ? Math.PI * 1.1 : Math.PI * 0.92;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
    const speedBase = intensity === "big" ? 6.5 : intensity === "small" ? 4.2 : 5.4;
    const speed = speedBase + Math.random() * (speedBase * 0.95);
    const shapeRoll = idx % 3;
    return {
      x: ox + (Math.random() - 0.5) * (intensity === "big" ? 80 : 32),
      y: oy + (Math.random() - 0.5) * 18,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (intensity === "big" ? 2.2 : 1.0),
      gravity: 0.22 + Math.random() * 0.08,
      drag: 0.985,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.26,
      size: intensity === "big" ? 6 + Math.random() * 5 : 5 + Math.random() * 4,
      color: colors[idx % colors.length],
      shape: shapeRoll === 0 ? "ribbon" : shapeRoll === 1 ? "star" : "circle"
    };
  });

  const startTime = performance.now();
  let rafId = 0;

  const tick = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / maxDuration);
    ctx.clearRect(0, 0, vw, vh);

    const alpha = progress > 0.65 ? Math.max(0, 1 - (progress - 0.65) / 0.35) : 1;
    ctx.globalAlpha = alpha;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === "ribbon") {
        ctx.fillRect(-p.size, -p.size * 0.42, p.size * 2, p.size * 0.84);
      } else if (p.shape === "star") {
        drawFourPointStar(ctx, 0, 0, p.size * 0.95, p.size * 0.36);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (elapsed < maxDuration) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      window.cancelAnimationFrame(rafId);
      canvas.remove();
    }
  };

  rafId = window.requestAnimationFrame(tick);
}

export function showFloatingPraise({ text, tone = "correct", anchorEl = null } = {}) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (!text) return;

  const pill = document.createElement("div");
  pill.className = `study-fx-float-pill is-${tone}`;
  pill.textContent = text;
  pill.setAttribute("aria-hidden", "true");

  let x = window.innerWidth * 0.5;
  let y = Math.min(window.innerHeight * 0.32, 220);

  if (anchorEl && typeof anchorEl.getBoundingClientRect === "function") {
    const rect = anchorEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      x = Math.min(window.innerWidth - 76, Math.max(76, rect.left + rect.width / 2));
      y = Math.min(window.innerHeight - 60, Math.max(54, rect.top + 4));
    }
  }

  pill.style.left = `${Math.round(x)}px`;
  pill.style.top = `${Math.round(y)}px`;
  document.body.appendChild(pill);

  window.setTimeout(() => {
    pill.remove();
  }, prefersReducedMotion() ? 650 : 1050);
}

export function pulseElement(el, kind = "correct") {
  if (!el || typeof window === "undefined") return;
  if (prefersReducedMotion()) return;

  const cls = kind === "wrong" ? "fx-shake-wrong" : "fx-pop-correct";
  el.classList.remove("fx-pop-correct", "fx-shake-wrong");
  // Force reflow so rapid consecutive triggers replay cleanly
  void el.offsetWidth;
  el.classList.add(cls);

  const cleanup = () => {
    el.classList.remove(cls);
  };
  el.addEventListener("animationend", cleanup, { once: true });
  window.setTimeout(cleanup, 520);
}

export function getElementCenterOrigin(el) {
  if (!el || typeof el.getBoundingClientRect !== "function") return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}
