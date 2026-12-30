// 초등학교 3학년 사회 (1학기: 우리 고장의 모습·옛이야기·교통·통신 / 2학기: 환경과 생활·의식주·세시풍속·가족)
// 각 학기 6단원 × 12항목(핵심 개념 4 + 핵심 용어 8) + 12개 단원 SVG 도식 + 백지복습·분류/순서·짝짓기·OX(72)·자료해석(60)

import { CHANA_SOCIAL_L2_EXTRA_LESSONS, renderSocialExtraDiagramSvg } from "./social-lv2-extra.js?v=72";

function makeItem(id, type, en, ko, tip, emoji) {
  return {
    id,
    type,
    en,
    ko,
    patternHint: null,
    exampleEn: en,
    exampleKo: ko,
    tip,
    emoji,
    sceneHint: ko
  };
}

export const CHANA_SOCIAL_COURSES = [
  {
    id: "soc3-s1",
    badge: "3학년 1학기 · 사회",
    title: "우리 고장의 모습 · 교통과 통신",
    caption: "초등 3학년 1학기 사회 · 1~6단원",
    examId: "soc3-s1-exam",
    lessons: [
      {
        id: "csoc1-lesson-1",
        number: 1,
        titleEn: "우리 고장의 모습과 지도",
        titleKo: "우리 고장의 모습과 지도",
        topic: "고장의 뜻, 그림지도, 방위표(동·서·남·북), 기호와 범례",
        accent: "#1d6fa5",
        accentSoft: "#e8f3fb",
        accentInk: "#123b5d",
        items: [
          makeItem("cs1-l1-e1", "expression", "고장은 사람들이 모여 함께 살아가는 지역입니다.", "학교·집·시장 등이 모여 생활하는 우리 지역이에요.", "내가 살고 있는 동네와 주변을 묶어 '고장'이라고 해요.", "🏘️"),
          makeItem("cs1-l1-e2", "expression", "지도를 보면 고장의 주요 장소 위치를 한눈에 알 수 있습니다.", "위에서 내려다본 모습을 줄여 기호로 나타낸 그림이에요.", "실제 땅보다 일정하게 줄여서 그려요.", "🗺️"),
          makeItem("cs1-l1-e3", "expression", "방위표는 지도에서 동·서·남·북 방향을 알려 줍니다.", "방위표가 없을 때는 보통 위쪽이 북쪽이에요.", "위=북, 아래=남, 오른쪽=동, 왼쪽=서!", "🧭"),
          makeItem("cs1-l1-e4", "expression", "기호와 범례를 이용하면 지도를 쉽고 정확하게 읽을 수 있습니다.", "기호는 장소를 간단히 나타낸 표시, 범례는 기호의 뜻 설명이에요.", "범례를 보면 어떤 기호가 학교·병원인지 바로 알아요.", "📌"),
          makeItem("cs1-l1-w1", "word", "고장", "사람들이 모여 함께 살아가는 지역", "우리 동네와 주변 지역!", "🏘️"),
          makeItem("cs1-l1-w2", "word", "지도", "땅 위의 모습을 위에서 내려다보고 줄여 그린 그림", "하늘에서 내려다본 모습!", "🗺️"),
          makeItem("cs1-l1-w3", "word", "방위표", "지도에서 동·서·남·북 방향을 나타내는 표시", "방향을 알려 주는 나침반 표시!", "🧭"),
          makeItem("cs1-l1-w4", "word", "기호", "지도에서 학교·병원·산 등을 간단히 나타낸 약속 표시", "복잡한 건물을 간단한 모양으로!", "🏫"),
          makeItem("cs1-l1-w5", "word", "범례", "지도에 쓰인 기호들이 무엇을 뜻하는지 모아 설명한 표", "기호의 사전 = 범례!", "📋"),
          makeItem("cs1-l1-w6", "word", "그림지도", "고장의 특징을 간단한 그림으로 알아보기 쉽게 그린 지도", "초등 3학년이 직접 그려 보는 지도!", "✏️"),
          makeItem("cs1-l1-w7", "word", "동서남북", "해가 뜨는 동쪽을 비롯한 네 가지 기본 방위", "위쪽 북, 아래 남, 오른 동, 왼 서!", "🌞"),
          makeItem("cs1-l1-w8", "word", "백지도", "경계선만 있고 글자나 기호를 비워 둔 지도", "직접 채워 넣으며 공부하는 하얀 지도!", "📄")
        ]
      },
      {
        id: "csoc1-lesson-2",
        number: 2,
        titleEn: "자연환경과 인문환경",
        titleKo: "자연환경과 인문환경",
        topic: "자연이 만든 환경과 사람이 만든 환경 구분하기",
        accent: "#2e7d32",
        accentSoft: "#eaf6ec",
        accentInk: "#1b4d20",
        items: [
          makeItem("cs1-l2-e1", "expression", "자연환경은 산·강·들·바다처럼 자연적으로 이루어진 환경입니다.", "사람이 만들지 않고 자연 그대로 생겨난 모습이에요.", "산·하천·평야·바다 = 자연환경!", "⛰️"),
          makeItem("cs1-l2-e2", "expression", "인문환경은 도로·학교·다리·아파트처럼 사람이 만든 환경입니다.", "사람들이 편리하게 살기 위해 세우고 만든 시설이에요.", "사람 인(人) = 사람이 만든 환경!", "🏢"),
          makeItem("cs1-l2-e3", "expression", "디지털 영상 지도로 고장의 실제 모습을 자세히 볼 수 있습니다.", "컴퓨터나 스마트폰으로 확대·축소하며 위성사진을 살펴요.", "위성사진과 길 찾기가 편리해요.", "📱"),
          makeItem("cs1-l2-e4", "expression", "고장의 자연환경에 따라 사람들의 생활 모습도 달라집니다.", "바닷가엔 항구, 평야엔 논, 산지엔 터널·임업이 발달해요.", "자연에 맞춰 인문환경이 만들어져요.", "🌾"),
          makeItem("cs1-l2-w1", "word", "자연환경", "산, 하천, 들, 바다 등 자연적으로 만들어진 환경", "사람 손 없이 자연이 만든 것!", "🌲"),
          makeItem("cs1-l2-w2", "word", "인문환경", "집, 학교, 도로, 시장, 공장 등 사람이 만든 환경", "사람이 필요해서 만든 것!", "🏫"),
          makeItem("cs1-l2-w3", "word", "하천", "빗물이 모여 낮은 곳으로 흐르는 강이나 개울", "물고기가 사는 자연환경!", "🏞️"),
          makeItem("cs1-l2-w4", "word", "평야", "낮고 평평하여 농사짓거나 집 짓기 좋은 넓은 땅", "넓은 들판!", "🌾"),
          makeItem("cs1-l2-w5", "word", "산지", "산이 많이 모여 있는 높은 땅", "나무가 많고 경사가 있어요.", "⛰️"),
          makeItem("cs1-l2-w6", "word", "항구", "배가 안전하게 드나들며 사람과 짐을 싣는 곳", "바닷가에 사람이 만든 인문환경!", "⚓"),
          makeItem("cs1-l2-w7", "word", "영상지도", "하늘에서 찍은 사진으로 땅의 모습을 그대로 보여 주는 지도", "스마트폰 위성지도!", "🛰️"),
          makeItem("cs1-l2-w8", "word", "시설", "사람들의 편의를 위해 만든 건물이나 장치", "도서관·병원·공원 등!", "🏥")
        ]
      },
      {
        id: "csoc1-lesson-3",
        number: 3,
        titleEn: "고장의 옛이야기와 문화유산",
        titleKo: "고장의 옛이야기와 문화유산",
        topic: "땅 이름(지명) 유래와 소중한 문화유산 보존",
        accent: "#b45309",
        accentSoft: "#fef3c7",
        accentInk: "#78350f",
        items: [
          makeItem("cs1-l3-e1", "expression", "고장의 지명에는 옛사람들의 생활과 자연 모습이 담겨 있습니다.", "땅 이름의 유래를 알면 우리 고장의 역사를 이해할 수 있어요.", "지명 = 땅(地)의 이름(名)!", "📜"),
          makeItem("cs1-l3-e2", "expression", "문화유산은 조상들이 물려준 가치 있는 문화적 보물입니다.", "성곽·탑·한옥 같은 건물뿐 아니라 판소리·탈춤도 문화유산이에요.", "눈에 보이는 것(유형) + 전해지는 기술(무형)!", "🏯"),
          makeItem("cs1-l3-e3", "expression", "문화유산은 한 번 훼손되면 되돌리기 어려워 소중히 지켜야 합니다.", "만지거나 낙서하지 않고 관람 예절을 지켜야 해요.", "눈으로만 보고 아껴 주어요!", "🛡️"),
          makeItem("cs1-l3-e4", "expression", "고장의 박물관이나 답사를 통해 옛이야기를 생생하게 알 수 있습니다.", "직접 찾아가 안내판을 읽고 어르신께 여쭤보며 조사해요.", "답사 전 계획을 세우고 안전하게 다녀와요.", "🏛️"),
          makeItem("cs1-l3-w1", "word", "지명", "어떤 지역이나 땅에 붙여진 이름", "옛이야기가 담긴 땅 이름!", "🪧"),
          makeItem("cs1-l3-w2", "word", "유래", "사물이나 이름이 생겨나게 된 까닭과 역사", "왜 그런 이름이 붙었는지!", "📖"),
          makeItem("cs1-l3-w3", "word", "문화유산", "조상들이 남겨 주어 다음 세대에 전할 가치 있는 문화", "오래되고 소중한 보물!", "🏺"),
          makeItem("cs1-l3-w4", "word", "유형유산", "성곽, 탑, 도자기처럼 일정한 형태가 있는 문화유산", "눈에 보이고 모양(형)이 있어요!", "🏯"),
          makeItem("cs1-l3-w5", "word", "무형유산", "판소리, 탈춤, 줄타기처럼 형태 없이 전해지는 기술·예술", "모양은 없지만 사람이 이어가요!", "🎭"),
          makeItem("cs1-l3-w6", "word", "박물관", "옛날 유물과 역사 자료를 모아 보관하고 전시하는 곳", "유물을 가까이서 보는 곳!", "🏛️"),
          makeItem("cs1-l3-w7", "word", "답사", "현장에 직접 가서 보고 듣고 조사하는 활동", "발로 직접 찾아가 조사하기!", "👟"),
          makeItem("cs1-l3-w8", "word", "보존", "문화유산이 망가지지 않도록 잘 보호하고 유지함", "소중히 지키기!", "💚")
        ]
      },
      {
        id: "csoc1-lesson-4",
        number: 4,
        titleEn: "교통수단의 발달과 생활 변화",
        titleKo: "교통수단의 발달과 생활 변화",
        topic: "옛날과 오늘날의 교통수단 비교와 생활 변화",
        accent: "#0284c7",
        accentSoft: "#e0f2fe",
        accentInk: "#0c4a6e",
        items: [
          makeItem("cs1-l4-e1", "expression", "옛날에는 사람이나 동물의 힘, 바람을 이용해 이동했습니다.", "걸어 다니거나 가마·말·소달구지·돛단배를 이용했어요.", "자연의 힘(동물·바람)으로 이동!", "🐎"),
          makeItem("cs1-l4-e2", "expression", "오늘날에는 자동차·고속열차·비행기로 빠르고 멀리 이동합니다.", "엔진과 전기의 힘으로 먼 곳도 짧은 시간에 갈 수 있어요.", "KTX·비행기·지하철!", "🚄"),
          makeItem("cs1-l4-e3", "expression", "교통수단이 발달하면서 물건 운반과 교류가 활발해졌습니다.", "다른 고장의 신선한 농산물과 물건을 쉽게 주고받아요.", "이동 시간 ↓, 교류와 여행 ↑!", "🚚"),
          makeItem("cs1-l4-e4", "expression", "교통수단을 이용할 때는 안전 수칙과 질서를 꼭 지켜야 합니다.", "안전띠를 매고, 횡단보도에서 초록불을 확인하고 건너요.", "안전이 최우선!", "🚦"),
          makeItem("cs1-l4-w1", "word", "교통수단", "사람이나 물건을 한 곳에서 다른 곳으로 옮기는 수단", "이동할 때 타는 탈것!", "🚌"),
          makeItem("cs1-l4-w2", "word", "가마", "옛날에 사람이 메고 다니며 사람을 태우던 탈것", "사람 힘으로 이동!", "🏮"),
          makeItem("cs1-l4-w3", "word", "소달구지", "소가 끌고 다니며 무거운 짐을 나르던 옛날 수레", "동물의 힘으로 짐 운반!", "🐂"),
          makeItem("cs1-l4-w4", "word", "돛단배", "돛에 바람을 받아 물 위를 나아가던 옛날 배", "바람의 힘으로 항해!", "⛵"),
          makeItem("cs1-l4-w5", "word", "고속열차", "매우 빠른 속도로 먼 거리를 달리는 현대 기차(KTX 등)", "서울~부산 2시간대!", "🚄"),
          makeItem("cs1-l4-w6", "word", "비행기", "하늘을 날아 바다 건너 먼 나라까지 빠르게 가는 탈것", "세계 여러 나라로 이동!", "✈️"),
          makeItem("cs1-l4-w7", "word", "지하철", "땅속 철로를 따라 도시 안을 빠르게 오가는 전철", "차가 막히지 않아 빨라요!", "🚇"),
          makeItem("cs1-l4-w8", "word", "교통안전", "사고를 막기 위해 교통 규칙과 안전 수칙을 지키는 것", "안전띠·초록불 확인!", "🦺")
        ]
      },
      {
        id: "csoc1-lesson-5",
        number: 5,
        titleEn: "통신수단의 발달과 생활 변화",
        titleKo: "통신수단의 발달과 생활 변화",
        topic: "봉수·파발에서 스마트폰·인터넷까지 통신의 발달",
        accent: "#7c3aed",
        accentSoft: "#f3e8ff",
        accentInk: "#4c1d95",
        items: [
          makeItem("cs1-l5-e1", "expression", "통신수단은 멀리 떨어진 사람과 소식이나 정보를 주고받는 방법입니다.", "편지, 전화, 인터넷, 스마트폰 등이 모두 통신수단이에요.", "소식을 전하고 받는 방법 = 통신!", "📡"),
          makeItem("cs1-l5-e2", "expression", "옛날에는 봉수·파발·편지·전보로 소식을 전했습니다.", "낮에는 연기, 밤에는 횃불을 피우는 봉수로 위급한 소식을 알렸어요.", "봉수(연기·불) · 파발(말 타고 전달)!", "🔥"),
          makeItem("cs1-l5-e3", "expression", "오늘날에는 스마트폰과 인터넷으로 실시간 영상 통화와 검색을 합니다.", "전 세계 누구와도 눈앞에 있는 것처럼 바로 소식을 나눠요.", "언제 어디서나 실시간 소통!", "📱"),
          makeItem("cs1-l5-e4", "expression", "인터넷과 스마트폰을 쓸 때는 바른 언어와 정보 통신 예절을 지킵니다.", "개인 정보를 보호하고 남에게 상처 주는 말은 쓰지 않아요.", "예절 있는 디지털 시민!", "💬"),
          makeItem("cs1-l5-w1", "word", "통신수단", "떨어진 사람들 사이에 소식이나 정보를 주고받는 수단", "소식을 전하는 방법!", "📨"),
          makeItem("cs1-l5-w2", "word", "봉수", "옛날 산꼭대기에서 낮엔 연기, 밤엔 횃불로 급한 소식을 알린 통신", "낮=연기, 밤=불빛!", "🔥"),
          makeItem("cs1-l5-w3", "word", "파발", "옛날에 사람이 말을 타거나 걸어서 급한 문서를 전하던 통신", "말 타고 달려 소식 전달!", "🏇"),
          makeItem("cs1-l5-w4", "word", "편지", "종이에 글로 소식을 적어 우체국을 통해 보내는 통신", "마음을 담아 보내는 글!", "✉️"),
          makeItem("cs1-l5-w5", "word", "전화기", "멀리 떨어진 사람과 목소리로 직접 이야기할 수 있는 기계", "목소리를 바로 전달!", "☎️"),
          makeItem("cs1-l5-w6", "word", "스마트폰", "전화·문자·영상통화·인터넷 검색을 한 번에 하는 휴대 기기", "손안의 작은 컴퓨터!", "📱"),
          makeItem("cs1-l5-w7", "word", "인터넷", "전 세계 컴퓨터와 기기를 연결해 정보를 주고받는 통신망", "정보의 바다!", "🌐"),
          makeItem("cs1-l5-w8", "word", "개인정보", "이름·주소·전화번호·비밀번호처럼 소중히 지켜야 할 나만의 정보", "함부로 알려 주면 안 돼요!", "🔒")
        ]
      },
      {
        id: "csoc1-lesson-6",
        number: 6,
        titleEn: "1학기 사회 탐구 심화",
        titleKo: "1학기 사회 탐구 심화",
        topic: "고장 지도 종합, 문화유산 보호, 미래 교통·통신",
        accent: "#0f766e",
        accentSoft: "#ccfbf1",
        accentInk: "#134e4a",
        items: [
          makeItem("cs1-l6-e1", "expression", "고장의 자연환경과 인문환경을 함께 살피면 우리 고장을 잘 이해합니다.", "산·강 같은 자연 위에 도로·학교 같은 인문환경이 어우러져 있어요.", "자연 + 인문 = 우리 고장!", "🗺️"),
          makeItem("cs1-l6-e2", "expression", "미래의 교통수단은 친환경적이고 더 안전하게 발전하고 있습니다.", "전기차·수소차·자율 주행 차는 매연을 줄이고 이동을 편리하게 해요.", "친환경 미래 교통!", "⚡"),
          makeItem("cs1-l6-e3", "expression", "스마트폰을 너무 오래 쓰지 않도록 스스로 사용 시간을 조절합니다.", "눈 건강과 가족 대화를 위해 정해진 시간만 올바르게 사용해요.", "건강한 스마트폰 습관!", "⏰"),
          makeItem("cs1-l6-e4", "expression", "우리 고장의 문화유산을 알리고 아끼는 마음은 모두의 자랑입니다.", "안내 자료를 만들어 친구들에게 고장의 보물을 소개해 보아요.", "내가 우리 고장 지킴이!", "🏅"),
          makeItem("cs1-l6-w1", "word", "친환경", "자연을 오염시키지 않고 환경과 조화를 이루는 것", "지구를 지키는 기술!", "🌿"),
          makeItem("cs1-l6-w2", "word", "전기차", "기름 대신 전기로 움직여 매연을 줄이는 자동차", "공기를 덜 오염시켜요!", "🔋"),
          makeItem("cs1-l6-w3", "word", "자율주행", "사람이 운전대를 잡지 않아도 스스로 판단해 달리는 기술", "미래의 스마트 자동차!", "🤖"),
          makeItem("cs1-l6-w4", "word", "화상통화", "서로의 얼굴을 화면으로 보며 실시간으로 대화하는 통신", "멀리 있어도 얼굴을 보며!", "📹"),
          makeItem("cs1-l6-w5", "word", "문화해설사", "문화유산의 역사와 이야기를 알기 쉽게 설명해 주는 사람", "답사할 때 큰 도움을 줘요!", "🎤"),
          makeItem("cs1-l6-w6", "word", "관람예절", "박물관이나 문화유산에서 지켜야 할 바른 태도", "조용히 보고 만지지 않기!", "🤫"),
          makeItem("cs1-l6-w7", "word", "방위", "동·서·남·북처럼 어느 쪽을 향하는지 나타내는 방향", "위치를 말할 때 꼭 필요!", "🧭"),
          makeItem("cs1-l6-w8", "word", "네티켓", "인터넷 공간에서 서로를 배려하며 지켜야 할 예절", "인터넷(Net) + 예절(Etiquette)!", "🤝")
        ]
      }
    ]
  },
  {
    id: "soc3-s2",
    badge: "3학년 2학기 · 사회",
    title: "환경·세시풍속·가족·지역사회 (12레슨)",
    caption: "초등 3학년 2학기 사회 · 1~12단원 (중간·기말고사)",
    examId: "soc3-s2-exam",
    lessons: [
      {
        id: "csoc2-lesson-1",
        number: 1,
        titleEn: "환경에 따른 사람들의 생활",
        titleKo: "환경에 따른 사람들의 생활",
        topic: "산지·평야·해안·도시 지역의 자연환경과 생활 모습",
        accent: "#15803d",
        accentSoft: "#dcfce7",
        accentInk: "#14532d",
        items: [
          makeItem("cs2-l1-e1", "expression", "산지 지역 사람들은 나무를 가꾸거나 고랭지 채소·버섯을 기릅니다.", "산이 많고 여름에 서늘해 목장이나 산나물 재배가 활발해요.", "산지 = 임업·고랭지 채소·목장!", "⛰️"),
          makeItem("cs2-l1-e2", "expression", "평야 지역 사람들은 넓은 들판에서 벼농사와 밭농사를 짓습니다.", "땅이 평평하고 물이 넉넉해 농사짓기에 아주 좋아요.", "평야 = 넓은 논과 벼농사!", "🌾"),
          makeItem("cs2-l1-e3", "expression", "해안 지역 사람들은 물고기를 잡거나 김·조개 양식을 합니다.", "바다와 갯벌이 가까워 어업과 항구·관광업이 발달해요.", "해안 = 어업·양식장·항구!", "🐟"),
          makeItem("cs2-l1-e4", "expression", "도시 지역에는 회사·상점·병원이 많아 다양한 직업이 있습니다.", "교통이 편리하고 많은 사람들이 아파트 등에 모여 살아요.", "도시 = 상업·서비스업·다양한 시설!", "🏙️"),
          makeItem("cs2-l1-w1", "word", "임업", "산에서 나무를 심고 가꾸며 산나물·버섯을 얻는 일", "산지 지역의 대표 일!", "🌲"),
          makeItem("cs2-l1-w2", "word", "농업", "논과 밭에서 쌀·채소·과일을 기르는 일", "평야 지역의 대표 일!", "🌾"),
          makeItem("cs2-l1-w3", "word", "어업", "바다나 강에서 물고기·조개·해조류를 잡거나 기르는 일", "해안 지역의 대표 일!", "🎣"),
          makeItem("cs2-l1-w4", "word", "양식장", "바다에서 김·굴·물고기 등을 사람이 직접 기르는 곳", "바다 농장 = 양식장!", "🦪"),
          makeItem("cs2-l1-w5", "word", "고랭지", "해발 고도가 높아 여름에도 서늘한 산간 지역", "여름 배추·무가 잘 자라요!", "🥬"),
          makeItem("cs2-l1-w6", "word", "해안", "육지와 바다가 맞닿아 있는 지역", "바닷가 주변 땅!", "🏖️"),
          makeItem("cs2-l1-w7", "word", "도시", "많은 사람이 모여 살며 상점·회사·교통이 발달한 지역", "높은 빌딩과 많은 사람!", "🏙️"),
          makeItem("cs2-l1-w8", "word", "촌락", "산지·농촌·어촌처럼 자연을 이용해 살아가는 지역", "자연과 가까운 마을!", "🏡")
        ]
      },
      {
        id: "csoc2-lesson-2",
        number: 2,
        titleEn: "고장의 교류와 특산물",
        titleKo: "고장의 교류와 특산물",
        topic: "지역 특산물과 고장끼리 서로 돕고 교류하는 이유",
        accent: "#d97706",
        accentSoft: "#fef3c7",
        accentInk: "#78350f",
        items: [
          makeItem("cs2-l2-e1", "expression", "특산물은 어떤 지역의 자연환경에 알맞아 특별히 잘 생산되는 물건입니다.", "제주 감귤, 이천 쌀, 완도 김처럼 지역을 대표하는 산물이에요.", "그 고장만의 자랑거리 = 특산물!", "🍊"),
          makeItem("cs2-l2-e2", "expression", "고장마다 생산되는 물건이 달라 서로 교류하며 부족한 것을 채웁니다.", "농촌은 쌀과 채소를, 어촌은 생선을, 도시는 공산품을 주고받아요.", "서로 부족한 것을 나누면 모두 편리해요!", "🤝"),
          makeItem("cs2-l2-e3", "expression", "시장이나 직거래 장터를 통해 생산자와 소비자가 물건을 주고받습니다.", "직거래는 중간 단계를 줄여 신선한 물건을 알뜰하게 살 수 있어요.", "생산자 ↔ 소비자 직접 거래!", "🛒"),
          makeItem("cs2-l2-e4", "expression", "고장 간 교류는 물건뿐만 아니라 축제·문화·일손 돕기로도 이루어집니다.", "도농 교류 체험으로 도시와 농촌이 서로를 더 잘 이해해요.", "물건 + 문화 + 마음까지 교류!", "🎉"),
          makeItem("cs2-l2-w1", "word", "특산물", "특정 지역에서 자연환경에 맞게 특별히 잘 나는 산물", "제주 감귤, 보성 녹차 등!", "🍊"),
          makeItem("cs2-l2-w2", "word", "교류", "서로 다른 지역끼리 물건·사람·문화를 주고받는 것", "주고받으며 함께 발전!", "🔄"),
          makeItem("cs2-l2-w3", "word", "생산자", "물건을 만들거나 농산물·수산물을 길러 내는 사람", "만들고 기르는 사람!", "👨‍🌾"),
          makeItem("cs2-l2-w4", "word", "소비자", "필요한 물건이나 서비스를 돈을 주고 사서 쓰는 사람", "물건을 사서 쓰는 사람!", "🛍️"),
          makeItem("cs2-l2-w5", "word", "직거래", "생산자와 소비자가 중간 상인 없이 직접 거래하는 방법", "신선하고 알뜰해요!", "📦"),
          makeItem("cs2-l2-w6", "word", "공산품", "공장에서 기계로 만들어 낸 옷·가전제품·학용품 같은 물건", "공장 생산품 = 공산품!", "🏭"),
          makeItem("cs2-l2-w7", "word", "시장", "물건을 사고파는 사람들이 모이는 곳", "전통 시장·대형 마트!", "🏪"),
          makeItem("cs2-l2-w8", "word", "축제", "고장의 특산물이나 문화를 알리기 위해 여는 잔치", "고장을 널리 홍보해요!", "🎪")
        ]
      },
      {
        id: "csoc2-lesson-3",
        number: 3,
        titleEn: "옛날과 오늘날의 생활 모습",
        titleKo: "옛날과 오늘날의 생활 모습",
        topic: "한옥·한복·맷돌·가마솥에서 아파트·가전제품까지",
        accent: "#b91c1c",
        accentSoft: "#fee2e2",
        accentInk: "#7f1d1d",
        items: [
          makeItem("cs2-l3-e1", "expression", "옛날에는 맷돌·절구·가마솥·다리미 등 사람의 힘으로 도구를 썼습니다.", "시간과 힘이 많이 들었지만 자연 재료를 지혜롭게 활용했어요.", "옛날 도구 = 손과 불의 힘!", "🍲"),
          makeItem("cs2-l3-e2", "expression", "오늘날에는 믹서·전기밥솥·세탁기·냉장고 등 전기 도구를 씁니다.", "집안일이 훨씬 쉽고 빨라져 여가 시간이 늘어났어요.", "오늘날 도구 = 전기의 힘!", "⚡"),
          makeItem("cs2-l3-e3", "expression", "옛날 집 한옥에는 겨울을 따뜻하게 지내는 온돌과 여름을 시원하게 하는 마루가 있었습니다.", "사계절 기후에 맞춘 조상들의 과학적 지혜가 담겨 있어요.", "겨울=온돌, 여름=대청마루!", "🏯"),
          makeItem("cs2-l3-e4", "expression", "옛날에는 주로 한복을 입었지만 오늘날에는 활동하기 편한 양복을 많이 입습니다.", "한복은 명절이나 특별한 날에 입으며 아름다움을 이어 가고 있어요.", "생활 편리성에 따라 옷도 변화!", "👘"),
          makeItem("cs2-l3-w1", "word", "한옥", "나무·흙·기와로 짓고 온돌과 마루를 갖춘 우리나라 전통 집", "조상들의 지혜가 담긴 집!", "🏯"),
          makeItem("cs2-l3-w2", "word", "온돌", "아궁이 불길로 방바닥 돌을 데워 겨울을 따뜻하게 지내는 난방", "방바닥을 데우는 전통 난방!", "🔥"),
          makeItem("cs2-l3-w3", "word", "대청마루", "바람이 잘 통해 여름을 시원하게 보내는 한옥의 넓은 마루", "여름철 시원한 휴식 공간!", "🌬️"),
          makeItem("cs2-l3-w4", "word", "한복", "저고리와 치마·바지로 이루어진 우리나라 전통 옷", "명절에 입는 아름다운 옷!", "👘"),
          makeItem("cs2-l3-w5", "word", "맷돌", "옛날에 곡식을 갈아 가루로 만들 때 쓰던 돌 도구", "오늘날의 믹서와 같아요!", "🪨"),
          makeItem("cs2-l3-w6", "word", "가마솥", "옛날에 아궁이에 걸고 밥이나 국을 끓이던 무거운 쇠솥", "오늘날의 전기밥솥!", "🍲"),
          makeItem("cs2-l3-w7", "word", "장독대", "된장·간장·고추장 항아리를 햇볕 잘 드는 곳에 모아 둔 곳", "옛날의 자연 냉장고·발효 공간!", "🏺"),
          makeItem("cs2-l3-w8", "word", "가전제품", "세탁기·냉장고·청소기처럼 전기로 집안일을 돕는 기계", "생활을 편리하게 해 줘요!", "🔌")
        ]
      },
      {
        id: "csoc2-lesson-4",
        number: 4,
        titleEn: "옛날과 오늘날의 세시 풍속",
        titleKo: "옛날과 오늘날의 세시 풍속",
        topic: "설날·정월 대보름·단오·추석의 음식과 전통 놀이",
        accent: "#7c3aed",
        accentSoft: "#f3e8ff",
        accentInk: "#4c1d95",
        items: [
          makeItem("cs2-l4-e1", "expression", "세시 풍속은 해마다 계절이나 명절에 맞추어 되풀이해 행하는 풍습입니다.", "조상들이 한 해의 건강과 풍년을 빌며 함께 즐겼어요.", "계절마다 돌아오는 명절 풍습!", "🎎"),
          makeItem("cs2-l4-e2", "expression", "설날에는 세배를 드리고 떡국을 먹으며 윷놀이와 연날리기를 합니다.", "음력 1월 1일 새해 첫날을 축하하는 가장 큰 명절이에요.", "설날 = 세배 · 떡국 · 윷놀이!", "🥣"),
          makeItem("cs2-l4-e3", "expression", "정월 대보름에는 오곡밥과 부럼을 먹고 달맞이와 쥐불놀이를 합니다.", "음력 1월 15일 첫 보름달을 보며 한 해의 건강을 빌어요.", "대보름 = 오곡밥 · 부럼 · 달맞이!", "🌕"),
          makeItem("cs2-l4-e4", "expression", "단오에는 창포물에 머리를 감고 그네를 뛰며, 추석에는 송편과 강강술래를 합니다.", "단오는 초여름(음력 5/5), 추석은 가을 수확 감사(음력 8/15) 명절이에요.", "단오=창포물·씨름, 추석=송편·강강술래!", "🍡"),
          makeItem("cs2-l4-w1", "word", "세시풍속", "해마다 일정한 계절과 명절에 반복하여 행하는 전통 풍습", "사계절 명절 문화!", "📅"),
          makeItem("cs2-l4-w2", "word", "설날", "음력 1월 1일로 새해를 맞아 세배하고 떡국을 먹는 명절", "새해 첫 명절!", "🧧"),
          makeItem("cs2-l4-w3", "word", "정월대보름", "음력 1월 15일 첫 보름달이 뜨는 날로 오곡밥·부럼을 먹음", "보름달 보며 소원 빌기!", "🌕"),
          makeItem("cs2-l4-w4", "word", "단오", "음력 5월 5일로 모내기를 마치고 창포물 머리 감기·그네뛰기를 함", "초여름 건강 기원 명절!", "🌿"),
          makeItem("cs2-l4-w5", "word", "추석", "음력 8월 15일 가을 수확에 감사하며 송편을 먹는 한가위 명절", "풍성한 가을 명절!", "🍡"),
          makeItem("cs2-l4-w6", "word", "부럼", "정월 대보름에 부스럼을 막고 이가 튼튼해지길 바라며 깨 먹는 견과류", "호두·땅콩 딱 깨물기!", "🥜"),
          makeItem("cs2-l4-w7", "word", "강강술래", "추석 밝은 보름달 아래 손을 잡고 둥글게 돌며 노래하는 전통 놀이", "유네스코 무형유산!", "💃"),
          makeItem("cs2-l4-w8", "word", "떡국", "설날에 새해를 맞아 한 살 더 먹는 의미로 먹는 하얀 떡 요리", "설날 대표 음식!", "🥣")
        ]
      },
      {
        id: "csoc2-lesson-5",
        number: 5,
        titleEn: "가족의 형태와 역할 변화",
        titleKo: "가족의 형태와 역할 변화",
        topic: "대가족에서 핵가족·다문화 가족까지 다양한 가족과 존중",
        accent: "#db2777",
        accentSoft: "#fce7f3",
        accentInk: "#831843",
        items: [
          makeItem("cs2-l5-e1", "expression", "옛날에는 여러 세대가 함께 사는 대가족이 많았지만 오늘날에는 핵가족이 많습니다.", "산업화와 도시화로 가족 구성원 수가 줄고 형태가 다양해졌어요.", "대가족 → 핵가족·다양한 가족!", "👨‍👩‍👧‍👦"),
          makeItem("cs2-l5-e2", "expression", "오늘날에는 핵가족, 다문화 가족, 한부모 가족, 조손 가족, 1인 가구 등 다양합니다.", "가족의 모습이 달라도 모든 가족은 서로 사랑하고 소중해요.", "모습은 달라도 모두 소중한 가족!", "💖"),
          makeItem("cs2-l5-e3", "expression", "오늘날에는 성별에 상관없이 가족 모두가 집안일을 함께 나누어 합니다.", "엄마·아빠·어린이 모두 할 수 있는 일을 스스로 맡아 도와요.", "집안일은 가족 모두의 일!", "🧹"),
          makeItem("cs2-l5-e4", "expression", "가족 구성원이 서로 배려하고 대화하면 행복한 가정이 됩니다.", "어려운 일이 있을 때 함께 의논하고 고마운 마음을 표현해요.", "대화와 배려 = 행복한 가족!", "🏡"),
          makeItem("cs2-l5-w1", "word", "대가족", "할아버지·할머니·부모님·자녀 등 3대 이상이 함께 사는 가족", "옛날 농촌에 많았어요!", "👴"),
          makeItem("cs2-l5-w2", "word", "핵가족", "부모님과 결혼하지 않은 자녀로만 이루어진 가족", "오늘날 흔한 가족 형태!", "👨‍👩‍👧"),
          makeItem("cs2-l5-w3", "word", "다문화가족", "서로 다른 나라와 문화를 가진 사람들이 만나 이룬 가족", "다양한 문화를 함께 배워요!", "🌏"),
          makeItem("cs2-l5-w4", "word", "조손가족", "할아버지·할머니와 손자·손녀가 함께 살아가는 가족", "조부모와 손자가 함께!", "👵"),
          makeItem("cs2-l5-w5", "word", "한부모가족", "어머니 또는 아버지 한 분과 자녀가 함께 사는 가족", "서로 의지하며 사는 소중한 가족!", "🫶"),
          makeItem("cs2-l5-w6", "word", "일인가구", "혼자서 독립하여 살아가는 가구(1인 가구)", "요즘 크게 늘고 있어요!", "🏠"),
          makeItem("cs2-l5-w7", "word", "역할분담", "집안일과 할 일을 가족 구성원이 알맞게 나누어 맡는 것", "모두 함께 도와요!", "🤝"),
          makeItem("cs2-l5-w8", "word", "성평등", "남자와 여자를 성별에 따라 차별하지 않고 동등하게 대함", "누구나 원하는 일을 해요!", "⚖️")
        ]
      },
      {
        id: "csoc2-lesson-6",
        number: 6,
        titleEn: "2학기 사회 탐구 심화",
        titleKo: "2학기 사회 탐구 심화",
        topic: "지역 간 상생, 전통문화 계승, 행복한 가족 약속",
        accent: "#0369a1",
        accentSoft: "#e0f2fe",
        accentInk: "#0c4a6e",
        items: [
          makeItem("cs2-l6-e1", "expression", "우리 고장의 자연환경과 특산물을 알면 고장을 사랑하는 마음이 커집니다.", "산·들·바다의 장점을 살려 특산물과 축제를 발전시켜요.", "고장 사랑 = 환경과 특산물 이해!", "🌟"),
          makeItem("cs2-l6-e2", "expression", "옛날의 전통문화는 오늘날 생활에 맞게 이어받아 발전시킬 수 있습니다.", "한옥 스테이, 생활 한복, 퓨전 국악처럼 전통을 새롭게 즐겨요.", "전통 + 현대 = 새로운 문화!", "🎵"),
          makeItem("cs2-l6-e3", "expression", "다문화 가족을 포함한 모든 이웃을 편견 없이 존중해야 합니다.", "서로 다른 음식·언어·명절 문화를 배우면 우리 사회가 풍요로워져요.", "다름을 존중하는 열린 마음!", "🤝"),
          makeItem("cs2-l6-e4", "expression", "어린이도 가정과 고장에서 맡은 역할을 다하는 멋진 구성원입니다.", "방 정리, 분리배출, 이웃 인사처럼 작은 실천부터 시작해요.", "나도 우리 집과 고장의 주인공!", "🌱"),
          makeItem("cs2-l6-w1", "word", "전통문화", "오랜 세월 조상들로부터 이어져 내려온 고유한 문화", "한복·한옥·김치·판소리!", "🏯"),
          makeItem("cs2-l6-w2", "word", "계승", "소중한 전통이나 문화를 다음 세대로 이어받아 발전시킴", "이어받아 더 멋지게!", "🔥"),
          makeItem("cs2-l6-w3", "word", "생활한복", "전통 한복의 아름다움은 살리고 일상에서 입기 편하게 만든 옷", "편하고 예쁜 현대 한복!", "👘"),
          makeItem("cs2-l6-w4", "word", "도농교류", "도시와 농촌이 서로 방문하고 특산물을 나누며 돕는 활동", "도시와 농촌이 친구처럼!", "🚜"),
          makeItem("cs2-l6-w5", "word", "편견", "충분히 알아보지 않고 한쪽으로 치우쳐 생각하는 잘못된 마음", "편견은 버리고 존중해요!", "🚫"),
          makeItem("cs2-l6-w6", "word", "배려", "다른 사람의 입장을 먼저 생각하며 도와주고 아끼는 마음", "따뜻한 가족·이웃의 기본!", "💛"),
          makeItem("cs2-l6-w7", "word", "분리배출", "쓰레기를 종이·플라스틱·캔 등으로 나누어 재활용되게 버림", "고장 환경을 지키는 실천!", "♻️"),
          makeItem("cs2-l6-w8", "word", "가족회의", "가족의 약속과 계획을 모두가 모여 함께 의논하는 시간", "어린이 의견도 소중해요!", "🗣️")
        ]
      },
      ...CHANA_SOCIAL_L2_EXTRA_LESSONS
    ]
  }
];

export function renderChanaSocialDiagramSvg(lessonId) {
  const extraSvg = renderSocialExtraDiagramSvg(lessonId);
  if (extraSvg) return extraSvg;
  switch (lessonId) {
    case "csoc1-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 255" role="img" aria-label="지도의 3요소: 방위표, 기호, 범례">
          <rect x="0" y="0" width="640" height="255" rx="14" fill="#eff6ff"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">🗺️ 지도를 읽는 3가지 약속 (방위표 · 기호 · 범례)</text>
          <rect x="20" y="48" width="188" height="188" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
          <text x="114" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">1. 방위표 (방향)</text>
          <line x1="114" y1="98" x2="114" y2="178" stroke="#1d4ed8" stroke-width="3"/>
          <line x1="74" y1="138" x2="154" y2="138" stroke="#1d4ed8" stroke-width="3"/>
          <text x="114" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">북(위)</text>
          <text x="114" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">남(아래)</text>
          <text x="56" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">서</text>
          <text x="172" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">동</text>
          <text x="114" y="222" text-anchor="middle" font-size="11" fill="#475569">없으면 위쪽이 북쪽!</text>

          <rect x="226" y="48" width="188" height="188" rx="14" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
          <text x="320" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#047857">2. 기호 (간단한 표시)</text>
          <text x="320" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">🏫 학교   🏥 병원</text>
          <text x="320" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">📮 우체국  ⛰️ 산</text>
          <text x="320" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">🚔 경찰서  🚒 소방서</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" fill="#475569">실제 장소를 약속된 모양으로!</text>

          <rect x="432" y="48" width="188" height="188" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="526" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">3. 범례 (기호 사전)</text>
          <rect x="454" y="92" width="144" height="96" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="526" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">[ 범 례 ]</text>
          <text x="526" y="138" text-anchor="middle" font-size="11.5" fill="#334155">🏫 = 초등학교</text>
          <text x="526" y="156" text-anchor="middle" font-size="11.5" fill="#334155">🏥 = 병원</text>
          <text x="526" y="174" text-anchor="middle" font-size="11.5" fill="#334155">🌊 = 하천</text>
          <text x="526" y="220" text-anchor="middle" font-size="11" fill="#475569">기호의 뜻을 한곳에 정리!</text>
        </svg>`;

    case "csoc1-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="자연환경과 인문환경 비교">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#f0fdf4"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">⛰️ 자연환경 vs 🏙️ 인문환경 한눈에 비교</text>
          <rect x="24" y="48" width="284" height="184" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2.5"/>
          <text x="166" y="78" text-anchor="middle" font-size="15" font-weight="700" fill="#15803d">🌲 자연환경</text>
          <text x="166" y="102" text-anchor="middle" font-size="12" fill="#166534">자연적으로 원래부터 이루어진 환경</text>
          <rect x="44" y="120" width="244" height="94" rx="10" fill="#dcfce7"/>
          <text x="166" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">⛰️ 산 · 🏞️ 하천 · 🌾 들판(평야)</text>
          <text x="166" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">🌊 바다 · 🦀 갯벌 · 🏝️ 섬</text>
          <text x="166" y="200" text-anchor="middle" font-size="11.5" fill="#166534">사람이 만들지 않았어요!</text>

          <rect x="332" y="48" width="284" height="184" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>
          <text x="474" y="78" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">🏢 인문환경</text>
          <text x="474" y="102" text-anchor="middle" font-size="12" fill="#1e40af">사람들이 필요에 따라 만든 환경</text>
          <rect x="352" y="120" width="244" height="94" rx="10" fill="#dbeafe"/>
          <text x="474" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">🏫 학교 · 🛣️ 도로 · 🌉 다리</text>
          <text x="474" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">🏥 병원 · 🏪 시장 · ⚓ 항구</text>
          <text x="474" y="200" text-anchor="middle" font-size="11.5" fill="#1e40af">사람(인)이 세우고 만들었어요!</text>
        </svg>`;

    case "csoc1-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="고장의 지명 유래와 유형·무형 문화유산">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#fffbeb"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#92400e">🏯 우리 고장의 소중한 보물 · 문화유산</text>
          <rect x="20" y="48" width="190" height="184" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="115" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">📜 지명의 유래</text>
          <text x="115" y="110" text-anchor="middle" font-size="12" fill="#334155">• 자연 모습 (큰바위골)</text>
          <text x="115" y="136" text-anchor="middle" font-size="12" fill="#334155">• 옛이야기 · 전설</text>
          <text x="115" y="162" text-anchor="middle" font-size="12" fill="#334155">• 옛사람들의 생활</text>
          <text x="115" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">땅 이름 속에 역사가!</text>

          <rect x="225" y="48" width="190" height="184" rx="14" fill="#ffffff" stroke="#ea580c" stroke-width="2"/>
          <text x="320" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#c2410c">🏯 유형 문화유산</text>
          <text x="320" y="106" text-anchor="middle" font-size="12" fill="#334155">눈에 보이는 형태가 있음</text>
          <rect x="242" y="122" width="156" height="62" rx="10" fill="#ffedd5"/>
          <text x="320" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9a3412">성곽 · 탑 · 한옥</text>
          <text x="320" y="170" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9a3412">도자기 · 옛 책</text>
          <text x="320" y="212" text-anchor="middle" font-size="11" fill="#475569">만지지 않고 눈으로 감상!</text>

          <rect x="430" y="48" width="190" height="184" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="525" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#6d28d9">🎭 무형 문화유산</text>
          <text x="525" y="106" text-anchor="middle" font-size="12" fill="#334155">형태 없이 전해지는 예술</text>
          <rect x="447" y="122" width="156" height="62" rx="10" fill="#f3e8ff"/>
          <text x="525" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5b21b6">판소리 · 탈춤</text>
          <text x="525" y="170" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5b21b6">줄타기 · 강강술래</text>
          <text x="525" y="212" text-anchor="middle" font-size="11" fill="#475569">사람이 배우고 이어가요!</text>
        </svg>`;

    case "csoc1-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="교통수단의 발달: 옛날에서 오늘날로">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#f0f9ff"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#0369a1">🚄 교통수단의 발달 (자연의 힘 → 엔진·전기의 힘)</text>
          <rect x="24" y="48" width="260" height="180" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="154" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#92400e">🐎 옛날 교통수단</text>
          <text x="154" y="108" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">• 땅: 가마 · 말 · 소달구지</text>
          <text x="154" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">• 물: 나룻배 · 돛단배</text>
          <text x="154" y="170" text-anchor="middle" font-size="11.5" fill="#78350f">사람·동물·바람의 힘 이용</text>
          <text x="154" y="192" text-anchor="middle" font-size="11.5" fill="#b45309">이동 시간이 오래 걸렸어요</text>

          <text x="320" y="144" text-anchor="middle" font-size="28" font-weight="700" fill="#0284c7">⇒</text>

          <rect x="356" y="48" width="260" height="180" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
          <text x="486" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0369a1">✈️ 오늘날 교통수단</text>
          <text x="486" y="108" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">• 땅: 자동차 · 지하철 · KTX</text>
          <text x="486" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">• 물/하늘: 여객선 · 비행기</text>
          <text x="486" y="170" text-anchor="middle" font-size="11.5" fill="#0c4a6e">빠르고 먼 곳까지 많은 짐 운반!</text>
          <text x="486" y="192" text-anchor="middle" font-size="11.5" fill="#0284c7">안전띠·신호 지키기가 중요해요!</text>
        </svg>`;

    case "csoc1-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="통신수단의 발달: 봉수·파발에서 스마트폰·인터넷까지">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#faf5ff"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#5b21b6">📡 통신수단의 발달 흐름</text>
          <line x1="48" y1="130" x2="592" y2="130" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
          <circle cx="98" cy="130" r="10" fill="#ea580c"/>
          <rect x="24" y="48" width="148" height="66" rx="10" fill="#ffffff" stroke="#fb923c" stroke-width="2"/>
          <text x="98" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">🔥 봉수 · 🏇 파발</text>
          <text x="98" y="96" text-anchor="middle" font-size="11" fill="#475569">낮엔 연기·밤엔 불빛, 말 전달</text>

          <circle cx="246" cy="130" r="10" fill="#eab308"/>
          <rect x="172" y="150" width="148" height="74" rx="10" fill="#ffffff" stroke="#facc15" stroke-width="2"/>
          <text x="246" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#854d0e">✉️ 편지 · 전보</text>
          <text x="246" y="200" text-anchor="middle" font-size="11" fill="#475569">우체국을 통해 글로 소식 전달</text>

          <circle cx="394" cy="130" r="10" fill="#2563eb"/>
          <rect x="320" y="48" width="148" height="66" rx="10" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/>
          <text x="394" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">☎️ 집전화 · 삐삐</text>
          <text x="394" y="96" text-anchor="middle" font-size="11" fill="#475569">멀리서도 바로 목소리 통화</text>

          <circle cx="542" cy="130" r="10" fill="#7c3aed"/>
          <rect x="468" y="150" width="150" height="74" rx="10" fill="#ffffff" stroke="#a78bfa" stroke-width="2"/>
          <text x="543" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">📱 스마트폰·인터넷</text>
          <text x="543" y="200" text-anchor="middle" font-size="11" fill="#475569">실시간 화상통화 · 개인정보 보호!</text>
        </svg>`;

    case "csoc1-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="1학기 사회 심화: 친환경 미래 교통과 디지털 예절">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#f0fdfa"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#115e59">🌟 1학기 사회 심화 · 우리 고장과 미래 생활</text>
          <rect x="24" y="50" width="284" height="178" rx="14" fill="#ffffff" stroke="#14b8a6" stroke-width="2"/>
          <text x="166" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#0f766e">⚡ 친환경 미래 교통</text>
          <text x="166" y="110" text-anchor="middle" font-size="12.5" fill="#1e293b">• 전기차 · 수소차 (매연 감소)</text>
          <text x="166" y="138" text-anchor="middle" font-size="12.5" fill="#1e293b">• 자율 주행 자동차 (안전 이동)</text>
          <text x="166" y="166" text-anchor="middle" font-size="12.5" fill="#1e293b">• 도심 항공 교통 (하늘길 이동)</text>
          <text x="166" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">환경을 지키는 안전한 교통!</text>

          <rect x="332" y="50" width="284" height="178" rx="14" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
          <text x="474" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#4338ca">🤝 멋진 시민의 2가지 약속</text>
          <text x="474" y="110" text-anchor="middle" font-size="12.5" fill="#1e293b">• 문화유산 관람 예절 지키기</text>
          <text x="474" y="138" text-anchor="middle" font-size="12.5" fill="#1e293b">• 인터넷 네티켓 · 고운 말 쓰기</text>
          <text x="474" y="166" text-anchor="middle" font-size="12.5" fill="#1e293b">• 개인정보 보호 & 사용 시간 조절</text>
          <text x="474" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4338ca">고장과 디지털 세상 모두 소중히!</text>
        </svg>`;

    case "csoc2-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="산지, 평야, 해안, 도시의 생활 모습">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#f0fdf4"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">🏞️ 지역 환경에 따라 달라지는 사람들의 생활</text>
          <rect x="20" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="91" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">⛰️ 산지</text>
          <text x="91" y="106" text-anchor="middle" font-size="12" fill="#334155">임업 · 목장</text>
          <text x="91" y="132" text-anchor="middle" font-size="12" fill="#334155">고랭지 채소</text>
          <text x="91" y="158" text-anchor="middle" font-size="12" fill="#334155">버섯 · 산나물</text>
          <text x="91" y="202" text-anchor="middle" font-size="11" fill="#166534">여름에 서늘해요</text>

          <rect x="172" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#eab308" stroke-width="2"/>
          <text x="243" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#a16207">🌾 평야</text>
          <text x="243" y="106" text-anchor="middle" font-size="12" fill="#334155">넓은 논과 밭</text>
          <text x="243" y="132" text-anchor="middle" font-size="12" fill="#334155">벼농사 활발</text>
          <text x="243" y="158" text-anchor="middle" font-size="12" fill="#334155">비닐하우스</text>
          <text x="243" y="202" text-anchor="middle" font-size="11" fill="#854d0e">땅이 평평해요</text>

          <rect x="324" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="395" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">🐟 해안</text>
          <text x="395" y="106" text-anchor="middle" font-size="12" fill="#334155">어업 · 양식장</text>
          <text x="395" y="132" text-anchor="middle" font-size="12" fill="#334155">갯벌 체험</text>
          <text x="395" y="158" text-anchor="middle" font-size="12" fill="#334155">항구 · 염전</text>
          <text x="395" y="202" text-anchor="middle" font-size="11" fill="#0c4a6e">바다와 가까워요</text>

          <rect x="476" y="46" width="144" height="184" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="548" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#6d28d9">🏙️ 도시</text>
          <text x="548" y="106" text-anchor="middle" font-size="12" fill="#334155">회사 · 상점</text>
          <text x="548" y="132" text-anchor="middle" font-size="12" fill="#334155">병원 · 문화시설</text>
          <text x="548" y="158" text-anchor="middle" font-size="12" fill="#334155">다양한 직업</text>
          <text x="548" y="202" text-anchor="middle" font-size="11" fill="#5b21b6">교통이 편리해요</text>
        </svg>`;

    case "csoc2-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 245" role="img" aria-label="고장 간 특산물 교류 도식">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#fffbeb"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#92400e">🤝 고장끼리 부족한 것을 채워 주는 교류와 특산물</text>
          <rect x="26" y="54" width="166" height="114" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="109" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#15803d">🌾 농촌·산촌</text>
          <text x="109" y="112" text-anchor="middle" font-size="12" fill="#14532d">쌀 · 사과 · 배추</text>
          <text x="109" y="136" text-anchor="middle" font-size="12" fill="#14532d">한우 · 버섯</text>

          <rect x="236" y="54" width="168" height="114" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="320" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">🐟 어촌(해안)</text>
          <text x="320" y="112" text-anchor="middle" font-size="12" fill="#0c4a6e">김 · 미역 · 굴</text>
          <text x="320" y="136" text-anchor="middle" font-size="12" fill="#0c4a6e">생선 · 소금</text>

          <rect x="448" y="54" width="166" height="114" rx="14" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="531" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#6d28d9">🏙️ 도시</text>
          <text x="531" y="112" text-anchor="middle" font-size="12" fill="#5b21b6">옷 · 학용품 · 가전</text>
          <text x="531" y="136" text-anchor="middle" font-size="12" fill="#5b21b6">병원 · 문화 체험</text>

          <rect x="80" y="184" width="480" height="44" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="320" y="211" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">🔄 시장 · 직거래 장터 · 축제로 서로 주고받으며 함께 풍요로워져요!</text>
        </svg>`;

    case "csoc2-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="옛날과 오늘날의 생활 도구와 집 변화">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#fef2f2"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#991b1b">🍲 옛날 도구 → ⚡ 오늘날 전기 도구 변화</text>
          <rect x="24" y="48" width="280" height="182" rx="14" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
          <text x="164" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#b91c1c">🏺 옛날 생활 (손·자연의 힘)</text>
          <text x="164" y="108" text-anchor="middle" font-size="12.5" fill="#1e293b">• 집: 한옥 (겨울 온돌 · 여름 대청마루)</text>
          <text x="164" y="136" text-anchor="middle" font-size="12.5" fill="#1e293b">• 음식: 가마솥 · 맷돌 · 장독대</text>
          <text x="164" y="164" text-anchor="middle" font-size="12.5" fill="#1e293b">• 빨래·옷: 빨래방망이 · 한복</text>
          <text x="164" y="202" text-anchor="middle" font-size="11.5" fill="#991b1b">힘은 들지만 자연 친화적 지혜!</text>

          <rect x="336" y="48" width="280" height="182" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
          <text x="476" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">🔌 오늘날 생활 (전기의 힘)</text>
          <text x="476" y="108" text-anchor="middle" font-size="12.5" fill="#1e293b">• 집: 아파트 · 보일러 · 에어컨</text>
          <text x="476" y="136" text-anchor="middle" font-size="12.5" fill="#1e293b">• 음식: 전기밥솥 · 믹서 · 냉장고</text>
          <text x="476" y="164" text-anchor="middle" font-size="12.5" fill="#1e293b">• 빨래·옷: 세탁기 · 활동 편한 양복</text>
          <text x="476" y="202" text-anchor="middle" font-size="11.5" fill="#1d4ed8">편리하고 빨라져 여가 시간 증가!</text>
        </svg>`;

    case "csoc2-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="우리나라 사계절 대표 세시 풍속">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#faf5ff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#5b21b6">🎎 일 년 동안 돌아오는 우리나라 대표 세시 풍속</text>
          <rect x="20" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
          <text x="91" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#be185d">🧧 설날</text>
          <text x="91" y="94" text-anchor="middle" font-size="11" fill="#64748b">음력 1월 1일</text>
          <text x="91" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">🥣 떡국 · 세배</text>
          <text x="91" y="152" text-anchor="middle" font-size="12" fill="#334155">윷놀이 · 연날리기</text>
          <text x="91" y="182" text-anchor="middle" font-size="11.5" fill="#9d174d">새해 첫날 축하!</text>

          <rect x="172" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="243" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b45309">🌕 정월대보름</text>
          <text x="243" y="94" text-anchor="middle" font-size="11" fill="#64748b">음력 1월 15일</text>
          <text x="243" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">🥜 부럼 · 오곡밥</text>
          <text x="243" y="152" text-anchor="middle" font-size="12" fill="#334155">달맞이 · 쥐불놀이</text>
          <text x="243" y="182" text-anchor="middle" font-size="11.5" fill="#92400e">한 해 건강 기원!</text>

          <rect x="324" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="395" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">🌿 단오</text>
          <text x="395" y="94" text-anchor="middle" font-size="11" fill="#64748b">음력 5월 5일</text>
          <text x="395" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">수리취떡 · 창포물</text>
          <text x="395" y="152" text-anchor="middle" font-size="12" fill="#334155">그네뛰기 · 씨름</text>
          <text x="395" y="182" text-anchor="middle" font-size="11.5" fill="#166534">초여름 무더위 이김!</text>

          <rect x="476" y="46" width="144" height="184" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="548" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#6d28d9">🍡 추석(한가위)</text>
          <text x="548" y="94" text-anchor="middle" font-size="11" fill="#64748b">음력 8월 15일</text>
          <text x="548" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">송편 · 햇과일</text>
          <text x="548" y="152" text-anchor="middle" font-size="12" fill="#334155">강강술래 · 차례</text>
          <text x="548" y="182" text-anchor="middle" font-size="11.5" fill="#5b21b6">가을 수확 감사!</text>
        </svg>`;

    case "csoc2-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="다양한 가족의 형태와 함께하는 역할 분담">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#fdf2f8"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#9d174d">💖 모습은 달라도 모두 소중한 다양한 가족</text>
          <rect x="20" y="48" width="286" height="180" rx="14" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
          <text x="163" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#be185d">👨‍👩‍👧‍👦 가족의 다양한 형태</text>
          <text x="163" y="106" text-anchor="middle" font-size="12" fill="#1e293b">• 대가족 (조부모·부모·자녀 3대)</text>
          <text x="163" y="130" text-anchor="middle" font-size="12" fill="#1e293b">• 핵가족 (부모 + 미혼 자녀)</text>
          <text x="163" y="154" text-anchor="middle" font-size="12" fill="#1e293b">• 다문화 가족 · 한부모 가족</text>
          <text x="163" y="178" text-anchor="middle" font-size="12" fill="#1e293b">• 조손 가족 · 1인 가구</text>
          <text x="163" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#db2777">어떤 모습이든 모두 존중해요!</text>

          <rect x="334" y="48" width="286" height="180" rx="14" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="477" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">🧹 오늘날 가족의 역할 변화</text>
          <text x="477" y="110" text-anchor="middle" font-size="12.5" fill="#1e293b">• 성별에 따른 구분 X (성평등)</text>
          <text x="477" y="138" text-anchor="middle" font-size="12.5" fill="#1e293b">• 집안일은 가족 모두 역할 분담</text>
          <text x="477" y="166" text-anchor="middle" font-size="12.5" fill="#1e293b">• 가족 회의로 함께 의논하고 결정</text>
          <text x="477" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284c7">서로 돕고 배려할 때 행복해요!</text>
        </svg>`;

    case "csoc2-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 245" role="img" aria-label="2학기 사회 심화: 전통 계승과 따뜻한 공동체">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#f0f9ff"/>
          <text x="320" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#0c4a6e">🌱 전통을 이어가고 서로 배려하는 우리 고장과 가족</text>
          <rect x="20" y="50" width="188" height="174" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="114" y="80" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">👘 전통문화 계승</text>
          <text x="114" y="114" text-anchor="middle" font-size="12" fill="#334155">생활 한복 · 한옥 체험</text>
          <text x="114" y="140" text-anchor="middle" font-size="12" fill="#334155">현대식 퓨전 국악</text>
          <text x="114" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284c7">전통을 오늘날에 맞게!</text>

          <rect x="226" y="50" width="188" height="174" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="320" y="80" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">🚜 도농 교류·환경</text>
          <text x="320" y="114" text-anchor="middle" font-size="12" fill="#334155">특산물 직거래·축제</text>
          <text x="320" y="140" text-anchor="middle" font-size="12" fill="#334155">분리배출로 고장 보호</text>
          <text x="320" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16a34a">도시와 농촌이 상생!</text>

          <rect x="432" y="50" width="188" height="174" rx="14" fill="#ffffff" stroke="#db2777" stroke-width="2"/>
          <text x="526" y="80" text-anchor="middle" font-size="13.5" font-weight="700" fill="#be185d">💛 배려와 존중</text>
          <text x="526" y="114" text-anchor="middle" font-size="12" fill="#334155">편견 없이 이웃 존중</text>
          <text x="526" y="140" text-anchor="middle" font-size="12" fill="#334155">가족 회의 · 작은 실천</text>
          <text x="526" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#db2777">모두 행복한 공동체!</text>
        </svg>`;

    default:
      return "";
  }
}

export const CHANA_SOCIAL_STUDY_PACKS = {
  "csoc1-lesson-1": {
    diagramCaption: "지도를 읽는 3가지 약속: 방위표(동·서·남·북), 기호(간단한 표시), 범례(기호 사전)",
    notes: [
      { title: "우리 고장의 뜻", text: "사람들이 모여 학교·집·시장을 이루며 함께 살아가는 지역을 [[고장]]이라고 해요." },
      { title: "지도와 그림지도", text: "땅 위의 모습을 하늘에서 내려다보고 줄여 그린 그림을 [[지도]]라고 하며, 간단한 그림으로 나타낸 것을 [[그림지도]]라고 해요." },
      { title: "방위표로 방향 찾기", text: "지도에서 동·서·남·북 방향을 알려 주는 표시를 [[방위표]]라고 해요. 방위표가 없으면 보통 [[위쪽]]이 북쪽이에요." },
      { title: "기호와 범례", text: "학교·병원 등을 간단한 약속 모양으로 그린 것을 [[기호]], 그 기호의 뜻을 모아 설명해 놓은 표를 [[범례]]라고 해요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 방위표 vs 기호 vs 범례 분류하기",
        instruction: "설명 카드를 알맞은 지도 요소 바구니에 넣어 보세요.",
        bins: [
          { id: "dir", label: "🧭 방위표" },
          { id: "sym", label: "🏫 기호" },
          { id: "leg", label: "📋 범례" }
        ],
        cards: [
          { id: "c1-1", text: "동·서·남·북 방향을 알려 주는 화살표", bin: "dir", hint: "방향을 알려 주는 표시는 방위표예요." },
          { id: "c1-2", text: "학교·병원·우체국을 간단한 모양으로 그린 표시", bin: "sym", hint: "장소를 간단한 모양으로 줄여 그린 것이 기호예요." },
          { id: "c1-3", text: "지도 구석에 기호가 무엇을 뜻하는지 모아 적은 상자", bin: "leg", hint: "기호의 뜻을 모아 설명한 사전이 범례예요." },
          { id: "c1-4", text: "표시가 없을 때 위쪽을 북쪽으로 약속함", bin: "dir", hint: "방향 규칙은 방위표와 관련돼요." },
          { id: "c1-5", text: "복잡한 건물을 누구나 쉽게 알아보도록 약속한 그림", bin: "sym", hint: "약속된 간단한 표시 = 기호!" },
          { id: "c1-6", text: "모르는 기호가 나올 때 뜻을 찾아보는 표", bin: "leg", hint: "기호의 뜻을 찾는 곳 = 범례!" }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 지도 핵심 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm1-1", left: "방위표", right: "동·서·남·북 방향을 알려 주는 표시" },
          { id: "cm1-2", left: "범례", right: "지도에 쓰인 기호의 뜻을 설명한 표" },
          { id: "cm1-3", left: "백지도", right: "경계선만 있고 내용을 비워 둔 지도" },
          { id: "cm1-4", left: "고장", right: "사람들이 모여 함께 살아가는 지역" }
        ]
      }
    },
    oxQuestions: [
      { statement: "지도에 방위표가 없으면 보통 아래쪽이 북쪽이다.", answer: "X", explain: "방위표가 없을 때는 보통 '위쪽'이 북쪽, 아래쪽이 남쪽이에요!" },
      { statement: "범례를 보면 지도에 그려진 기호가 무엇을 뜻하는지 알 수 있다.", answer: "O", explain: "맞아요! 범례는 기호의 뜻을 모아 설명해 주는 지도 사전이에요." },
      { statement: "지도는 땅을 옆에서 본 모습 그대로 크게 그린다.", answer: "X", explain: "지도는 하늘에서 '위에서 내려다본' 모습을 일정하게 '줄여서' 그려요." },
      { statement: "북쪽을 위쪽으로 둘 때 오른쪽은 동쪽, 왼쪽은 서쪽이다.", answer: "O", explain: "맞아요! 위=북, 아래=남, 오른쪽=동, 왼쪽=서!" },
      { statement: "기호는 그리는 사람 마음대로 아무 모양이나 써서 남이 못 알아보게 해야 한다.", answer: "X", explain: "누구나 쉽고 정확하게 읽을 수 있도록 서로 약속된 간단한 기호를 써요." },
      { statement: "고장의 모습을 그림지도로 그리면 우리 고장의 주요 장소를 한눈에 알 수 있다.", answer: "O", explain: "맞아요! 주요 건물과 길의 위치를 쉽게 파악할 수 있어요." }
    ],
    sourceQuestions: [
      { sourceTag: "🧭 지도 읽기", sourceBox: "우리 고장 지도에 방위표가 그려져 있습니다. 위쪽이 북쪽(N)이고, 학교의 오른쪽에 우체국이, 아래쪽에 공원이 있습니다.", question: "학교를 기준으로 우체국은 어느 방향에 있나요?", options: ["동쪽", "서쪽", "남쪽", "북쪽"], answer: "동쪽", explain: "위쪽이 북쪽일 때 오른쪽은 '동쪽', 아래쪽은 '남쪽'이에요." },
      { sourceTag: "📋 범례 상자", sourceBox: "[범례] 🏫 학교 / 🏥 병원 / 📮 우체국 / 🚔 경찰서", question: "지도에 이러한 범례를 꼭 넣는 까닭은?", options: ["지도에 쓰인 기호가 어떤 장소인지 쉽게 알 수 있게 하려고", "지도를 알록달록 꾸미기만 하려고", "방향을 감추려고", "거리를 두 배로 늘리려고"], answer: "지도에 쓰인 기호가 어떤 장소인지 쉽게 알 수 있게 하려고", explain: "범례가 있어야 처음 보는 사람도 기호의 뜻을 정확히 읽을 수 있어요." },
      { sourceTag: "✏️ 고장 조사", sourceBox: "찬하가 친구에게 우리 집에서 학교까지 가는 길을 가장 쉽게 알려 주려고 합니다.", question: "이때 사용하면 가장 좋은 자료는?", options: ["주요 건물과 길을 표시한 고장 지도", "세계 전도", "우주 행성 사진", "옛날 일기장"], answer: "주요 건물과 길을 표시한 고장 지도", explain: "가까운 동네 길과 건물 위치는 고장 지도가 가장 한눈에 보여요." },
      { sourceTag: "📄 백지도 활용", sourceBox: "선생님께서 경계선만 그려진 하얀 지도를 나누어 주시며 우리 고장의 학교·시장·하천을 직접 표시해 보라고 하셨습니다.", question: "이 하얀 지도를 무엇이라 부르나요?", options: ["백지도", "일기도", "연표", "그래프"], answer: "백지도", explain: "글자나 기호를 비워 두어 직접 채워 넣는 지도가 '백지도'예요." },
      { sourceTag: "🗺️ 그림지도 만들기", sourceBox: "그림지도를 그릴 때 꼭 기억해야 할 점을 정리해 보았습니다.", question: "그림지도 그리기로 알맞지 않은 것은?", options: ["건물을 실제 크기와 똑같이 10m로 그린다.", "위에서 내려다본 모습으로 그린다.", "기호와 범례를 알아보기 쉽게 넣는다.", "방위표를 표시해 방향을 알려 준다."], answer: "건물을 실제 크기와 똑같이 10m로 그린다.", explain: "지도는 실제 땅을 종이에 들어오도록 일정하게 줄여서 그려야 해요." }
    ]
  },

  "csoc1-lesson-2": {
    diagramCaption: "자연이 만든 자연환경(산·하천·평야·바다) vs 사람이 만든 인문환경(학교·도로·시장·항구)",
    notes: [
      { title: "자연환경이란?", text: "산, [[하천]], [[평야]], 바다, 갯벌처럼 사람의 손이 닿지 않고 자연적으로 이루어진 환경을 [[자연환경]]이라고 해요." },
      { title: "인문환경이란?", text: "집, 학교, 도로, 다리, 시장, [[항구]]처럼 사람들이 편리하게 살아가기 위해 세우고 만든 환경을 [[인문환경]]이라고 해요." },
      { title: "디지털 영상 지도", text: "하늘에서 찍은 사진으로 고장의 실제 모습을 생생하게 확대해 볼 수 있는 지도를 [[영상 지도]]라고 해요." },
      { title: "자연과 인문의 관계", text: "사람들은 고장의 [[자연환경]]에 알맞게 도로·다리·항구 같은 인문환경을 만들며 살아가요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 자연환경 vs 인문환경 분류하기",
        instruction: "우리 고장의 여러 모습을 '자연환경'과 '인문환경' 바구니에 나눠 보세요.",
        bins: [
          { id: "nat", label: "⛰️ 자연환경 (자연이 만듦)" },
          { id: "hum", label: "🏢 인문환경 (사람이 만듦)" }
        ],
        cards: [
          { id: "c2-1", text: "높은 산과 굽이쳐 흐르는 하천", bin: "nat", hint: "산과 강은 자연이 만든 자연환경이에요." },
          { id: "c2-2", text: "초등학교와 아파트 단지", bin: "hum", hint: "학교와 집은 사람이 지은 인문환경이에요." },
          { id: "c2-3", text: "넓은 바닷가와 서해 갯벌", bin: "nat", hint: "바다와 갯벌은 자연환경이에요." },
          { id: "c2-4", text: "강 위에 놓은 다리와 아스팔트 도로", bin: "hum", hint: "다리와 도로는 사람이 만든 인문환경이에요." },
          { id: "c2-5", text: "넓게 펼쳐진 평야", bin: "nat", hint: "평야는 자연적으로 생긴 땅이에요." },
          { id: "c2-6", text: "배가 드나드는 항구와 전통 시장", bin: "hum", hint: "항구와 시장은 사람이 만든 시설이에요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 환경 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm2-1", left: "자연환경", right: "산·하천·평야·바다 등 자연이 만든 환경" },
          { id: "cm2-2", left: "인문환경", right: "학교·도로·시장 등 사람이 만든 환경" },
          { id: "cm2-3", left: "영상지도", right: "하늘에서 찍은 사진으로 실제 모습을 보여 줌" },
          { id: "cm2-4", left: "항구", right: "바닷가에 배가 안전하게 드나들도록 만든 곳" }
        ]
      }
    },
    oxQuestions: [
      { statement: "강 위에 자동차가 지나가도록 놓은 큰 다리는 자연환경이다.", answer: "X", explain: "강(하천)은 자연환경이지만, 강 위에 사람이 지은 '다리'는 인문환경이에요!" },
      { statement: "산, 하천, 평야, 바다는 모두 자연환경에 속한다.", answer: "O", explain: "맞아요! 자연적으로 이루어진 땅과 물의 모습은 자연환경이에요." },
      { statement: "디지털 영상 지도를 이용하면 고장의 실제 건물과 도로 모습을 확대해서 볼 수 있다.", answer: "O", explain: "맞아요! 위성사진이나 항공사진으로 실제 모습을 자세히 살필 수 있어요." },
      { statement: "아파트, 학교, 도로, 시장, 공장은 모두 사람이 만든 인문환경이다.", answer: "O", explain: "맞아요! 사람들이 생활을 편리하게 하려고 만든 시설들이에요." },
      { statement: "자연환경과 인문환경은 서로 아무런 관련이 없다.", answer: "X", explain: "바닷가엔 항구, 강 위엔 다리, 평야엔 논과 도시처럼 자연환경에 맞춰 인문환경이 만들어져요." },
      { statement: "평야는 경사가 매우 가파르고 높은 산이 많은 땅을 말한다.", answer: "X", explain: "평야는 낮고 평평해 농사짓거나 집을 짓기 좋은 넓은 들판이에요!" }
    ],
    sourceQuestions: [
      { sourceTag: "🛰️ 영상지도 관찰", sourceBox: "찬하가 디지털 영상 지도로 우리 고장을 살펴보니 북쪽에는 푸른 산이 있고, 가운데로 큰 하천이 흐르며, 하천 옆 평평한 땅에 아파트와 학교·도로가 모여 있습니다.", question: "찬하가 본 것 중 '자연환경'만 바르게 묶은 것은?", options: ["산 · 하천", "아파트 · 학교", "도로 · 아파트", "학교 · 도로"], answer: "산 · 하천", explain: "산과 하천은 자연환경, 아파트·학교·도로는 사람이 만든 인문환경이에요." },
      { sourceTag: "🏞️ 고장 사진 비교", sourceBox: "[사진 A] 나무가 울창한 숲과 계곡\n[사진 B] 기차역과 커다란 쇼핑몰", question: "사진 A와 사진 B를 바르게 짝지은 것은?", options: ["A: 자연환경 / B: 인문환경", "A: 인문환경 / B: 자연환경", "둘 다 자연환경", "둘 다 인문환경"], answer: "A: 자연환경 / B: 인문환경", explain: "숲과 계곡은 자연환경, 기차역과 쇼핑몰은 사람이 세운 인문환경이에요." },
      { sourceTag: "⚓ 바닷가 고장", sourceBox: "바다가 가까운 고장에는 고깃배가 드나드는 항구와 생선을 파는 수산 시장이 발달해 있습니다.", question: "이 사례가 보여 주는 자연환경과 인문환경의 관계는?", options: ["자연환경(바다)을 이용해 인문환경(항구·시장)을 만들어 살아간다.", "바닷가에는 사람이 만든 시설이 하나도 없다.", "항구는 자연적으로 저절로 생겨난다.", "산이 많을수록 항구가 많이 생긴다."], answer: "자연환경(바다)을 이용해 인문환경(항구·시장)을 만들어 살아간다.", explain: "사람들은 주어진 자연환경을 지혜롭게 활용해 생활 시설을 만들어요." },
      { sourceTag: "📱 디지털 지도 장점", sourceBox: "종이 지도와 비교했을 때 컴퓨터·스마트폰으로 보는 디지털 영상 지도의 좋은 점을 찾아보았습니다.", question: "디지털 영상 지도의 장점으로 알맞지 않은 것은?", options: ["전기나 인터넷이 없어도 종이처럼 접어서 주머니에 넣는다.", "원하는 곳을 크게 확대하거나 축소할 수 있다.", "장소 이름으로 빠르게 검색할 수 있다.", "실제 땅의 모습을 사진처럼 생생하게 볼 수 있다."], answer: "전기나 인터넷이 없어도 종이처럼 접어서 주머니에 넣는다.", explain: "접어서 들고 다니는 것은 종이 지도의 장점이에요." },
      { sourceTag: "🌾 땅의 이용", sourceBox: "낮고 평평하며 강물이 가까이 흘러 농사짓기 좋은 넓은 땅입니다.", question: "이곳을 무엇이라 부르나요?", options: ["평야", "산지", "항구", "섬"], answer: "평야", explain: "낮고 평평한 넓은 들판을 '평야'라고 해요." }
    ]
  },

  "csoc1-lesson-3": {
    diagramCaption: "고장의 역사가 담긴 지명 유래, 눈에 보이는 유형유산과 전해지는 무형유산 보존",
    notes: [
      { title: "지명의 유래", text: "우리 고장의 땅 이름인 [[지명]]에는 옛사람들의 생활 모습, 자연환경, 전해 내려오는 [[옛이야기]]가 담겨 있어요." },
      { title: "유형 문화유산", text: "성곽, 석탑, 한옥, 도자기처럼 눈에 보이는 일정한 형태가 있는 보물을 [[유형유산]]이라고 해요." },
      { title: "무형 문화유산", text: "판소리, 탈춤, 줄타기처럼 형태는 없지만 사람들의 기술과 예술로 이어지는 보물을 [[무형유산]]이라고 해요." },
      { title: "문화유산 답사와 보존", text: "현장에 직접 가서 조사하는 [[답사]]를 할 때는 문화유산을 만지거나 낙서하지 않고 소중히 [[보존]]해야 해요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 유형 문화유산 vs 무형 문화유산 분류",
        instruction: "우리 조상의 소중한 문화유산을 알맞은 바구니에 넣어 보세요.",
        bins: [
          { id: "tang", label: "🏯 유형유산 (눈에 보임)" },
          { id: "intang", label: "🎭 무형유산 (기술·예술)" }
        ],
        cards: [
          { id: "c3-1", text: "경복궁 · 수원 화성 · 석탑", bin: "tang", hint: "건물과 탑은 눈에 보이는 형태가 있는 유형유산이에요." },
          { id: "c3-2", text: "판소리 · 아리랑 노래", bin: "intang", hint: "소리·노래처럼 형태 없이 이어지는 예술은 무형유산이에요." },
          { id: "c3-3", text: "고려청자 · 조선 백자 도자기", bin: "tang", hint: "도자기는 형태가 있는 유형유산이에요." },
          { id: "c3-4", text: "탈춤 · 강강술래 · 줄타기", bin: "intang", hint: "춤과 놀이 기술은 무형유산이에요." },
          { id: "c3-5", text: "한옥 마을과 옛날 석조 다리", bin: "tang", hint: "눈에 보이고 형태가 있는 건축물은 유형유산이에요." },
          { id: "c3-6", text: "김장 문화 · 한지 제작 기술", bin: "intang", hint: "사람의 손과 지혜로 이어지는 기술은 무형유산이에요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 문화유산 핵심 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm3-1", left: "지명", right: "지역이나 땅에 붙여진 이름" },
          { id: "cm3-2", left: "박물관", right: "옛 유물을 모아 보관하고 전시하는 곳" },
          { id: "cm3-3", left: "답사", right: "현장에 직접 가서 보고 조사하는 활동" },
          { id: "cm3-4", left: "보존", right: "문화유산이 망가지지 않도록 지키는 것" }
        ]
      }
    },
    oxQuestions: [
      { statement: "판소리나 탈춤은 눈에 보이는 건물이 아니므로 문화유산이 아니다.", answer: "X", explain: "형태가 없어도 조상들이 물려준 소중한 예술·기술은 '무형 문화유산'이에요!" },
      { statement: "고장의 지명 유래를 조사하면 옛사람들의 삶과 자연 모습을 알 수 있다.", answer: "O", explain: "맞아요! 예) 소나무가 많아 '송림동', 큰 바위가 있어 '바위골'처럼 유래가 담겨 있어요." },
      { statement: "문화유산 답사를 갔을 때 기념으로 돌탑에 내 이름을 새겨도 괜찮다.", answer: "X", explain: "절대 안 돼요! 문화유산은 한 번 훼손되면 원래대로 돌리기 어렵기 때문에 눈으로만 봐야 해요." },
      { statement: "박물관에서는 옛날 유물을 안전하게 보관하고 사람들이 볼 수 있게 전시한다.", answer: "O", explain: "맞아요! 박물관에 가면 조상들이 쓰던 도자기·옷·생활 도구를 가까이서 볼 수 있어요." },
      { statement: "문화유산을 조사할 때는 인터넷 검색만 해야 하고 어르신께 여쭤보면 안 된다.", answer: "X", explain: "고장 어르신께 여쭤보기, 박물관·도서관·현장 답사 등 다양한 방법으로 조사할 수 있어요." },
      { statement: "성곽, 한옥, 석탑, 도자기는 모두 형태가 있는 유형 문화유산이다.", answer: "O", explain: "맞아요! 있을 유(有) + 모양 형(形) = 유형유산!" }
    ],
    sourceQuestions: [
      { sourceTag: "🪧 땅 이름 이야기", sourceBox: "어느 마을에는 옛날부터 큰 느티나무가 서 있고 사람들이 그 아래 모여 쉬어서 마을 이름을 ‘느티골’이라고 불렀습니다.", question: "이처럼 땅 이름이 생겨나게 된 까닭을 무엇이라 하나요?", options: ["지명의 유래", "방위표", "특산물", "교통수단"], answer: "지명의 유래", explain: "땅 이름이 왜 그렇게 불리게 되었는지 그 역사와 까닭을 '지명의 유래'라고 해요." },
      { sourceTag: "🏛️ 답사 안전·예절", sourceBox: "찬하네 반이 주말에 고장의 오래된 성곽과 박물관으로 현장 답사를 갑니다.", question: "답사할 때 지켜야 할 바른 태도는?", options: ["안내판을 잘 읽고 문화유산에 손을 대거나 낙서하지 않는다.", "오래된 돌담 위로 올라가 사진 찍는다.", "박물관 안에서 큰 소리로 뛰어다닌다.", "쓰레기를 성곽 구석에 버리고 온다."], answer: "안내판을 잘 읽고 문화유산에 손을 대거나 낙서하지 않는다.", explain: "문화유산을 아끼고 관람 예절을 지키는 것이 멋진 답사 태도예요." },
      { sourceTag: "🎭 문화유산 카드", sourceBox: "일정한 물건이나 건물 모양은 없지만, 소리꾼의 노래나 춤·기술처럼 사람에서 사람으로 이어져 내려오는 소중한 문화유산입니다.", question: "이 설명에 해당하는 문화유산과 예는?", options: ["무형유산 · 판소리", "유형유산 · 석탑", "자연환경 · 하천", "인문환경 · 도로"], answer: "무형유산 · 판소리", explain: "형태가 없는 예술·기술은 무형유산이며 판소리·탈춤·줄타기가 대표적이에요." },
      { sourceTag: "🛡️ 보호 캠페인", sourceBox: "“오래된 탑과 한옥을 아끼고 잘 가꾸어 다음 세대 어린이들도 볼 수 있게 물려주어요.”", question: "문화유산을 보존해야 하는 가장 큰 이유는?", options: ["조상들의 지혜와 역사가 담겨 있고 한 번 망가지면 되돌리기 어렵기 때문", "새 건물을 짓는 것이 더 어렵기 때문", "외국에만 문화유산이 있기 때문", "오래된 것은 모두 비싸게 팔기 위해"], answer: "조상들의 지혜와 역사가 담겨 있고 한 번 망가지면 되돌리기 어렵기 때문", explain: "우리의 뿌리와 역사를 보여 주는 소중한 보물이라 잘 지켜 물려주어야 해요." },
      { sourceTag: "📖 조사 방법", sourceBox: "우리 고장의 옛이야기를 조사하려고 합니다.", question: "조사 방법으로 알맞지 않은 것은?", options: ["아무 근거 없이 내 마음대로 이야기를 꾸며 낸다.", "고장에 오래 사신 할아버지·할머니께 여쭤본다.", "고장 도서관의 향토 자료나 누리집을 찾아본다.", "문화유산 현장에 직접 답사해 안내판을 읽는다."], answer: "아무 근거 없이 내 마음대로 이야기를 꾸며 낸다.", explain: "옛이야기와 문화유산은 실제 자료·어르신 인터뷰·답사를 통해 정확히 조사해야 해요." }
    ]
  },

  "csoc1-lesson-4": {
    diagramCaption: "옛날(가마·말·소달구지·돛단배) → 오늘날(자동차·지하철·KTX·비행기) 교통 발달",
    notes: [
      { title: "옛날의 교통수단", text: "옛날에는 사람이나 동물의 힘, 바람을 이용해 [[가마]], 말, [[소달구지]], [[돛단배]] 등으로 이동해서 시간이 오래 걸렸어요." },
      { title: "오늘날의 교통수단", text: "오늘날에는 자동차, 지하철, [[고속열차]](KTX), [[비행기]] 덕분에 먼 곳도 빠르고 편안하게 오갈 수 있어요." },
      { title: "교통 발달로 달라진 생활", text: "이동 시간이 크게 줄어들어 먼 곳으로 여행을 가거나 다른 지역의 신선한 물건을 빠르게 주고받는 [[교류]]가 활발해졌어요." },
      { title: "교통안전 지키기", text: "차를 탈 때는 [[안전띠]]를 매고, 횡단보도에서는 초록불을 확인하고 좌우를 살피며 건너는 등 [[교통안전]]을 지켜야 해요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 옛날 교통수단 vs 오늘날 교통수단 분류",
        instruction: "탈것 카드를 '옛날 교통수단'과 '오늘날 교통수단'으로 나눠 보세요.",
        bins: [
          { id: "old", label: "🐎 옛날 교통수단" },
          { id: "now", label: "🚄 오늘날 교통수단" }
        ],
        cards: [
          { id: "c4-1", text: "사람이 메고 가는 가마", bin: "old", hint: "사람 힘으로 이동하던 옛날 교통수단이에요." },
          { id: "c4-2", text: "하늘을 날아 세계로 가는 비행기", bin: "now", hint: "오늘날 가장 빠른 하늘 교통수단이에요." },
          { id: "c4-3", text: "바람을 받아 나아가는 돛단배", bin: "old", hint: "바람의 힘을 쓰던 옛날 배예요." },
          { id: "c4-4", text: "땅속을 빠르게 달리는 지하철과 KTX", bin: "now", hint: "전기로 빠르게 달리는 오늘날 철도예요." },
          { id: "c4-5", text: "소가 짐을 끄는 소달구지", bin: "old", hint: "동물의 힘을 이용하던 옛날 수레예요." },
          { id: "c4-6", text: "냉장 시설을 갖춘 화물 트럭", bin: "now", hint: "신선한 음식을 빠르게 나르는 오늘날 차예요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 교통수단 특징 짝짓기",
        instruction: "왼쪽 교통수단과 오른쪽 특징을 연결해 보세요.",
        pairs: [
          { id: "cm4-1", left: "돛단배", right: "바람의 힘으로 물 위를 이동하던 옛날 배" },
          { id: "cm4-2", left: "소달구지", right: "소의 힘으로 무거운 짐을 나르던 수레" },
          { id: "cm4-3", left: "지하철", right: "도시 땅속 철로를 막힘없이 달리는 전철" },
          { id: "cm4-4", left: "고속열차(KTX)", right: "먼 지역을 아주 빠르게 오가는 현대 기차" }
        ]
      }
    },
    oxQuestions: [
      { statement: "옛날에는 기차와 비행기가 없어서 서울에서 부산까지 걸어가면 여러 날이 걸렸다.", answer: "O", explain: "맞아요! 걸어가거나 말을 타면 보름 이상 걸리던 거리를 지금은 KTX로 2시간 반 만에 가요." },
      { statement: "돛단배는 전기 모터를 돌려 바다를 달리는 오늘날의 배이다.", answer: "X", explain: "돛단배는 돛에 '바람'을 받아 나아가던 옛날 배예요!" },
      { statement: "교통수단이 발달하면서 다른 지역의 신선한 과일과 생선을 빠르게 먹을 수 있게 되었다.", answer: "O", explain: "맞아요! 냉장 화물차와 고속도로 덕분에 전국 어디서나 신선한 물건을 받아요." },
      { statement: "자동차 뒷좌석에 탈 때는 안전띠를 매지 않아도 안전하다.", answer: "X", explain: "앞좌석과 뒷좌석 모두 전 좌석 안전띠 착용이 필수예요!" },
      { statement: "지하철은 땅속 전용 철로를 달리므로 자동차 도로가 막힐 때도 정해진 시간에 도착하기 쉽다.", answer: "O", explain: "맞아요! 그래서 큰 도시에서 많은 사람들이 지하철을 이용해요." },
      { statement: "가마와 소달구지는 주로 사람이나 동물의 힘을 이용해 움직였다.", answer: "O", explain: "맞아요! 가마는 사람 힘, 소달구지는 소의 힘으로 이동했어요." }
    ],
    sourceQuestions: [
      { sourceTag: "⏱️ 이동 시간 비교", sourceBox: "서울에서 부산까지 이동하는 데 걸리는 시간:\n• 옛날(걸어가기): 약 14~15일\n• 오늘날(고속열차 KTX): 약 2시간 30분", question: "이 자료를 통해 알 수 있는 생활 변화는?", options: ["먼 지역도 하루 만에 다녀올 수 있어 교류와 여행이 편리해졌다.", "오늘날이 옛날보다 이동 시간이 더 길어졌다.", "사람들이 다른 지역에 가지 못하게 되었다.", "물건을 나르는 것이 더 어려워졌다."], answer: "먼 지역도 하루 만에 다녀올 수 있어 교류와 여행이 편리해졌다.", explain: "교통수단이 빨라지면서 전국이 훨씬 가까워졌어요." },
      { sourceTag: "⛵ 옛날 그림 자료", sourceBox: "강 위에서 커다란 천(돛)을 펼쳐 바람을 맞으며 나아가는 배와, 땅 위에서 소가 나무 수레를 끌고 가는 모습이 그려져 있습니다.", question: "옛날 교통수단이 주로 이용한 힘은 무엇인가요?", options: ["바람과 동물·사람의 힘", "전기와 배터리", "제트 엔진", "태양광 로봇"], answer: "바람과 동물·사람의 힘", explain: "옛날에는 주로 자연의 힘(사람·동물·바람·물살)을 이용해 이동했어요." },
      { sourceTag: "🚚 신선 식품 배송", sourceBox: "아침에 제주도에서 딴 귤과 동해에서 잡은 생선이 저녁이면 서울 집 식탁에 올라옵니다.", question: "이러한 일이 가능해진 가장 큰 이유는?", options: ["비행기·냉장 화물차·고속도로 등 교통수단이 발달했기 때문", "제주도와 서울이 걸어서 10분 거리이기 때문", "사람들이 직접 걸어서 배달하기 때문", "돛단배가 비행기보다 빠르기 때문"], answer: "비행기·냉장 화물차·고속도로 등 교통수단이 발달했기 때문", explain: "빠른 교통과 냉장 운송 기술 덕분에 먼 곳의 특산물도 신선하게 받을 수 있어요." },
      { sourceTag: "🚦 안전 수칙 점검", sourceBox: "찬하가 자전거를 타고 공원에 놀러 가려고 합니다.", question: "올바른 교통안전 실천은?", options: ["안전모(헬멧)를 쓰고 횡단보도에서는 자전거에서 내려 끌고 건넌다.", "헬멧 없이 차도 한가운데로 빠르게 달린다.", "스마트폰을 보면서 한 손으로 운전한다.", "빨간불일 때 재빨리 건넌다."], answer: "안전모(헬멧)를 쓰고 횡단보도에서는 자전거에서 내려 끌고 건넌다.", explain: "헬멧 착용과 횡단보도에서 내려서 끌고 가기는 꼭 지켜야 할 안전 규칙이에요." },
      { sourceTag: "✈️ 알맞은 교통수단", sourceBox: "바다 건너 멀리 떨어져 있는 다른 나라에 가장 짧은 시간 안에 도착하려고 합니다.", question: "가장 알맞은 교통수단은?", options: ["비행기", "자전거", "지하철", "소달구지"], answer: "비행기", explain: "하늘길로 대륙과 바다를 넘어 가장 빠르게 이동하는 수단은 비행기예요." }
    ]
  },

  "csoc1-lesson-5": {
    diagramCaption: "봉수·파발 → 편지·전보 → 집전화 → 스마트폰·인터넷 실시간 소통 & 정보 통신 예절",
    notes: [
      { title: "통신수단의 뜻", text: "멀리 떨어진 사람들끼리 소식이나 정보를 주고받는 방법을 [[통신수단]]이라고 해요." },
      { title: "옛날의 통신수단", text: "산꼭대기에서 낮에는 연기, 밤에는 횃불로 급한 소식을 알리던 [[봉수]]와 말을 타고 문서를 전하던 [[파발]]이 있었어요." },
      { title: "오늘날의 통신수단", text: "오늘날에는 [[스마트폰]]과 [[인터넷]] 덕분에 멀리 떨어진 가족과 얼굴을 보며 실시간 화상 통화를 하고 궁금한 정보를 바로 찾아요." },
      { title: "개인정보 보호와 예절", text: "이름·주소·비밀번호 같은 소중한 [[개인정보]]를 함부로 알리지 않고, 바르고 고운 말로 소통하는 예절을 지켜야 해요." }
    ],
    activity: {
      partA: {
        type: "timeline",
        title: "활동 1 · 통신수단 발달 순서 맞추기",
        instruction: "가장 옛날 통신수단부터 오늘날까지 시간 순서대로 1번 → 4번을 눌러 보세요.",
        events: [
          { id: "ct5-1", label: "산 위에서 연기와 횃불로 알리는 봉수 · 파발", era: "조선 시대" },
          { id: "ct5-2", label: "우체국을 통해 종이에 써 보내는 우편 편지", era: "근대 이후" },
          { id: "ct5-3", label: "선을 연결해 목소리를 전하는 집전화기", era: "1960~80년대" },
          { id: "ct5-4", label: "언제 어디서나 화상통화·검색하는 스마트폰", era: "오늘날" }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 통신수단 특징 짝짓기",
        instruction: "왼쪽 통신수단과 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm5-1", left: "봉수", right: "낮에는 연기, 밤에는 횃불로 급한 소식 전달" },
          { id: "cm5-2", left: "파발", right: "말을 타거나 걸어서 급한 문서를 직접 전달" },
          { id: "cm5-3", left: "스마트폰", right: "전화·문자·인터넷·화상통화를 한 번에 함" },
          { id: "cm5-4", left: "개인정보", right: "이름·집 주소·비밀번호처럼 지켜야 할 정보" }
        ]
      }
    },
    oxQuestions: [
      { statement: "봉수는 낮에는 횃불을 피우고 밤에는 연기를 피워 소식을 전했다.", answer: "X", explain: "반대예요! 낮에는 잘 보이는 '연기', 어두운 밤에는 밝게 빛나는 '횃불(불빛)'을 피웠어요!" },
      { statement: "파발은 옛날에 사람이 말을 타거나 걸어서 급한 문서와 소식을 전하던 통신수단이다.", answer: "O", explain: "맞아요! 역참에서 말을 갈아타며 빠르게 문서를 전달했어요." },
      { statement: "스마트폰과 인터넷 덕분에 멀리 외국에 있는 친척과도 얼굴을 보며 실시간 대화할 수 있다.", answer: "O", explain: "맞아요! 시간과 거리의 한계가 크게 줄어들었어요." },
      { statement: "인터넷 게시판에는 모르는 사람도 볼 수 있게 내 집 주소와 전화번호를 자세히 적어 두는 것이 좋다.", answer: "X", explain: "절대 안 돼요! 이름·주소·전화번호·비밀번호 같은 개인정보는 소중히 지켜야 해요." },
      { statement: "통신수단이 발달하면서 궁금한 학습 자료를 인터넷으로 빠르고 편리하게 찾을 수 있게 되었다.", answer: "O", explain: "맞아요! 다만 믿을 수 있는 정확한 정보인지 확인하는 습관도 중요해요." },
      { statement: "스마트폰 메신저에서는 얼굴이 안 보이므로 친구에게 장난으로 나쁜 말을 보내도 괜찮다.", answer: "X", explain: "화면 너머에도 감정을 가진 사람이 있어요! 언제나 바르고 고운 말을 써야 해요." }
    ],
    sourceQuestions: [
      { sourceTag: "🔥 옛날 통신 기록", sourceBox: "산꼭대기에 쌓은 봉수대에서 평화로울 때는 1개, 적이 나타나면 2~5개까지 낮에는 연기를, 밤에는 횃불을 올려 수도 한양까지 빠르게 알렸습니다.", question: "이 옛날 통신수단의 이름은 무엇인가요?", options: ["봉수", "파발", "전보", "편지"], answer: "봉수", explain: "낮엔 연기, 밤엔 불빛으로 위급한 상황을 빠르게 알리던 '봉수'예요." },
      { sourceTag: "💬 메신저 대화", sourceBox: "모르는 사람이 게임 채팅으로 “무료 선물을 줄게! 너희 집 주소랑 부모님 전화번호, 비밀번호를 알려 줘.”라고 보냈습니다.", question: "이때 가장 올바른 대처 방법은?", options: ["절대 알려 주지 않고 부모님께 바로 말씀드린다.", "선물을 받기 위해 주소를 자세히 적는다.", "비밀번호만 살짝 알려 준다.", "친구의 전화번호를 대신 알려 준다."], answer: "절대 알려 주지 않고 부모님께 바로 말씀드린다.", explain: "소중한 개인정보는 모르는 사람에게 절대 알려 주면 안 돼요." },
      { sourceTag: "📱 생활 변화 비교", sourceBox: "옛날에는 멀리 사는 친구에게 편지를 보내면 답장을 받기까지 여러 날이 걸렸지만, 오늘날에는 몇 초 만에 사진과 목소리를 주고받습니다.", question: "통신수단 발달이 우리 생활에 가져온 변화로 알맞은 것은?", options: ["소식을 주고받는 시간이 매우 짧아지고 다양한 정보를 쉽게 얻게 되었다.", "멀리 있는 사람과 연락하는 것이 더 어려워졌다.", "글을 쓸 일이 완전히 사라졌다.", "직접 만나서 대화할 필요가 전혀 없어졌다."], answer: "소식을 주고받는 시간이 매우 짧아지고 다양한 정보를 쉽게 얻게 되었다.", explain: "실시간 소통과 빠른 정보 검색이 가능해져 생활이 훨씬 편리해졌어요." },
      { sourceTag: "🏇 역사 그림", sourceBox: "급한 소식이 적힌 문서를 품에 넣고 말을 힘껏 달리며 다음 역까지 전달하는 군사의 모습입니다.", question: "이 통신 방법의 이름은?", options: ["파발", "봉수", "스마트폰", "우체통"], answer: "파발", explain: "말을 타거나 사람이 직접 달려 급한 공문서를 전하던 통신 제도가 '파발'이에요." },
      { sourceTag: "🌐 바른 정보 활용", sourceBox: "인터넷으로 숙제 자료를 찾을 때 지켜야 할 태도로 가장 알맞은 것은?", options: ["믿을 수 있는 곳의 정보인지 확인하고 출처를 밝히며 바른 언어를 쓴다.", "친구가 쓴 글을 그대로 베껴 내 이름만 적는다.", "아무 내용이나 사실 확인 없이 퍼뜨린다.", "밤늦도록 잠을 자지 않고 스마트폰만 본다."], answer: "믿을 수 있는 곳의 정보인지 확인하고 출처를 밝히며 바른 언어를 쓴다.", explain: "정확한 정보 확인과 저작권·예절 지키기가 멋진 인터넷 활용법이에요." }
    ]
  },

  "csoc1-lesson-6": {
    diagramCaption: "친환경 미래 교통(전기차·자율주행), 문화유산 관람 예절과 인터넷 네티켓",
    notes: [
      { title: "친환경 미래 교통", text: "기름 대신 전기를 쓰는 [[전기차]]와 스스로 판단해 안전하게 달리는 [[자율주행]] 차처럼 환경을 지키는 미래 교통이 발전하고 있어요." },
      { title: "인터넷 예절, 네티켓", text: "인터넷과 스마트폰 공간에서 서로를 존중하고 고운 말을 쓰는 예절을 [[네티켓]]이라고 해요." },
      { title: "건강한 스마트폰 습관", text: "스마트폰은 하루 사용 시간을 정해 조절하고, 걸어 다니면서 화면을 보지 않는 [[안전 수칙]]을 지켜요." },
      { title: "우리 고장 지킴이", text: "고장의 문화유산에서는 [[관람예절]]을 지키고, [[문화해설사]]의 설명을 들으며 역사를 소중히 이어가요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 바른 실천 vs 고쳐야 할 행동 분류",
        instruction: "교통·통신·문화유산 생활 습관을 알맞은 바구니에 나눠 보세요.",
        bins: [
          { id: "good", label: "👍 멋진 시민의 실천" },
          { id: "bad", label: "🚫 고쳐야 할 행동" }
        ],
        cards: [
          { id: "c6-1", text: "친환경 대중교통과 자전거·걷기 이용하기", bin: "good", hint: "공기를 깨끗하게 지키는 친환경 교통 습관이에요." },
          { id: "c6-2", text: "횡단보도를 건너며 스마트폰 게임 화면 보기", bin: "bad", hint: "보행 중 스마트폰 사용은 큰 사고로 이어져요!" },
          { id: "c6-3", text: "댓글에 상대를 배려하는 고운 말 적기 (네티켓)", bin: "good", hint: "서로를 존중하는 멋진 네티켓 실천이에요." },
          { id: "c6-4", text: "박물관 전시 유리창을 쾅쾅 두드리고 뛰어다니기", bin: "bad", hint: "박물관 관람 예절에 어긋나는 행동이에요." },
          { id: "c6-5", text: "부모님과 약속한 시간만큼만 스마트폰 사용하기", bin: "good", hint: "스스로 사용 시간을 조절하는 건강한 습관이에요." },
          { id: "c6-6", text: "친구 사진을 허락 없이 인터넷에 올리기", bin: "bad", hint: "친구의 개인정보와 초상권을 지켜 주어야 해요!" }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 1학기 심화 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm6-1", left: "전기차", right: "전기로 달려 매연을 줄이는 친환경 자동차" },
          { id: "cm6-2", left: "네티켓", right: "인터넷 공간에서 지켜야 할 예절" },
          { id: "cm6-3", left: "문화해설사", right: "문화유산의 이야기를 알기 쉽게 설명해 주는 분" },
          { id: "cm6-4", left: "화상통화", right: "화면으로 얼굴을 보며 실시간으로 대화함" }
        ]
      }
    },
    oxQuestions: [
      { statement: "전기차와 수소차는 매연을 줄여 공기를 깨끗하게 지키는 친환경 교통수단이다.", answer: "O", explain: "맞아요! 지구 온난화와 미세먼지를 줄이는 데 도움을 줘요." },
      { statement: "길을 걸어가면서 스마트폰을 보는 것은 시간을 아끼는 좋은 습관이다.", answer: "X", explain: "앞을 못 봐서 자동차나 사람과 부딪히는 매우 위험한 행동이에요!" },
      { statement: "네티켓은 인터넷 공간에서 서로를 배려하고 예의를 지키는 약속이다.", answer: "O", explain: "맞아요! 얼굴이 보이지 않아도 실제 대화처럼 예의를 지켜야 해요." },
      { statement: "자율 주행 기술이 발전하더라도 교통 규칙과 안전 확인은 계속 중요하다.", answer: "O", explain: "맞아요! 기술이 편리해질수록 안전 수칙을 더 잘 지켜야 해요." },
      { statement: "문화유산을 지키는 일은 어른들만 할 수 있고 초등학생은 할 수 없다.", answer: "X", explain: "관람 예절 지키기, 쓰레기 되가져오기, 친구에게 소개하기 등 어린이도 멋진 지킴이가 될 수 있어요!" },
      { statement: "스마트폰을 밤새 사용해도 눈 건강과 공부 집중력에는 아무 영향이 없다.", answer: "X", explain: "눈이 피로해지고 잠이 부족해져 건강과 집중력이 떨어져요. 사용 시간을 정해 지켜요!" }
    ],
    sourceQuestions: [
      { sourceTag: "⚡ 미래 교통 전시회", sourceBox: "전시장에 기름 대신 전기로 움직여 매연이 나오지 않고, 스스로 장애물을 피해 멈추는 미래 자동차가 전시되어 있습니다.", question: "이 자동차의 특징으로 알맞은 것은?", options: ["친환경 전기차 · 자율 주행 안전 기술", "나무를 태워 달리는 증기 기관", "사람이 직접 메고 가는 가마", "바람이 불어야만 움직이는 돛"], answer: "친환경 전기차 · 자율 주행 안전 기술", explain: "미래 교통은 환경을 보호하고 더 안전하게 이동하는 방향으로 발전해요." },
      { sourceTag: "💬 네티켓 포스터", sourceBox: "“화면 너머에도 사람이 있습니다. 상대의 마음을 생각하며 따뜻한 댓글을 달아요!”", question: "이 포스터가 강조하는 인터넷 예절을 무엇이라 하나요?", options: ["네티켓", "범례", "특산물", "온돌"], answer: "네티켓", explain: "인터넷(Net)에서 지켜야 할 예절(Etiquette) = 네티켓!" },
      { sourceTag: "🏛️ 문화유산 탐방", sourceBox: "고장의 오래된 성곽에 갔더니 설명을 아주 재미있고 쉽게 들려주시는 선생님이 계셨습니다.", question: "이처럼 문화유산의 역사와 이야기를 안내해 주는 분은?", options: ["문화해설사", "비행기 조종사", "기상 캐스터", "우체부"], answer: "문화해설사", explain: "문화해설사 선생님의 설명을 들으면 문화유산의 가치를 훨씬 잘 이해할 수 있어요." },
      { sourceTag: "⏰ 생활 계획표", sourceBox: "찬하는 스마트폰을 하루 30분만 쓰고, 잠자기 1시간 전에는 거실에 두고 쉬기로 가족과 약속했습니다.", question: "찬하의 약속이 좋은 이유는?", options: ["눈 건강과 충분한 수면을 지키며 올바르게 통신수단을 활용할 수 있어서", "스마트폰이 고장 날까 봐 숨겨 두려고", "친구들과 아예 연락을 끊으려고", "숙제를 하지 않으려고"], answer: "눈 건강과 충분한 수면을 지키며 올바르게 통신수단을 활용할 수 있어서", explain: "스스로 사용 시간을 조절하는 건강한 디지털 습관이에요." },
      { sourceTag: "🗺️ 고장 소개 책자", sourceBox: "찬하가 우리 고장을 소개하는 안내 책자를 만들려고 합니다.", question: "책자에 들어가면 가장 좋은 내용 묶음은?", options: ["고장 지도(방위표·범례), 자연·인문환경, 문화유산과 옛이야기", "외계 행성 지도와 상상 이야기", "친구들의 집 비밀번호 목록", "자동차 경주 게임 점수표"], answer: "고장 지도(방위표·범례), 자연·인문환경, 문화유산과 옛이야기", explain: "1학기 동안 배운 고장 지도, 환경, 문화유산을 담으면 멋진 안내 책자가 돼요!" }
    ]
  },

  // =========================================================================
  // 3학년 2학기 1~6단원
  // =========================================================================
  "csoc2-lesson-1": {
    diagramCaption: "산지(임업·고랭지)·평야(벼농사)·해안(어업·양식)·도시(상업·다양한 직업)의 생활 차이",
    notes: [
      { title: "산지 지역의 생활", text: "산이 많은 지역에서는 나무를 가꾸는 [[임업]], 여름에 서늘한 기후를 이용한 [[고랭지]] 채소 재배와 목장이 발달해요." },
      { title: "평야 지역의 생활", text: "낮고 평평한 [[평야]] 지역에서는 넓은 논과 밭에서 쌀·채소·과일을 기르는 [[농업]]이 활발해요." },
      { title: "해안 지역의 생활", text: "바다와 맞닿은 [[해안]] 지역에서는 물고기를 잡는 [[어업]]과 김·굴을 기르는 [[양식장]], 항구가 발달해요." },
      { title: "도시 지역의 생활", text: "많은 사람이 모이는 [[도시]]에는 회사·상점·병원·문화 시설이 많아 다양한 직업에 종사하며 살아요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 산지 vs 평야 vs 해안 생활 분류하기",
        instruction: "각 직업과 생활 모습을 알맞은 지역 바구니에 넣어 보세요.",
        bins: [
          { id: "mtn", label: "⛰️ 산지 지역" },
          { id: "plain", label: "🌾 평야 지역" },
          { id: "coast", label: "🐟 해안 지역" }
        ],
        cards: [
          { id: "c21-1", text: "여름에 서늘한 기후로 고랭지 배추·무 재배", bin: "mtn", hint: "높고 서늘한 산지(고랭지)에서 배추·무를 길러요." },
          { id: "c21-2", text: "넓고 평평한 논에서 벼농사 짓기", bin: "plain", hint: "넓은 평야에서 벼농사가 활발해요." },
          { id: "c21-3", text: "바다에서 물고기 잡기 · 김과 굴 양식장", bin: "coast", hint: "어업과 양식장은 해안(바닷가) 생활이에요." },
          { id: "c21-4", text: "산에서 나무 가꾸기(임업) · 버섯과 산나물 채취", bin: "mtn", hint: "임업과 산나물은 산지 지역의 대표 일이에요." },
          { id: "c21-5", text: "갯벌에서 조개 캐기 · 항구에서 배 수리하기", bin: "coast", hint: "갯벌과 항구는 해안 지역 모습이에요." },
          { id: "c21-6", text: "큰 강 주변 넓은 들판의 비닐하우스 농사", bin: "plain", hint: "넓은 들판(평야)의 농업 모습이에요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 지역별 생활 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm21-1", left: "임업", right: "산에서 나무·버섯·산나물을 가꾸고 얻는 일" },
          { id: "cm21-2", left: "양식장", right: "바다에서 김·굴·물고기를 직접 기르는 곳" },
          { id: "cm21-3", left: "고랭지", right: "높아서 여름에도 서늘한 산간 지역" },
          { id: "cm21-4", left: "촌락", right: "농촌·어촌·산촌처럼 자연을 이용하는 마을" }
        ]
      }
    },
    oxQuestions: [
      { statement: "산지 지역은 땅이 평평하고 넓어서 바다 생선을 잡는 어업이 가장 발달했다.", answer: "X", explain: "어업은 바닷가인 '해안 지역', 산지 지역은 임업·목장·고랭지 채소 재배가 발달했어요!" },
      { statement: "평야 지역은 땅이 평평하고 물이 풍부해 벼농사와 밭농사가 활발하다.", answer: "O", explain: "맞아요! 넓은 들판에서 많은 쌀과 채소를 길러요." },
      { statement: "해안 지역에서는 배를 타고 물고기를 잡거나 바다 양식장에서 김과 굴을 기른다.", answer: "O", explain: "맞아요! 갯벌 체험이나 해수욕장 관광업도 활발해요." },
      { statement: "도시는 촌락보다 회사, 병원, 백화점, 지하철 같은 시설이 많고 인구가 모여 산다.", answer: "O", explain: "맞아요! 다양한 직업과 편의 시설이 모여 있어요." },
      { statement: "고랭지는 해발 고도가 매우 낮고 일 년 내내 뜨거운 바닷가 지역을 말한다.", answer: "X", explain: "고랭지는 높을 고(高) + 서늘할 랭(冷)! 높아서 여름에도 시원한 산간 지역이에요." },
      { statement: "자연환경이 달라도 우리나라 모든 지역의 사람들은 똑같은 직업만 가지고 산다.", answer: "X", explain: "산·들·바다·도시 등 자연환경에 따라 사람들의 일과 생활 모습이 다양하게 달라져요." }
    ],
    sourceQuestions: [
      { sourceTag: "🥬 지역 탐방 일기", sourceBox: "“해발 700m가 넘는 높은 산간 마을에 왔어요. 한여름인데도 바람이 시원해서 배추밭이 끝없이 펼쳐져 있고 소들이 풀을 뜯는 목장도 보였어요.”", question: "이 일기의 배경이 된 지역은 어디일까요?", options: ["산지(고랭지) 지역", "바닷가 해안 지역", "도심 빌딩 숲", "갯벌 염전 지역"], answer: "산지(고랭지) 지역", explain: "여름에 서늘한 높은 산간 지역(고랭지)에서는 여름 배추와 목축이 활발해요." },
      { sourceTag: "🦪 직업 소개", sourceBox: "바다에 그물과 줄을 띄워 김과 미역, 굴을 정성껏 키워 수확하는 일을 합니다.", question: "이 일과 가장 관련이 깊은 장소는?", options: ["양식장 (해안 지역)", "과수원 (산지)", "지하철역 (도시)", "도서관"], answer: "양식장 (해안 지역)", explain: "바다에서 수산물을 기르는 곳을 '양식장'이라고 해요." },
      { sourceTag: "🌾 지역 비교표", sourceBox: "[가 지역] 넓은 논과 비닐하우스, 농기계 수리점\n[나 지역] 높은 아파트, 큰 병원, 지하철역, 회사 건물", question: "가 지역과 나 지역을 바르게 짝지은 것은?", options: ["가: 평야(농촌) / 나: 도시", "가: 도시 / 나: 어촌", "가: 산촌 / 나: 해안", "가: 해안 / 나: 산촌"], answer: "가: 평야(농촌) / 나: 도시", explain: "넓은 논과 농기계는 농촌(평야), 아파트·지하철·회사는 도시 모습이에요." },
      { sourceTag: "🐟 자연과 생활", sourceBox: "바닷가 고장에는 등대, 항구, 생선 말리는 덕장, 수산 시장이 많습니다.", question: "바닷가 고장에 이런 모습이 많은 까닭은?", options: ["바다라는 자연환경을 활용해 어업과 관광업을 하며 살기 때문", "산이 너무 높아서", "농사지을 논이 전국에서 가장 넓어서", "사람들이 물고기를 먹지 않기 때문"], answer: "바다라는 자연환경을 활용해 어업과 관광업을 하며 살기 때문", explain: "자연환경에 맞게 고장 사람들의 직업과 시설이 발달해요." },
      { sourceTag: "🌲 용어 퀴즈", sourceBox: "산에서 나무를 심고 가꾸며, 표고버섯이나 산나물을 채취해 생활하는 산업입니다.", question: "이 산업을 무엇이라 하나요?", options: ["임업", "어업", "공업", "상업"], answer: "임업", explain: "수풀 림(林) + 업(業) = 산림을 가꾸고 이용하는 '임업'이에요." }
    ]
  },

  "csoc2-lesson-2": {
    diagramCaption: "농촌(쌀·채소) · 어촌(생선·김) · 도시(공산품·문화)가 서로 주고받는 고장 간 교류",
    notes: [
      { title: "지역의 자랑, 특산물", text: "어떤 고장의 자연환경에 알맞아 특별히 잘 생산되는 산물을 [[특산물]]이라고 해요. (예: 제주 감귤, 완도 김, 이천 쌀)" },
      { title: "교류가 필요한 까닭", text: "고장마다 자연환경이 달라 생산되는 물건이 다르므로, 서로 주고받는 [[교류]]를 통해 부족한 물건을 채우고 편리하게 살아요." },
      { title: "생산자 · 소비자 · 직거래", text: "물건을 만드는 사람을 [[생산자]], 사서 쓰는 사람을 [[소비자]]라고 해요. 둘이 중간 상인 없이 직접 거래하는 것을 [[직거래]]라고 해요." },
      { title: "다양한 교류 모습", text: "물건 거래뿐만 아니라 지역 [[축제]] 방문, 농촌 체험, 일손 돕기 등 문화와 사람도 활발히 교류해요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 농촌·어촌 산물 vs 도시 공산품 분류",
        instruction: "각 물건이 주로 어디에서 생산되어 교류되는지 바구니에 넣어 보세요.",
        bins: [
          { id: "rural", label: "🌾 농촌·산촌·어촌 산물" },
          { id: "city", label: "🏭 도시 공산품·서비스" }
        ],
        cards: [
          { id: "c22-1", text: "이천 쌀 · 제주 감귤 · 평창 배추", bin: "rural", hint: "농촌과 산촌에서 기른 농산물이에요." },
          { id: "c22-2", text: "공장에서 만든 텔레비전 · 스마트폰 · 자동차", bin: "city", hint: "공장에서 만든 물건(공산품)은 도시에서 많이 생산해요." },
          { id: "c22-3", text: "완도 김 · 영덕 대게 · 천일염", bin: "rural", hint: "바닷가 어촌에서 생산되는 수산물이에요." },
          { id: "c22-4", text: "공책·연필 같은 학용품과 운동화", bin: "city", hint: "기계로 만들어 내는 공산품이에요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 교류 핵심 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm22-1", left: "특산물", right: "그 고장의 환경에 맞아 특별히 잘 나는 산물" },
          { id: "cm22-2", left: "생산자", right: "물건이나 농수산물을 만들고 기르는 사람" },
          { id: "cm22-3", left: "소비자", right: "물건을 돈을 주고 사서 사용하는 사람" },
          { id: "cm22-4", left: "직거래", right: "생산자와 소비자가 직접 물건을 사고팖" }
        ]
      }
    },
    oxQuestions: [
      { statement: "고장끼리 교류하지 않아도 모든 고장에서 필요한 물건을 전부 직접 만들어 쓸 수 있다.", answer: "X", explain: "고장마다 자연환경이 달라 생산할 수 있는 물건이 다르므로 서로 교류해야 편리해요!" },
      { statement: "제주도의 감귤이나 보성의 녹차처럼 지역을 대표하는 산물을 특산물이라고 한다.", answer: "O", explain: "맞아요! 그 지역의 기후와 땅에 잘 맞아 품질이 뛰어난 산물이에요." },
      { statement: "직거래 장터에서는 생산자와 소비자가 직접 만나 신선한 농산물을 알뜰하게 사고팔 수 있다.", answer: "O", explain: "맞아요! 중간 유통 단계를 줄여 생산자와 소비자 모두에게 이익이 돼요." },
      { statement: "쌀을 기르는 농부는 소비자이고, 마트에서 쌀을 사 먹는 사람은 생산자이다.", answer: "X", explain: "반대예요! 기르는 농부가 '생산자', 사서 먹는 사람이 '소비자'예요." },
      { statement: "고장 간 교류는 물건만 주고받는 것이 아니라 축제 방문과 농촌 체험 활동도 포함된다.", answer: "O", explain: "맞아요! 사람과 문화가 함께 오가며 서로를 이해하고 도와요." },
      { statement: "공장에서 기계로 만든 옷, 가전제품, 학용품은 공산품이라고 부른다.", answer: "O", explain: "맞아요! 도시나 공업 지역에서 많이 만들어 전국으로 보내요." }
    ],
    sourceQuestions: [
      { sourceTag: "🍊 지역 특산물 지도", sourceBox: "따뜻한 남쪽 섬 제주도는 햇볕이 잘 들고 바람이 잘 통해 달콤한 감귤이 잘 자라고, 바다가 깨끗한 전남 완도는 김과 전복이 유명합니다.", question: "지역마다 특산물이 다른 가장 큰 까닭은?", options: ["고장마다 기후와 지형 같은 자연환경이 다르기 때문", "사람들이 다른 물건을 싫어해서", "법으로 한 가지만 기르게 정해서", "도시가 너무 멀어서"], answer: "고장마다 기후와 지형 같은 자연환경이 다르기 때문", explain: "기온·강수량·바다·산지 등 자연환경의 차이가 특산물을 만들어요." },
      { sourceTag: "📦 직거래 장터 안내", sourceBox: "“농부 아저씨가 어제 딴 신선한 딸기를 중간 상인을 거치지 않고 도시 아파트 장터에서 직접 판매합니다!”", question: "이러한 거래 방식의 이름과 장점은?", options: ["직거래 · 신선하고 알뜰한 가격에 살 수 있다.", "수입 · 외국에서만 살 수 있다.", "봉수 · 소식만 전한다.", "임업 · 나무만 판다."], answer: "직거래 · 신선하고 알뜰한 가격에 살 수 있다.", explain: "생산자와 소비자가 직접 거래하면 유통 비용과 시간이 줄어들어요." },
      { sourceTag: "🤝 교류 사례", sourceBox: "어촌 마을은 도시에 생선과 김을 보내고, 도시는 어촌에 냉장고·옷·학용품을 보내며 여름에는 도시 가족들이 어촌 갯벌 체험을 갑니다.", question: "고장 간 교류가 주는 좋은 점은?", options: ["서로 부족한 물건을 채우고 문화를 나누며 함께 발전한다.", "어촌과 도시가 서로 경쟁하며 사이가 나빠진다.", "물건 가격이 무조건 비싸진다.", "여행을 갈 수 없게 된다."], answer: "서로 부족한 물건을 채우고 문화를 나누며 함께 발전한다.", explain: "교류를 통해 각 고장의 장점을 나누고 생활이 더욱 풍요로워져요." },
      { sourceTag: "🛍️ 역할 구분", sourceBox: "과수원에서 맛있는 사과를 정성껏 키워 수확한 김 씨와, 시장에서 그 사과를 사서 맛있게 먹은 찬하 가족", question: "김 씨와 찬하 가족을 바르게 짝지은 것은?", options: ["김 씨: 생산자 / 찬하 가족: 소비자", "김 씨: 소비자 / 찬하 가족: 생산자", "둘 다 생산자", "둘 다 소비자"], answer: "김 씨: 생산자 / 찬하 가족: 소비자", explain: "기르는 분 = 생산자, 사서 먹는 가족 = 소비자!" },
      { sourceTag: "🎪 고장 축제", sourceBox: "매년 가을 사과 수확철에 사과 따기 체험과 공연을 여는 ‘사과 축제’에 전국에서 많은 관광객이 찾아옵니다.", question: "고장 축제를 여는 가장 큰 목적은?", options: ["우리 고장의 특산물과 문화를 널리 알리고 지역 경제를 살리기 위해", "다른 지역 사람들이 못 오게 막기 위해", "사과를 팔지 않기 위해", "교통을 복잡하게 만들기 위해"], answer: "우리 고장의 특산물과 문화를 널리 알리고 지역 경제를 살리기 위해", explain: "축제는 특산물을 홍보하고 고장 간 교류를 넓히는 멋진 기회예요." }
    ]
  },

  "csoc2-lesson-3": {
    diagramCaption: "옛날(한옥 온돌·대청마루, 맷돌·가마솥·한복) → 오늘날(아파트·전기밥솥·믹서·세탁기)",
    notes: [
      { title: "한옥의 사계절 지혜", text: "우리나라 전통 집 [[한옥]]에는 겨울에 방바닥을 데우는 [[온돌]]과 여름에 바람이 잘 통하는 [[대청마루]]가 함께 있어요." },
      { title: "옛날 생활 도구", text: "옛날에는 곡식을 가는 [[맷돌]], 밥을 짓는 [[가마솥]], 장을 보관하는 [[장독대]]처럼 사람 힘과 자연을 이용했어요." },
      { title: "오늘날의 가전제품", text: "오늘날에는 믹서, 전기밥솥, 냉장고, 세탁기 같은 [[가전제품]] 덕분에 집안일이 훨씬 쉽고 빨라졌어요." },
      { title: "옷차림의 변화", text: "옛날에는 주로 [[한복]]을 입었지만 오늘날에는 일상에서 활동하기 편한 양복을 많이 입고, 한복은 명절에 입으며 아름다움을 이어 가요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 옛날 생활 도구 vs 오늘날 생활 도구 분류",
        instruction: "각 도구가 '옛날 도구'인지 '오늘날 도구'인지 분류해 보세요.",
        bins: [
          { id: "old_tool", label: "🍲 옛날 생활 도구" },
          { id: "new_tool", label: "⚡ 오늘날 전기 도구" }
        ],
        cards: [
          { id: "c23-1", text: "손으로 돌려 콩을 가는 맷돌", bin: "old_tool", hint: "옛날에 곡식을 갈던 돌 도구예요." },
          { id: "c23-2", text: "버튼만 누르면 밥이 되는 전기밥솥", bin: "new_tool", hint: "전기를 쓰는 오늘날 주방 가전이에요." },
          { id: "c23-3", text: "빨래터에서 쓰던 빨래방망이와 다듬이돌", bin: "old_tool", hint: "손으로 빨래하고 다림질하던 옛날 도구예요." },
          { id: "c23-4", text: "음식을 신선하게 보관하는 냉장고", bin: "new_tool", hint: "전기로 차갑게 보관하는 오늘날 가전이에요." },
          { id: "c23-5", text: "아궁이에 걸고 불을 때던 무거운 가마솥", bin: "old_tool", hint: "나무 불로 밥을 짓던 옛날 솥이에요." },
          { id: "c23-6", text: "자동으로 옷을 빨아 주는 세탁기", bin: "new_tool", hint: "빨래를 아주 편하게 해 주는 가전제품이에요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 옛날 도구 ↔ 오늘날 도구 짝짓기",
        instruction: "비슷한 역할을 하는 옛날 도구와 오늘날 도구를 연결해 보세요.",
        pairs: [
          { id: "cm23-1", left: "맷돌", right: "전기로 빠르게 가는 믹서(분쇄기)" },
          { id: "cm23-2", left: "가마솥", right: "자동으로 밥을 짓는 전기밥솥" },
          { id: "cm23-3", left: "빨래방망이", right: "버튼으로 빨래하는 세탁기" },
          { id: "cm23-4", left: "부채 · 대청마루", right: "여름을 시원하게 하는 선풍기·에어컨" }
        ]
      }
    },
    oxQuestions: [
      { statement: "한옥의 온돌은 여름철에 방바닥을 차갑게 식혀 주는 장치이다.", answer: "X", explain: "온돌은 겨울철 아궁이 불로 방바닥을 '따뜻하게' 데우는 전통 난방이에요! 여름엔 '대청마루'가 시원해요." },
      { statement: "옛날의 맷돌은 오늘날의 믹서와 비슷한 역할을 하는 도구였다.", answer: "O", explain: "맞아요! 곡식이나 콩을 곱게 갈아 주는 역할을 했어요." },
      { statement: "가전제품이 발달하면서 집안일에 걸리는 시간이 줄어들고 여가 시간이 늘어났다.", answer: "O", explain: "맞아요! 세탁기·청소기·전기밥솥 덕분에 생활이 훨씬 편리해졌어요." },
      { statement: "장독대는 옛날에 된장·간장·고추장을 넣은 항아리를 보관하고 발효시키던 곳이다.", answer: "O", explain: "맞아요! 숨 쉬는 옹기 항아리와 햇볕·바람으로 맛있는 장을 지켰어요." },
      { statement: "오늘날에는 한복을 입으면 안 되므로 명절에도 절대 입지 않는다.", answer: "X", explain: "설날·추석 명절이나 잔치 때 한복을 입으며 아름다운 전통을 이어 가고 있어요!" },
      { statement: "옛날 도구들은 주로 전기를 꽂아 버튼만 눌러서 사용했다.", answer: "X", explain: "옛날에는 전기가 없어서 사람 손의 힘이나 장작불, 자연바람을 이용해 썼어요." }
    ],
    sourceQuestions: [
      { sourceTag: "🏯 한옥의 구조", sourceBox: "추운 겨울에는 아궁이에 불을 때서 방바닥의 돌을 데워 따뜻하게 지내고, 더운 여름에는 앞뒤가 탁 트인 나무 마루에서 시원한 바람을 맞으며 쉬었습니다.", question: "위 설명에 나타난 한옥의 두 가지 공간은?", options: ["온돌 · 대청마루", "장독대 · 맷돌", "가마솥 · 빨래터", "지하철 · 엘리베이터"], answer: "온돌 · 대청마루", explain: "겨울 난방 = 온돌, 여름 통풍 = 대청마루! 조상들의 사계절 지혜예요." },
      { sourceTag: "🍲 도구 변화 카드", sourceBox: "옛날: 맷돌, 가마솥, 빨래방망이, 숯불 다리미\n오늘날: 믹서, 전기밥솥, 세탁기, 전기다리미", question: "오늘날 생활 도구가 옛날보다 편리해진 가장 큰 까닭은?", options: ["전기를 이용해 적은 힘으로 빠르고 쉽게 일을 할 수 있어서", "도구가 훨씬 무거워져서", "나무를 직접 베어 불을 때야 해서", "사용 시간이 더 길어져서"], answer: "전기를 이용해 적은 힘으로 빠르고 쉽게 일을 할 수 있어서", explain: "전기 에너지와 과학 기술 발달로 집안일이 훨씬 편해졌어요." },
      { sourceTag: "🏺 옛날 부엌 옆 풍경", sourceBox: "햇볕이 잘 들고 바람이 통하는 마당 한쪽에 크고 작은 갈색 항아리들이 줄지어 놓여 있고, 그 안에 된장과 간장이 익어 가고 있습니다.", question: "이곳을 무엇이라 부르나요?", options: ["장독대", "대청마루", "봉수대", "양식장"], answer: "장독대", explain: "장 항아리를 모아 두고 발효·보관하던 곳이 '장독대'예요." },
      { sourceTag: "👘 옷차림 변화", sourceBox: "옛날에는 매일 한복을 입었지만 오늘날에는 평소 티셔츠·바지 같은 양복을 많이 입습니다.", question: "오늘날 양복을 많이 입는 가장 큰 이유는?", options: ["활동하기 편하고 세탁과 관리가 쉽기 때문", "한복이 전혀 예쁘지 않기 때문", "천이 없어서", "옛날에는 바지가 없어서"], answer: "활동하기 편하고 세탁과 관리가 쉽기 때문", explain: "활동성과 편리함 때문에 평소엔 양복을 많이 입고, 특별한 날엔 한복을 즐겨 입어요." },
      { sourceTag: "⚖️ 생활 변화 생각하기", sourceBox: "전기 가전제품이 늘어나 생활은 편리해졌지만, 우리가 함께 주의해야 할 점도 생겼습니다.", question: "오늘날 가전제품을 쓸 때 실천해야 할 올바른 태도는?", options: ["쓰지 않는 플러그는 뽑고 전기를 아껴 환경을 지킨다.", "에어컨과 난방기를 하루 종일 켜 둔다.", "고장 나지 않아도 매년 새로 사서 버린다.", "물을 최대한 많이 흘려보낸다."], answer: "쓰지 않는 플러그는 뽑고 전기를 아껴 환경을 지킨다.", explain: "편리함과 함께 에너지 절약과 환경 보호를 실천하는 지혜가 필요해요." }
    ]
  },

  "csoc2-lesson-4": {
    diagramCaption: "설날(떡국·세배) → 정월 대보름(오곡밥·부럼) → 단오(창포물·그네) → 추석(송편·강강술래)",
    notes: [
      { title: "세시 풍속의 뜻", text: "해마다 계절과 명절에 맞추어 반복해 행하는 우리나라의 전통 풍습을 [[세시풍속]]이라고 해요." },
      { title: "설날과 정월 대보름", text: "음력 1월 1일 [[설날]]에는 세배하고 [[떡국]]을 먹으며 윷놀이를 하고, 1월 15일 [[정월대보름]]에는 오곡밥과 [[부럼]]을 먹으며 달맞이를 해요." },
      { title: "초여름 명절, 단오", text: "음력 5월 5일 [[단오]]에는 모내기를 마치고 [[창포물]]에 머리를 감으며 그네뛰기와 씨름을 해요." },
      { title: "가을 수확 명절, 추석", text: "음력 8월 15일 [[추석]](한가위)에는 햇곡식으로 [[송편]]을 빚어 먹고 보름달 아래 [[강강술래]]를 하며 수확에 감사해요." }
    ],
    activity: {
      partA: {
        type: "timeline",
        title: "활동 1 · 일 년 4대 세시 풍속 순서 맞추기",
        instruction: "음력 1월부터 일 년 동안 돌아오는 순서대로 1번 → 4번을 눌러 보세요.",
        events: [
          { id: "ct24-1", label: "설날 (세배 · 떡국 · 윷놀이)", era: "음력 1월 1일" },
          { id: "ct24-2", label: "정월 대보름 (오곡밥 · 부럼 · 달맞이)", era: "음력 1월 15일" },
          { id: "ct24-3", label: "단오 (창포물 머리 감기 · 그네뛰기 · 씨름)", era: "음력 5월 5일" },
          { id: "ct24-4", label: "추석 · 한가위 (송편 · 차례 · 강강술래)", era: "음력 8월 15일" }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 명절과 대표 음식·놀이 짝짓기",
        instruction: "왼쪽 명절과 오른쪽 대표 음식·놀이를 연결해 보세요.",
        pairs: [
          { id: "cm24-1", left: "설날", right: "떡국 · 세배 · 윷놀이 · 연날리기" },
          { id: "cm24-2", left: "정월 대보름", right: "오곡밥 · 부럼 깨기 · 달맞이" },
          { id: "cm24-3", left: "단오", right: "창포물 머리 감기 · 그네뛰기 · 수리취떡" },
          { id: "cm24-4", left: "추석", right: "송편 · 햇과일 · 강강술래" }
        ]
      }
    },
    oxQuestions: [
      { statement: "설날은 음력 1월 1일로, 어른들께 세배를 드리고 송편을 먹는 명절이다.", answer: "X", explain: "설날에 먹는 대표 음식은 '떡국'이에요! 송편은 가을 명절 '추석'에 먹어요." },
      { statement: "정월 대보름에는 일 년 동안 부스럼이 나지 않고 이가 튼튼하길 바라며 호두·땅콩 같은 부럼을 깨 먹는다.", answer: "O", explain: "맞아요! 오곡밥과 나물을 먹고 첫 보름달을 보며 소원도 빌어요." },
      { statement: "단오는 음력 5월 5일로, 창포물에 머리를 감고 그네뛰기와 씨름을 즐겼다.", answer: "O", explain: "맞아요! 다가올 여름 무더위를 건강하게 이겨 내길 바라는 명절이에요." },
      { statement: "추석(한가위)은 가을철 곡식과 과일 수확에 감사하며 조상께 차례를 지내는 명절이다.", answer: "O", explain: "맞아요! 음력 8월 15일로 설날과 함께 우리나라 최대 명절이에요." },
      { statement: "강강술래는 설날 아침에 눈밭에서 썰매를 타는 놀이이다.", answer: "X", explain: "강강술래는 추석 밝은 보름달 아래 손을 잡고 둥글게 돌며 노래하는 전통 놀이예요!" },
      { statement: "세시 풍속에는 계절에 맞게 농사짓고 가족·이웃과 정을 나누던 조상들의 지혜가 담겨 있다.", answer: "O", explain: "맞아요! 계절 변화와 건강, 풍년을 기원하는 마음이 담겨 있어요." }
    ],
    sourceQuestions: [
      { sourceTag: "🥣 명절 일기", sourceBox: "“아침에 예쁜 한복을 입고 할아버지·할머니께 큰절로 세배를 드렸어요. 하얀 떡국을 한 그릇 다 먹고 가족들과 윷놀이를 하며 신나게 놀았어요.”", question: "일기 속 명절은 언제인가요?", options: ["설날 (음력 1월 1일)", "단오 (음력 5월 5일)", "추석 (음력 8월 15일)", "동지"], answer: "설날 (음력 1월 1일)", explain: "세배, 떡국, 윷놀이는 새해 첫 명절 '설날'의 대표 풍습이에요." },
      { sourceTag: "🥜 전통 풍습 카드", sourceBox: "이른 아침 호두·땅콩·밤을 어금니로 ‘딱’ 소리 나게 깨물어 먹으며, 다섯 가지 곡식으로 지은 밥과 묵은 나물을 나누어 먹습니다.", question: "이 풍습이 행해지는 날과 견과류를 부르는 이름은?", options: ["정월 대보름 · 부럼", "추석 · 송편", "설날 · 떡국", "단오 · 창포"], answer: "정월 대보름 · 부럼", explain: "음력 1월 15일 정월 대보름에 건강을 빌며 먹는 견과류가 '부럼'이에요." },
      { sourceTag: "🌿 초여름 그림", sourceBox: "여자들은 향긋한 풀을 삶은 물에 머리를 감고 높이 그네를 뛰며, 남자들은 모래판에서 씨름을 합니다.", question: "이 명절의 이름은 무엇인가요?", options: ["단오", "설날", "추석", "정월 대보름"], answer: "단오", explain: "창포물 머리 감기, 그네뛰기, 씨름은 음력 5월 5일 '단오'의 대표 풍습이에요." },
      { sourceTag: "🌕 가을 밤놀이", sourceBox: "둥근 보름달 아래 사람들이 손을 잡고 빙글빙글 돌며 ‘강강술래’ 노래를 부르고, 햇쌀로 반달 모양 떡을 빚어 먹습니다.", question: "이 명절과 반달 모양 떡의 이름은?", options: ["추석 · 송편", "설날 · 떡국", "단오 · 수리취떡", "정월 대보름 · 오곡밥"], answer: "추석 · 송편", explain: "추석(한가위)에는 햇쌀로 송편을 빚고 강강술래를 해요." },
      { sourceTag: "📅 세시 풍속 변화", sourceBox: "오늘날에는 옛날에 비해 쥐불놀이나 씨름을 직접 하는 사람은 줄었지만, 가족이 모여 맛있는 음식을 나누고 전통 체험관에 가기도 합니다.", question: "세시 풍속을 대하는 올바른 태도는?", options: ["조상들의 지혜와 마음을 기억하며 오늘날에 맞게 이어 간다.", "옛날 풍습은 모두 없애야 한다.", "명절에는 가족과 인사하지 않는다.", "음식은 무조건 버린다."], answer: "조상들의 지혜와 마음을 기억하며 오늘날에 맞게 이어 간다.", explain: "전통의 의미를 살려 가족과 이웃이 함께 즐기며 이어 가는 것이 좋아요." }
    ]
  },

  "csoc2-lesson-5": {
    diagramCaption: "대가족 → 핵가족·다문화·조손·한부모·1인 가구 등 다양한 가족과 성평등 역할 분담",
    notes: [
      { title: "가족 형태의 변화", text: "옛날에는 3대 이상이 함께 사는 [[대가족]]이 많았지만, 오늘날에는 부모와 자녀가 사는 [[핵가족]]이 많아졌어요." },
      { title: "다양한 가족의 모습", text: "핵가족 외에도 [[다문화가족]], 할아버지·할머니와 사는 [[조손가족]], [[한부모가족]], 혼자 사는 1인 가구 등 다양한 가족이 함께 살아가요." },
      { title: "가족의 역할 변화", text: "오늘날에는 성별에 따라 일을 나누지 않고([[성평등]]) 엄마·아빠·어린이 모두가 집안일을 함께 나누는 [[역할분담]]을 해요." },
      { title: "행복한 가정 만들기", text: "가족의 모습은 달라도 서로 사랑하고 아끼는 마음은 같아요. 대화와 [[배려]]로 따뜻한 가정을 만들어요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 옛날 가족 모습 vs 오늘날 가족 모습 분류",
        instruction: "가족의 생활 특징을 알맞은 시대로 분류해 보세요.",
        bins: [
          { id: "old_fam", label: "👴 옛날에 많았던 모습" },
          { id: "now_fam", label: "🏡 오늘날에 많아진 모습" }
        ],
        cards: [
          { id: "c25-1", text: "할아버지·할머니·부모님·많은 자녀가 함께 사는 대가족", bin: "old_fam", hint: "농사를 함께 짓던 옛날에는 대가족이 많았어요." },
          { id: "c25-2", text: "핵가족, 다문화 가족, 1인 가구 등 다양한 가족 형태", bin: "now_fam", hint: "오늘날에는 가족의 모습이 매우 다양해졌어요." },
          { id: "c25-3", text: "남자는 바깥일, 여자는 집안일로 역할이 딱 정해져 있음", bin: "old_fam", hint: "옛날에는 성별에 따라 역할이 구분된 경우가 많았어요." },
          { id: "c25-4", text: "성별 상관없이 가족 모두가 집안일을 나누어 맡음", bin: "now_fam", hint: "오늘날에는 성평등하게 역할을 분담해요!" }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 다양한 가족 이름 짝짓기",
        instruction: "왼쪽 가족 이름과 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm25-1", left: "대가족", right: "조부모·부모·자녀 3대 이상이 함께 사는 가족" },
          { id: "cm25-2", left: "핵가족", right: "부모님과 미혼 자녀로만 이루어진 가족" },
          { id: "cm25-3", left: "다문화가족", right: "서로 다른 나라와 문화를 가진 사람들이 이룬 가족" },
          { id: "cm25-4", left: "조손가족", right: "할아버지·할머니와 손자·손녀가 함께 사는 가족" }
        ]
      }
    },
    oxQuestions: [
      { statement: "가족의 형태가 다르더라도 모든 가족은 서로 사랑하고 소중하게 존중받아야 한다.", answer: "O", explain: "맞아요! 대가족·핵가족·다문화·조손·한부모 가족 모두 소중한 가족이에요." },
      { statement: "오늘날에는 청소와 설거지 같은 집안일은 여자만 해야 한다.", answer: "X", explain: "성별과 상관없이 가족 구성원 모두가 알맞게 나누어 함께 하는 '역할 분담'이 중요해요!" },
      { statement: "할아버지·할머니와 손자·손녀가 함께 사는 가족을 조손 가족이라고 한다.", answer: "O", explain: "맞아요! 조부모(조) + 손자녀(손) = 조손 가족!" },
      { statement: "옛날 농촌에서는 농사일에 일손이 많이 필요해 대가족이 많았다.", answer: "O", explain: "맞아요! 여러 세대가 모여 함께 농사짓고 어른을 모시며 살았어요." },
      { statement: "어린이는 나이가 어리므로 집안일을 전혀 돕지 않고 놀기만 해야 한다.", answer: "X", explain: "자기 방 정리하기, 식탁 수저 놓기, 분리배출 돕기 등 어린이도 멋진 역할을 맡을 수 있어요!" },
      { statement: "서로 다른 나라의 문화를 가진 사람들이 만나 이룬 가족을 다문화 가족이라고 한다.", answer: "O", explain: "맞아요! 여러 나라의 언어와 음식을 함께 배우며 풍부한 문화를 누려요." }
    ],
    sourceQuestions: [
      { sourceTag: "👨‍👩‍👧‍👦 가족 소개 카드", sourceBox: "민지네 집은 한국인 아빠와 베트남에서 오신 엄마, 그리고 민지가 함께 살며 두 나라의 명절 음식과 언어를 모두 즐깁니다.", question: "민지네 가족을 부르는 이름과 우리가 가져야 할 태도는?", options: ["다문화 가족 · 서로 다른 문화를 편견 없이 존중한다.", "대가족 · 한 가지 문화만 고집한다.", "1인 가구 · 혼자 지낸다.", "조손 가족 · 멀리 떨어져 산다."], answer: "다문화 가족 · 서로 다른 문화를 편견 없이 존중한다.", explain: "다문화 가족은 두 나라의 문화를 함께 나누는 소중한 우리 이웃이에요." },
      { sourceTag: "🧹 우리 집 역할표", sourceBox: "아빠: 저녁 요리 & 설거지 / 엄마: 세탁 & 장보기 / 찬하: 내 방 정리 & 식탁 수저 놓기", question: "이 역할표가 보여 주는 오늘날 가족의 바람직한 모습은?", options: ["성별에 구분 없이 가족 모두가 집안일을 함께 나누어 맡는다.", "한 사람에게만 모든 집안일을 몰아준다.", "어린이는 아무 역할도 맡지 않는다.", "집안일은 하지 않는다."], answer: "성별에 구분 없이 가족 모두가 집안일을 함께 나누어 맡는다.", explain: "모두가 함께 역할을 분담하면 서로 고마움을 느끼고 가정이 더 행복해져요." },
      { sourceTag: "📊 가족 수 변화", sourceBox: "1960년대에는 한 집에 5~6명 이상 사는 대가족이 많았지만, 오늘날에는 1~3명이 사는 핵가족과 1인 가구가 크게 늘었습니다.", question: "가족 구성원 수가 줄어든 까닭으로 알맞은 것은?", options: ["도시로 일자리를 찾아 이동하고 자녀 수가 줄어드는 등 생활 방식이 바뀌어서", "옛날에는 집이 너무 작아서", "사람들이 모두 농촌으로 이사해서", "법으로 2명만 살게 정해서"], answer: "도시로 일자리를 찾아 이동하고 자녀 수가 줄어드는 등 생활 방식이 바뀌어서", explain: "산업화·도시화와 결혼·출산 변화로 가족 크기가 작아지고 형태가 다양해졌어요." },
      { sourceTag: "👵 가족 형태 맞추기", sourceBox: "시골에서 할머니와 초등학생 손자가 서로 의지하며 알콩달콩 함께 살아가고 있습니다.", question: "이러한 가족 형태를 무엇이라 부르나요?", options: ["조손 가족", "대가족", "1인 가구", "핵가족"], answer: "조손 가족", explain: "할아버지·할머니(조부모)와 손자녀가 함께 사는 가족을 '조손 가족'이라고 해요." },
      { sourceTag: "💬 가족 갈등 해결", sourceBox: "주말 나들이 장소를 두고 아빠는 산에 가고 싶고, 찬하는 과학관에 가고 싶어 의견이 다릅니다.", question: "가장 좋은 해결 방법은?", options: ["가족 회의를 열어 서로의 생각을 듣고 이번 주와 다음 주로 나누어 가기로 약속한다.", "서로 화를 내며 말을 하지 않는다.", "어른 의견대로만 무조건 정한다.", "나들이를 아예 취소하고 싸운다."], answer: "가족 회의를 열어 서로의 생각을 듣고 이번 주와 다음 주로 나누어 가기로 약속한다.", explain: "서로 존중하며 대화하고 타협하는 가족 회의가 갈등을 슬기롭게 풀어요." }
    ]
  },

  "csoc2-lesson-6": {
    diagramCaption: "전통문화 계승(생활한복·한옥체험) · 도농 교류와 환경 보호 · 배려하는 가족 회의",
    notes: [
      { title: "전통문화의 계승", text: "한복·한옥·국악 같은 [[전통문화]]를 오늘날 생활에 맞게 [[생활한복]]이나 퓨전 국악처럼 새롭게 이어받아 발전시키는 것을 [[계승]]이라고 해요." },
      { title: "도시와 농촌의 상생", text: "도시와 농촌이 특산물 직거래와 체험으로 서로 돕는 [[도농교류]]를 통해 함께 발전해요." },
      { title: "고장 환경 지키기", text: "쓰레기를 종류별로 나누어 버리는 [[분리배출]]과 에너지 절약은 우리 고장의 자연환경을 지키는 소중한 실천이에요." },
      { title: "편견 없는 배려와 가족 회의", text: "이웃과 다양한 가족을 [[편견]] 없이 [[배려]]하고, 집에서는 [[가족회의]]로 서로의 생각을 나누어요." }
    ],
    activity: {
      partA: {
        type: "sort",
        title: "활동 1 · 전통 계승 vs 환경 보호 vs 배려 실천 분류",
        instruction: "우리의 멋진 실천 카드를 알맞은 바구니에 넣어 보세요.",
        bins: [
          { id: "trad", label: "👘 전통문화 계승" },
          { id: "env", label: "♻️ 고장 환경 보호" },
          { id: "care", label: "💛 가족·이웃 배려" }
        ],
        cards: [
          { id: "c26-1", text: "명절에 편하고 예쁜 생활 한복 입기", bin: "trad", hint: "한복 문화를 현대에 맞게 이어 가는 전통 계승이에요." },
          { id: "c26-2", text: "페트병 라벨을 떼어 플라스틱으로 분리배출하기", bin: "env", hint: "우리 고장 자연환경을 지키는 재활용 실천이에요." },
          { id: "c26-3", text: "가족 회의에서 동생 의견도 끝까지 경청하기", bin: "care", hint: "서로를 존중하고 배려하는 따뜻한 가족 태도예요." },
          { id: "c26-4", text: "한옥 체험 마을에서 온돌과 마루 지혜 배우기", bin: "trad", hint: "조상들의 전통 주거 문화를 이어 가는 활동이에요." },
          { id: "c26-5", text: "가까운 거리는 걸어가고 일회용 컵 줄이기", bin: "env", hint: "환경 오염을 줄이는 친환경 실천이에요." },
          { id: "c26-6", text: "다문화 친구의 나라 인사와 음식을 열린 마음으로 배우기", bin: "care", hint: "편견 없이 이웃을 존중하는 배려예요." }
        ]
      },
      partB: {
        type: "match",
        title: "활동 2 · 2학기 심화 용어 짝짓기",
        instruction: "왼쪽 용어와 오른쪽 설명을 연결해 보세요.",
        pairs: [
          { id: "cm26-1", left: "계승", right: "소중한 전통을 이어받아 오늘날에 맞게 발전시킴" },
          { id: "cm26-2", left: "도농교류", right: "도시와 농촌이 서로 방문하고 도우며 상생함" },
          { id: "cm26-3", left: "분리배출", right: "재활용되도록 쓰레기를 종류별로 나누어 버림" },
          { id: "cm26-4", left: "가족회의", right: "가족의 약속과 계획을 모두가 모여 의논함" }
        ]
      }
    },
    oxQuestions: [
      { statement: "생활 한복이나 퓨전 국악처럼 전통문화를 오늘날 생활에 맞게 새롭게 즐기는 것도 훌륭한 전통 계승이다.", answer: "O", explain: "맞아요! 생활 속에서 즐겁게 이어 갈 때 전통이 오래오래 살아 숨 쉬어요." },
      { statement: "분리배출을 잘하면 쓰레기를 줄이고 우리 고장의 자연환경을 깨끗하게 지킬 수 있다.", answer: "O", explain: "맞아요! 자원을 재활용해 자연을 보호하는 꼭 필요한 실천이에요." },
      { statement: "편견은 다른 사람의 문화를 깊이 이해하고 존중하는 좋은 마음가짐이다.", answer: "X", explain: "편견은 잘 알아보지 않고 한쪽으로 치우쳐 판단하는 잘못된 마음이에요! 편견을 버리고 배려해야 해요." },
      { statement: "도시와 농촌이 서로 특산물을 나누고 체험 활동을 하는 것을 도농 교류라고 한다.", answer: "O", explain: "맞아요! 도시와 농촌이 서로 돕고 이해하는 멋진 교류예요." },
      { statement: "가족 회의에서는 어른만 말해야 하고 어린이는 의견을 말할 수 없다.", answer: "X", explain: "어린이도 가족의 소중한 구성원이므로 자기 생각을 예의 바르게 말하고 함께 약속을 정해요!" },
      { statement: "우리 고장의 특산물과 문화유산을 아끼는 마음은 고장을 더욱 살기 좋게 만든다.", answer: "O", explain: "맞아요! 고장을 사랑하고 지키는 작은 실천이 큰 힘이 돼요." }
    ],
    sourceQuestions: [
      { sourceTag: "👘 전통의 변신", sourceBox: "요즘에는 전통 한복의 고운 색감은 살리면서도 단추와 주머니를 달아 학교나 여행에서도 편하게 입을 수 있는 옷이 인기입니다.", question: "이 옷의 이름과 여기에 담긴 의미는?", options: ["생활 한복 · 전통문화를 오늘날에 맞게 계승함", "양식장 · 물고기를 기름", "방위표 · 방향을 찾음", "백지도 · 지도를 그림"], answer: "생활 한복 · 전통문화를 오늘날에 맞게 계승함", explain: "전통의 아름다움과 현대의 편리함을 결합해 전통을 계승한 사례예요." },
      { sourceTag: "♻️ 고장 사랑 실천", sourceBox: "찬하는 공원에서 놀고 난 뒤 빈 페트병의 라벨을 떼어 플라스틱 수거함에 넣고, 과자 봉지는 비닐류에 나누어 버렸습니다.", question: "찬하가 실천한 환경 보호 활동은?", options: ["분리배출", "직거래", "세배", "파발"], answer: "분리배출", explain: "재활용이 잘 되도록 종류별로 나누어 버리는 '분리배출'이에요." },
      { sourceTag: "🚜 체험 소감문", sourceBox: "“도시에서 자란 제가 주말에 농촌 마을에 가서 고구마를 캐고 농부 아저씨를 도와드렸어요. 농산물이 얼마나 소중한지 깨달았어요!”", question: "이러한 활동이 주는 좋은 점은?", options: ["도농 교류를 통해 도시와 농촌이 서로 이해하고 돕게 된다.", "농촌 일이 전혀 힘들지 않다는 것을 안다.", "도시에는 다시 돌아가지 않아도 된다.", "특산물을 사지 않게 된다."], answer: "도농 교류를 통해 도시와 농촌이 서로 이해하고 돕게 된다.", explain: "도시와 농촌이 서로 교류하며 고마움을 느끼고 상생하는 계기가 돼요." },
      { sourceTag: "🗣️ 가족 회의록", sourceBox: "주제: 우리 집 행복한 저녁 시간 만들기\n약속 1: 저녁 먹을 때는 스마트폰 내려놓기\n약속 2: 일주일에 한 번 다 같이 보드게임하기", question: "이 가족 회의록에서 배울 수 있는 점은?", options: ["가족 모두가 대화하고 약속을 정해 배려하는 문화를 만든다.", "약속은 어른만 지키면 된다.", "스마트폰을 보면서 밥을 먹어야 한다.", "의견을 말하지 않는 것이 좋다."], answer: "가족 모두가 대화하고 약속을 정해 배려하는 문화를 만든다.", explain: "함께 대화하고 약속을 지키면 더욱 화목한 가정이 돼요." },
      { sourceTag: "🌏 이웃 사랑", sourceBox: "우리 반에 다른 나라에서 온 친구가 전학을 왔습니다.", question: "가장 멋진 친구의 태도는?", options: ["편견 없이 먼저 다가가 인사하고 서로의 문화를 배우며 친하게 지낸다.", "말투가 다르다고 놀린다.", "모둠 활동에서 혼자 떨어뜨려 놓는다.", "이름을 부르지 않고 무시한다."], answer: "편견 없이 먼저 다가가 인사하고 서로의 문화를 배우며 친하게 지낸다.", explain: "편견을 버리고 다름을 존중하며 배려하는 마음이 멋진 공동체를 만들어요." }
    ]
  }
};
