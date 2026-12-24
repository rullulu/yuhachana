// 사회·과학 핵심 도식 모바일 확대/가로 스크롤 + 전체화면 라이트박스(확대·90도 가로 회전) 뷰어

const WIDE_PREF_KEY = "yuhachana_diagram_wide_v1";

function loadWidePref() {
  try {
    return window.localStorage.getItem(WIDE_PREF_KEY) === "1";
  } catch {
    return false;
  }
}

function saveWidePref(isWide) {
  try {
    window.localStorage.setItem(WIDE_PREF_KEY, isWide ? "1" : "0");
  } catch {
    // ignore storage failures
  }
}

function suffixSvgIds(svgMarkup, suffix = "-lb") {
  if (!svgMarkup) return "";
  const ids = [];
  let updated = svgMarkup.replace(/\bid="([^"]+)"/g, (_, id) => {
    ids.push(id);
    return `id="${id}${suffix}"`;
  });
  ids.forEach((id) => {
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    updated = updated.replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${id}${suffix})`);
    updated = updated.replace(new RegExp(`href="#${escaped}"`, "g"), `href="#${id}${suffix}"`);
  });
  return updated;
}

function parseSvgViewBox(svgEl) {
  if (!svgEl) return { w: 640, h: 270 };
  const vb = svgEl.getAttribute("viewBox");
  if (vb) {
    const parts = vb
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return { w: parts[2], h: parts[3] };
    }
  }
  return { w: 640, h: 270 };
}

let lightboxState = null;

function ensureLightbox() {
  if (lightboxState) return lightboxState;

  const backdrop = document.createElement("div");
  backdrop.id = "diagram-lightbox-modal";
  backdrop.className = "diagram-lightbox-backdrop";
  backdrop.hidden = true;
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-labelledby", "diagram-lightbox-title");

  backdrop.innerHTML = `
    <div class="diagram-lightbox-panel">
      <div class="diagram-lightbox-head">
        <h3 id="diagram-lightbox-title" class="diagram-lightbox-title">핵심 도식 크게 보기</h3>
        <button type="button" id="btn-diagram-close" class="diagram-lightbox-close" aria-label="닫기">✕ 닫기</button>
      </div>
      <div class="diagram-lightbox-controls" role="toolbar" aria-label="도식 확대 및 회전 도구">
        <div class="diagram-zoom-group">
          <button type="button" class="diagram-ctrl-btn" data-zoom="fit">맞춤</button>
          <button type="button" class="diagram-ctrl-btn" data-zoom="1.5">1.5배</button>
          <button type="button" class="diagram-ctrl-btn" data-zoom="2">2배</button>
        </div>
        <button type="button" id="btn-diagram-rotate" class="diagram-ctrl-btn is-rotate">↻ 가로로 크게</button>
      </div>
      <div id="diagram-lightbox-stage" class="diagram-lightbox-stage">
        <div id="diagram-lightbox-canvas" class="diagram-lightbox-canvas"></div>
      </div>
      <p id="diagram-lightbox-caption" class="diagram-lightbox-caption"></p>
    </div>
  `;

  document.body.append(backdrop);

  const titleEl = backdrop.querySelector("#diagram-lightbox-title");
  const stageEl = backdrop.querySelector("#diagram-lightbox-stage");
  const canvasEl = backdrop.querySelector("#diagram-lightbox-canvas");
  const captionEl = backdrop.querySelector("#diagram-lightbox-caption");
  const closeBtn = backdrop.querySelector("#btn-diagram-close");
  const rotateBtn = backdrop.querySelector("#btn-diagram-rotate");
  const zoomBtns = Array.from(backdrop.querySelectorAll("[data-zoom]"));

  const state = {
    backdrop,
    titleEl,
    stageEl,
    canvasEl,
    captionEl,
    rotateBtn,
    zoomBtns,
    open: false,
    zoomMode: "fit",
    rotated: false,
    vb: { w: 640, h: 270 },
    svgEl: null,
    prevOverflow: ""
  };

  function applyLayout() {
    if (!state.open || !state.svgEl) return;

    const stageW = Math.max(240, state.stageEl.clientWidth - 20);
    const stageH = Math.max(200, state.stageEl.clientHeight - 20);
    const { w: vbW, h: vbH } = state.vb;

    const zoomMult = state.zoomMode === "2" ? 2 : state.zoomMode === "1.5" ? 1.5 : 1;

    if (state.rotated) {
      const baseScale = Math.min(stageW / vbH, stageH / vbW);
      const scale = baseScale * (state.zoomMode === "2" ? 1.85 : state.zoomMode === "1.5" ? 1.4 : 1);
      const svgW = Math.round(vbW * scale);
      const svgH = Math.round(vbH * scale);

      state.canvasEl.classList.add("is-rotated");
      state.canvasEl.style.width = `${svgH}px`;
      state.canvasEl.style.height = `${svgW}px`;
      state.svgEl.style.width = `${svgW}px`;
      state.svgEl.style.height = `${svgH}px`;
    } else {
      let targetW;
      if (state.zoomMode === "fit") {
        const fitScale = Math.min(stageW / vbW, stageH / vbH);
        targetW = Math.round(vbW * Math.min(fitScale, 1.5));
      } else {
        targetW = Math.round(Math.max(stageW * zoomMult, vbW * (zoomMult * 0.72)));
      }
      const targetH = Math.round((targetW * vbH) / vbW);

      state.canvasEl.classList.remove("is-rotated");
      state.canvasEl.style.width = `${targetW}px`;
      state.canvasEl.style.height = `${targetH}px`;
      state.svgEl.style.width = `${targetW}px`;
      state.svgEl.style.height = `${targetH}px`;
    }

    state.zoomBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.zoom === state.zoomMode);
    });
    state.rotateBtn.classList.toggle("is-active", state.rotated);
    state.rotateBtn.textContent = state.rotated ? "↺ 세로 원래대로" : "↻ 가로로 크게";
  }

  function close() {
    if (!state.open) return;
    state.open = false;
    state.backdrop.hidden = true;
    document.body.style.overflow = state.prevOverflow;
  }

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  zoomBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.zoomMode = btn.dataset.zoom;
      applyLayout();
    });
  });

  rotateBtn.addEventListener("click", () => {
    state.rotated = !state.rotated;
    if (state.rotated) {
      state.zoomMode = "fit";
    }
    applyLayout();
    state.stageEl.scrollTo({ top: 0, left: 0 });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.open) {
      close();
    }
  });

  window.addEventListener("resize", () => {
    if (state.open) applyLayout();
  });

  state.applyLayout = applyLayout;
  state.close = close;
  lightboxState = state;
  return state;
}

export function openDiagramLightbox({ title, svgMarkup, caption }) {
  const lb = ensureLightbox();
  lb.titleEl.textContent = title || "핵심 도식 크게 보기";
  lb.captionEl.textContent = caption || "";
  lb.canvasEl.innerHTML = suffixSvgIds(svgMarkup, "-lb");
  lb.svgEl = lb.canvasEl.querySelector("svg");
  lb.vb = parseSvgViewBox(lb.svgEl);

  const isNarrowMobile = window.innerWidth <= 640;
  lb.rotated = false;
  // On mobile phones, open directly at 1.5x readable scale (or users can tap ↻ 가로로 크게 for full rotated fit)
  lb.zoomMode = isNarrowMobile ? "1.5" : "fit";

  lb.prevOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  lb.backdrop.hidden = false;
  lb.open = true;

  window.requestAnimationFrame(() => {
    lb.applyLayout();
    lb.stageEl.scrollTo({ top: 0, left: 0 });
  });
}

export function buildInteractiveDiagramCard({ kicker, title, svgMarkup, caption }) {
  const diagCard = document.createElement("section");
  diagCard.className = "social-diagram-card";

  let wideScrollMode = loadWidePref();

  const diagHead = document.createElement("div");
  diagHead.className = "social-section-head has-diagram-actions";

  const titleWrap = document.createElement("div");
  titleWrap.innerHTML = `
    <span class="social-step-kicker">${kicker}</span>
    <h3 class="social-section-title">${title}</h3>
  `;

  const actions = document.createElement("div");
  actions.className = "diagram-toolbar-actions";

  const scrollToggleBtn = document.createElement("button");
  scrollToggleBtn.type = "button";
  scrollToggleBtn.className = "diagram-tool-btn is-scroll-toggle";

  const fullscreenBtn = document.createElement("button");
  fullscreenBtn.type = "button";
  fullscreenBtn.className = "diagram-tool-btn is-fullscreen";
  fullscreenBtn.textContent = "🔍 크게 보기";

  actions.append(scrollToggleBtn, fullscreenBtn);
  diagHead.append(titleWrap, actions);

  const diagBody = document.createElement("div");
  diagBody.className = "social-diagram-frame is-interactive";
  diagBody.setAttribute("role", "button");
  diagBody.setAttribute("tabindex", "0");
  diagBody.setAttribute("aria-label", `${title} 크게 보기`);
  diagBody.innerHTML = svgMarkup;

  const swipeHint = document.createElement("div");
  swipeHint.className = "diagram-swipe-hint";
  swipeHint.textContent = "↔️ 손가락으로 좌우로 밀어서 크게 볼 수 있어요 · 도식을 누르면 전체화면!";

  const diagCaption = document.createElement("p");
  diagCaption.className = "social-diagram-caption";
  diagCaption.textContent = caption;

  const syncInlineMode = () => {
    diagBody.classList.toggle("is-wide-scroll", wideScrollMode);
    scrollToggleBtn.classList.toggle("is-active", wideScrollMode);
    scrollToggleBtn.textContent = wideScrollMode ? "🖼️ 한눈에 보기" : "↔️ 크게(스크롤)";
    swipeHint.hidden = !wideScrollMode;
  };
  syncInlineMode();

  scrollToggleBtn.addEventListener("click", () => {
    wideScrollMode = !wideScrollMode;
    saveWidePref(wideScrollMode);
    syncInlineMode();
  });

  const openModal = () => {
    openDiagramLightbox({ title, svgMarkup, caption });
  };

  fullscreenBtn.addEventListener("click", openModal);

  // Distinguish intentional tap from horizontal scroll swipe
  let downX = 0;
  let downY = 0;
  diagBody.addEventListener("pointerdown", (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });
  diagBody.addEventListener("click", (e) => {
    const dx = Math.abs(e.clientX - downX);
    const dy = Math.abs(e.clientY - downY);
    if (dx > 10 || dy > 10) return;
    openModal();
  });
  diagBody.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal();
    }
  });

  diagCard.append(diagHead, diagBody, swipeHint, diagCaption);
  return diagCard;
}
