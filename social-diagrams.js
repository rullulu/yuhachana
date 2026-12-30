// 초등학교 5학년 사회 1·2학기 12개 단원 전용 교육 도식 SVG

import { renderChanaSocialDiagramSvg } from "./chana-social-data.js?v=72";
import { renderSocialExtraDiagramSvg } from "./social-lv2-extra.js?v=72";

export function renderSocialDiagramSvg(lessonId) {
  if (typeof lessonId === "string" && lessonId.startsWith("csoc")) {
    return renderChanaSocialDiagramSvg(lessonId);
  }
  const extraSvg = renderSocialExtraDiagramSvg(lessonId);
  if (extraSvg) return extraSvg;
  switch (lessonId) {
    case "soc1-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 280" role="img" aria-label="우리나라의 영역 도식: 영토, 영해, 영공과 독도">
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#dbeafe"/>
              <stop offset="100%" stop-color="#eff6ff"/>
            </linearGradient>
            <linearGradient id="sea1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="640" height="170" rx="14" fill="url(#sky1)"/>
          <rect x="0" y="170" width="640" height="110" rx="0" fill="url(#sea1)"/>
          <!-- 영공 영역 -->
          <rect x="120" y="18" width="400" height="140" rx="14" fill="rgba(59,130,246,0.12)" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="320" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="#1e3a8a">✈️ 영공 (영토와 영해 위의 하늘)</text>
          <text x="320" y="64" text-anchor="middle" font-size="12" fill="#334155">외국 항공기는 허가 없이 들어올 수 없음</text>
          <!-- 영토 (한반도 + 섬) -->
          <path d="M220 175 L255 110 L315 95 L380 120 L405 175 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
          <path d="M265 135 L310 112 L345 138" fill="none" stroke="#166534" stroke-width="2" stroke-linecap="round"/>
          <text x="312" y="156" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">🏔️ 영토 (한반도 + 부속 섬)</text>
          <!-- 독도 -->
          <path d="M476 175 L488 148 L498 164 L506 150 L516 175 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
          <rect x="444" y="114" width="112" height="28" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <text x="500" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">🏝️ 가장 동쪽 · 독도</text>
          <!-- 영해 12해리 -->
          <line x1="120" y1="204" x2="220" y2="204" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="5 3"/>
          <line x1="405" y1="204" x2="520" y2="204" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="5 3"/>
          <line x1="120" y1="170" x2="120" y2="232" stroke="#bae6fd" stroke-width="2"/>
          <line x1="520" y1="170" x2="520" y2="232" stroke="#bae6fd" stroke-width="2"/>
          <text x="170" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">기준선 ~ 12해리</text>
          <text x="462" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">기준선 ~ 12해리</text>
          <rect x="212" y="220" width="216" height="42" rx="12" fill="rgba(255,255,255,0.92)"/>
          <text x="320" y="239" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">🌊 영해 (우리 주권이 미치는 바다)</text>
          <text x="320" y="255" text-anchor="middle" font-size="11.5" fill="#475569">북위 33°~43° · 동경 124°~132°</text>
        </svg>`;

    case "soc1-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 280" role="img" aria-label="우리나라 동고서저 지형 단면도와 계절풍">
          <rect x="0" y="0" width="640" height="280" rx="14" fill="#f0f9ff"/>
          <!-- 제목 배지 -->
          <rect x="190" y="12" width="260" height="30" rx="15" fill="#15803d"/>
          <text x="320" y="32" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">동고서저(東高西低) 한반도 단면도</text>
          <!-- 계절풍 표시 -->
          <rect x="22" y="54" width="192" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="118" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">❄️ 겨울 · 북서 계절풍</text>
          <text x="118" y="90" text-anchor="middle" font-size="11" fill="#334155">대륙에서 → 춥고 건조함</text>
          <rect x="426" y="54" width="192" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <text x="522" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">☀️ 여름 · 남동 계절풍</text>
          <text x="522" y="90" text-anchor="middle" font-size="11" fill="#334155">바다에서 → 덥고 비 많음</text>
          <!-- 바다 -->
          <rect x="0" y="210" width="150" height="70" fill="#38bdf8"/>
          <rect x="510" y="210" width="130" height="70" fill="#0369a1"/>
          <!-- 갯벌 -->
          <path d="M92 210 Q140 198 185 206 L185 235 L92 235 Z" fill="#a8a29e"/>
          <!-- 지형 단면 (서쪽 낮고 동쪽 높음) -->
          <path d="M150 210 L215 198 L295 190 L375 148 L435 94 L478 145 L515 210 L515 280 L150 280 Z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
          <!-- 하천 흐름 화살표 -->
          <path d="M402 152 Q330 185 218 194" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="214,194 226,188 225,200" fill="#0284c7"/>
          <text x="310" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">← 큰 하천이 서쪽으로 흐름</text>
          <!-- 라벨 -->
          <text x="60" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">서해(황해)</text>
          <text x="138" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#292524">🦀 갯벌 넓음</text>
          <text x="255" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">🌾 서쪽 · 넓은 평야</text>
          <text x="435" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">⛰️ 동쪽 · 높은 산맥</text>
          <text x="435" y="156" text-anchor="middle" font-size="11" fill="#166534">(태백산맥 등)</text>
          <text x="576" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">동해</text>
          <text x="576" y="260" text-anchor="middle" font-size="11" fill="#bae6fd">수심 깊음·단조로움</text>
        </svg>`;

    case "soc1-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="인구 변화와 도시화, 국토 균형 발전 도식">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#fffbeb"/>
          <!-- 왼쪽: 이촌향도 & 수도권 집중 -->
          <rect x="18" y="18" width="290" height="114" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="163" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">1. 도시화 · 이촌향도</text>
          <rect x="34" y="56" width="82" height="58" rx="10" fill="#ecfdf5" stroke="#10b981"/>
          <text x="75" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">🌾 촌락</text>
          <text x="75" y="100" text-anchor="middle" font-size="11" fill="#047857">인구 감소</text>
          <path d="M126 85 L178 85" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
          <polygon points="186,85 174,77 174,93" fill="#d97706"/>
          <text x="155" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">일자리·교육</text>
          <rect x="192" y="56" width="102" height="58" rx="10" fill="#fef3c7" stroke="#f59e0b"/>
          <text x="243" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">🏙️ 대도시·수도권</text>
          <text x="243" y="100" text-anchor="middle" font-size="11" fill="#b45309">인구 약 50% 집중</text>
          <!-- 오른쪽: 저출산 고령화 -->
          <rect x="330" y="18" width="292" height="114" rx="14" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
          <text x="476" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#3730a3">2. 저출산 · 고령화</text>
          <rect x="348" y="56" width="120" height="58" rx="10" fill="#eef2ff" stroke="#818cf8"/>
          <text x="408" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#3730a3">🍼 저출산 ↓</text>
          <text x="408" y="100" text-anchor="middle" font-size="11" fill="#4338ca">출생아 수 감소</text>
          <rect x="484" y="56" width="122" height="58" rx="10" fill="#fdf2f8" stroke="#ec4899"/>
          <text x="545" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#9d174d">🧓 고령화 ↑</text>
          <text x="545" y="100" text-anchor="middle" font-size="11" fill="#be185d">노인 비율 증가</text>
          <!-- 하단: 교통 발달 & 균형 발전 -->
          <rect x="18" y="148" width="604" height="104" rx="14" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="320" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">3. 교통망 발달 & 국토 균형 발전</text>
          <rect x="38" y="188" width="260" height="48" rx="10" fill="#e0f2fe"/>
          <text x="168" y="209" text-anchor="middle" font-size="13" font-weight="700" fill="#0c4a6e">🚄 고속 철도(KTX) · 고속 국도</text>
          <text x="168" y="227" text-anchor="middle" font-size="11.5" fill="#0369a1">전국 어디든 하루 만에 오가는 일일 생활권</text>
          <rect x="336" y="188" width="266" height="48" rx="10" fill="#dcfce7"/>
          <text x="469" y="209" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">⚖️ 공공 기관 지방 이전 · 혁신도시</text>
          <text x="469" y="227" text-anchor="middle" font-size="11.5" fill="#166534">수도권과 지방이 함께 고르게 발전</text>
        </svg>`;

    case "soc1-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="인권의 의미와 인권 신장 노력 도식">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#faf5ff"/>
          <!-- 상단 중심 개념 -->
          <rect x="130" y="16" width="380" height="58" rx="14" fill="#7c3aed"/>
          <text x="320" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">🤝 인권 (인간이라면 누구나 가지는 권리)</text>
          <text x="320" y="63" text-anchor="middle" font-size="12" fill="#ede9fe">태어날 때부터 평등 · 누구도 빼앗을 수 없음</text>
          <!-- 3개 흐름 카드 -->
          <rect x="20" y="100" width="186" height="145" rx="14" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
          <text x="113" y="128" text-anchor="middle" font-size="13.5" font-weight="700" fill="#5b21b6">📜 옛사람들의 노력</text>
          <text x="113" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">• 홍길동전</text>
          <text x="113" y="174" text-anchor="middle" font-size="11" fill="#475569">신분 차별 비판</text>
          <text x="113" y="202" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">• 소파 방정환</text>
          <text x="113" y="220" text-anchor="middle" font-size="11" fill="#475569">어린이날 · 어린이 선언</text>

          <rect x="227" y="100" width="186" height="145" rx="14" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
          <text x="320" y="128" text-anchor="middle" font-size="13.5" font-weight="700" fill="#5b21b6">♿ 사회적 약자 배려</text>
          <text x="320" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">• 점자 블록 · 저상버스</text>
          <text x="320" y="174" text-anchor="middle" font-size="11" fill="#475569">장애인·노약자 이동권</text>
          <text x="320" y="202" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">• 다문화 · 어린이 존중</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" fill="#475569">편견과 차별 없애기</text>

          <rect x="434" y="100" width="186" height="145" rx="14" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
          <text x="527" y="128" text-anchor="middle" font-size="13.5" font-weight="700" fill="#5b21b6">🏛️ 인권 보장 제도</text>
          <text x="527" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">• 국가인권위원회</text>
          <text x="527" y="174" text-anchor="middle" font-size="11" fill="#475569">인권 침해 조사·구제</text>
          <text x="527" y="202" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">• 인권 보장 법·제도</text>
          <text x="527" y="220" text-anchor="middle" font-size="11" fill="#475569">법으로 권리 보호</text>
        </svg>`;

    case "soc1-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="법의 역할과 공정한 재판 구조도">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#eff6ff"/>
          <!-- 왼쪽: 법의 2가지 역할 -->
          <rect x="20" y="18" width="286" height="228" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
          <text x="163" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#1e40af">⚖️ 법의 2가지 핵심 역할</text>
          <rect x="38" y="64" width="250" height="72" rx="12" fill="#dbeafe"/>
          <text x="163" y="90" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e3a8a">1. 개인의 권리 보호</text>
          <text x="163" y="112" text-anchor="middle" font-size="11.5" fill="#334155">소비자 보호법, 최저임금법,</text>
          <text x="163" y="128" text-anchor="middle" font-size="11.5" fill="#334155">어린이 안전·교육권 보장</text>
          <rect x="38" y="150" width="250" height="76" rx="12" fill="#e0f2fe"/>
          <text x="163" y="176" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">2. 사회 질서 유지</text>
          <text x="163" y="198" text-anchor="middle" font-size="11.5" fill="#334155">도로교통법(신호등·횡단보도),</text>
          <text x="163" y="214" text-anchor="middle" font-size="11.5" fill="#334155">분쟁 해결 · 안전한 공동체</text>

          <!-- 오른쪽: 공정한 재판과 준법 -->
          <rect x="326" y="18" width="294" height="228" rx="14" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
          <text x="473" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#115e59">🏛️ 공정한 법 집행과 준법</text>
          <rect x="346" y="64" width="254" height="46" rx="10" fill="#f0fdfa" stroke="#5eead4"/>
          <text x="473" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">👩‍⚖️ 법원 (재판)</text>
          <text x="473" y="102" text-anchor="middle" font-size="11" fill="#334155">법에 따라 억울함 없이 공정하게 판결</text>
          <rect x="346" y="122" width="254" height="46" rx="10" fill="#fef3c7" stroke="#fcd34d"/>
          <text x="473" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">📜 법 vs 도덕</text>
          <text x="473" y="160" text-anchor="middle" font-size="11" fill="#334155">법은 지키지 않으면 강제적인 제재·처벌</text>
          <rect x="346" y="180" width="254" height="46" rx="10" fill="#dcfce7" stroke="#86efac"/>
          <text x="473" y="200" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">✅ 준법정신</text>
          <text x="473" y="218" text-anchor="middle" font-size="11" fill="#334155">모두가 스스로 법을 지키는 태도</text>
        </svg>`;

    case "soc1-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 275" role="img" aria-label="헌법과 국민의 5대 기본권 및 4대 의무">
          <rect x="0" y="0" width="640" height="275" rx="14" fill="#fef2f2"/>
          <!-- 헌법 지붕 -->
          <polygon points="320,14 48,66 592,66" fill="#be123c"/>
          <text x="320" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">🏛️ 대한민국 헌법 (나라의 최고법 · 모든 법의 기준)</text>
          <!-- 왼쪽: 5대 기본권 -->
          <rect x="28" y="80" width="320" height="178" rx="14" fill="#ffffff" stroke="#e11d48" stroke-width="2"/>
          <text x="188" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="#9f1239">🛡️ 국민의 5대 기본권 (권리)</text>
          <rect x="44" y="118" width="138" height="36" rx="8" fill="#ffe4e6"/>
          <text x="113" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">평등권 (차별 금지)</text>
          <rect x="194" y="118" width="138" height="36" rx="8" fill="#ffe4e6"/>
          <text x="263" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">자유권 (스스로 선택)</text>
          <rect x="44" y="162" width="138" height="36" rx="8" fill="#ffe4e6"/>
          <text x="113" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">참정권 (선거·정치참여)</text>
          <rect x="194" y="162" width="138" height="36" rx="8" fill="#ffe4e6"/>
          <text x="263" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">청구권 (권리 구제 요청)</text>
          <rect x="84" y="206" width="208" height="38" rx="8" fill="#fecdd3"/>
          <text x="188" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="#881337">사회권 (인간다운 생활·교육·복지)</text>
          <!-- 오른쪽: 4대 의무 -->
          <rect x="366" y="80" width="246" height="178" rx="14" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
          <text x="489" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">📌 국민의 4대 의무</text>
          <rect x="384" y="120" width="100" height="54" rx="10" fill="#dbeafe"/>
          <text x="434" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">📚 교육</text>
          <text x="434" y="162" text-anchor="middle" font-size="10.5" fill="#334155">초·중등 교육</text>
          <rect x="494" y="120" width="100" height="54" rx="10" fill="#dbeafe"/>
          <text x="544" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">💼 근로</text>
          <text x="544" y="162" text-anchor="middle" font-size="10.5" fill="#334155">성실히 일함</text>
          <rect x="384" y="186" width="100" height="54" rx="10" fill="#dbeafe"/>
          <text x="434" y="210" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">💰 납세</text>
          <text x="434" y="228" text-anchor="middle" font-size="10.5" fill="#334155">세금 납부</text>
          <rect x="494" y="186" width="100" height="54" rx="10" fill="#dbeafe"/>
          <text x="544" y="210" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">🪖 국방</text>
          <text x="544" y="228" text-anchor="middle" font-size="10.5" fill="#334155">나라 지킴</text>
        </svg>`;

    case "soc2-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 265" role="img" aria-label="고조선 건국과 삼국 전성기 연표 도식">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#fff7ed"/>
          <text x="320" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#9a3412">⏳ 고조선과 삼국(고구려·백제·신라) 전성기 흐름</text>
          <line x1="48" y1="126" x2="592" y2="126" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>
          <!-- 1. 고조선 -->
          <circle cx="96" cy="126" r="11" fill="#ea580c"/>
          <rect x="24" y="48" width="144" height="62" rx="10" fill="#ffffff" stroke="#fb923c" stroke-width="2"/>
          <text x="96" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">🏺 고조선 (최초 국가)</text>
          <text x="96" y="89" text-anchor="middle" font-size="11" fill="#475569">단군왕검 · 홍익인간</text>
          <text x="96" y="103" text-anchor="middle" font-size="10.5" fill="#c2410c">청동기 · 고인돌 · 8조법</text>
          <!-- 2. 백제 4C -->
          <circle cx="245" cy="126" r="11" fill="#2563eb"/>
          <rect x="172" y="148" width="146" height="96" rx="10" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/>
          <text x="245" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">4세기 · 백제 전성기</text>
          <text x="245" y="191" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">근초고왕</text>
          <text x="245" y="210" text-anchor="middle" font-size="11" fill="#475569">한강 유역 차지</text>
          <text x="245" y="228" text-anchor="middle" font-size="11" fill="#475569">중국·왜와 활발한 교류</text>
          <!-- 3. 고구려 5C -->
          <circle cx="395" cy="126" r="11" fill="#dc2626"/>
          <rect x="320" y="48" width="150" height="62" rx="10" fill="#ffffff" stroke="#f87171" stroke-width="2"/>
          <text x="395" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">5세기 · 고구려 전성기</text>
          <text x="395" y="89" text-anchor="middle" font-size="11" fill="#1e293b">광개토대왕 · 장수왕</text>
          <text x="395" y="103" text-anchor="middle" font-size="10.5" fill="#991b1b">만주 영토 확장 · 평양 천도</text>
          <!-- 4. 신라 6C -->
          <circle cx="544" cy="126" r="11" fill="#16a34a"/>
          <rect x="468" y="148" width="152" height="96" rx="10" fill="#ffffff" stroke="#4ade80" stroke-width="2"/>
          <text x="544" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">6세기 · 신라 전성기</text>
          <text x="544" y="191" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">진흥왕 · 화랑도</text>
          <text x="544" y="210" text-anchor="middle" font-size="11" fill="#475569">한강 유역 차지</text>
          <text x="544" y="228" text-anchor="middle" font-size="11" fill="#475569">삼국 통일의 기틀 마련</text>
        </svg>`;

    case "soc2-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="삼국 통일 과정과 남북국 시대 도식">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#f0fdf4"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">⚔️ 삼국 통일 과정 → 남북국 시대 (통일신라 · 발해)</text>
          <!-- 단계 박스 -->
          <rect x="20" y="48" width="132" height="72" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
          <text x="86" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">1. 고구려 수·당 항전</text>
          <text x="86" y="92" text-anchor="middle" font-size="11" fill="#334155">을지문덕 살수대첩</text>
          <text x="86" y="108" text-anchor="middle" font-size="11" fill="#334155">안시성 전투 승리</text>

          <text x="165" y="89" text-anchor="middle" font-size="18" font-weight="700" fill="#16a34a">→</text>

          <rect x="178" y="48" width="136" height="72" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
          <text x="246" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">2. 나당 연합군</text>
          <text x="246" y="92" text-anchor="middle" font-size="11" fill="#334155">백제(660) 멸망</text>
          <text x="246" y="108" text-anchor="middle" font-size="11" fill="#334155">고구려(668) 멸망</text>

          <text x="327" y="89" text-anchor="middle" font-size="18" font-weight="700" fill="#16a34a">→</text>

          <rect x="340" y="48" width="136" height="72" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
          <text x="408" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">3. 삼국 통일(676)</text>
          <text x="408" y="92" text-anchor="middle" font-size="11" fill="#334155">당나라 군대 몰아냄</text>
          <text x="408" y="108" text-anchor="middle" font-size="11" fill="#334155">매소성·기벌포 전투</text>

          <text x="489" y="89" text-anchor="middle" font-size="18" font-weight="700" fill="#16a34a">→</text>

          <rect x="502" y="48" width="118" height="72" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="561" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="#14532d">4. 발해 건국</text>
          <text x="561" y="94" text-anchor="middle" font-size="11" fill="#166534">698년 대조영</text>
          <text x="561" y="110" text-anchor="middle" font-size="11" fill="#166534">고구려 계승</text>

          <!-- 하단 남북국 비교 -->
          <rect x="20" y="142" width="290" height="108" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="165" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">🏔️ 북쪽 · 발해 (해동성국)</text>
          <text x="165" y="192" text-anchor="middle" font-size="12" fill="#1e293b">• 고구려 유민 + 말갈족이 함께 건국</text>
          <text x="165" y="212" text-anchor="middle" font-size="12" fill="#1e293b">• 고구려 계승: 온돌, 기와 무늬, 돌사자상</text>
          <text x="165" y="232" text-anchor="middle" font-size="11.5" fill="#047857">넓은 만주·연해주 영토를 다스림</text>

          <rect x="330" y="142" width="290" height="108" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
          <text x="475" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#854d0e">🏛️ 남쪽 · 통일 신라</text>
          <text x="475" y="192" text-anchor="middle" font-size="12" fill="#1e293b">• 불교 예술의 황금기: 불국사 · 석굴암</text>
          <text x="475" y="212" text-anchor="middle" font-size="12" fill="#1e293b">• 장보고의 청해진 · 활발한 해상 무역</text>
          <text x="475" y="232" text-anchor="middle" font-size="11.5" fill="#a16207">세 나라의 문화를 하나로 융합</text>
        </svg>`;

    case "soc2-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="고려의 건국, 외침 극복, 3대 문화유산 도식">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#f0fdfa"/>
          <!-- 상단 고려 건국 -->
          <rect x="20" y="14" width="600" height="44" rx="12" fill="#0f766e"/>
          <text x="320" y="41" text-anchor="middle" font-size="14.5" font-weight="700" fill="#ffffff">👑 왕건의 고려 건국(918) · 후삼국 통일(936) · 수도 개경(송악)</text>
          <!-- 왼쪽 외침 극복 -->
          <rect x="20" y="72" width="286" height="182" rx="14" fill="#ffffff" stroke="#14b8a6" stroke-width="2"/>
          <text x="163" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#115e59">🛡️ 외침 극복의 역사</text>
          <rect x="36" y="112" width="254" height="58" rx="10" fill="#ccfbf1"/>
          <text x="163" y="134" text-anchor="middle" font-size="12.5" font-weight="700" fill="#134e4a">거란의 침입 극복</text>
          <text x="163" y="155" text-anchor="middle" font-size="11.5" fill="#1e293b">서희(외교 담판·강동 6주) · 강감찬(귀주대첩)</text>
          <rect x="36" y="180" width="254" height="58" rx="10" fill="#e0f2fe"/>
          <text x="163" y="202" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0c4a6e">몽골의 침입 항쟁</text>
          <text x="163" y="223" text-anchor="middle" font-size="11.5" fill="#1e293b">강화도 천도 · 백성과 삼별초의 끈질긴 저항</text>
          <!-- 오른쪽 3대 문화유산 -->
          <rect x="324" y="72" width="296" height="182" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="472" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">🏺 세계가 감탄한 고려 3대 문화</text>
          <rect x="340" y="110" width="264" height="40" rx="9" fill="#ecfeff"/>
          <text x="472" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#155e75">1. 고려청자 (비취색 · 상감 기법)</text>
          <rect x="340" y="158" width="264" height="40" rx="9" fill="#fef3c7"/>
          <text x="472" y="183" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">2. 팔만대장경 (몽골 격퇴 염원 목판)</text>
          <rect x="340" y="206" width="264" height="40" rx="9" fill="#ede9fe"/>
          <text x="472" y="231" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5b21b6">3. 금속활자 · 직지심체요절 (세계 최고)</text>
        </svg>`;

    case "soc2-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="조선의 건국과 세종대왕의 업적 도식">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#eef2ff"/>
          <rect x="20" y="14" width="600" height="46" rx="12" fill="#3730a3"/>
          <text x="320" y="42" text-anchor="middle" font-size="14.5" font-weight="700" fill="#ffffff">🏯 이성계 조선 건국(1392) · 한양 천도 · 유교 정치</text>
          <!-- 훈민정음 -->
          <rect x="20" y="74" width="286" height="178" rx="14" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
          <text x="163" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="#312e81">📖 훈민정음 창제 (세종대왕)</text>
          <rect x="44" y="116" width="238" height="60" rx="10" fill="#e0e7ff"/>
          <text x="163" y="142" text-anchor="middle" font-size="18" font-weight="700" fill="#3730a3">ㄱ ㄴ ㅁ ㅅ ㅇ · ㅏ ㅓ ㅗ ㅜ</text>
          <text x="163" y="164" text-anchor="middle" font-size="11.5" fill="#4338ca">발음 기관 모양 본뜬 과학적 글자</text>
          <text x="163" y="198" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">“백성을 가르치는 바른 소리”</text>
          <text x="163" y="218" text-anchor="middle" font-size="11.5" fill="#475569">한자를 모르는 백성도 쉽게 읽고 씀</text>
          <text x="163" y="236" text-anchor="middle" font-size="11.5" fill="#475569">집현전 학자들과 함께 연구</text>
          <!-- 과학 기구 -->
          <rect x="324" y="74" width="296" height="178" rx="14" fill="#ffffff" stroke="#0891b2" stroke-width="2"/>
          <text x="472" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="#155e75">🔭 백성을 위한 과학 발명</text>
          <rect x="342" y="118" width="124" height="56" rx="10" fill="#ecfeff"/>
          <text x="404" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e7490">☀️ 앙부일구</text>
          <text x="404" y="160" text-anchor="middle" font-size="11" fill="#334155">그림자 해시계</text>
          <rect x="478" y="118" width="124" height="56" rx="10" fill="#ecfeff"/>
          <text x="540" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e7490">💧 자격루</text>
          <text x="540" y="160" text-anchor="middle" font-size="11" fill="#334155">자동 물시계(장영실)</text>
          <rect x="342" y="184" width="124" height="56" rx="10" fill="#ecfeff"/>
          <text x="404" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e7490">🌧️ 측우기</text>
          <text x="404" y="226" text-anchor="middle" font-size="11" fill="#334155">비의 양 측정(농사)</text>
          <rect x="478" y="184" width="124" height="56" rx="10" fill="#ecfeff"/>
          <text x="540" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e7490">🌌 혼천의</text>
          <text x="540" y="226" text-anchor="middle" font-size="11" fill="#334155">천체 위치 관측</text>
        </svg>`;

    case "soc2-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="임진왜란, 병자호란과 실학 및 서민 문화 도식">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#fff1f2"/>
          <!-- 상단: 두 차례 전란 -->
          <rect x="20" y="16" width="290" height="108" rx="14" fill="#ffffff" stroke="#e11d48" stroke-width="2"/>
          <text x="165" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#9f1239">⛵ 임진왜란 (1592 · 일본 침략)</text>
          <text x="165" y="68" text-anchor="middle" font-size="12" fill="#1e293b">• 이순신 수군: 거북선 · 한산도대첩 · 명량</text>
          <text x="165" y="90" text-anchor="middle" font-size="12" fill="#1e293b">• 의병(곽재우 등) & 권율 행주대첩</text>
          <text x="165" y="110" text-anchor="middle" font-size="11" fill="#be123c">바닷길을 지켜 나라를 구함</text>

          <rect x="330" y="16" width="290" height="108" rx="14" fill="#ffffff" stroke="#f97316" stroke-width="2"/>
          <text x="475" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">❄️ 병자호란 (1636 · 청 침략)</text>
          <text x="475" y="68" text-anchor="middle" font-size="12" fill="#1e293b">• 인조가 남한산성으로 피신해 항전</text>
          <text x="475" y="90" text-anchor="middle" font-size="12" fill="#1e293b">• 추위·식량 부족으로 삼전도에서 항복</text>
          <text x="475" y="110" text-anchor="middle" font-size="11" fill="#c2410c">전란 이후 새로운 개혁 사상 등장</text>

          <!-- 하단: 실학 & 서민 문화 -->
          <rect x="20" y="142" width="290" height="112" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
          <text x="165" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#854d0e">⚙️ 실학 (생활에 쓸모 있는 학문)</text>
          <text x="165" y="194" text-anchor="middle" font-size="12" fill="#1e293b">• 정약용: 거중기 발명 → 수원 화성 건설</text>
          <text x="165" y="216" text-anchor="middle" font-size="12" fill="#1e293b">• 박지원·박제가: 상공업 발전 주장</text>
          <text x="165" y="238" text-anchor="middle" font-size="11" fill="#a16207">백성 살림을 넉넉하게 하는 실용 학문</text>

          <rect x="330" y="142" width="290" height="112" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
          <text x="475" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">🎭 서민 문화의 발달</text>
          <text x="475" y="194" text-anchor="middle" font-size="12" fill="#1e293b">• 풍속화: 김홍도(씨름) · 신윤복</text>
          <text x="475" y="216" text-anchor="middle" font-size="12" fill="#1e293b">• 판소리 · 탈춤 · 한글 소설(춘향전)</text>
          <text x="475" y="238" text-anchor="middle" font-size="11" fill="#15803d">서민들의 일상과 풍자를 솔직히 표현</text>
        </svg>`;

    case "soc2-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 270" role="img" aria-label="근대 사회로의 움직임과 국권 수호 연표">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#f8fafc"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">🕯️ 개항에서 대한제국 · 국권 수호까지의 흐름</text>
          <line x1="36" y1="136" x2="604" y2="136" stroke="#334155" stroke-width="4" stroke-linecap="round"/>

          <!-- 1 -->
          <circle cx="80" cy="136" r="10" fill="#dc2626"/>
          <rect x="18" y="48" width="126" height="72" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="2"/>
          <text x="81" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">1876 강화도 조약</text>
          <text x="81" y="90" text-anchor="middle" font-size="11" fill="#334155">최초의 근대 조약</text>
          <text x="81" y="106" text-anchor="middle" font-size="10.5" fill="#dc2626">일본에 유리(불평등)</text>

          <!-- 2 -->
          <circle cx="204" cy="136" r="10" fill="#ea580c"/>
          <rect x="136" y="156" width="136" height="92" rx="10" fill="#ffffff" stroke="#fdba74" stroke-width="2"/>
          <text x="204" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">1884 갑신정변</text>
          <text x="204" y="198" text-anchor="middle" font-size="11" fill="#334155">김옥균 등 급진 개화파</text>
          <text x="204" y="216" text-anchor="middle" font-size="10.5" fill="#475569">신분제 폐지·근대 개혁</text>
          <text x="204" y="234" text-anchor="middle" font-size="10.5" fill="#9a3412">3일 만에 실패</text>

          <!-- 3 -->
          <circle cx="326" cy="136" r="10" fill="#16a34a"/>
          <rect x="256" y="48" width="142" height="72" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
          <text x="327" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">1894 동학농민운동</text>
          <text x="327" y="90" text-anchor="middle" font-size="11" fill="#334155">전봉준 · 탐관오리 반대</text>
          <text x="327" y="106" text-anchor="middle" font-size="10.5" fill="#166534">외세 배척 · 평등 세상</text>

          <!-- 4 -->
          <circle cx="448" cy="136" r="10" fill="#2563eb"/>
          <rect x="378" y="156" width="142" height="92" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
          <text x="449" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1896~97 자주 개혁</text>
          <text x="449" y="198" text-anchor="middle" font-size="11" fill="#334155">서재필 독립협회·독립신문</text>
          <text x="449" y="216" text-anchor="middle" font-size="11" fill="#334155">고종 대한제국 선포</text>
          <text x="449" y="234" text-anchor="middle" font-size="10.5" fill="#1e40af">자주 독립국 천명</text>

          <!-- 5 -->
          <circle cx="566" cy="136" r="10" fill="#7c3aed"/>
          <rect x="504" y="48" width="120" height="72" rx="10" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
          <text x="564" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">1905~ 국권 수호</text>
          <text x="564" y="90" text-anchor="middle" font-size="11" fill="#334155">을사늑약(외교권 박탈)</text>
          <text x="564" y="106" text-anchor="middle" font-size="10.5" fill="#5b21b6">의병 · 애국계몽 · 안중근</text>
        </svg>`;

    default:
      return "";
  }
}
