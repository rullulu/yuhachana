// 초등학교 5학년 과학 1·2학기 12개 단원 전용 원리 도식 SVG

import { renderChanaScienceDiagramSvg } from "./chana-science-data.js?v=74";
import { renderScienceExtraDiagramSvg } from "./science-lv2-extra.js?v=74";

export function renderScienceDiagramSvg(lessonId) {
  if (typeof lessonId === "string" && lessonId.startsWith("csci")) {
    return renderChanaScienceDiagramSvg(lessonId);
  }
  const extraSvg = renderScienceExtraDiagramSvg(lessonId);
  if (extraSvg) return extraSvg;
  switch (lessonId) {
    case "sci1-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 260" role="img" aria-label="과학자의 탐구 5단계 흐름도">
          <rect x="0" y="0" width="640" height="260" rx="14" fill="#eff6ff"/>
          <text x="320" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">🔬 과학자의 탐구 과정 5단계</text>
          <!-- 5단계 박스 -->
          <rect x="18" y="54" width="106" height="84" rx="12" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
          <text x="71" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">1. 문제 인식</text>
          <text x="71" y="99" text-anchor="middle" font-size="11" fill="#475569">관찰하고</text>
          <text x="71" y="116" text-anchor="middle" font-size="11" fill="#475569">궁금증 찾기</text>

          <text x="135" y="101" text-anchor="middle" font-size="16" font-weight="700" fill="#2563eb">→</text>

          <rect x="146" y="54" width="106" height="84" rx="12" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
          <text x="199" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4338ca">2. 가설 설정</text>
          <text x="199" y="99" text-anchor="middle" font-size="11" fill="#475569">잠정적인 답</text>
          <text x="199" y="116" text-anchor="middle" font-size="11" fill="#475569">예상해 보기</text>

          <text x="263" y="101" text-anchor="middle" font-size="16" font-weight="700" fill="#4f46e5">→</text>

          <rect x="274" y="54" width="110" height="84" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <text x="329" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">3. 변인 통제</text>
          <text x="329" y="99" text-anchor="middle" font-size="11" fill="#78350f">다르게 할 1개</text>
          <text x="329" y="116" text-anchor="middle" font-size="11" fill="#78350f">나머지 모두 같게!</text>

          <text x="395" y="101" text-anchor="middle" font-size="16" font-weight="700" fill="#d97706">→</text>

          <rect x="406" y="54" width="102" height="84" rx="12" fill="#ffffff" stroke="#0891b2" stroke-width="2"/>
          <text x="457" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e7490">4. 자료 변환</text>
          <text x="457" y="99" text-anchor="middle" font-size="11" fill="#475569">표·그래프로</text>
          <text x="457" y="116" text-anchor="middle" font-size="11" fill="#475569">한눈에 해석</text>

          <text x="519" y="101" text-anchor="middle" font-size="16" font-weight="700" fill="#0891b2">→</text>

          <rect x="530" y="54" width="92" height="84" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="576" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">5. 결론 도출</text>
          <text x="576" y="99" text-anchor="middle" font-size="11" fill="#14532d">가설이 맞는지</text>
          <text x="576" y="116" text-anchor="middle" font-size="11" fill="#14532d">최종 판단</text>

          <!-- 하단 변인 통제 핵심 박스 -->
          <rect x="28" y="158" width="584" height="84" rx="14" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
          <text x="320" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e40af">⚖️ 공정한 실험의 핵심 = 변인 통제 (예: 효모 발효 실험)</text>
          <text x="172" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">다르게 할 조건 (딱 1가지!)</text>
          <text x="172" y="228" text-anchor="middle" font-size="11.5" fill="#475569">물의 온도 (따뜻한 물 vs 차가운 물)</text>
          <line x1="320" y1="194" x2="320" y2="234" stroke="#cbd5e1" stroke-width="2"/>
          <text x="468" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">같게 할 조건 (나머지 모두!)</text>
          <text x="468" y="228" text-anchor="middle" font-size="11.5" fill="#475569">효모 양 · 설탕 양 · 물의 양 · 시험관 크기</text>
        </svg>`;

    case "sci1-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="열의 이동: 전도, 대류, 단열과 열평형 원리 도식">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#fff7ed"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#9a3412">🔥 열은 항상 온도가 높은 곳 → 낮은 곳으로 이동해요!</text>
          <!-- 전도 -->
          <rect x="18" y="48" width="192" height="202" rx="14" fill="#ffffff" stroke="#f97316" stroke-width="2"/>
          <text x="114" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#c2410c">1. 전도 (고체)</text>
          <rect x="38" y="106" width="152" height="22" rx="6" fill="url(#heatGrad)"/>
          <defs>
            <linearGradient id="heatGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#ef4444"/>
              <stop offset="50%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#60a5fa"/>
            </linearGradient>
          </defs>
          <text x="46" y="99" font-size="18">🔥</text>
          <text x="114" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c">고체를 따라 차례로 이동 →</text>
          <text x="114" y="176" text-anchor="middle" font-size="11.5" fill="#334155">• 빠름: 금속 (구리·철)</text>
          <text x="114" y="196" text-anchor="middle" font-size="11.5" fill="#334155">• 느림: 유리 · 나무 · 플라스틱</text>
          <text x="114" y="226" text-anchor="middle" font-size="11" fill="#64748b">예) 뜨거운 국 속 쇠숟가락</text>

          <!-- 대류 -->
          <rect x="224" y="48" width="192" height="202" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="320" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">2. 대류 (액체·기체)</text>
          <rect x="268" y="92" width="104" height="66" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
          <path d="M298 146 C286 125 286 110 318 104" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
          <polygon points="324,104 313,98 314,110" fill="#ef4444"/>
          <path d="M342 108 C354 126 354 142 324 148" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <polygon points="318,148 329,142 328,154" fill="#2563eb"/>
          <text x="320" y="180" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">따뜻한 물·공기 ↑ 위로</text>
          <text x="320" y="199" text-anchor="middle" font-size="11.5" fill="#2563eb" font-weight="700">차가운 물·공기 ↓ 아래로</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" fill="#64748b">예) 난방기 아래 · 에어컨 위</text>

          <!-- 단열 & 열평형 -->
          <rect x="430" y="48" width="192" height="202" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="526" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#15803d">3. 단열 · 열평형</text>
          <rect x="448" y="92" width="156" height="66" rx="10" fill="#dcfce7"/>
          <text x="526" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">🛡️ 단열 (열 이동 막기)</text>
          <text x="526" y="134" text-anchor="middle" font-size="11" fill="#14532d">스티로폼 · 솜 · 보온병 · 이중창</text>
          <text x="526" y="150" text-anchor="middle" font-size="11" fill="#14532d">온도를 오래 유지해요!</text>
          <rect x="448" y="170" width="156" height="64" rx="10" fill="#fef3c7"/>
          <text x="526" y="192" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">⚖️ 열평형</text>
          <text x="526" y="212" text-anchor="middle" font-size="11" fill="#78350f">접촉한 두 물체의 온도가</text>
          <text x="526" y="226" text-anchor="middle" font-size="11" fill="#78350f">결국 같아지는 상태</text>
        </svg>`;

    case "sci1-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="태양계 8개 행성 순서와 별과 행성의 차이">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#0f172a"/>
          <text x="320" y="28" text-anchor="middle" font-size="14.5" font-weight="700" fill="#f8fafc">🪐 태양계 8개 행성 순서 (태양에서 가까운 순)</text>
          <!-- 태양 -->
          <circle cx="32" cy="116" r="46" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>
          <text x="38" y="121" text-anchor="middle" font-size="13" font-weight="700" fill="#78350f">태양</text>
          <!-- 8행성 -->
          <circle cx="106" cy="116" r="7" fill="#94a3b8"/>
          <text x="106" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">1.수성</text>
          <circle cx="152" cy="116" r="11" fill="#fbbf24"/>
          <text x="152" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fde68a">2.금성</text>
          <circle cx="204" cy="116" r="12" fill="#38bdf8"/>
          <text x="204" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7dd3fc">3.지구</text>
          <circle cx="254" cy="116" r="9" fill="#f87171"/>
          <text x="254" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fca5a5">4.화성</text>
          <circle cx="332" cy="116" r="28" fill="#fb923c" stroke="#fed7aa" stroke-width="2"/>
          <text x="332" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#fdba74">5.목성(최대)</text>
          <ellipse cx="430" cy="116" rx="38" ry="10" fill="none" stroke="#fde68a" stroke-width="4"/>
          <circle cx="430" cy="116" r="22" fill="#eab308"/>
          <text x="430" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#fef08a">6.토성(고리)</text>
          <circle cx="516" cy="116" r="16" fill="#67e8f9"/>
          <text x="516" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a5f3fc">7.천왕성</text>
          <circle cx="586" cy="116" r="16" fill="#3b82f6"/>
          <text x="586" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#93c5fd">8.해왕성</text>
          <!-- 하단 요약 -->
          <rect x="24" y="182" width="284" height="66" rx="10" fill="rgba(255,255,255,0.1)" stroke="#475569"/>
          <text x="166" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fde047">⭐ 별(항성) vs 🪐 행성</text>
          <text x="166" y="226" text-anchor="middle" font-size="11" fill="#e2e8f0">별(태양): 스스로 빛을 냄</text>
          <text x="166" y="241" text-anchor="middle" font-size="11" fill="#cbd5e1">행성(지구·목성): 태양 빛을 반사함</text>

          <rect x="332" y="182" width="284" height="66" rx="10" fill="rgba(255,255,255,0.1)" stroke="#475569"/>
          <text x="474" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7dd3fc">🧭 북쪽 하늘 별자리 & 북극성</text>
          <text x="474" y="226" text-anchor="middle" font-size="11" fill="#e2e8f0">북두칠성 끝 두 별 × 5배 거리 → 북극성</text>
          <text x="474" y="241" text-anchor="middle" font-size="11" fill="#cbd5e1">카시오페이아자리로도 북극성을 찾아요!</text>
        </svg>`;

    case "sci1-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="용해와 용액: 용질 + 용매 = 용액과 무게 보존">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#ecfeff"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#155e75">🧪 용질 + 용매 = 용액 (무게는 그대로 보존!)</text>
          <!-- 등식 카드 -->
          <rect x="26" y="48" width="158" height="92" rx="14" fill="#ffffff" stroke="#06b6d4" stroke-width="2"/>
          <text x="105" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#0e7490">🧂 용질 (녹는 물질)</text>
          <text x="105" y="100" text-anchor="middle" font-size="12" fill="#334155">설탕 · 소금 · 백반</text>
          <text x="105" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0891b2">예) 설탕 20g</text>

          <text x="206" y="102" text-anchor="middle" font-size="24" font-weight="700" fill="#0e7490">+</text>

          <rect x="228" y="48" width="158" height="92" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
          <text x="307" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">💧 용매 (녹이는 물질)</text>
          <text x="307" y="100" text-anchor="middle" font-size="12" fill="#334155">물</text>
          <text x="307" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">예) 물 100g</text>

          <text x="408" y="102" text-anchor="middle" font-size="24" font-weight="700" fill="#0e7490">=</text>

          <rect x="430" y="48" width="184" height="92" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
          <text x="522" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">🥤 용액 (고르게 섞임)</text>
          <text x="522" y="100" text-anchor="middle" font-size="12" fill="#14532d">설탕물 (투명·가라앉지 않음)</text>
          <text x="522" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">무게 = 120g 그대로!</text>

          <!-- 하단 2핵심 -->
          <rect x="26" y="158" width="286" height="88" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="169" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b45309">🌡️ 물의 온도 ↑ → 더 많이 녹음!</text>
          <text x="169" y="208" text-anchor="middle" font-size="12" fill="#334155">따뜻한 물일수록 설탕·백반이 더 잘 녹고</text>
          <text x="169" y="228" text-anchor="middle" font-size="12" fill="#334155">녹는 양도 많아져요. (물질마다 다름)</text>

          <rect x="328" y="158" width="286" height="88" rx="14" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
          <text x="471" y="184" text-anchor="middle" font-size="13.5" font-weight="700" fill="#be185d">🍅 용액의 진하기 비교</text>
          <text x="471" y="208" text-anchor="middle" font-size="12" fill="#334155">진한 용액일수록 방울토마토·메추리알이</text>
          <text x="471" y="228" text-anchor="middle" font-size="12" fill="#334155">더 높이 떠오르고 색이 더 진해져요!</text>
        </svg>`;

    case "sci1-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="다양한 생물 분류: 균류, 원생생물, 세균">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#f0fdf4"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">🔬 동물·식물 말고도 다양한 생물이 살아요!</text>
          <!-- 균류 -->
          <rect x="20" y="48" width="188" height="198" rx="14" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <text x="114" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#92400e">🍄 균류</text>
          <text x="114" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">버섯 · 곰팡이 · 효모</text>
          <text x="114" y="128" text-anchor="middle" font-size="11.5" fill="#475569">• 광합성 못함 (식물 X)</text>
          <text x="114" y="148" text-anchor="middle" font-size="11.5" fill="#475569">• 따뜻하고 축축한 곳</text>
          <text x="114" y="168" text-anchor="middle" font-size="11.5" fill="#475569">• 포자로 번식해요</text>
          <rect x="34" y="188" width="160" height="44" rx="8" fill="#fef3c7"/>
          <text x="114" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">활용: 된장·간장·빵(효모)</text>
          <text x="114" y="223" text-anchor="middle" font-size="10.5" fill="#b45309">주의: 음식 상하게 함</text>

          <!-- 원생생물 -->
          <rect x="226" y="48" width="188" height="198" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="320" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0369a1">🦠 원생생물</text>
          <text x="320" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">짚신벌레 · 해캄 · 아메바</text>
          <text x="320" y="128" text-anchor="middle" font-size="11.5" fill="#475569">• 주로 연못·하천 물속</text>
          <text x="320" y="148" text-anchor="middle" font-size="11.5" fill="#475569">• 현미경으로 관찰해요</text>
          <text x="320" y="168" text-anchor="middle" font-size="11.5" fill="#475569">• 해캄: 초록색(광합성)</text>
          <rect x="240" y="188" width="160" height="44" rx="8" fill="#e0f2fe"/>
          <text x="320" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">역할: 물속 산소 공급</text>
          <text x="320" y="223" text-anchor="middle" font-size="10.5" fill="#0c4a6e">물속 먹이 역할 수행</text>

          <!-- 세균 -->
          <rect x="432" y="48" width="188" height="198" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="526" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#5b21b6">🧬 세균</text>
          <text x="526" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">유산균 · 대장균 · 구균</text>
          <text x="526" y="128" text-anchor="middle" font-size="11.5" fill="#475569">• 크기가 가장 작고 단순</text>
          <text x="526" y="148" text-anchor="middle" font-size="11.5" fill="#475569">• 공·막대·나선 모양</text>
          <text x="526" y="168" text-anchor="middle" font-size="11.5" fill="#475569">• 빠르게 번식해요</text>
          <rect x="446" y="188" width="160" height="44" rx="8" fill="#f3e8ff"/>
          <text x="526" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">활용: 김치·요구르트·의약품</text>
          <text x="526" y="223" text-anchor="middle" font-size="10.5" fill="#6d28d9">주의: 질병·식중독 원인</text>
        </svg>`;

    case "sci1-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="1학기 과학 탐구 심화 핵심 정리 도식">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#f8fafc"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">✨ 1학기 과학 탐구 심화 4대 핵심 원리</text>
          <rect x="20" y="48" width="290" height="94" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>
          <text x="165" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#9a3412">🪟 이중창 · 단열 원리</text>
          <text x="165" y="98" text-anchor="middle" font-size="11.5" fill="#334155">두 유리 사이 공기층이 열 이동(전도·대류)을</text>
          <text x="165" y="118" text-anchor="middle" font-size="11.5" fill="#334155">막아 겨울엔 따뜻, 여름엔 시원하게 유지!</text>

          <rect x="330" y="48" width="290" height="94" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
          <text x="475" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#3730a3">🌕 공전과 위성</text>
          <text x="475" y="98" text-anchor="middle" font-size="11.5" fill="#334155">행성은 태양 주위를 공전하고,</text>
          <text x="475" y="118" text-anchor="middle" font-size="11.5" fill="#334155">달 같은 위성은 행성 주위를 공전해요.</text>

          <rect x="20" y="156" width="290" height="94" rx="14" fill="#ecfeff" stroke="#22d3ee" stroke-width="2"/>
          <text x="165" y="182" text-anchor="middle" font-size="13.5" font-weight="700" fill="#155e75">💎 포화 용액 & 결정 석출</text>
          <text x="165" y="206" text-anchor="middle" font-size="11.5" fill="#334155">뜨거운 포화 용액을 차갑게 식히면</text>
          <text x="165" y="226" text-anchor="middle" font-size="11.5" fill="#334155">녹지 못한 용질이 고체 결정으로 나타나요!</text>

          <rect x="330" y="156" width="290" height="94" rx="14" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>
          <text x="475" y="182" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">🧫 발효 · 항생제 · 손 씻기</text>
          <text x="475" y="206" text-anchor="middle" font-size="11.5" fill="#334155">미생물의 발효(김치·치즈)와 항생제(페니실린)</text>
          <text x="475" y="226" text-anchor="middle" font-size="11.5" fill="#334155">활용 + 철저한 손 씻기로 질병 예방!</text>
        </svg>`;

    case "sci2-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 260" role="img" aria-label="재미있는 나의 탐구: 반복 측정 평균과 그래프 선택">
          <rect x="0" y="0" width="640" height="260" rx="14" fill="#eff6ff"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">📊 정확한 탐구: 여러 번 측정 평균 & 알맞은 그래프 선택</text>
          <!-- 왼쪽: 평균과 오차 -->
          <rect x="20" y="48" width="288" height="192" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
          <text x="164" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">🎯 왜 3번 이상 측정할까요?</text>
          <text x="164" y="106" text-anchor="middle" font-size="12" fill="#334155">1회: 11cm · 2회: 12cm · 3회: 13cm</text>
          <rect x="44" y="122" width="240" height="44" rx="10" fill="#dbeafe"/>
          <text x="164" y="149" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">평균 = (11 + 12 + 13) ÷ 3 = 12cm</text>
          <text x="164" y="192" text-anchor="middle" font-size="11.5" fill="#475569">측정 오차를 줄여 결과를 더 정확하고</text>
          <text x="164" y="212" text-anchor="middle" font-size="11.5" fill="#475569">믿을 수 있게 만들어요!</text>

          <!-- 오른쪽: 그래프 비교 -->
          <rect x="330" y="48" width="290" height="192" rx="14" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
          <text x="475" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#047857">📈 상황에 맞는 그래프 고르기</text>
          <rect x="348" y="92" width="254" height="62" rx="10" fill="#ecfdf5"/>
          <text x="475" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">📊 막대그래프</text>
          <text x="475" y="136" text-anchor="middle" font-size="11.5" fill="#334155">항목별 크기·양을 비교할 때 (종이비행기 종류별 거리)</text>
          <rect x="348" y="164" width="254" height="62" rx="10" fill="#fef3c7"/>
          <text x="475" y="186" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">📉 꺾은선그래프</text>
          <text x="475" y="208" text-anchor="middle" font-size="11.5" fill="#334155">시간에 따른 연속적인 변화 (식물 키·기온 변화)</text>
        </svg>`;

    case "sci2-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="생태계 먹이 피라미드와 생산자, 소비자, 분해자">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#f0fdf4"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">🌿 생태계 먹이 피라미드 & 분해자 순환</text>
          <!-- 피라미드 -->
          <polygon points="210,48 164,96 256,96" fill="#f97316"/>
          <text x="210" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">🦅 최종 소비자</text>
          <polygon points="158,100 262,100 300,148 120,148" fill="#f59e0b"/>
          <text x="210" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🐸 2차 소비자 (개구리·뱀)</text>
          <polygon points="114,152 306,152 344,198 76,198" fill="#22c55e"/>
          <text x="210" y="181" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">🦗 1차 소비자 (메뚜기·토끼)</text>
          <polygon points="70,202 350,202 388,248 32,248" fill="#15803d"/>
          <text x="210" y="231" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">🌱 생산자 (식물 · 햇빛으로 양분 생산 · 수 가장 많음!)</text>

          <!-- 오른쪽: 분해자 & 비생물 요소 -->
          <rect x="408" y="52" width="212" height="92" rx="14" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>
          <text x="514" y="78" text-anchor="middle" font-size="13.5" font-weight="700" fill="#5b21b6">🍄 분해자 (버섯·곰팡이·세균)</text>
          <text x="514" y="102" text-anchor="middle" font-size="11.5" fill="#334155">죽은 생물과 배설물을 분해해</text>
          <text x="514" y="122" text-anchor="middle" font-size="11.5" fill="#334155">다시 자연으로 돌려보내요!</text>

          <rect x="408" y="156" width="212" height="92" rx="14" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="514" y="182" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">☀️ 비생물 요소 & 평형</text>
          <text x="514" y="206" text-anchor="middle" font-size="11.5" fill="#334155">햇빛 · 물 · 온도 · 흙 · 공기</text>
          <text x="514" y="226" text-anchor="middle" font-size="11.5" fill="#334155">먹이 그물이 복잡할수록 평형 유지!</text>
        </svg>`;

    case "sci2-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="낮의 해풍과 밤의 육풍, 그리고 응결 원리">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#f0f9ff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#0369a1">🌬️ 바람은 고기압 → 저기압! 낮에는 해풍, 밤에는 육풍</text>
          <!-- 낮: 해풍 -->
          <rect x="20" y="44" width="290" height="148" rx="14" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
          <text x="165" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#a16207">☀️ 낮 · 해풍 (바다 → 육지)</text>
          <rect x="34" y="136" width="128" height="42" rx="8" fill="#38bdf8"/>
          <text x="98" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">바다 (덜 뜨거움)</text>
          <text x="98" y="170" text-anchor="middle" font-size="11" fill="#e0f2fe">고기압</text>
          <rect x="168" y="136" width="128" height="42" rx="8" fill="#d97706"/>
          <text x="232" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">육지 (빨리 뜨거움)</text>
          <text x="232" y="170" text-anchor="middle" font-size="11" fill="#fef3c7">저기압 (공기 ↑)</text>
          <path d="M110 116 L216 116" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
          <polygon points="224,116 212,109 212,123" fill="#0284c7"/>
          <text x="165" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">해풍 (바다에서 육지로) →</text>

          <!-- 밤: 육풍 -->
          <rect x="330" y="44" width="290" height="148" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <text x="475" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#fde047">🌙 밤 · 육풍 (육지 → 바다)</text>
          <rect x="344" y="136" width="128" height="42" rx="8" fill="#0284c7"/>
          <text x="408" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">바다 (천천히 식음)</text>
          <text x="408" y="170" text-anchor="middle" font-size="11" fill="#bae6fd">저기압 (공기 ↑)</text>
          <rect x="478" y="136" width="128" height="42" rx="8" fill="#475569"/>
          <text x="542" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">육지 (빨리 식음)</text>
          <text x="542" y="170" text-anchor="middle" font-size="11" fill="#e2e8f0">고기압</text>
          <path d="M532 116 L426 116" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
          <polygon points="418,116 430,109 430,123" fill="#38bdf8"/>
          <text x="475" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#7dd3fc">← 육풍 (육지에서 바다로)</text>

          <!-- 하단 응결 -->
          <rect x="20" y="204" width="600" height="50" rx="12" fill="#ffffff" stroke="#7dd3fc" stroke-width="2"/>
          <text x="320" y="226" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0c4a6e">💧 수증기가 차가워져 물방울로 변하는 현상 = 응결</text>
          <text x="320" y="244" text-anchor="middle" font-size="11.5" fill="#475569">풀잎에 맺힘 = 이슬 · 지표 근처 떠 있음 = 안개 · 하늘 높이 떠 있음 = 구름</text>
        </svg>`;

    case "sci2-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 260" role="img" aria-label="물체의 운동과 속력 공식: 속력 = 이동 거리 ÷ 걸린 시간">
          <rect x="0" y="0" width="640" height="260" rx="14" fill="#fefce8"/>
          <text x="320" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#854d0e">🏎️ 물체의 빠르기 비교 & 속력 공식</text>
          <!-- 속력 공식 -->
          <rect x="120" y="48" width="400" height="66" rx="16" fill="#ca8a04"/>
          <text x="320" y="78" text-anchor="middle" font-size="19" font-weight="700" fill="#ffffff">속력 = 이동 거리 ÷ 걸린 시간</text>
          <text x="320" y="102" text-anchor="middle" font-size="12" fill="#fef9c3">예) 100m를 20초에 달리면 → 100 ÷ 20 = 초속 5m (5 m/s)</text>

          <!-- 비교 방법 2가지 -->
          <rect x="22" y="132" width="286" height="108" rx="14" fill="#ffffff" stroke="#eab308" stroke-width="2"/>
          <text x="165" y="158" text-anchor="middle" font-size="13.5" font-weight="700" fill="#a16207">📏 같은 거리를 이동할 때</text>
          <text x="165" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#16a34a">걸린 시간이 짧을수록 빠르다!</text>
          <text x="165" y="206" text-anchor="middle" font-size="11.5" fill="#475569">예) 50m 달리기: 8초가 10초보다 빠름</text>
          <text x="165" y="226" text-anchor="middle" font-size="11" fill="#64748b">단위: m/s (초속), km/h (시속)</text>

          <rect x="332" y="132" width="286" height="108" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
          <text x="475" y="158" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d4ed8">⏱️ 같은 시간 동안 이동할 때</text>
          <text x="475" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#16a34a">이동 거리가 길수록 빠르다!</text>
          <text x="475" y="206" text-anchor="middle" font-size="11.5" fill="#475569">예) 10초 동안: 80m 이동이 50m보다 빠름</text>
          <text x="475" y="226" text-anchor="middle" font-size="11" fill="#64748b">교통안전: 안전띠 · 헬멧 · 제한속도 준수</text>
        </svg>`;

    case "sci2-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="산성, 중성, 염기성 용액과 지시약 3종 색 변화표">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#fdf2f8"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#831843">🧫 지시약 3종 색 변화표 (산성 · 중성 · 염기성)</text>
          <!-- 헤더 행 -->
          <rect x="20" y="44" width="150" height="34" rx="8" fill="#475569"/>
          <text x="95" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">지시약 종류</text>
          <rect x="176" y="44" width="150" height="34" rx="8" fill="#dc2626"/>
          <text x="251" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">🍋 산성 (식초·레몬)</text>
          <rect x="332" y="44" width="128" height="34" rx="8" fill="#64748b"/>
          <text x="396" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">💧 중성 (물)</text>
          <rect x="466" y="44" width="154" height="34" rx="8" fill="#2563eb"/>
          <text x="543" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">🧼 염기성 (비눗물)</text>

          <!-- 행 1: 리트머스 -->
          <rect x="20" y="84" width="150" height="52" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="95" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">리트머스 종이</text>
          <rect x="176" y="84" width="150" height="52" rx="8" fill="#fee2e2" stroke="#fca5a5"/>
          <text x="251" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">푸른색 → 붉은색</text>
          <text x="251" y="125" text-anchor="middle" font-size="10.5" fill="#991b1b">(산성 = 붉게!)</text>
          <rect x="332" y="84" width="128" height="52" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="396" y="114" text-anchor="middle" font-size="12" fill="#475569">변화 없음</text>
          <rect x="466" y="84" width="154" height="52" rx="8" fill="#dbeafe" stroke="#93c5fd"/>
          <text x="543" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">붉은색 → 푸른색</text>
          <text x="543" y="125" text-anchor="middle" font-size="10.5" fill="#1e40af">(염기성 = 푸르게!)</text>

          <!-- 행 2: 페놀프탈레인 -->
          <rect x="20" y="142" width="150" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="95" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">페놀프탈레인</text>
          <rect x="176" y="142" width="150" height="48" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="251" y="170" text-anchor="middle" font-size="12" fill="#475569">변화 없음 (무색)</text>
          <rect x="332" y="142" width="128" height="48" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="396" y="170" text-anchor="middle" font-size="12" fill="#475569">변화 없음 (무색)</text>
          <rect x="466" y="142" width="154" height="48" rx="8" fill="#fce7f3" stroke="#f472b6"/>
          <text x="543" y="170" text-anchor="middle" font-size="12.5" font-weight="700" fill="#be185d">붉은색(분홍)으로!</text>

          <!-- 행 3: 붉은 양배추 -->
          <rect x="20" y="196" width="150" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="95" y="227" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">붉은 양배추 지시약</text>
          <rect x="176" y="196" width="150" height="54" rx="8" fill="#ffe4e6" stroke="#fb7185"/>
          <text x="251" y="227" text-anchor="middle" font-size="12.5" font-weight="700" fill="#be123c">붉은색 계열</text>
          <rect x="332" y="196" width="128" height="54" rx="8" fill="#f3e8ff" stroke="#c084fc"/>
          <text x="396" y="227" text-anchor="middle" font-size="12" font-weight="700" fill="#6b21a8">보라색 유지</text>
          <rect x="466" y="196" width="154" height="54" rx="8" fill="#fef9c3" stroke="#84cc16"/>
          <text x="543" y="227" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3f6212">푸른색 · 노란색 계열</text>
        </svg>`;

    case "sci2-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="2학기 과학 탐구 심화 4대 핵심 원리 도식">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#f8fafc"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">🚀 2학기 과학 탐구 심화 4대 핵심 정리</text>
          <rect x="20" y="48" width="290" height="94" rx="14" fill="#f0fdf4" stroke="#22c55e" stroke-width="2"/>
          <text x="165" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">🌿 생태 피라미드 & 환경 보호</text>
          <text x="165" y="98" text-anchor="middle" font-size="11.5" fill="#334155">아래(생산자)가 넓고 위(최종 소비자)가 좁음</text>
          <text x="165" y="118" text-anchor="middle" font-size="11.5" fill="#334155">환경 오염은 생태계 평형을 깨뜨려요!</text>

          <rect x="330" y="48" width="290" height="94" rx="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
          <text x="475" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e40af">🌦️ 기단과 우리나라 계절 날씨</text>
          <text x="475" y="98" text-anchor="middle" font-size="11.5" fill="#334155">여름: 북태평양 기단 (덥고 습함)</text>
          <text x="475" y="118" text-anchor="middle" font-size="11.5" fill="#334155">겨울: 시베리아 기단 (춥고 건조함)</text>

          <rect x="20" y="156" width="290" height="94" rx="14" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
          <text x="165" y="182" text-anchor="middle" font-size="13.5" font-weight="700" fill="#854d0e">🚗 속력 ↑ → 제동거리 크게 증가!</text>
          <text x="165" y="206" text-anchor="middle" font-size="11.5" fill="#334155">차가 빠를수록, 빗길·눈길일수록</text>
          <text x="165" y="226" text-anchor="middle" font-size="11.5" fill="#334155">브레이크 후 멈추는 제동거리가 훨씬 길어요!</text>

          <rect x="330" y="156" width="290" height="94" rx="14" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>
          <text x="475" y="182" text-anchor="middle" font-size="13.5" font-weight="700" fill="#9d174d">🍋 구연산(산성) & 🧼 베이킹소다(염기성)</text>
          <text x="475" y="206" text-anchor="middle" font-size="11.5" fill="#334155">물때·생선 비린내 제거 → 산성(구연산·식초)</text>
          <text x="475" y="226" text-anchor="middle" font-size="11.5" fill="#334155">기름때·찌든 때 제거 → 염기성(베이킹소다)</text>
        </svg>`;

    default:
      return "";
  }
}
