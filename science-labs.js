// 초등학교 5학년 과학 1·2학기 12개 단원 전용 인터랙티브 미니 가상 실험실
// 각 실험실은 2~3개의 관찰·조작 미션을 완료하면 자동으로 STEP 2(가상 실험실)를 완료 처리합니다.

import { renderChanaScienceLab, resetChanaScienceLabSession } from "./chana-science-labs.js?v=72";
import { SCIENCE_EXTRA_LAB_CONFIGS } from "./science-lv2-extra.js?v=72";

const labSessions = new Map();

export function resetScienceLabSession(lessonId) {
  if (typeof lessonId === "string" && lessonId.startsWith("csci")) {
    resetChanaScienceLabSession(lessonId);
    return;
  }
  labSessions.delete(lessonId);
}

function getLabState(lessonId, factory) {
  if (!labSessions.has(lessonId)) {
    labSessions.set(lessonId, factory());
  }
  return labSessions.get(lessonId);
}

function renderMissionChecklist(missions) {
  const ul = document.createElement("ul");
  ul.className = "sci-mission-list";
  missions.forEach((m) => {
    const li = document.createElement("li");
    li.className = `sci-mission-item${m.done ? " is-done" : ""}`;
    li.textContent = `${m.done ? "✅" : "⬜"} ${m.label}`;
    ul.append(li);
  });
  return ul;
}

export function renderScienceLab({ container, lesson, stepState, onCompleteStep, onGoNextStep }) {
  if (!container || !lesson) return;
  if (typeof lesson.id === "string" && lesson.id.startsWith("csci")) {
    renderChanaScienceLab({ container, lesson, stepState, onCompleteStep, onGoNextStep });
    return;
  }
  container.innerHTML = "";

  const shell = document.createElement("div");
  shell.className = "social-step-shell";

  const rerender = () => {
    renderScienceLab({ container, lesson, stepState, onCompleteStep, onGoNextStep });
  };

  const finishIfAllDone = (missions) => {
    const allDone = missions.every((m) => m.done);
    if (allDone && !stepState.listDone) {
      onCompleteStep(lesson);
      return true;
    }
    return false;
  };

  const labCard = document.createElement("section");
  labCard.className = "sci-lab-card";

  // Build unit-specific virtual lab
  let meta = { title: "", subtitle: "", missions: [] };
  const bodyEl = document.createElement("div");
  bodyEl.className = "sci-lab-body";

  switch (lesson.id) {
    // -----------------------------------------------------------------------
    // 1학기 1단원: 효모 발효 변인 통제 실험실
    // -----------------------------------------------------------------------
    case "sci1-lesson-1": {
      const s = getLabState(lesson.id, () => ({
        tempDiff: true,
        sugarSame: false,
        yeastSame: false,
        ran: false,
        fairTested: false,
        unfairTested: false,
        lastMsg: "실험 조건을 설정하고 [실험 실행]을 눌러 보세요!"
      }));
      meta = {
        title: "🍞 효모 발효 변인 통제 실험실",
        subtitle: "가설: '따뜻한 물에서 효모가 더 잘 발효할 것이다' — 공정한 실험이 되도록 조건을 맞춰 보세요!",
        missions: [
          { label: "다르게 할 조건(물 온도)만 다르게, 설탕·효모 양은 같게 설정해 공정한 실험 성공하기", done: s.fairTested },
          { label: "실험 결과를 확인해 변인 통제의 원리 이해하기", done: s.ran && s.fairTested }
        ]
      };

      const isFair = s.tempDiff && s.sugarSame && s.yeastSame;
      const warmHeight = s.ran ? (isFair ? 84 : 62) : 20;
      const coldHeight = s.ran ? (isFair ? 28 : (s.sugarSame ? 34 : 58)) : 20;

      bodyEl.innerHTML = `
        <div class="sci-controls-grid">
          <div class="sci-control-box">
            <span class="sci-control-label">🌡️ 물의 온도 (비교할 조건)</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.tempDiff ? " is-active" : ""}" data-act="temp-diff">따뜻한 물 vs 차가운 물 (다르게)</button>
              <button type="button" class="sci-opt-btn${!s.tempDiff ? " is-active" : ""}" data-act="temp-same">둘 다 미지근한 물 (같게)</button>
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🧂 설탕의 양</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.sugarSame ? " is-active" : ""}" data-act="sugar-same">둘 다 1숟가락 (같게)</button>
              <button type="button" class="sci-opt-btn${!s.sugarSame ? " is-active" : ""}" data-act="sugar-diff">1숟가락 vs 3숟가락 (다르게)</button>
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🍞 효모의 양</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.yeastSame ? " is-active" : ""}" data-act="yeast-same">둘 다 1숟가락 (같게)</button>
              <button type="button" class="sci-opt-btn${!s.yeastSame ? " is-active" : ""}" data-act="yeast-diff">1숟가락 vs 2숟가락 (다르게)</button>
            </div>
          </div>
        </div>
        <div class="sci-visual-stage is-tubes">
          <div class="sci-tube-col">
            <div class="sci-tube"><div class="sci-foam is-warm" style="height:${warmHeight}%"></div></div>
            <strong>시험관 A (${s.tempDiff ? "따뜻한 물 40℃" : "미지근한 물 25℃"})</strong>
            <span>거품 높이: ${s.ran ? `${warmHeight}mm` : "실험 전"}</span>
          </div>
          <div class="sci-tube-col">
            <div class="sci-tube"><div class="sci-foam is-cold" style="height:${coldHeight}%"></div></div>
            <strong>시험관 B (${s.tempDiff ? "차가운 물 10℃" : "미지근한 물 25℃"})</strong>
            <span>거품 높이: ${s.ran ? `${coldHeight}mm` : "실험 전"}</span>
          </div>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-lab-run" class="social-primary-btn">🔬 실험 실행하기</button>
        </div>
        <p class="social-inline-feedback ${s.ran && isFair ? "is-ok" : "is-err"}">${s.lastMsg}</p>
      `;

      bodyEl.querySelectorAll("[data-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.act;
          if (act === "temp-diff") s.tempDiff = true;
          if (act === "temp-same") s.tempDiff = false;
          if (act === "sugar-same") s.sugarSame = true;
          if (act === "sugar-diff") s.sugarSame = false;
          if (act === "yeast-same") s.yeastSame = true;
          if (act === "yeast-diff") s.yeastSame = false;
          s.ran = false;
          rerender();
        });
      });

      bodyEl.querySelector("#btn-lab-run").addEventListener("click", () => {
        s.ran = true;
        if (isFair) {
          s.fairTested = true;
          s.lastMsg = "🎉 완벽한 변인 통제! 물 온도만 다르게 했더니 따뜻한 물(84mm)에서 거품이 훨씬 높이 부풀었어요!";
        } else if (!s.tempDiff) {
          s.lastMsg = "⚠️ 물의 온도를 비교하는 실험인데 온도를 같게 두었어요! 물의 온도만 '다르게' 설정해 보세요.";
        } else {
          s.unfairTested = true;
          s.lastMsg = "⚠️ 공정하지 않은 실험이에요! 온도 외에 설탕·효모 양도 달라지면 온도 때문인지 알 수 없어요. 둘 다 '같게' 맞춰 보세요!";
        }
        meta.missions[0].done = s.fairTested;
        meta.missions[1].done = s.ran && s.fairTested;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 1학기 2단원: 열의 전도 속도 비교 실험실
    // -----------------------------------------------------------------------
    case "sci1-lesson-2": {
      const s = getLabState(lesson.id, () => ({
        material: "copper",
        heated: new Set(),
        fastestPicked: false,
        msg: "막대 재질을 고르고 [🔥 가열하기]를 눌러 열변색 붙임딱지 색 변화 속도를 비교해 보세요!"
      }));
      const mats = {
        copper: { name: "구리 (금속)", speed: "매우 빠름 (8초)", pct: 95, color: "#ef4444", note: "금속은 열을 아주 빠르게 전도해요!" },
        glass: { name: "유리", speed: "보통 (24초)", pct: 55, color: "#f59e0b", note: "유리는 금속보다 열이 천천히 이동해요." },
        wood: { name: "나무", speed: "매우 느림 (50초+)", pct: 22, color: "#3b82f6", note: "나무는 열을 거의 전달하지 않아 냄비 손잡이에 써요!" }
      };
      const cur = mats[s.material];
      const isCurHeated = s.heated.has(s.material);

      meta = {
        title: "🔥 열의 전도 속도 비교 실험실",
        subtitle: "구리·유리·나무 막대에 열변색 붙임딱지를 붙이고 가열했을 때 열이 이동하는 속도를 비교해 보세요.",
        missions: [
          { label: "구리(금속) 막대 가열해 열 이동 관찰하기", done: s.heated.has("copper") },
          { label: "나무 막대 가열해 금속과 비교하기", done: s.heated.has("wood") },
          { label: "가장 열을 빨리 전도하는 물질 맞히기", done: s.fastestPicked }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-btn-row is-center">
          ${Object.entries(mats)
            .map(
              ([k, v]) =>
                `<button type="button" class="sci-opt-btn${s.material === k ? " is-active" : ""}" data-mat="${k}">${v.name}</button>`
            )
            .join("")}
        </div>
        <div class="sci-visual-stage">
          <div class="sci-rod-wrap">
            <span class="sci-flame">${isCurHeated ? "🔥🔥" : "🕯️"}</span>
            <div class="sci-rod-bar">
              <div class="sci-rod-fill" style="width:${isCurHeated ? cur.pct : 8}%; background:${isCurHeated ? cur.color : "#94a3b8"}"></div>
            </div>
          </div>
          <p class="sci-readout">선택한 막대: <strong>${cur.name}</strong> · 열변색 도달: <strong>${isCurHeated ? cur.speed : "가열 전"}</strong></p>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-heat-rod" class="social-primary-btn">🔥 ${cur.name} 가열하기</button>
        </div>
        <div class="sci-check-strip">
          <span>💡 퀴즈: 열을 가장 빠르게 전도하는 물질은?</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-mini-choice${s.fastestPicked ? " is-correct" : ""}" data-pick="copper">구리(금속)</button>
            <button type="button" class="sci-mini-choice" data-pick="glass">유리</button>
            <button type="button" class="sci-mini-choice" data-pick="wood">나무</button>
          </div>
        </div>
        <p class="social-inline-feedback ${isCurHeated || s.fastestPicked ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-mat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.material = btn.dataset.mat;
          rerender();
        });
      });
      bodyEl.querySelector("#btn-heat-rod").addEventListener("click", () => {
        s.heated.add(s.material);
        s.msg = `✓ ${cur.name} 가열 결과(${cur.speed}): ${cur.note}`;
        meta.missions[0].done = s.heated.has("copper");
        meta.missions[1].done = s.heated.has("wood");
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      bodyEl.querySelectorAll("[data-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.pick === "copper") {
            s.fastestPicked = true;
            s.msg = "🎉 정답! 구리·철 같은 금속이 열을 가장 빠르게 전도해요!";
          } else {
            s.msg = "💡 다시 관찰해 보세요! 구리(금속)와 나무를 가열해 비교하면 금방 알 수 있어요.";
          }
          meta.missions[2].done = s.fastestPicked;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 1학기 3단원: 태양계 8행성 순서 배치 실험실
    // -----------------------------------------------------------------------
    case "sci1-lesson-3": {
      const PLANETS = [
        { id: "수성", color: "#94a3b8", size: 16, fact: "태양에 가장 가깝고 가장 작아요." },
        { id: "금성", color: "#fbbf24", size: 22, fact: "두꺼운 대기 때문에 매우 뜨겁고 밝아요." },
        { id: "지구", color: "#38bdf8", size: 24, fact: "물과 공기가 있어 생명이 살아요." },
        { id: "화성", color: "#f87171", size: 19, fact: "붉은 토양이 덮여 붉게 보여요." },
        { id: "목성", color: "#fb923c", size: 42, fact: "태양계에서 가장 큰 행성이에요!" },
        { id: "토성", color: "#eab308", size: 36, fact: "아름다운 얼음·암석 고리가 뚜렷해요!" },
        { id: "천왕성", color: "#67e8f9", size: 28, fact: "옆으로 누워 자전하는 청록색 행성이에요." },
        { id: "해왕성", color: "#3b82f6", size: 28, fact: "태양에서 가장 멀고 강한 바람이 불어요." }
      ];
      const s = getLabState(lesson.id, () => ({
        placed: [],
        pool: ["토성", "수성", "지구", "목성", "화성", "해왕성", "금성", "천왕성"],
        completedOrder: false,
        inspectedPlanet: null,
        msg: "태양에서 가까운 순서대로(수·금·지·화·목·토·천·해) 행성을 차례대로 눌러 배치해 보세요!"
      }));

      meta = {
        title: "🪐 태양계 8행성 배열 & 특징 탐사",
        subtitle: "태양에서 가까운 순서대로 8개 행성을 정확히 배치하고 행성 특징을 확인해 보세요.",
        missions: [
          { label: "태양에서 가까운 순으로 8행성 순서 완성하기 (수→금→지→화→목→토→천→해)", done: s.completedOrder },
          { label: "행성을 눌러 크기·특징 탐사하기 (예: 목성·토성)", done: Boolean(s.inspectedPlanet) }
        ]
      };

      const slotsHtml = PLANETS.map((p, idx) => {
        const chosen = s.placed[idx];
        const info = chosen ? PLANETS.find((x) => x.id === chosen) : null;
        return `
          <div class="sci-planet-slot${info ? " is-filled" : ""}" data-inspect="${info ? info.id : ""}">
            <span class="sci-slot-num">${idx + 1}</span>
            ${
              info
                ? `<span class="sci-planet-dot" style="width:${info.size}px;height:${info.size}px;background:${info.color}"></span><strong>${info.id}</strong>`
                : `<span class="sci-slot-placeholder">?</span>`
            }
          </div>`;
      }).join("");

      bodyEl.innerHTML = `
        <div class="sci-space-stage">
          <div class="sci-sun-badge">☀️ 태양</div>
          <div class="sci-planet-row">${slotsHtml}</div>
        </div>
        <div class="sci-btn-row is-center">
          ${s.pool
            .map((name) => {
              const used = s.placed.includes(name);
              return `<button type="button" class="sci-opt-btn${used ? " is-used" : ""}" data-planet="${name}" ${used ? "disabled" : ""}>🪐 ${name}</button>`;
            })
            .join("")}
        </div>
        ${
          s.inspectedPlanet
            ? `<div class="sci-fact-box">🔭 <strong>${s.inspectedPlanet.id}</strong> 탐사 메모: ${s.inspectedPlanet.fact}</div>`
            : `<p class="sci-hint-center">배치된 행성을 누르면 특징을 탐사할 수 있어요!</p>`
        }
        <p class="social-inline-feedback ${s.completedOrder ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-planet]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.planet;
          const nextIdx = s.placed.length;
          const expected = PLANETS[nextIdx];
          if (expected && expected.id === name) {
            s.placed.push(name);
            s.inspectedPlanet = expected;
            if (s.placed.length === PLANETS.length) {
              s.completedOrder = true;
              s.msg = "🎉 완벽해요! 수성→금성→지구→화성→목성→토성→천왕성→해왕성 8행성을 모두 정확히 배치했어요!";
            } else {
              s.msg = `✓ ${nextIdx + 1}번째 행성은 ${name}! (${expected.fact}) 다음 행성을 골라 보세요.`;
            }
          } else {
            s.msg = `💡 ${nextIdx + 1}번째 행성은 ${name}이 아니에요! 힌트: 수·금·지·화·목·토·천·해 순서로 떠올려 보세요!`;
          }
          meta.missions[0].done = s.completedOrder;
          meta.missions[1].done = Boolean(s.inspectedPlanet);
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });

      bodyEl.querySelectorAll("[data-inspect]").forEach((el) => {
        el.addEventListener("click", () => {
          const name = el.dataset.inspect;
          if (!name) return;
          const p = PLANETS.find((x) => x.id === name);
          if (p) {
            s.inspectedPlanet = p;
            meta.missions[1].done = true;
            if (finishIfAllDone(meta.missions)) return;
            rerender();
          }
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 1학기 4단원: 용해 무게 보존 & 진하기(방울토마토) 실험실
    // -----------------------------------------------------------------------
    case "sci1-lesson-4": {
      const s = getLabState(lesson.id, () => ({
        spoons: 0,
        temp: 20,
        dissolved: false,
        checkedWeight: false,
        floatedTomato: false,
        msg: "설탕 숟가락을 추가하고 [🥄 저어서 녹이기]를 눌러 무게 변화와 방울토마토 위치를 관찰해 보세요!"
      }));
      const sugarGrams = s.spoons * 10;
      const totalGrams = 100 + sugarGrams;
      const maxDissolve = s.temp === 60 ? 5 : 3;
      const dissolvedSpoons = s.dissolved ? Math.min(s.spoons, maxDissolve) : 0;
      const leftover = s.dissolved ? Math.max(0, s.spoons - maxDissolve) : s.spoons;
      const tomatoFloats = s.dissolved && dissolvedSpoons >= 3;

      meta = {
        title: "🧪 용해 무게 보존 & 방울토마토 진하기 실험실",
        subtitle: "물 100g에 설탕을 녹일 때 전자저울 무게와 방울토마토의 떠오름을 직접 확인해 보세요.",
        missions: [
          { label: "설탕을 녹여 용해 전·후 총 무게가 그대로인지 확인하기", done: s.checkedWeight },
          { label: "설탕을 3숟가락 이상 녹여 방울토마토 띄우기", done: s.floatedTomato }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-btn-row is-center">
          <button type="button" class="sci-opt-btn${s.temp === 20 ? " is-active" : ""}" data-temp="20">💧 차가운 물 (20℃)</button>
          <button type="button" class="sci-opt-btn${s.temp === 60 ? " is-active" : ""}" data-temp="60">♨️ 따뜻한 물 (60℃)</button>
          <button type="button" class="sci-opt-btn" id="btn-add-sugar" ${s.spoons >= 5 ? "disabled" : ""}>🧂 설탕 +1숟가락 (10g)</button>
          <button type="button" class="sci-opt-btn" id="btn-reset-sugar">🔄 비커 비우기</button>
        </div>
        <div class="sci-visual-stage is-beaker">
          <div class="sci-beaker">
            <div class="sci-liquid" style="background:rgba(56,189,248,${0.25 + dissolvedSpoons * 0.12})">
              <span class="sci-tomato ${tomatoFloats ? "is-floating" : "is-sunk"}">🍅</span>
              ${leftover > 0 ? `<div class="sci-sediment">🧂 바닥에 남은 설탕 ${leftover}숟가락</div>` : ""}
            </div>
          </div>
          <div class="sci-scale-box">
            <div class="sci-scale-screen">${totalGrams} g</div>
            <p class="sci-scale-detail">물 100g + 설탕 ${sugarGrams}g = <strong>${totalGrams}g</strong></p>
            <p class="sci-scale-detail">상태: <strong>${s.dissolved ? (leftover > 0 ? "일부 가라앉음(온도를 올려 보세요!)" : "모두 고르게 용해됨!") : "아직 젓기 전"}</strong></p>
            <p class="sci-scale-detail">방울토마토: <strong>${tomatoFloats ? "🎈 위로 떠올랐어요! (진한 용액)" : "⬇️ 바닥에 가라앉아 있어요"}</strong></p>
          </div>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-stir" class="social-primary-btn" ${s.spoons === 0 ? "disabled" : ""}>🥄 저어서 용해하기</button>
        </div>
        <p class="social-inline-feedback ${s.checkedWeight ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-temp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.temp = Number(btn.dataset.temp);
          s.msg = s.temp === 60 ? "♨️ 물 온도를 60℃로 높였어요! 이제 설탕이 더 많이 녹을 수 있어요." : "💧 물 온도를 20℃로 낮췄어요.";
          rerender();
        });
      });
      bodyEl.querySelector("#btn-add-sugar").addEventListener("click", () => {
        s.spoons = Math.min(5, s.spoons + 1);
        s.dissolved = false;
        s.msg = `🧂 설탕 ${s.spoons}숟가락(${s.spoons * 10}g)을 넣었어요. [저어서 용해하기]를 눌러 보세요!`;
        rerender();
      });
      bodyEl.querySelector("#btn-reset-sugar").addEventListener("click", () => {
        s.spoons = 0;
        s.dissolved = false;
        s.msg = "비커를 비웠어요. 설탕을 넣어 다시 실험해 보세요!";
        rerender();
      });
      bodyEl.querySelector("#btn-stir").addEventListener("click", () => {
        s.dissolved = true;
        s.checkedWeight = true;
        const nowDissolved = Math.min(s.spoons, s.temp === 60 ? 5 : 3);
        if (nowDissolved >= 3) {
          s.floatedTomato = true;
          s.msg = `🎉 무게는 용해 전후 똑같이 ${100 + s.spoons * 10}g 그대로 보존되고, 용액이 진해져 방울토마토가 떠올랐어요!`;
        } else {
          s.msg = `✓ 설탕이 사라진 것처럼 보여도 전자저울 무게는 ${100 + s.spoons * 10}g 그대로예요! 설탕을 3숟가락 이상 녹여 방울토마토도 띄워 보세요!`;
        }
        meta.missions[0].done = s.checkedWeight;
        meta.missions[1].done = s.floatedTomato;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 1학기 5단원: 가상 현미경 관찰실 (균류·원생생물·세균)
    // -----------------------------------------------------------------------
    case "sci1-lesson-5": {
      const SAMPLES = {
        mold: { name: "빵 곰팡이", group: "균류", emoji: "🍄", desc: "실 모양의 균사와 둥근 포자 주머니가 보여요! 광합성은 못해요." },
        paramecium: { name: "짚신벌레", group: "원생생물", emoji: "🦠", desc: "연못 물속에서 짚신 모양 몸의 털(섬모)을 움직이며 헤엄쳐요!" },
        bacteria: { name: "유산균", group: "세균", emoji: "🧬", desc: "크기가 가장 작고 막대 모양이에요! 김치·요구르트 발효를 도와요." }
      };
      const s = getLabState(lesson.id, () => ({
        sample: "mold",
        focus: 20,
        observed: new Set(),
        msg: "표본을 고르고 초점 슬라이더를 가운데(60~80)에 맞춰 또렷하게 관찰해 보세요!"
      }));
      const cur = SAMPLES[s.sample];
      const blurPx = Math.abs(s.focus - 70) / 8;
      const inFocus = Math.abs(s.focus - 70) <= 10;

      meta = {
        title: "🔬 가상 현미경 생물 관찰실",
        subtitle: "균류(곰팡이)·원생생물(짚신벌레)·세균(유산균) 표본의 초점을 맞춰 생김새와 특징을 관찰해 보세요.",
        missions: [
          { label: "균류(빵 곰팡이) 초점 맞춰 관찰 완료하기", done: s.observed.has("mold") },
          { label: "원생생물(짚신벌레) 초점 맞춰 관찰 완료하기", done: s.observed.has("paramecium") },
          { label: "세균(유산균) 초점 맞춰 관찰 완료하기", done: s.observed.has("bacteria") }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-btn-row is-center">
          ${Object.entries(SAMPLES)
            .map(
              ([k, v]) =>
                `<button type="button" class="sci-opt-btn${s.sample === k ? " is-active" : ""}" data-sample="${k}">${s.observed.has(k) ? "✓ " : ""}${v.name}</button>`
            )
            .join("")}
        </div>
        <div class="sci-visual-stage is-microscope">
          <div class="sci-lens">
            <div class="sci-lens-view" style="filter:blur(${blurPx.toFixed(1)}px)">
              <span class="sci-lens-emoji">${cur.emoji}</span>
              <strong class="sci-lens-title">${cur.name} (${cur.group})</strong>
            </div>
          </div>
          <div class="sci-slider-wrap">
            <label for="sci-focus-slider">🔍 초점 조절 나사: <strong>${inFocus ? "초점 딱 맞음! ✨" : "흐릿해요 (조절해 보세요)"}</strong></label>
            <input type="range" id="sci-focus-slider" min="0" max="100" value="${s.focus}" />
          </div>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-record-obs" class="social-primary-btn" ${!inFocus ? "disabled" : ""}>📝 관찰 기록 저장하기</button>
        </div>
        <p class="social-inline-feedback ${inFocus ? "is-ok" : "is-err"}">${inFocus ? `✨ 선명해요! ${cur.desc}` : s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-sample]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.sample = btn.dataset.sample;
          s.focus = 20;
          s.msg = `${SAMPLES[s.sample].name} 표본을 올렸어요. 초점 슬라이더를 맞춰 보세요!`;
          rerender();
        });
      });
      bodyEl.querySelector("#sci-focus-slider").addEventListener("input", (e) => {
        s.focus = Number(e.target.value);
        rerender();
      });
      bodyEl.querySelector("#btn-record-obs").addEventListener("click", () => {
        s.observed.add(s.sample);
        s.msg = `✅ ${cur.name}(${cur.group}) 관찰 완료! ${cur.desc}`;
        meta.missions[0].done = s.observed.has("mold");
        meta.missions[1].done = s.observed.has("paramecium");
        meta.missions[2].done = s.observed.has("bacteria");
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 1학기 6단원: 포화 용액 냉각 결정 & 이중창 단열 실험실
    // -----------------------------------------------------------------------
    case "sci1-lesson-6": {
      const s = getLabState(lesson.id, () => ({
        waterTemp: 70,
        sawCrystal: false,
        windowType: "single",
        checkedDouble: false,
        msg: "뜨거운 포화 백반 용액의 온도를 20℃ 이하로 식혀 결정이 생기는지 관찰하고, 이중창 단열도 비교해 보세요!"
      }));
      const crystalCount = s.waterTemp <= 20 ? 12 : s.waterTemp <= 40 ? 5 : 0;
      const heatLoss = s.windowType === "double" ? "열 손실 적음 (실내 22℃ 유지!)" : "열이 빨리 빠져나감 (실내 15℃로 식음)";

      meta = {
        title: "💎 포화 용액 결정 석출 & 🪟 이중창 단열 실험실",
        subtitle: "온도를 낮출 때 포화 용액에서 고체 결정이 나타나는 원리와 이중창의 단열 효과를 확인해 보세요.",
        missions: [
          { label: "뜨거운 포화 용액을 20℃ 이하로 식혀 하얀 백반 결정 석출 관찰하기", done: s.sawCrystal },
          { label: "단창과 이중창을 비교해 이중창 단열 효과 확인하기", done: s.checkedDouble }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">💎 실험 A · 백반 포화 용액 온도: <strong>${s.waterTemp}℃</strong></span>
            <input type="range" id="sci-cool-slider" min="10" max="70" step="10" value="${s.waterTemp}" />
            <div class="sci-crystal-box">
              ${crystalCount === 0 ? "♨️ 70℃ 뜨거운 물: 백반이 모두 투명하게 녹아 있어요." : `❄️ ${s.waterTemp}℃ 냉각: ${"💎".repeat(crystalCount)}<br/><strong>녹지 못한 백반이 고체 결정으로 석출되었어요!</strong>`}
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🪟 실험 B · 창문 단열 비교</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.windowType === "single" ? " is-active" : ""}" data-win="single">유리 1장 (단창)</button>
              <button type="button" class="sci-opt-btn${s.windowType === "double" ? " is-active" : ""}" data-win="double">유리 2장 + 공기층 (이중창)</button>
            </div>
            <p class="sci-readout">결과: <strong>${heatLoss}</strong></p>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawCrystal && s.checkedDouble ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelector("#sci-cool-slider").addEventListener("input", (e) => {
        s.waterTemp = Number(e.target.value);
        if (s.waterTemp <= 20) {
          s.sawCrystal = true;
          s.msg = "💎 온도가 낮아지면 녹을 수 있는 양이 줄어들어 하얀 백반 결정이 석출돼요!";
        }
        meta.missions[0].done = s.sawCrystal;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      bodyEl.querySelectorAll("[data-win]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.windowType = btn.dataset.win;
          if (s.windowType === "double") {
            s.checkedDouble = true;
            s.msg = "🪟 이중창 사이의 공기층이 열의 이동을 막아 주는 훌륭한 단열재 역할을 해요!";
          }
          meta.missions[1].done = s.checkedDouble;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 2학기 1단원: 평균 계산 & 알맞은 그래프 선택 실험실
    // -----------------------------------------------------------------------
    case "sci2-lesson-1": {
      const s = getLabState(lesson.id, () => ({
        avgDone: false,
        graphDone: false,
        msg: "실험 측정값의 평균을 구하고, 상황에 알맞은 그래프를 골라 보세요!"
      }));
      meta = {
        title: "📊 측정 평균 계산 & 그래프 선택 실험실",
        subtitle: "종이비행기 날리기 3회 측정값(1회: 4m, 2회: 6m, 3회: 5m)의 평균을 구하고, 5일간의 식물 키 변화에 알맞은 그래프를 선택해 보세요.",
        missions: [
          { label: "3회 측정값(4m, 6m, 5m)의 정확한 평균 구하기", done: s.avgDone },
          { label: "시간에 따른 식물 키 변화에 알맞은 그래프 선택하기", done: s.graphDone }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🎯 미션 1 · 종이비행기 비행 거리 3회 측정값: 4m, 6m, 5m</span>
            <p class="social-section-sub">오차를 줄이기 위한 평균값은 얼마일까요?</p>
            <div class="sci-btn-row">
              <button type="button" class="sci-mini-choice" data-avg="4">4 m</button>
              <button type="button" class="sci-mini-choice${s.avgDone ? " is-correct" : ""}" data-avg="5">5 m</button>
              <button type="button" class="sci-mini-choice" data-avg="6">6 m</button>
              <button type="button" class="sci-mini-choice" data-avg="15">15 m</button>
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">📈 미션 2 · 5일 동안 매일 자란 강낭콩 키 변화</span>
            <p class="social-section-sub">시간에 따른 연속적인 변화를 가장 잘 보여 주는 그래프는?</p>
            <div class="sci-btn-row">
              <button type="button" class="sci-mini-choice" data-graph="bar">📊 막대그래프</button>
              <button type="button" class="sci-mini-choice${s.graphDone ? " is-correct" : ""}" data-graph="line">📉 꺾은선그래프</button>
            </div>
          </div>
        </div>
        <p class="social-inline-feedback ${s.avgDone && s.graphDone ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-avg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.avg === "5") {
            s.avgDone = true;
            s.msg = "✓ 정답! (4 + 6 + 5) ÷ 3 = 5m예요. 여러 번 측정해 평균을 내면 오차가 줄어들어요!";
          } else {
            s.msg = "💡 평균 = (모든 측정값의 합) ÷ (측정 횟수)예요! (4+6+5) ÷ 3을 계산해 보세요.";
          }
          meta.missions[0].done = s.avgDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-graph]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.graph === "line") {
            s.graphDone = true;
            s.msg = "✓ 정답! 시간에 따른 연속적인 변화는 꺾은선그래프가 가장 잘 보여 줘요!";
          } else {
            s.msg = "💡 막대그래프는 항목별 크기 비교에 좋고, 시간에 따른 연속 변화는 꺾은선그래프가 좋아요!";
          }
          meta.missions[1].done = s.graphDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 2학기 2단원: 생태계 먹이 피라미드 평형 시뮬레이터
    // -----------------------------------------------------------------------
    case "sci2-lesson-2": {
      const s = getLabState(lesson.id, () => ({
        stage: "balanced", // balanced | surge | recovered
        testedSurge: false,
        testedRecover: false,
        msg: "[🦗 메뚜기 수 일시 증가] 버튼을 눌러 생태계에 어떤 변화가 일어나는지 관찰해 보세요!"
      }));
      const counts =
        s.stage === "balanced"
          ? { grass: 90, locust: 60, frog: 35, snake: 18, note: "⚖️ 평형 상태: 아래 단계(생산자)일수록 수가 많아요." }
          : s.stage === "surge"
          ? { grass: 50, locust: 92, frog: 65, snake: 30, note: "⚡ 1차 소비자(메뚜기) 급증 → 먹이인 풀은 ↓ 감소, 천적인 개구리는 ↑ 증가!" }
          : { grass: 86, locust: 58, frog: 36, snake: 19, note: "🌿 시간이 지나면 늘어난 개구리가 메뚜기를 잡아먹고 풀이 다시 자라 평형을 회복해요!" };

      meta = {
        title: "🌿 생태계 먹이 피라미드 평형 시뮬레이터",
        subtitle: "1차 소비자(메뚜기)가 일시적으로 늘어났을 때 생산자와 2차 소비자의 변화를 관찰해 보세요.",
        missions: [
          { label: "메뚜기(1차 소비자) 급증 시 풀·개구리 변화 관찰하기", done: s.testedSurge },
          { label: "시간이 지난 뒤 생태계 평형 회복 과정 관찰하기", done: s.testedRecover }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-btn-row is-center">
          <button type="button" class="sci-opt-btn${s.stage === "balanced" ? " is-active" : ""}" data-eco="balanced">1. 처음 평형 상태</button>
          <button type="button" class="sci-opt-btn${s.stage === "surge" ? " is-active" : ""}" data-eco="surge">2. 🦗 메뚜기 일시 급증!</button>
          <button type="button" class="sci-opt-btn${s.stage === "recovered" ? " is-active" : ""}" data-eco="recovered">3. ⏳ 시간 경과 (평형 회복)</button>
        </div>
        <div class="sci-eco-bars">
          <div class="sci-eco-row"><span>🦅 최종 소비자(매)</span><div class="sci-eco-track"><div class="sci-eco-fill is-top" style="width:${counts.snake}%"></div></div></div>
          <div class="sci-eco-row"><span>🐸 2차 소비자(개구리)</span><div class="sci-eco-track"><div class="sci-eco-fill is-mid2" style="width:${counts.frog}%"></div></div></div>
          <div class="sci-eco-row"><span>🦗 1차 소비자(메뚜기)</span><div class="sci-eco-track"><div class="sci-eco-fill is-mid1" style="width:${counts.locust}%"></div></div></div>
          <div class="sci-eco-row"><span>🌱 생산자(풀)</span><div class="sci-eco-track"><div class="sci-eco-fill is-base" style="width:${counts.grass}%"></div></div></div>
        </div>
        <p class="social-inline-feedback is-ok">${counts.note}</p>
      `;

      bodyEl.querySelectorAll("[data-eco]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.stage = btn.dataset.eco;
          if (s.stage === "surge") s.testedSurge = true;
          if (s.stage === "recovered") s.testedRecover = true;
          meta.missions[0].done = s.testedSurge;
          meta.missions[1].done = s.testedRecover;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 2학기 3단원: 낮·밤 해풍·육풍 바람 실험실
    // -----------------------------------------------------------------------
    case "sci2-lesson-3": {
      const s = getLabState(lesson.id, () => ({
        time: "day",
        sawDay: true,
        sawNight: false,
        answeredWind: false,
        msg: "낮과 밤을 전환해 육지·바다 온도와 바람 방향(해풍 vs 육풍)을 관찰해 보세요!"
      }));
      const isDay = s.time === "day";

      meta = {
        title: "🌊 낮과 밤 해풍 · 육풍 바람 실험실",
        subtitle: "낮에는 해풍(바다→육지), 밤에는 육풍(육지→바다)이 부는 원리를 직접 전환하며 관찰해 보세요.",
        missions: [
          { label: "☀️ 낮(해풍)과 🌙 밤(육풍) 둘 다 관찰하기", done: s.sawDay && s.sawNight },
          { label: "바람이 부는 기압 방향(고기압 ↔ 저기압) 맞히기", done: s.answeredWind }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-btn-row is-center">
          <button type="button" class="sci-opt-btn${isDay ? " is-active" : ""}" data-time="day">☀️ 낮 (해풍 관찰)</button>
          <button type="button" class="sci-opt-btn${!isDay ? " is-active" : ""}" data-time="night">🌙 밤 (육풍 관찰)</button>
        </div>
        <div class="sci-wind-stage ${isDay ? "is-day" : "is-night"}">
          <div class="sci-wind-half is-sea">
            <strong>🌊 바다</strong>
            <span>${isDay ? "온도 낮음 · 고기압" : "온도 높음 · 저기압 (공기 ↑)"}</span>
          </div>
          <div class="sci-wind-arrow">
            <strong>${isDay ? "해풍 ━━▶" : "◀━━ 육풍"}</strong>
            <span>${isDay ? "바다 → 육지" : "육지 → 바다"}</span>
          </div>
          <div class="sci-wind-half is-land">
            <strong>🏔️ 육지</strong>
            <span>${isDay ? "빨리 데워짐 · 저기압 (공기 ↑)" : "빨리 식음 · 고기압"}</span>
          </div>
        </div>
        <div class="sci-check-strip">
          <span>💡 퀴즈: 바람은 항상 어디에서 어디로 부나요?</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-mini-choice${s.answeredWind ? " is-correct" : ""}" data-w="high-to-low">고기압 → 저기압</button>
            <button type="button" class="sci-mini-choice" data-w="low-to-high">저기압 → 고기압</button>
          </div>
        </div>
        <p class="social-inline-feedback ${s.answeredWind ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-time]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.time = btn.dataset.time;
          if (s.time === "day") {
            s.sawDay = true;
            s.msg = "☀️ 낮에는 육지가 빨리 데워져 저기압이 되고, 바다(고기압)에서 육지로 '해풍'이 불어요!";
          } else {
            s.sawNight = true;
            s.msg = "🌙 밤에는 육지가 빨리 식어 고기압이 되고, 육지에서 바다(저기압)로 '육풍'이 불어요!";
          }
          meta.missions[0].done = s.sawDay && s.sawNight;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-w]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.w === "high-to-low") {
            s.answeredWind = true;
            s.msg = "🎉 정답! 바람은 언제나 기압이 높은 곳(고기압)에서 낮은 곳(저기압)으로 불어요!";
          } else {
            s.msg = "💡 반대로 생각했어요! 공기가 많이 모인 고기압에서 공기가 올라가 빈 저기압 쪽으로 이동해요.";
          }
          meta.missions[1].done = s.answeredWind;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 2학기 4단원: 속력 트랙 실험실 (거리 ÷ 시간)
    // -----------------------------------------------------------------------
    case "sci2-lesson-4": {
      const s = getLabState(lesson.id, () => ({
        distA: 60,
        timeA: 6,
        distB: 80,
        timeB: 10,
        ranRace: false,
        pickedFaster: false,
        msg: "두 자동차의 거리와 시간을 조절하고 [🏁 속력 계산 & 비교]를 눌러 보세요!"
      }));
      const speedA = Number((s.distA / s.timeA).toFixed(1));
      const speedB = Number((s.distB / s.timeB).toFixed(1));
      const faster = speedA > speedB ? "A" : speedB > speedA ? "B" : "same";

      meta = {
        title: "🏎️ 속력 트랙 실험실 (속력 = 거리 ÷ 시간)",
        subtitle: "이동 거리와 걸린 시간을 조절해 자동차 A와 B의 초속(m/s)을 계산하고 어느 차가 더 빠른지 비교해 보세요.",
        missions: [
          { label: "자동차 A와 B의 속력 계산 실험 실행하기", done: s.ranRace },
          { label: "계산된 초속을 보고 더 빠른 자동차 맞히기", done: s.pickedFaster }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🔴 자동차 A: 거리 <strong>${s.distA}m</strong> · 시간 <strong>${s.timeA}초</strong></span>
            <input type="range" id="dist-a" min="20" max="100" step="20" value="${s.distA}" />
            <input type="range" id="time-a" min="2" max="10" step="2" value="${s.timeA}" />
            <p class="sci-readout">속력 = ${s.ranRace ? `<strong>${speedA} m/s</strong> (${s.distA} ÷ ${s.timeA})` : "계산 전"}</p>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🔵 자동차 B: 거리 <strong>${s.distB}m</strong> · 시간 <strong>${s.timeB}초</strong></span>
            <input type="range" id="dist-b" min="20" max="100" step="20" value="${s.distB}" />
            <input type="range" id="time-b" min="2" max="10" step="2" value="${s.timeB}" />
            <p class="sci-readout">속력 = ${s.ranRace ? `<strong>${speedB} m/s</strong> (${s.distB} ÷ ${s.timeB})` : "계산 전"}</p>
          </div>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-run-speed" class="social-primary-btn">🏁 속력 계산 & 비교하기</button>
        </div>
        ${
          s.ranRace
            ? `<div class="sci-check-strip">
                <span>💡 퀴즈: 지금 설정에서 더 빠른 자동차는?</span>
                <div class="sci-btn-row">
                  <button type="button" class="sci-mini-choice" data-fast="A">🔴 자동차 A (${speedA} m/s)</button>
                  <button type="button" class="sci-mini-choice" data-fast="B">🔵 자동차 B (${speedB} m/s)</button>
                  <button type="button" class="sci-mini-choice" data-fast="same">같아요</button>
                </div>
              </div>`
            : ""
        }
        <p class="social-inline-feedback ${s.pickedFaster ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelector("#dist-a").addEventListener("input", (e) => { s.distA = Number(e.target.value); s.ranRace = false; rerender(); });
      bodyEl.querySelector("#time-a").addEventListener("input", (e) => { s.timeA = Number(e.target.value); s.ranRace = false; rerender(); });
      bodyEl.querySelector("#dist-b").addEventListener("input", (e) => { s.distB = Number(e.target.value); s.ranRace = false; rerender(); });
      bodyEl.querySelector("#time-b").addEventListener("input", (e) => { s.timeB = Number(e.target.value); s.ranRace = false; rerender(); });
      bodyEl.querySelector("#btn-run-speed").addEventListener("click", () => {
        s.ranRace = true;
        s.msg = `🏁 계산 완료! A는 초속 ${speedA}m, B는 초속 ${speedB}m예요. 아래에서 더 빠른 차를 골라 보세요!`;
        meta.missions[0].done = true;
        rerender();
      });
      bodyEl.querySelectorAll("[data-fast]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.fast === faster) {
            s.pickedFaster = true;
            s.msg = "🎉 정확해요! 이동 거리와 걸린 시간이 모두 다를 때는 '속력 = 거리 ÷ 시간'으로 비교해요!";
          } else {
            s.msg = `💡 두 차의 초속 숫자(${speedA} m/s vs ${speedB} m/s)를 다시 비교해 보세요!`;
          }
          meta.missions[1].done = s.pickedFaster;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 2학기 5단원: 산과 염기 지시약 색 변화 화학 실험실
    // -----------------------------------------------------------------------
    case "sci2-lesson-5": {
      const SOLUTIONS = {
        vinegar: {
          name: "🍋 식초",
          type: "산성",
          litmus: { text: "푸른 리트머스 → 붉은색!", color: "#ef4444" },
          phenol: { text: "변화 없음 (무색)", color: "#e2e8f0" },
          cabbage: { text: "붉은색 계열로 변함!", color: "#f43f5e" }
        },
        water: {
          name: "💧 증류수(물)",
          type: "중성",
          litmus: { text: "색 변화 없음", color: "#cbd5e1" },
          phenol: { text: "변화 없음 (무색)", color: "#e2e8f0" },
          cabbage: { text: "보라색 그대로 유지", color: "#a855f7" }
        },
        soap: {
          name: "🧼 비눗물",
          type: "염기성",
          litmus: { text: "붉은 리트머스 → 푸른색!", color: "#3b82f6" },
          phenol: { text: "붉은색(분홍)으로 변함!", color: "#ec4899" },
          cabbage: { text: "푸른·노란색 계열로 변함!", color: "#84cc16" }
        }
      };
      const INDICATORS = [
        { id: "litmus", label: "📜 리트머스 종이" },
        { id: "phenol", label: "💧 페놀프탈레인" },
        { id: "cabbage", label: "🥬 붉은 양배추 지시약" }
      ];
      const s = getLabState(lesson.id, () => ({
        sol: "vinegar",
        ind: "litmus",
        dropped: false,
        testedAcid: false,
        testedBase: false,
        testedPhenol: false,
        msg: "용액과 지시약을 고르고 [🧪 지시약 떨어뜨리기]를 눌러 색 변화를 관찰해 보세요!"
      }));
      const curSol = SOLUTIONS[s.sol];
      const curRes = curSol[s.ind];

      meta = {
        title: "🧫 산과 염기 지시약 색 변화 실험실",
        subtitle: "식초(산성)·증류수(중성)·비눗물(염기성)에 지시약 3종을 직접 떨어뜨려 색 변화를 확인해 보세요.",
        missions: [
          { label: "식초(산성)에 지시약 떨어뜨려 색 변화 관찰하기", done: s.testedAcid },
          { label: "비눗물(염기성)에 지시약 떨어뜨려 색 변화 관찰하기", done: s.testedBase },
          { label: "페놀프탈레인을 비눗물(염기성)에 떨어뜨려 분홍색 확인하기", done: s.testedPhenol }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-control-box">
          <span class="sci-control-label">1. 시험할 용액 선택</span>
          <div class="sci-btn-row">
            ${Object.entries(SOLUTIONS)
              .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.sol === k ? " is-active" : ""}" data-sol="${k}">${v.name}</button>`)
              .join("")}
          </div>
        </div>
        <div class="sci-control-box">
          <span class="sci-control-label">2. 지시약 선택</span>
          <div class="sci-btn-row">
            ${INDICATORS.map((ind) => `<button type="button" class="sci-opt-btn${s.ind === ind.id ? " is-active" : ""}" data-ind="${ind.id}">${ind.label}</button>`).join("")}
          </div>
        </div>
        <div class="sci-visual-stage is-chem">
          <div class="sci-chem-well" style="background:${s.dropped ? curRes.color : "#f1f5f9"}">
            <span>${s.dropped ? "✨ 반응 완료!" : "🧪 대기 중"}</span>
          </div>
          <div class="sci-chem-info">
            <p>용액: <strong>${curSol.name} (${s.dropped ? curSol.type : "?"})</strong></p>
            <p>결과: <strong>${s.dropped ? curRes.text : "지시약을 떨어뜨려 확인하세요"}</strong></p>
          </div>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-drop-ind" class="social-primary-btn">🧪 지시약 떨어뜨리기</button>
        </div>
        <p class="social-inline-feedback ${s.dropped ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-sol]").forEach((btn) => {
        btn.addEventListener("click", () => { s.sol = btn.dataset.sol; s.dropped = false; rerender(); });
      });
      bodyEl.querySelectorAll("[data-ind]").forEach((btn) => {
        btn.addEventListener("click", () => { s.ind = btn.dataset.ind; s.dropped = false; rerender(); });
      });
      bodyEl.querySelector("#btn-drop-ind").addEventListener("click", () => {
        s.dropped = true;
        if (s.sol === "vinegar") s.testedAcid = true;
        if (s.sol === "soap") s.testedBase = true;
        if (s.sol === "soap" && s.ind === "phenol") s.testedPhenol = true;
        s.msg = `🧪 ${curSol.name}(${curSol.type}) 결과: ${curRes.text}`;
        meta.missions[0].done = s.testedAcid;
        meta.missions[1].done = s.testedBase;
        meta.missions[2].done = s.testedPhenol;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 2학기 6단원: 제동거리 & 산·염기 생활 청소 실험실
    // -----------------------------------------------------------------------
    case "sci2-lesson-6": {
      const s = getLabState(lesson.id, () => ({
        speed: 30,
        wet: false,
        sawFastBrake: false,
        cleanedScale: false,
        msg: "자동차 속력과 빗길 조건을 바꿔 제동거리를 비교하고, 물때 청소 용액도 골라 보세요!"
      }));
      const baseDist = s.speed === 30 ? 9 : s.speed === 60 ? 28 : 58;
      const brakeDist = s.wet ? Math.round(baseDist * 1.5) : baseDist;

      meta = {
        title: "🚗 속력별 제동거리 & 🍋 산·염기 생활 청소 실험실",
        subtitle: "속력이 빨라지고 빗길이 되면 제동거리가 얼마나 길어지는지 확인하고, 생활 속 산·염기 활용을 맞혀 보세요.",
        missions: [
          { label: "시속 90km 또는 빗길에서 제동거리 급증 확인하기", done: s.sawFastBrake },
          { label: "화장실 물때(염기성 얼룩)를 닦을 알맞은 용액 고르기", done: s.cleanedScale }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🚗 실험 A · 속력 & 노면별 제동거리</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.speed === 30 ? " is-active" : ""}" data-spd="30">30 km/h</button>
              <button type="button" class="sci-opt-btn${s.speed === 60 ? " is-active" : ""}" data-spd="60">60 km/h</button>
              <button type="button" class="sci-opt-btn${s.speed === 90 ? " is-active" : ""}" data-spd="90">90 km/h</button>
              <button type="button" class="sci-opt-btn${s.wet ? " is-active" : ""}" id="btn-toggle-wet">${s.wet ? "🌧️ 빗길 ON" : "☀️ 마른 도로"}</button>
            </div>
            <div class="sci-brake-track">
              <div class="sci-brake-fill" style="width:${Math.min(100, brakeDist)}%">🚗 멈춘 거리: ${brakeDist}m</div>
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">✨ 실험 B · 화장실 수도꼭지 하얀 물때 청소</span>
            <p class="social-section-sub">물때와 생선 비린내를 중화해 깨끗이 없애는 산성 물질은?</p>
            <div class="sci-btn-row">
              <button type="button" class="sci-mini-choice${s.cleanedScale ? " is-correct" : ""}" data-clean="acid">🍋 구연산·식초 (산성)</button>
              <button type="button" class="sci-mini-choice" data-clean="base">🧼 베이킹소다 (염기성)</button>
            </div>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawFastBrake && s.cleanedScale ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-spd]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.speed = Number(btn.dataset.spd);
          if (s.speed >= 90) {
            s.sawFastBrake = true;
            s.msg = "⚠️ 속력이 2~3배 빨라지면 브레이크를 밟고 멈추는 제동거리는 훨씬 더 크게 늘어나요!";
          }
          meta.missions[0].done = s.sawFastBrake;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelector("#btn-toggle-wet").addEventListener("click", () => {
        s.wet = !s.wet;
        if (s.wet) {
          s.sawFastBrake = true;
          s.msg = "🌧️ 빗길에서는 바퀴가 미끄러워 마른 도로보다 제동거리가 약 1.5배 길어져요!";
        }
        meta.missions[0].done = s.sawFastBrake;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      bodyEl.querySelectorAll("[data-clean]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.clean === "acid") {
            s.cleanedScale = true;
            s.msg = "🎉 정답! 구연산·식초(산성)는 물때·비린내 제거에, 베이킹소다(염기성)는 기름때 제거에 쓰여요!";
          } else {
            s.msg = "💡 베이킹소다(염기성)는 주방 기름때에 좋아요! 화장실 물때에는 산성인 구연산·식초가 효과적이에요.";
          }
          meta.missions[1].done = s.cleanedScale;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    default: {
      const cfg = SCIENCE_EXTRA_LAB_CONFIGS[lesson.id];
      if (!cfg) return;
      const s = getLabState(lesson.id, () => ({
        picked: null,
        m0: false,
        m1: false
      }));
      const activeOpt = cfg.options.find((o) => o.id === s.picked) || null;
      meta = {
        title: cfg.title,
        subtitle: cfg.subtitle,
        missions: [
          { label: cfg.missions[0], done: s.m0 },
          { label: cfg.missions[1], done: s.m1 }
        ]
      };
      bodyEl.innerHTML = `
        <div class="sci-controls-grid">
          <div class="sci-control-box">
            <span class="sci-control-label">🔬 ${cfg.controlLabel}</span>
            <div class="sci-btn-row">
              ${cfg.options
                .map(
                  (o) =>
                    `<button type="button" class="sci-opt-btn${s.picked === o.id ? " is-active" : ""}" data-extra-opt="${o.id}">${o.label}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="sci-visual-stage" style="padding:16px;text-align:center;">
          <div style="font-size:1.05rem;font-weight:800;color:#0f766e;margin-bottom:8px;">
            ${activeOpt ? activeOpt.reading : "위에서 실험 조건을 선택해 보세요!"}
          </div>
          <div style="height:14px;width:100%;max-width:340px;margin:0 auto 10px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
            <div style="height:100%;width:${activeOpt ? activeOpt.meterPct : 10}%;border-radius:999px;background:linear-gradient(90deg,#14b8a6,#0284c7);transition:width 280ms ease;"></div>
          </div>
          <p class="sci-result-msg" style="margin:0;">${activeOpt ? activeOpt.summary : "조건 버튼을 눌러 결과를 비교하고 두 미션을 모두 완료해 보세요."}</p>
        </div>
      `;
      bodyEl.querySelectorAll("[data-extra-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const opt = cfg.options.find((o) => o.id === btn.dataset.extraOpt);
          if (!opt) return;
          s.picked = opt.id;
          if (opt.unlocksMission === 0) s.m0 = true;
          if (opt.unlocksMission === 1) s.m1 = true;
          finishIfAllDone([
            { done: s.m0 },
            { done: s.m1 }
          ]);
          rerender();
        });
      });
      break;
    }
  }

  // Banner + Lab card assembly
  const doneCount = meta.missions.filter((m) => m.done).length;
  const banner = document.createElement("div");
  banner.className = `social-activity-banner${stepState.listDone ? " is-done" : ""}`;
  banner.innerHTML = `
    <div>
      <span class="social-step-kicker">STEP 2 · 미니 가상 실험실</span>
      <p class="social-banner-text">${
        stepState.listDone
          ? "✅ 가상 실험 미션을 모두 완료했어요!"
          : `아래 실험 미션을 모두 완료하면 3단계(분류 · OX 탐구)가 열려요. (완료: ${doneCount} / ${meta.missions.length})`
      }</p>
    </div>
  `;
  if (stepState.listDone) {
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "btn-science-step2-next";
    nextBtn.className = "social-primary-btn";
    nextBtn.textContent = "3단계: 분류·OX 탐구 하러 가기 →";
    nextBtn.addEventListener("click", () => onGoNextStep());
    banner.append(nextBtn);
  }

  const head = document.createElement("div");
  head.className = "social-activity-head";
  head.innerHTML = `
    <div>
      <h3 class="social-section-title">${meta.title}</h3>
      <p class="social-section-sub">${meta.subtitle}</p>
    </div>
    <span class="social-progress-pill${stepState.listDone ? " is-done" : ""}">
      ${stepState.listDone ? "✓ 실험 완료" : `미션 ${doneCount} / ${meta.missions.length}`}
    </span>
  `;

  labCard.append(head, renderMissionChecklist(meta.missions), bodyEl);
  shell.append(banner, labCard);
  container.append(shell);
}
