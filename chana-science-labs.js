// 초등학교 3학년 과학 1·2학기 12개 단원 전용 인터랙티브 미니 가상 실험실
// 각 실험실은 2~3개의 관찰·조작 미션을 완료하면 자동으로 STEP 2(미니 가상 실험실)를 완료 처리합니다.

import { SCIENCE_EXTRA_LAB_CONFIGS } from "./science-lv2-extra.js?v=74";

const chanaLabSessions = new Map();

export function resetChanaScienceLabSession(lessonId) {
  chanaLabSessions.delete(lessonId);
}

function getLabState(lessonId, factory) {
  if (!chanaLabSessions.has(lessonId)) {
    chanaLabSessions.set(lessonId, factory());
  }
  return chanaLabSessions.get(lessonId);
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

export function renderChanaScienceLab({ container, lesson, stepState, onCompleteStep, onGoNextStep }) {
  if (!container || !lesson) return;
  container.innerHTML = "";

  const shell = document.createElement("div");
  shell.className = "social-step-shell";

  const rerender = () => {
    renderChanaScienceLab({ container, lesson, stepState, onCompleteStep, onGoNextStep });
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

  let meta = { title: "", subtitle: "", missions: [] };
  const bodyEl = document.createElement("div");
  bodyEl.className = "sci-lab-body";

  switch (lesson.id) {
    // -----------------------------------------------------------------------
    // 3학년 1학기 1단원: 물질의 성질 (물에 띄우기 & 구부리기)
    // -----------------------------------------------------------------------
    case "csci1-lesson-1": {
      const MATERIALS = {
        wood: { name: "🪵 나무 막대", floats: true, bends: false, note: "가볍고 물에 뜨며, 단단해서 잘 휘지 않아요." },
        metal: { name: "🔩 금속(철) 막대", floats: false, bends: false, note: "무겁고 광택이 있으며 물에 가라앉고 아주 단단해요." },
        rubber: { name: "🧤 고무 막대", floats: false, bends: true, note: "잘 구부러지고 미끄러지지 않아 장화·지우개에 쓰여요." },
        glass: { name: "🥃 유리 막대", floats: false, bends: false, note: "투명하고 단단해 물에 가라앉지만 떨어뜨리면 깨져요." }
      };
      const s = getLabState(lesson.id, () => ({
        mat: "wood",
        waterTested: false,
        bendTested: false,
        sawFloat: false,
        sawSink: false,
        sawBend: false,
        msg: "물질을 고르고 [💧 물에 넣어 보기]와 [🤸 구부려 보기]를 눌러 성질을 비교해 보세요!"
      }));
      const cur = MATERIALS[s.mat];

      meta = {
        title: "🧪 물질 성질 비교 실험실",
        subtitle: "나무·금속·고무·유리 막대를 물에 넣어 보고 구부려 보며 물질마다 다른 성질을 확인해 보세요.",
        missions: [
          { label: "물에 뜨는 물질(나무)을 물에 넣어 확인하기", done: s.sawFloat },
          { label: "물에 가라앉는 물질(금속·유리 등)을 물에 넣어 확인하기", done: s.sawSink },
          { label: "잘 구부러지는 물질(고무)을 구부려 확인하기", done: s.sawBend }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-control-box">
          <span class="sci-control-label">1. 시험할 물질 선택</span>
          <div class="sci-btn-row">
            ${Object.entries(MATERIALS)
              .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.mat === k ? " is-active" : ""}" data-mat="${k}">${v.name}</button>`)
              .join("")}
          </div>
        </div>
        <div class="sci-visual-stage is-beaker">
          <div class="sci-beaker">
            <div class="sci-liquid" style="height:74%">
              <div class="sci-tomato ${s.waterTested ? (cur.floats ? "is-floating" : "is-sunk") : "is-floating"}" style="font-size:1.35rem;">
                ${cur.name.split(" ")[0]}
              </div>
            </div>
          </div>
          <div class="sci-scale-box">
            <div class="sci-scale-screen">${
              s.waterTested
                ? cur.floats
                  ? "💧 물에 둥둥 떠요!"
                  : "⬇️ 물속 바닥에 가라앉아요!"
                : s.bendTested
                  ? cur.bends
                    ? "🤸 말랑하게 잘 구부러져요!"
                    : "🧱 단단해서 안 구부러져요!"
                  : "🔬 실험 대기 중"
            }</div>
            <p class="sci-scale-detail">${cur.name}: ${cur.note}</p>
          </div>
        </div>
        <div class="sci-action-row">
          <button type="button" id="btn-test-water" class="social-primary-btn">💧 물에 넣어 보기</button>
          <button type="button" id="btn-test-bend" class="sci-opt-btn">🤸 구부려 보기</button>
        </div>
        <p class="social-inline-feedback ${s.sawFloat && s.sawSink && s.sawBend ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-mat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.mat = btn.dataset.mat;
          s.waterTested = false;
          s.bendTested = false;
          rerender();
        });
      });
      bodyEl.querySelector("#btn-test-water").addEventListener("click", () => {
        s.waterTested = true;
        s.bendTested = false;
        if (cur.floats) {
          s.sawFloat = true;
          s.msg = `💧 ${cur.name}은(는) 물에 떠요!`;
        } else {
          s.sawSink = true;
          s.msg = `⬇️ ${cur.name}은(는) 물에 가라앉아요!`;
        }
        meta.missions[0].done = s.sawFloat;
        meta.missions[1].done = s.sawSink;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      bodyEl.querySelector("#btn-test-bend").addEventListener("click", () => {
        s.bendTested = true;
        s.waterTested = false;
        if (cur.bends) {
          s.sawBend = true;
          s.msg = `🤸 ${cur.name}은(는) 잘 구부러지고 원래대로 돌아오는 탄성이 있어요!`;
        } else {
          s.msg = `🧱 ${cur.name}은(는) 단단해서 쉽게 구부러지지 않아요! 고무 막대도 시험해 보세요.`;
        }
        meta.missions[2].done = s.sawBend;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 1학기 2단원: 배추흰나비 완전탈바꿈 4단계 순서 실험실
    // -----------------------------------------------------------------------
    case "csci1-lesson-2": {
      const ORDER = [
        { id: "egg", label: "🥚 알", detail: "배춧잎 뒷면에 낳은 작은 노란 알" },
        { id: "larva", label: "🐛 애벌레", detail: "알에서 깨어 잎을 먹으며 여러 번 허물을 벗어요" },
        { id: "pupa", label: "🫘 번데기", detail: "먹지도 움직이지도 않으며 어른벌레로 변해요" },
        { id: "adult", label: "🦋 어른벌레", detail: "날개를 펴고 날아다니며 짝짓기 후 알을 낳아요" }
      ];
      const CHOICES = [ORDER[2], ORDER[0], ORDER[3], ORDER[1]];
      const s = getLabState(lesson.id, () => ({
        placed: [],
        orderedDone: false,
        quizDone: false,
        msg: "배추흰나비의 한살이 4단계를 처음부터 순서대로 눌러 배치해 보세요!"
      }));

      meta = {
        title: "🦋 배추흰나비 완전탈바꿈 순서 실험실",
        subtitle: "배추흰나비가 태어나서 어른이 되기까지의 4단계를 순서대로 배치하고 탈바꿈 특징을 확인해 보세요.",
        missions: [
          { label: "배추흰나비 한살이 4단계(알 → 애벌레 → 번데기 → 어른벌레) 순서 완성하기", done: s.orderedDone },
          { label: "번데기 단계가 없는 불완전탈바꿈 곤충 구별하기", done: s.quizDone }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-space-stage">
          <div class="sci-sun-badge">🌱 배추흰나비 한살이</div>
          <div class="sci-planet-row">
            ${ORDER.map((stage, idx) => {
              const placedId = s.placed[idx];
              const found = ORDER.find((o) => o.id === placedId);
              return `
                <div class="sci-planet-slot${found ? " is-filled" : ""}">
                  <span class="sci-slot-num">${idx + 1}단계</span>
                  ${found ? `<strong>${found.label}</strong>` : `<span class="sci-slot-placeholder">?</span>`}
                </div>
              `;
            }).join("")}
          </div>
        </div>
        <div class="sci-control-box">
          <span class="sci-control-label">단계 카드를 순서대로 선택하세요 (${s.placed.length} / 4)</span>
          <div class="sci-btn-row">
            ${CHOICES.map((c) => {
              const used = s.placed.includes(c.id);
              return `<button type="button" class="sci-opt-btn${used ? " is-used" : ""}" data-stage="${c.id}" ${used ? "disabled" : ""}>${c.label}</button>`;
            }).join("")}
            ${s.placed.length > 0 && !s.orderedDone ? `<button type="button" id="btn-reset-life" class="sci-opt-btn">↺ 다시 놓기</button>` : ""}
          </div>
        </div>
        ${
          s.orderedDone
            ? `<div class="sci-check-strip">
                <span>💡 퀴즈: 배추흰나비와 달리 <strong>번데기 단계가 없는</strong>(불완전탈바꿈) 곤충은?</span>
                <div class="sci-btn-row">
                  <button type="button" class="sci-mini-choice${s.quizDone ? " is-correct" : ""}" data-bug="incomplete">🦗 잠자리 · 메뚜기</button>
                  <button type="button" class="sci-mini-choice" data-bug="complete">🪲 장수풍뎅이 · 사슴벌레</button>
                </div>
              </div>`
            : ""
        }
        <p class="social-inline-feedback ${s.orderedDone && s.quizDone ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-stage]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = btn.dataset.stage;
          const expected = ORDER[s.placed.length];
          if (picked === expected.id) {
            s.placed.push(picked);
            s.msg = `✅ ${s.placed.length}단계 ${expected.label}: ${expected.detail}`;
            if (s.placed.length === ORDER.length) {
              s.orderedDone = true;
              s.msg = "🎉 완벽해요! 알 → 애벌레 → 번데기 → 어른벌레(완전탈바꿈)! 아래 퀴즈도 풀어 보세요.";
              meta.missions[0].done = true;
            }
          } else {
            s.msg = `💡 ${s.placed.length + 1}단계에 올 모습을 다시 생각해 보세요! (힌트: ${expected.detail})`;
          }
          rerender();
        });
      });
      const resetBtn = bodyEl.querySelector("#btn-reset-life");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          s.placed = [];
          s.msg = "처음부터 순서대로 다시 놓아 보세요!";
          rerender();
        });
      }
      bodyEl.querySelectorAll("[data-bug]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.bug === "incomplete") {
            s.quizDone = true;
            s.msg = "🎉 정답! 잠자리·메뚜기·사마귀는 번데기 없이 애벌레에서 바로 어른벌레가 돼요!";
          } else {
            s.msg = "💡 장수풍뎅이·사슴벌레·나비는 모두 번데기 단계가 있는 완전탈바꿈 곤충이에요!";
          }
          meta.missions[1].done = s.quizDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 1학기 3단원: 자석의 이용 (철 붙기 & 극 인력/척력)
    // -----------------------------------------------------------------------
    case "csci1-lesson-3": {
      const ITEMS = {
        clip: { name: "📎 철 클립", sticks: true, note: "철로 만들어져 자석에 찰싹 붙어요!" },
        can: { name: "🥫 알루미늄 캔", sticks: false, note: "금속이지만 철이 아니라 자석에 붙지 않아요!" },
        wood: { name: "🪵 나무 막대", sticks: false, note: "나무는 자석에 붙지 않아요!" },
        eraser: { name: "🧽 지우개", sticks: false, note: "고무는 자석에 붙지 않아요!" }
      };
      const s = getLabState(lesson.id, () => ({
        item: "clip",
        poles: "NS",
        sawStick: false,
        sawNoStickMetal: false,
        sawAttract: false,
        sawRepel: false,
        msg: "실험 A에서 물체를 자석에 대어 보고, 실험 B에서 자석의 극을 가까이 대어 보세요!"
      }));
      const curItem = ITEMS[s.item];
      const isAttract = s.poles === "NS";

      meta = {
        title: "🧲 자석 성질 & 극 상호작용 실험실",
        subtitle: "자석에 어떤 물체가 붙는지(철 vs 알루미늄), 자석의 같은 극과 다른 극을 가까이 대면 어떻게 되는지 확인해 보세요.",
        missions: [
          { label: "철 클립(붙음)과 알루미늄 캔(안 붙음) 둘 다 테스트하기", done: s.sawStick && s.sawNoStickMetal },
          { label: "다른 극(N-S: 끌어당김)과 같은 극(N-N: 밀어냄) 둘 다 확인하기", done: s.sawAttract && s.sawRepel }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">📎 실험 A · 자석에 붙는 물체 찾기</span>
            <div class="sci-btn-row">
              ${Object.entries(ITEMS)
                .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.item === k ? " is-active" : ""}" data-item="${k}">${v.name}</button>`)
                .join("")}
            </div>
            <p class="sci-readout">${curItem.sticks ? "🧲 찰싹! 자석에 붙어요!" : "❌ 자석에 붙지 않아요!"}</p>
            <p class="sci-scale-detail">${curItem.note}</p>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🧭 실험 B · 자석의 두 극 가까이 대기</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.poles === "NS" ? " is-active" : ""}" data-poles="NS">🔴 N극 ↔ 🔵 S극 (다른 극)</button>
              <button type="button" class="sci-opt-btn${s.poles === "NN" ? " is-active" : ""}" data-poles="NN">🔴 N극 ↔ 🔴 N극 (같은 극)</button>
            </div>
            <p class="sci-readout">${isAttract ? "💞 서로 끌어당겨요! (인력)" : "💨 서로 밀어내요! (척력)"}</p>
            <p class="sci-scale-detail">${
              isAttract
                ? "다른 극(N극과 S극)끼리는 서로 끌어당기는 힘이 작용해요."
                : "같은 극(N극과 N극, S극과 S극)끼리는 서로 밀어내는 힘이 작용해요."
            }</p>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawStick && s.sawNoStickMetal && s.sawAttract && s.sawRepel ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.item = btn.dataset.item;
          if (s.item === "clip") s.sawStick = true;
          if (s.item === "can") s.sawNoStickMetal = true;
          s.msg = `🧲 ${ITEMS[s.item].name}: ${ITEMS[s.item].note}`;
          meta.missions[0].done = s.sawStick && s.sawNoStickMetal;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-poles]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.poles = btn.dataset.poles;
          if (s.poles === "NS") s.sawAttract = true;
          if (s.poles === "NN") s.sawRepel = true;
          s.msg =
            s.poles === "NS"
              ? "💞 다른 극(N-S)은 서로 끌어당겨요! (인력)"
              : "💨 같은 극(N-N)은 서로 밀어내요! (척력)";
          meta.missions[1].done = s.sawAttract && s.sawRepel;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 1학기 4단원: 지구의 모습 (육지·바다 비율 & 생명체 3조건)
    // -----------------------------------------------------------------------
    case "csci1-lesson-4": {
      const s = getLabState(lesson.id, () => ({
        water: false,
        air: false,
        temp: false,
        checkedRatio: false,
        msg: "지구에 생명체가 살기 위해 꼭 필요한 3가지 조건을 모두 켜고, 육지와 바다 비율도 확인해 보세요!"
      }));
      const allCond = s.water && s.air && s.temp;

      meta = {
        title: "🌍 지구 생명체 3조건 & 육지·바다 비교 실험실",
        subtitle: "지구가 푸르게 보이는 이유(바다 70% > 육지 30%)와 생명체가 살 수 있는 3가지 핵심 조건을 확인해 보세요.",
        missions: [
          { label: "생명체 3조건(물 · 공기 · 알맞은 온도) 스위치 모두 켜기", done: allCond },
          { label: "지구 표면에서 바다와 육지 중 더 넓은 곳 맞히기", done: s.checkedRatio }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-control-box">
          <span class="sci-control-label">1. 생명체가 살 수 있는 행성 조건 스위치</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-opt-btn${s.water ? " is-active" : ""}" data-cond="water">${s.water ? "✅ 💧 물 ON" : "⬜ 💧 물 OFF"}</button>
            <button type="button" class="sci-opt-btn${s.air ? " is-active" : ""}" data-cond="air">${s.air ? "✅ 🌬️ 공기(대기) ON" : "⬜ 🌬️ 공기(대기) OFF"}</button>
            <button type="button" class="sci-opt-btn${s.temp ? " is-active" : ""}" data-cond="temp">${s.temp ? "✅ 🌡️ 알맞은 온도 ON" : "⬜ 🌡️ 알맞은 온도 OFF"}</button>
          </div>
        </div>
        <div class="sci-eco-bars">
          <div class="sci-eco-row">
            <span>🌊 바다 (약 70%)</span>
            <div class="sci-eco-track"><div class="sci-eco-fill" style="width:70%;background:#2563eb;">70%</div></div>
          </div>
          <div class="sci-eco-row">
            <span>⛰️ 육지 (약 30%)</span>
            <div class="sci-eco-track"><div class="sci-eco-fill is-base" style="width:30%">30%</div></div>
          </div>
        </div>
        <div class="sci-check-strip">
          <span>💡 퀴즈: 우주에서 본 지구가 푸르게 보이는 이유는 무엇이 더 넓기 때문일까요?</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-mini-choice${s.checkedRatio ? " is-correct" : ""}" data-ratio="sea">🌊 바다(약 70%)가 육지(약 30%)보다 넓어요</button>
            <button type="button" class="sci-mini-choice" data-ratio="land">⛰️ 육지가 바다보다 훨씬 넓어요</button>
          </div>
        </div>
        <p class="social-inline-feedback ${allCond && s.checkedRatio ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-cond]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.cond;
          s[k] = !s[k];
          const doneNow = s.water && s.air && s.temp;
          s.msg = doneNow
            ? "🌍 생명체 3조건(물·공기·알맞은 온도) 완성! 그래서 지구에는 다양한 생물이 살아요!"
            : "💡 물, 공기(대기), 알맞은 온도 세 가지를 모두 켜 보세요!";
          meta.missions[0].done = doneNow;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-ratio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.ratio === "sea") {
            s.checkedRatio = true;
            s.msg = "🌊 정답! 지구는 바다가 약 70%, 육지가 약 30%라서 우주에서 푸른 행성으로 보여요!";
          } else {
            s.msg = "💡 위 막대그래프를 다시 보세요! 바다(70%)가 육지(30%)보다 두 배 넘게 넓어요.";
          }
          meta.missions[1].done = s.checkedRatio;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 1학기 5단원: 달의 모습과 지구 비교 탐사 실험실
    // -----------------------------------------------------------------------
    case "csci1-lesson-5": {
      const PROBES = {
        size: {
          label: "📏 크기 비교",
          earth: "지구 지름 약 12,700km (달의 약 4배)",
          moon: "달 지름은 지구의 약 1/4 크기!"
        },
        env: {
          label: "💧 물과 공기",
          earth: "물과 공기가 풍부해 구름·비가 생기고 생물이 살아요.",
          moon: "물과 공기가 없어 구름·비가 없고 생물이 살 수 없어요."
        },
        surface: {
          label: "🕳️ 표면 모습",
          earth: "산·강·바다·사막 등 다양한 지형",
          moon: "운석이 부딪혀 생긴 수많은 충돌 구덩이(크레이터)와 어두운 달의 바다(현무암 평원)"
        }
      };
      const s = getLabState(lesson.id, () => ({
        probe: "size",
        visited: { size: true, env: false, surface: false },
        quizDone: false,
        msg: "3가지 우주 탐사 버튼(크기·물과 공기·표면)을 모두 눌러 지구와 달을 비교해 보세요!"
      }));
      const cur = PROBES[s.probe];
      const allVisited = s.visited.size && s.visited.env && s.visited.surface;

      meta = {
        title: "🌙 지구 vs 달 우주 탐사선 비교 실험실",
        subtitle: "탐사선으로 지구와 달의 크기, 물과 공기, 표면 지형을 직접 비교해 보세요.",
        missions: [
          { label: "3가지 탐사 항목(크기 · 물과 공기 · 표면 모습) 모두 관찰하기", done: allVisited },
          { label: "달에 구름과 비가 없는 이유 맞히기", done: s.quizDone }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-control-box">
          <span class="sci-control-label">탐사 항목 선택</span>
          <div class="sci-btn-row">
            ${Object.entries(PROBES)
              .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.probe === k ? " is-active" : ""}" data-probe="${k}">${s.visited[k] ? "✅ " : ""}${v.label}</button>`)
              .join("")}
          </div>
        </div>
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🌍 지구 탐사 결과</span>
            <p class="sci-scale-detail">${cur.earth}</p>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🌕 달 탐사 결과</span>
            <p class="sci-scale-detail">${cur.moon}</p>
          </div>
        </div>
        <div class="sci-check-strip">
          <span>💡 퀴즈: 달에 구름·비·바람이 없고 우주인이 숨을 쉴 수 없는 이유는?</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-mini-choice${s.quizDone ? " is-correct" : ""}" data-moon="no-air">달에는 물과 공기가 없기 때문이에요</button>
            <button type="button" class="sci-mini-choice" data-moon="too-big">달이 지구보다 너무 크기 때문이에요</button>
          </div>
        </div>
        <p class="social-inline-feedback ${allVisited && s.quizDone ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-probe]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.probe = btn.dataset.probe;
          s.visited[s.probe] = true;
          const doneNow = s.visited.size && s.visited.env && s.visited.surface;
          s.msg = doneNow
            ? "🛰️ 지구와 달 3가지 탐사 완료! 아래 퀴즈도 맞혀 보세요."
            : `🛰️ ${PROBES[s.probe].label} 탐사 완료! 나머지 항목도 눌러 보세요.`;
          meta.missions[0].done = doneNow;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-moon]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.moon === "no-air") {
            s.quizDone = true;
            s.msg = "🎉 정답! 달에는 물과 공기가 없어 날씨 변화가 없고, '달의 바다'도 물이 아닌 어두운 평원이에요!";
          } else {
            s.msg = "💡 달은 지구 지름의 약 1/4로 훨씬 작고, 물과 공기가 없어요!";
          }
          meta.missions[1].done = s.quizDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 1학기 6단원: 쓰임새별 재료 선택 & 달 우주복 설계
    // -----------------------------------------------------------------------
    case "csci1-lesson-6": {
      const s = getLabState(lesson.id, () => ({
        bootsDone: false,
        suitDone: false,
        msg: "비 오는 날 장화의 재료와 달 탐사 우주복에 꼭 필요한 장치를 골라 보세요!"
      }));

      meta = {
        title: "🚀 쓰임새별 재료 & 달 우주복 설계 실험실",
        subtitle: "1학기 물질·자석·지구와 달 단원을 종합해 생활 도구와 우주복을 설계해 보세요.",
        missions: [
          { label: "비 오는 날 신는 장화에 알맞은 재료(고무) 선택하기", done: s.bootsDone },
          { label: "공기가 없는 달에서 입을 우주복의 필수 장치(산소통·온도 유지) 선택하기", done: s.suitDone }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🥾 미션 A · 빗물이 새지 않고 잘 구부러지는 장화 재료는?</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-mini-choice${s.bootsDone ? " is-correct" : ""}" data-boot="rubber">🧤 고무 (방수 · 잘 구부러짐)</button>
              <button type="button" class="sci-mini-choice" data-boot="paper">📄 종이 (물에 쉽게 젖음)</button>
              <button type="button" class="sci-mini-choice" data-boot="glass">🥃 유리 (무겁고 깨짐)</button>
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">👩‍🚀 미션 B · 물·공기가 없고 온도 차가 큰 달의 우주복 필수품은?</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-mini-choice${s.suitDone ? " is-correct" : ""}" data-suit="oxygen">🫧 산소통 & 온도 유지 장치</button>
              <button type="button" class="sci-mini-choice" data-suit="umbrella">☂️ 비를 막아 주는 우산</button>
            </div>
          </div>
        </div>
        <p class="social-inline-feedback ${s.bootsDone && s.suitDone ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-boot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.boot === "rubber") {
            s.bootsDone = true;
            s.msg = "🥾 정답! 고무는 물이 스며들지 않고 잘 구부러져 장화에 가장 알맞아요!";
          } else {
            s.msg = "💡 물에 젖지 않고 발이 편하게 구부러지는 성질의 물질을 골라 보세요!";
          }
          meta.missions[0].done = s.bootsDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-suit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.suit === "oxygen") {
            s.suitDone = true;
            s.msg = "👩‍🚀 정답! 달에는 공기가 없고 낮·밤 온도 차가 극심해 산소통과 온도 유지 장치가 꼭 필요해요!";
          } else {
            s.msg = "💡 달에는 물과 공기가 없어 비가 오지 않으므로 우산은 필요 없어요!";
          }
          meta.missions[1].done = s.suitDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 2학기 1단원: 동물 서식지 적응 & 생체 모방 실험실
    // -----------------------------------------------------------------------
    case "csci2-lesson-1": {
      const HABITATS = {
        desert: {
          label: "🏜️ 사막 (낙타)",
          feature: "등의 혹(지방 저장), 넓은 발바닥(모래에 빠지지 않음), 긴 속눈썹(모래바람 차단)"
        },
        water: {
          label: "🌊 물속 (물고기·오리)",
          feature: "지느러미와 아가미(물속 헤엄·호흡), 오리의 물갈퀴(물을 힘차게 밀어냄)"
        },
        sky: {
          label: "☁️ 하늘 (독수리·새)",
          feature: "깃털 달린 넓은 날개, 속이 비어 가벼운 뼈로 하늘을 날아요."
        }
      };
      const s = getLabState(lesson.id, () => ({
        hab: "desert",
        visited: { desert: true, water: false, sky: false },
        bioDone: false,
        msg: "사막·물속·하늘 3곳의 동물 적응 특징을 모두 관찰하고 생체 모방 퀴즈도 맞혀 보세요!"
      }));
      const cur = HABITATS[s.hab];
      const allVis = s.visited.desert && s.visited.water && s.visited.sky;

      meta = {
        title: "🐫 동물 서식지 적응 & 생체 모방 실험실",
        subtitle: "사는 곳(사막·물속·하늘)에 따라 동물의 생김새가 어떻게 적응했는지 관찰하고 생활 발명품과 연결해 보세요.",
        missions: [
          { label: "사막 · 물속 · 하늘 3가지 서식지 동물 특징 모두 관찰하기", done: allVis },
          { label: "오리의 물갈퀴를 본떠 만든 생활 도구 맞히기", done: s.bioDone }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-control-box">
          <span class="sci-control-label">1. 관찰할 서식지 선택</span>
          <div class="sci-btn-row">
            ${Object.entries(HABITATS)
              .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.hab === k ? " is-active" : ""}" data-hab="${k}">${s.visited[k] ? "✅ " : ""}${v.label}</button>`)
              .join("")}
          </div>
        </div>
        <div class="sci-fact-box">
          <strong>${cur.label} 적응 특징</strong>
          <p>${cur.feature}</p>
        </div>
        <div class="sci-check-strip">
          <span>💡 생체 모방 퀴즈: 오리의 발에 있는 '물갈퀴' 특징을 본떠 만든 도구는?</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-mini-choice${s.bioDone ? " is-correct" : ""}" data-bio="fin">🏊 수영용 오리발</button>
            <button type="button" class="sci-mini-choice" data-bio="velcro">🧷 찍찍이(벨크로)</button>
          </div>
        </div>
        <p class="social-inline-feedback ${allVis && s.bioDone ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-hab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.hab = btn.dataset.hab;
          s.visited[s.hab] = true;
          const doneNow = s.visited.desert && s.visited.water && s.visited.sky;
          s.msg = doneNow
            ? "✅ 3가지 서식지 동물 적응 관찰 완료! 아래 생체 모방 퀴즈도 맞혀 보세요."
            : `🔍 ${HABITATS[s.hab].label} 특징을 확인했어요!`;
          meta.missions[0].done = doneNow;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-bio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.bio === "fin") {
            s.bioDone = true;
            s.msg = "🎉 정답! 오리의 물갈퀴는 수영용 오리발, 도꼬마리 열매는 찍찍이(벨크로) 발명에 영감을 주었어요!";
          } else {
            s.msg = "💡 찍찍이(벨크로)는 갈고리가 있는 도꼬마리 열매를 본뜬 발명품이에요! 물속에서 잘 헤엄치는 도구를 골라 보세요.";
          }
          meta.missions[1].done = s.bioDone;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 2학기 2단원: 지표의 변화 (강 상류·하류 & 화단 흙 vs 운동장 흙)
    // -----------------------------------------------------------------------
    case "csci2-lesson-2": {
      const s = getLabState(lesson.id, () => ({
        river: "upper",
        soil: "playground",
        sawUpper: true,
        sawLower: false,
        sawPlaySoil: false,
        sawGardenSoil: false,
        msg: "강 상류와 하류의 차이를 비교하고, 운동장 흙과 화단 흙의 물빠짐을 시험해 보세요!"
      }));

      meta = {
        title: "🏞️ 강 상류·하류 지형 변화 & 흙 물빠짐 실험실",
        subtitle: "흐르는 물의 침식·퇴적 작용과 운동장 흙·화단 흙의 물빠짐 차이를 직접 실험해 보세요.",
        missions: [
          { label: "강 상류(침식)와 하류(퇴적) 특징 모두 비교하기", done: s.sawUpper && s.sawLower },
          { label: "운동장 흙과 화단 흙 둘 다 물빠짐 테스트하기", done: s.sawPlaySoil && s.sawGardenSoil }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🌊 실험 A · 강 상류 vs 강 하류</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.river === "upper" ? " is-active" : ""}" data-riv="upper">⛰️ 강 상류</button>
              <button type="button" class="sci-opt-btn${s.river === "lower" ? " is-active" : ""}" data-riv="lower">🏖️ 강 하류</button>
            </div>
            <p class="sci-readout">${
              s.river === "upper"
                ? "⚡ 물살 빠름 → 침식(깎임) 활발!"
                : "🐢 물살 느림 → 퇴적(쌓임) 활발!"
            }</p>
            <p class="sci-scale-detail">${
              s.river === "upper"
                ? "경사가 급하고 강폭이 좁으며, 크고 모난 바위·돌이 많아요."
                : "강폭이 넓고 완만하며, 둥글고 작은 자갈과 모래가 쌓여요."
            }</p>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🪴 실험 B · 운동장 흙 vs 화단 흙 물빠짐</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.soil === "playground" ? " is-active" : ""}" data-soil="playground">🏃 운동장 흙</button>
              <button type="button" class="sci-opt-btn${s.soil === "garden" ? " is-active" : ""}" data-soil="garden">🌼 화단 흙</button>
            </div>
            <p class="sci-readout">${
              s.soil === "playground"
                ? "💧 물빠짐 빠름! (굵은 모래 알갱이 많음)"
                : "🌱 물빠짐 느림! (부식물·고운 알갱이 많아 촉촉)"
            }</p>
            <p class="sci-scale-detail">${
              s.soil === "playground"
                ? "밝은 색이며 알갱이가 굵어 물이 금방 빠져나가요."
                : "어두운 색이며 낙엽 등 부식물이 많아 식물이 잘 자라요."
            }</p>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawUpper && s.sawLower && s.sawPlaySoil && s.sawGardenSoil ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-riv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.river = btn.dataset.riv;
          if (s.river === "upper") s.sawUpper = true;
          if (s.river === "lower") s.sawLower = true;
          s.msg =
            s.river === "upper"
              ? "⛰️ 강 상류는 물살이 빨라 깎이는 침식 작용이 활발해요!"
              : "🏖️ 강 하류는 물살이 느려 흙·모래가 쌓이는 퇴적 작용이 활발해요!";
          meta.missions[0].done = s.sawUpper && s.sawLower;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-soil]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.soil = btn.dataset.soil;
          if (s.soil === "playground") s.sawPlaySoil = true;
          if (s.soil === "garden") s.sawGardenSoil = true;
          s.msg =
            s.soil === "playground"
              ? "🏃 운동장 흙은 모래 알갱이가 굵어 물이 빠르게 빠져요!"
              : "🌼 화단 흙은 부식물이 많고 알갱이가 고와 물을 오래 머금어 식물이 잘 자라요!";
          meta.missions[1].done = s.sawPlaySoil && s.sawGardenSoil;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 2학기 3단원: 물질의 상태 (고체·액체·기체 & 공기 무게)
    // -----------------------------------------------------------------------
    case "csci2-lesson-3": {
      const STATES = {
        solid: {
          label: "🧊 고체 (나무 블록)",
          shape: "변하지 않음 (일정)",
          volume: "변하지 않음 (일정)",
          desc: "다른 그릇으로 옮겨도 모양과 부피가 그대로예요."
        },
        liquid: {
          label: "💧 액체 (주스)",
          shape: "그릇에 따라 변함!",
          volume: "변하지 않음 (일정)",
          desc: "흐르는 성질이 있어 그릇 모양에 따라 모양은 변하지만 부피는 그대로예요."
        },
        gas: {
          label: "🎈 기체 (공기)",
          shape: "담긴 공간을 가득 채움 (변함)",
          volume: "압력에 따라 변함!",
          desc: "눈에 보이지 않지만 공간을 차지하고 무게가 있어요!"
        }
      };
      const s = getLabState(lesson.id, () => ({
        stateKey: "solid",
        pumps: 0,
        visited: { solid: true, liquid: false, gas: false },
        pumpedAir: false,
        msg: "고체·액체·기체 상태를 모두 관찰하고, 농구공에 공기를 넣어 무게 변화를 확인해 보세요!"
      }));
      const cur = STATES[s.stateKey];
      const allVis = s.visited.solid && s.visited.liquid && s.visited.gas;
      const ballWeight = 500 + s.pumps * 2;

      meta = {
        title: "🧊 고체 · 💧 액체 · 🎈 기체 & 공기 무게 실험실",
        subtitle: "물질의 세 상태(모양·부피 변화)를 비교하고, 공기를 넣은 농구공의 무게를 전자저울로 재어 보세요.",
        missions: [
          { label: "고체 · 액체 · 기체 3가지 상태 특징 모두 확인하기", done: allVis },
          { label: "농구공에 공기를 펌프질해 넣어 공기도 무게가 있음을 확인하기", done: s.pumpedAir }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">📦 실험 A · 물질의 세 상태 비교</span>
            <div class="sci-btn-row">
              ${Object.entries(STATES)
                .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.stateKey === k ? " is-active" : ""}" data-st="${k}">${s.visited[k] ? "✅ " : ""}${v.label}</button>`)
                .join("")}
            </div>
            <p class="sci-readout">모양: <strong>${cur.shape}</strong> · 부피: <strong>${cur.volume}</strong></p>
            <p class="sci-scale-detail">${cur.desc}</p>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🏀 실험 B · 공기 무게 전자저울 측정</span>
            <div class="sci-scale-screen">${ballWeight}.0 g (${s.pumps === 0 ? "공기 넣기 전" : `펌프질 ${s.pumps}회`})</div>
            <div class="sci-action-row">
              <button type="button" id="btn-pump-air" class="social-primary-btn">💨 공기 펌프질하기 (+2g)</button>
            </div>
            <p class="sci-scale-detail">${
              s.pumps > 0
                ? "공기를 넣으니 무게가 늘어났어요! 눈에 안 보여도 기체(공기)는 무게가 있어요."
                : "버튼을 눌러 농구공에 공기를 채워 보세요."
            }</p>
          </div>
        </div>
        <p class="social-inline-feedback ${allVis && s.pumpedAir ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-st]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.stateKey = btn.dataset.st;
          s.visited[s.stateKey] = true;
          const doneNow = s.visited.solid && s.visited.liquid && s.visited.gas;
          s.msg = doneNow
            ? "✅ 고체·액체·기체 3가지 상태 비교 완료!"
            : `🔍 ${STATES[s.stateKey].label} 성질을 확인했어요!`;
          meta.missions[0].done = doneNow;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelector("#btn-pump-air").addEventListener("click", () => {
        s.pumps = Math.min(5, s.pumps + 1);
        s.pumpedAir = true;
        s.msg = `⚖️ 농구공 무게가 ${500 + s.pumps * 2}g으로 늘었어요! 기체(공기)도 무게와 부피가 있어요!`;
        meta.missions[1].done = true;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 2학기 4단원: 소리의 성질 (세기 & 높낮이 진동 실험실)
    // -----------------------------------------------------------------------
    case "csci2-lesson-4": {
      const s = getLabState(lesson.id, () => ({
        hitPower: "soft",
        barLen: "long",
        sawSoft: false,
        sawHard: false,
        sawLong: false,
        sawShort: false,
        msg: "북을 약하게·세게 쳐 보고, 실로폰의 긴 막대와 짧은 막대를 두드려 소리의 세기와 높낮이를 비교해 보세요!"
      }));

      meta = {
        title: "🥁 소리 세기 & 🎹 소리 높낮이 진동 실험실",
        subtitle: "물체가 떨릴(진동할) 때 소리가 나며, 세게 칠수록 큰 소리, 짧은 막대일수록 높은 소리가 나는 원리를 실험해 보세요.",
        missions: [
          { label: "북을 약하게(작은 소리) & 세게(큰 소리) 둘 다 쳐 보기", done: s.sawSoft && s.sawHard },
          { label: "실로폰 긴 막대(낮은 소리) & 짧은 막대(높은 소리) 둘 다 두드리기", done: s.sawLong && s.sawShort }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">🥁 실험 A · 소리의 세기 (북 치기)</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.hitPower === "soft" ? " is-active" : ""}" data-hit="soft">🤏 약하게 치기</button>
              <button type="button" class="sci-opt-btn${s.hitPower === "hard" ? " is-active" : ""}" data-hit="hard">💥 세게 치기</button>
            </div>
            <div class="sci-eco-track" style="margin-top:8px;">
              <div class="sci-eco-fill ${s.hitPower === "hard" ? "is-top" : "is-mid1"}" style="width:${s.hitPower === "hard" ? 92 : 34}%">
                ${s.hitPower === "hard" ? "큰 떨림 → 큰 소리!" : "작은 떨림 → 작은 소리"}
              </div>
            </div>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">🎹 실험 B · 소리의 높낮이 (실로폰 막대)</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.barLen === "long" ? " is-active" : ""}" data-bar="long">📏 긴 막대 (도)</button>
              <button type="button" class="sci-opt-btn${s.barLen === "short" ? " is-active" : ""}" data-bar="short">📐 짧은 막대 (높은 도)</button>
            </div>
            <p class="sci-readout">${
              s.barLen === "long"
                ? "🎵 천천히 떨림 → 낮은 소리!"
                : "🎶 빠르게 떨림 → 높은 소리!"
            }</p>
            <p class="sci-scale-detail">같은 악기라도 길이가 짧고 팽팽하고 가늘수록 더 높은 소리가 나요!</p>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawSoft && s.sawHard && s.sawLong && s.sawShort ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-hit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.hitPower = btn.dataset.hit;
          if (s.hitPower === "soft") s.sawSoft = true;
          if (s.hitPower === "hard") s.sawHard = true;
          s.msg =
            s.hitPower === "hard"
              ? "🥁 세게 치면 북면이 크게 떨려 큰 소리가 나요! (소리의 세기)"
              : "🥁 약하게 치면 북면이 작게 떨려 작은 소리가 나요!";
          meta.missions[0].done = s.sawSoft && s.sawHard;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-bar]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.barLen = btn.dataset.bar;
          if (s.barLen === "long") s.sawLong = true;
          if (s.barLen === "short") s.sawShort = true;
          s.msg =
            s.barLen === "short"
              ? "🎹 짧은 막대는 빠르게 떨려 높은 소리가 나요! (소리의 높낮이)"
              : "🎹 긴 막대는 천천히 떨려 낮은 소리가 나요!";
          meta.missions[1].done = s.sawLong && s.sawShort;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 2학기 5단원: 소리의 반사·흡수와 방음 상자 데시벨 실험실
    // -----------------------------------------------------------------------
    case "csci2-lesson-5": {
      const BOXES = {
        glass: { label: "🪟 유리판 (단단·매끄러움)", db: 74, type: "잘 반사됨", note: "단단하고 매끄러운 표면은 소리를 잘 반사해 시끄럽게 울려요." },
        wood: { label: "🪵 나무판 (보통)", db: 58, type: "보통", note: "유리보다는 덜하지만 어느 정도 소리가 반사돼요." },
        sponge: { label: "🧽 스펀지·커튼 (부드러움·구멍 많음)", db: 36, type: "잘 흡수됨 (방음 우수!)", note: "부드럽고 작은 구멍이 많은 재료는 소리를 잘 흡수해 소음을 크게 줄여요!" }
      };
      const s = getLabState(lesson.id, () => ({
        mat: "glass",
        sawGlass: true,
        sawSponge: false,
        pickedBest: false,
        msg: "방음 상자 재료를 바꿔 소음(dB)이 어떻게 달라지는지 확인하고, 최고의 방음 재료를 골라 보세요!"
      }));
      const cur = BOXES[s.mat];

      meta = {
        title: "🔇 방음 상자 재료별 소음(dB) 비교 실험실",
        subtitle: "80 dB 자명종을 유리판·나무판·스펀지 상자에 넣고 바깥 소음 크기를 비교해 보세요.",
        missions: [
          { label: "유리판(반사)과 스펀지(흡수)의 소음 크기를 모두 측정하기", done: s.sawGlass && s.sawSponge },
          { label: "소음을 가장 잘 줄여 주는 흡음 재료 맞히기", done: s.pickedBest }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-control-box">
          <span class="sci-control-label">1. 방음 상자 안쪽 재료 선택 (원래 자명종: 80 dB)</span>
          <div class="sci-btn-row">
            ${Object.entries(BOXES)
              .map(([k, v]) => `<button type="button" class="sci-opt-btn${s.mat === k ? " is-active" : ""}" data-box="${k}">${v.label}</button>`)
              .join("")}
          </div>
        </div>
        <div class="sci-brake-track">
          <div class="sci-brake-fill" style="width:${cur.db}%">🔊 측정 소음: ${cur.db} dB (${cur.type})</div>
        </div>
        <p class="sci-scale-detail">${cur.note}</p>
        <div class="sci-check-strip">
          <span>💡 퀴즈: 음악실이나 녹음실 벽에 소리를 흡수하려고 붙이는 재료의 특징은?</span>
          <div class="sci-btn-row">
            <button type="button" class="sci-mini-choice${s.pickedBest ? " is-correct" : ""}" data-best="soft">🧽 부드럽고 구멍이 많은 재료 (스펀지·커튼·카펫)</button>
            <button type="button" class="sci-mini-choice" data-best="hard">🪟 단단하고 매끄러운 유리·대리석</button>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawGlass && s.sawSponge && s.pickedBest ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-box]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.mat = btn.dataset.box;
          if (s.mat === "glass") s.sawGlass = true;
          if (s.mat === "sponge") s.sawSponge = true;
          s.msg = `🔊 ${BOXES[s.mat].label} → ${BOXES[s.mat].db} dB! ${BOXES[s.mat].note}`;
          meta.missions[0].done = s.sawGlass && s.sawSponge;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      bodyEl.querySelectorAll("[data-best]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.best === "soft") {
            s.pickedBest = true;
            s.msg = "🎉 정답! 스펀지·커튼·카펫처럼 부드럽고 구멍이 많은 재료가 소리를 잘 흡수(흡음)해요!";
          } else {
            s.msg = "💡 단단하고 매끄러운 유리·대리석은 소리를 잘 반사해 메아리가 크게 울려요!";
          }
          meta.missions[1].done = s.pickedBest;
          if (finishIfAllDone(meta.missions)) return;
          rerender();
        });
      });
      break;
    }

    // -----------------------------------------------------------------------
    // 3학년 2학기 6단원: 공기·물 주사기 압축 & 실전화기 소리 전달 실험실
    // -----------------------------------------------------------------------
    case "csci2-lesson-6": {
      const s = getLabState(lesson.id, () => ({
        syringe: "air",
        pressed: false,
        sawAir: false,
        sawWater: false,
        stringState: "loose",
        sawTight: false,
        msg: "주사기에 공기와 물을 넣어 피스톤을 눌러 보고, 실전화기의 실을 팽팽하게 당겨 소리를 전달해 보세요!"
      }));

      meta = {
        title: "💉 공기·물 주사기 압축 & ☎️ 실전화기 소리 전달 실험실",
        subtitle: "2학기 물질의 상태와 소리 전달 원리를 두 가지 핵심 실험으로 복습해 보세요.",
        missions: [
          { label: "주사기 속 공기(압축됨)와 물(압축 안 됨) 둘 다 눌러 비교하기", done: s.sawAir && s.sawWater },
          { label: "실전화기 실을 팽팽하게 당겨 고체를 통한 소리 전달 성공하기", done: s.sawTight }
        ]
      };

      bodyEl.innerHTML = `
        <div class="sci-dual-lab">
          <div class="sci-control-box">
            <span class="sci-control-label">💉 실험 A · 끝을 막은 주사기 피스톤 누르기</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.syringe === "air" ? " is-active" : ""}" data-syr="air">🎈 공기(기체)</button>
              <button type="button" class="sci-opt-btn${s.syringe === "water" ? " is-active" : ""}" data-syr="water">💧 물(액체)</button>
            </div>
            <div class="sci-action-row">
              <button type="button" id="btn-press-syr" class="social-primary-btn">👇 피스톤 꾹 누르기</button>
            </div>
            <p class="sci-readout">${
              !s.pressed
                ? "피스톤을 눌러 보세요!"
                : s.syringe === "air"
                  ? "✅ 쑥 들어가요! (기체는 부피가 줄어들어 압축됨)"
                  : "🧱 거의 안 들어가요! (액체는 부피가 일정함)"
            }</p>
          </div>
          <div class="sci-control-box">
            <span class="sci-control-label">☎️ 실험 B · 종이컵 실전화기 소리 전달</span>
            <div class="sci-btn-row">
              <button type="button" class="sci-opt-btn${s.stringState === "loose" ? " is-active" : ""}" data-str="loose">〰️ 실이 느슨함</button>
              <button type="button" class="sci-opt-btn${s.stringState === "tight" ? " is-active" : ""}" data-str="tight">➖ 실을 팽팽하게!</button>
            </div>
            <p class="sci-readout">${
              s.stringState === "tight"
                ? "📞 또렷하게 들려요! (실의 떨림이 잘 전달됨)"
                : "🔇 소리가 잘 안 들려요! (실이 느슨해 떨림이 끊김)"
            }</p>
            <p class="sci-scale-detail">소리는 공기(기체)뿐만 아니라 실·책상 같은 고체와 물(액체)을 통해서도 전달돼요!</p>
          </div>
        </div>
        <p class="social-inline-feedback ${s.sawAir && s.sawWater && s.sawTight ? "is-ok" : "is-err"}">${s.msg}</p>
      `;

      bodyEl.querySelectorAll("[data-syr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.syringe = btn.dataset.syr;
          s.pressed = false;
          rerender();
        });
      });
      bodyEl.querySelector("#btn-press-syr").addEventListener("click", () => {
        s.pressed = true;
        if (s.syringe === "air") {
          s.sawAir = true;
          s.msg = "🎈 기체(공기)는 누르면 부피가 줄어들며 압축되고, 손을 놓으면 원래대로 돌아와요!";
        } else {
          s.sawWater = true;
          s.msg = "💧 액체(물)는 부피가 일정해 피스톤을 눌러도 거의 줄어들지 않아요!";
        }
        meta.missions[0].done = s.sawAir && s.sawWater;
        if (finishIfAllDone(meta.missions)) return;
        rerender();
      });
      bodyEl.querySelectorAll("[data-str]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.stringState = btn.dataset.str;
          if (s.stringState === "tight") {
            s.sawTight = true;
            s.msg = "☎️ 정답! 실전화기는 실을 팽팽하게 당겨야 종이컵의 떨림이 실(고체)을 타고 잘 전달돼요!";
          } else {
            s.msg = "💡 실이 느슨하면 떨림이 잘 전달되지 않아요. 팽팽하게 당겨 보세요!";
          }
          meta.missions[1].done = s.sawTight;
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
