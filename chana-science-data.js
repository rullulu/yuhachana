// 초등학교 3학년 과학 (1학기: 물질의 성질·동물의 한살이·자석·지구와 달 / 2학기: 동물의 생활·지표의 변화·물질의 상태·소리의 성질)
// 각 학기 6단원 × 12항목(핵심 원리 4 + 핵심 용어 8) + 12개 단원 원리 SVG 도식 + 백지복습·개념분류·OX(72)·탐구해석(60)

import { CHANA_SCIENCE_L2_EXTRA_LESSONS, renderScienceExtraDiagramSvg } from "./science-lv2-extra.js?v=72";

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

export const CHANA_SCIENCE_COURSES = [
  {
    id: "sci3-s1",
    badge: "3학년 1학기 · 과학",
    title: "물질 · 동물의 한살이 · 자석 · 지구와 달",
    caption: "초등 3학년 1학기 과학 · 1~6단원",
    examId: "sci3-s1-exam",
    lessons: [
      {
        id: "csci1-lesson-1",
        number: 1,
        titleEn: "물질의 성질",
        titleKo: "물질의 성질",
        topic: "물체와 물질, 금속·플라스틱·나무·고무·유리의 성질 비교",
        accent: "#0284c7",
        accentSoft: "#e0f2fe",
        accentInk: "#0c4a6e",
        items: [
          makeItem("csc1-l1-e1", "expression", "모양이 있고 공간을 차지하는 것은 물체, 물체를 만드는 재료는 물질입니다.", "연필·컵은 물체이고 나무·유리·플라스틱은 물질이에요.", "물건=물체, 재료=물질!", "🧱"),
          makeItem("csc1-l1-e2", "expression", "금속은 단단하고 광택이 있으며 열과 전기를 잘 전달합니다.", "클립, 냄비, 쇠숟가락은 단단한 금속으로 만들어요.", "단단하고 반짝이는 금속!", "🔩"),
          makeItem("csc1-l1-e3", "expression", "고무는 잘 구부러지고 미끄러지지 않으며 원래 모양으로 돌아옵니다.", "지우개, 고무장갑, 장화 바닥에 고무를 많이 써요.", "말랑하고 잘 휘어지는 고무!", "🧤"),
          makeItem("csc1-l1-e4", "expression", "유리는 투명하고 단단하지만 떨어뜨리면 깨지기 쉽습니다.", "창문과 안경알은 빛이 잘 통과하는 유리로 만들어요.", "투명하지만 깨짐 주의!", "🪟"),
          makeItem("csc1-l1-w1", "word", "물체", "모양이 있고 공간을 차지하는 구체적인 물건", "연필·지우개·컵 같은 물건!", "✏️"),
          makeItem("csc1-l1-w2", "word", "물질", "물체를 만드는 바탕이 되는 재료", "나무·금속·고무·플라스틱!", "🪵"),
          makeItem("csc1-l1-w3", "word", "금속", "단단하고 고유한 광택이 있으며 무거운 편인 물질", "철·구리·알루미늄!", "🔩"),
          makeItem("csc1-l1-w4", "word", "플라스틱", "가볍고 잘 깨지지 않으며 여러 모양으로 만들기 쉬운 물질", "장난감·물병 재료!", "🧴"),
          makeItem("csc1-l1-w5", "word", "고무", "탄력이 있어 잘 늘어나고 미끄러지지 않는 물질", "고무줄·타이어 재료!", "🛞"),
          makeItem("csc1-l1-w6", "word", "유리", "투명하여 속이 잘 보이지만 충격을 받으면 깨지기 쉬운 물질", "창문·어항 재료!", "🪟"),
          makeItem("csc1-l1-w7", "word", "나무", "가볍고 물에 잘 뜨며 따뜻한 느낌이 나는 자연 물질", "책상·배 재료!", "🪵"),
          makeItem("csc1-l1-w8", "word", "성질", "단단함·투명함·물에 뜨는 정도처럼 물질이 가진 고유한 특징", "물질마다 성질이 달라요!", "🔍")
        ]
      },
      {
        id: "csci1-lesson-2",
        number: 2,
        titleEn: "동물의 한살이",
        titleKo: "동물의 한살이",
        topic: "배추흰나비 완전탈바꿈(알→애벌레→번데기→어른벌레)과 여러 동물",
        accent: "#16a34a",
        accentSoft: "#dcfce7",
        accentInk: "#14532d",
        items: [
          makeItem("csc1-l2-e1", "expression", "동물이 태어나 자라고 자손을 남긴 뒤 죽기까지의 과정을 한살이라고 합니다.", "동물마다 한살이 모습과 기간이 서로 달라요.", "탄생 → 성장 → 번식 = 한살이!", "🦋"),
          makeItem("csc1-l2-e2", "expression", "배추흰나비는 알 → 애벌레 → 번데기 → 어른벌레를 거치는 완전탈바꿈을 합니다.", "번데기 단계를 거치며 날개와 다리가 생겨나요.", "번데기가 있으면 완전탈바꿈!", "🐛"),
          makeItem("csc1-l2-e3", "expression", "메뚜기와 잠자리는 번데기 단계가 없는 불완전탈바꿈을 합니다.", "알 → 애벌레 → 어른벌레 3단계로 자라요.", "번데기 없음 = 불완전탈바꿈!", "🦗"),
          makeItem("csc1-l2-e4", "expression", "개와 고양이 같은 포유류는 새끼를 낳아 젖을 먹여 키웁니다.", "닭·개구리·물고기·곤충은 알을 낳아 번식해요.", "알 낳는 동물 vs 새끼 낳는 동물!", "🐶"),
          makeItem("csc1-l2-w1", "word", "한살이", "동물이 태어나 자라고 자손을 남기는 일생의 과정", "동물의 성장 이야기!", "🔄"),
          makeItem("csc1-l2-w2", "word", "배추흰나비", "완전탈바꿈을 하는 대표적인 곤충", "알→애벌레→번데기→나비!", "🦋"),
          makeItem("csc1-l2-w3", "word", "애벌레", "곤충이 알에서 깨어난 뒤 먹이를 많이 먹으며 자라는 단계", "허물을 벗으며 쑥쑥 커요!", "🐛"),
          makeItem("csc1-l2-w4", "word", "번데기", "먹이를 먹지 않고 움직이지 않으며 어른벌레로 변하는 단계", "나비·장수풍뎅이에 있어요!", "🫘"),
          makeItem("csc1-l2-w5", "word", "완전탈바꿈", "알·애벌레·번데기·어른벌레 4단계를 모두 거치는 탈바꿈", "번데기 단계 있음!", "🦋"),
          makeItem("csc1-l2-w6", "word", "불완전탈바꿈", "번데기 단계 없이 알·애벌레·어른벌레로 자라는 탈바꿈", "메뚜기·잠자리·사마귀!", "🦗"),
          makeItem("csc1-l2-w7", "word", "허물벗기", "애벌레가 커지면서 좁아진 겉껍질을 벗고 자라는 과정", "성장할 때 꼭 필요해요!", "🌱"),
          makeItem("csc1-l2-w8", "word", "포유류", "새끼를 낳고 어미가 젖을 먹여 키우는 동물 무리", "강아지·고양이·고래!", "🐾")
        ]
      },
      {
        id: "csci1-lesson-3",
        number: 3,
        titleEn: "자석의 이용",
        titleKo: "자석의 이용",
        topic: "자석에 붙는 물체(철), N극과 S극, 인력·척력, 나침반 원리",
        accent: "#dc2626",
        accentSoft: "#fee2e2",
        accentInk: "#7f1d1d",
        items: [
          makeItem("csc1-l3-e1", "expression", "자석에는 철로 된 물체가 잘 붙고, 유리·나무·플라스틱·알루미늄은 붙지 않습니다.", "모든 금속이 붙는 게 아니라 주로 '철'로 만든 물체가 붙어요.", "자석에 붙는 핵심 재료 = 철!", "📎"),
          makeItem("csc1-l3-e2", "expression", "자석에서 철로 된 물체가 가장 많이 붙는 양쪽 끝부분을 자석의 극이라고 합니다.", "북쪽을 가리키는 N극과 남쪽을 가리키는 S극이 있어요.", "양쪽 끝(극)의 힘이 가장 세요!", "🧲"),
          makeItem("csc1-l3-e3", "expression", "자석의 같은 극끼리는 밀어내고, 다른 극끼리는 끌어당깁니다.", "N-N, S-S는 밀어내고(척력), N-S는 서로 당겨요(인력).", "같으면 밀고, 다르면 당긴다!", "↔️"),
          makeItem("csc1-l3-e4", "expression", "자석을 물에 띄우거나 실에 매달면 일정한 방향(남북)을 가리킵니다.", "이 성질을 이용해 방향을 찾는 도구가 나침반이에요.", "나침반 바늘도 작은 자석!", "🧭"),
          makeItem("csc1-l3-w1", "word", "자석", "철로 된 물체를 끌어당기는 성질을 가진 물체", "N극과 S극이 있어요!", "🧲"),
          makeItem("csc1-l3-w2", "word", "철", "자석에 강하게 달라붙는 대표적인 금속 물질", "클립·철못·가위 날!", "📎"),
          makeItem("csc1-l3-w3", "word", "자석의극", "자석에서 철 물체가 가장 많이 붙는 양쪽 끝부분", "N극과 S극!", "🔴"),
          makeItem("csc1-l3-w4", "word", "나침반", "자석이 남북 방향을 가리키는 성질로 방향을 찾는 기구", "빨간 바늘이 북쪽(N)!", "🧭"),
          makeItem("csc1-l3-w5", "word", "인력", "자석의 다른 극(N극과 S극)이 서로 끌어당기는 힘", "다르면 당겨요!", "🤝"),
          makeItem("csc1-l3-w6", "word", "척력", "자석의 같은 극(N-N 또는 S-S)이 서로 밀어내는 힘", "같으면 밀어요!", "↔️"),
          makeItem("csc1-l3-w7", "word", "자기부상", "자석이 서로 밀어내는 힘으로 물체를 공중에 띄우는 원리", "자기부상 열차에 활용!", "🚝"),
          makeItem("csc1-l3-w8", "word", "자화", "철 못 등이 자석에 붙어 잠시 자석의 성질을 띠는 현상", "클립이 줄줄이 붙어요!", "🔗")
        ]
      },
      {
        id: "csci1-lesson-4",
        number: 4,
        titleEn: "지구의 모습",
        titleKo: "지구의 모습",
        topic: "둥근 지구, 바다(70%)와 육지(30%), 공기와 생명체가 사는 조건",
        accent: "#2563eb",
        accentSoft: "#dbeafe",
        accentInk: "#1e3a8a",
        items: [
          makeItem("csc1-l4-e1", "expression", "지구는 공처럼 둥근 모양이며 우주에서 보면 푸른색으로 보입니다.", "우주 사진과 항구로 들어오는 배의 돛이 먼저 보이는 현상으로 알 수 있어요.", "푸른 공 모양의 지구!", "🌍"),
          makeItem("csc1-l4-e2", "expression", "지구 표면은 육지보다 바다가 훨씬 넓습니다.", "바다가 약 70%, 육지가 약 30%를 차지해요.", "바다(70%) > 육지(30%)!", "🌊"),
          makeItem("csc1-l4-e3", "expression", "지구는 공기로 둘러싸여 있어 생물이 숨 쉬고 날씨 변화가 일어납니다.", "공기는 우주의 운석과 뜨거운 열·추위로부터 지구를 지켜 줘요.", "지구를 감싸는 소중한 공기층!", "☁️"),
          makeItem("csc1-l4-e4", "expression", "지구에 생명체가 살 수 있는 까닭은 물·공기·알맞은 온도가 있기 때문입니다.", "태양과의 거리가 알맞아 물이 액체 상태로 존재해요.", "물 + 공기 + 알맞은 온도!", "🌱"),
          makeItem("csc1-l4-w1", "word", "지구", "우리가 살아가고 있는 둥근 모양의 푸른 행성", "생명체가 사는 유일한 행성!", "🌍"),
          makeItem("csc1-l4-w2", "word", "육지", "지구 표면에서 물에 잠기지 않고 드러난 땅 부분", "산·들·사막·숲이 있어요!", "🏔️"),
          makeItem("csc1-l4-w3", "word", "바다", "지구 표면의 약 70%를 덮고 있는 넓고 짠물 공간", "육지보다 2배 이상 넓어요!", "🌊"),
          makeItem("csc1-l4-w4", "word", "공기", "지구를 둘러싸고 있으며 생물이 숨 쉬는 데 꼭 필요한 기체", "산소와 질소가 들어 있어요!", "💨"),
          makeItem("csc1-l4-w5", "word", "대기", "지구 바깥을 두껍게 감싸고 있는 공기층", "날씨 변화가 생겨요!", "☁️"),
          makeItem("csc1-l4-w6", "word", "지구본", "둥근 지구의 모습을 작게 줄여 공 모양으로 만든 모형", "지구의 실제 모양을 잘 보여 줘요!", "🌐"),
          makeItem("csc1-l4-w7", "word", "생명체", "물과 공기를 이용해 숨 쉬고 살아가는 모든 생물", "동물·식물·사람 모두!", "🐾"),
          makeItem("csc1-l4-w8", "word", "기후", "한 지역에서 오랜 기간 나타나는 평균적인 날씨 특징", "공기와 물 덕분에 알맞은 온도!", "🌦️")
        ]
      },
      {
        id: "csci1-lesson-5",
        number: 5,
        titleEn: "달의 모습과 지구 비교",
        titleKo: "달의 모습과 지구 비교",
        topic: "달의 충돌 구덩이, 달의 바다, 물·공기 없음, 지구와 달의 크기 비교",
        accent: "#6d28d9",
        accentSoft: "#ede9fe",
        accentInk: "#4c1d95",
        items: [
          makeItem("csc1-l5-e1", "expression", "달은 지구보다 훨씬 작으며, 지구 지름의 약 4분의 1 크기입니다.", "지구가 농구공이라면 달은 야구공 정도 크기예요.", "지구 지름 ≈ 달 지름 × 4!", "🌕"),
          makeItem("csc1-l5-e2", "expression", "달 표면에는 운석이 부딪혀 생긴 수많은 충돌 구덩이가 있습니다.", "공기가 없어서 운석이 타지 않고 그대로 부딪히고 자국도 지워지지 않아요.", "크고 작은 충돌 구덩이(크레이터)!", "🌑"),
          makeItem("csc1-l5-e3", "expression", "달에는 물과 공기가 없어 생명체가 살 수 없고 바람·비도 없습니다.", "낮에는 매우 뜨겁고 밤에는 엄청나게 추워요.", "물 X · 공기 X · 날씨 변화 X!", "🚀"),
          makeItem("csc1-l5-e4", "expression", "달에서 어둡고 평평하게 보이는 부분을 '달의 바다'라고 부르지만 실제 물은 없습니다.", "현무암질의 어두운 평지라서 옛날에 바다라고 이름 붙였어요.", "이름만 바다, 실제 물은 없어요!", "🔭"),
          makeItem("csc1-l5-w1", "word", "달", "지구 주위를 도는 둥근 모양의 천체(지구의 위성)", "태양 빛을 반사해 빛나요!", "🌕"),
          makeItem("csc1-l5-w2", "word", "충돌구덩이", "우주의 돌(운석)이 달 표면에 부딪혀 움푹 파인 구덩이", "크레이터라고도 불러요!", "🕳️"),
          makeItem("csc1-l5-w3", "word", "달의바다", "달 표면에서 어둡고 평평하게 보이는 지역(실제 물 없음)", "물 없는 어두운 평지!", "🌑"),
          makeItem("csc1-l5-w4", "word", "운석", "우주 공간에서 날아와 행성이나 달 표면에 부딪히는 돌덩이", "충돌 구덩이를 만들어요!", "☄️"),
          makeItem("csc1-l5-w5", "word", "우주복", "물과 공기가 없는 달에서 우주인이 숨 쉬고 체온을 지키는 옷", "산소 공급과 온도 유지!", "👨‍🚀"),
          makeItem("csc1-l5-w6", "word", "위성", "행성 주위를 도는 천체(지구의 위성은 달)", "달은 지구의 하나뿐인 위성!", "🛰️"),
          makeItem("csc1-l5-w7", "word", "지름", "원의 중심을 지나 양쪽 끝을 이은 직선의 길이", "지구 지름은 달의 약 4배!", "📏"),
          makeItem("csc1-l5-w8", "word", "반사", "스스로 빛내지 않는 달이 태양 빛을 튕겨 내어 밝게 보이는 현상", "달빛 = 태양 빛 반사!", "✨")
        ]
      },
      {
        id: "csci1-lesson-6",
        number: 6,
        titleEn: "1학기 과학 탐구 심화",
        titleKo: "1학기 과학 탐구 심화",
        topic: "알맞은 재료 선택, 동물 번식 비교, 자석 생활 활용, 달 탐사 설계",
        accent: "#0f766e",
        accentSoft: "#ccfbf1",
        accentInk: "#134e4a",
        items: [
          makeItem("csc1-l6-e1", "expression", "물건의 쓰임새에 따라 가장 알맞은 성질의 물질을 골라 만듭니다.", "냄비 몸통은 열이 잘 통하는 금속, 손잡이는 덜 뜨거운 나무·플라스틱을 써요.", "쓰임새에 딱 맞는 재료 선택!", "🍳"),
          makeItem("csc1-l6-e2", "expression", "곤충·조류·양서류·어류는 알을 낳고, 포유류는 새끼를 낳아 키웁니다.", "새끼를 낳는 동물은 어미와 모습이 비슷하고 젖을 먹고 자라요.", "알 낳기 vs 새끼 낳기!", "🐣"),
          makeItem("csc1-l6-e3", "expression", "자석의 성질은 냉장고 문, 필통, 카드, 자기부상 열차에 쓰입니다.", "서로 당기거나 미는 힘으로 문을 꼭 닫고 열차를 띄워요.", "생활 곳곳에 숨은 자석!", "🧲"),
          makeItem("csc1-l6-e4", "expression", "달에서는 공기가 없어 소리가 전달되지 않으므로 무선 통신기를 씁니다.", "산소통·체온 조절·튼튼한 헬멧이 우주복에 꼭 필요해요.", "달 탐사의 과학 원리!", "👨‍🚀"),
          makeItem("csc1-l6-w1", "word", "방수", "물이 스며들지 않게 막아 주는 성질(고무·플라스틱)", "우산과 장화의 필수 성질!", "☔"),
          makeItem("csc1-l6-w2", "word", "탄성", "힘을 주면 모양이 변했다가 놓으면 원래대로 돌아오는 성질", "고무줄·공의 성질!", "🏀"),
          makeItem("csc1-l6-w3", "word", "양서류", "어릴 때 물속(올챙이), 자라면 땅과 물에서 사는 동물", "개구리·도롱뇽!", "🐸"),
          makeItem("csc1-l6-w4", "word", "조류", "깃털과 날개가 있고 알을 낳아 품어 키우는 동물", "닭·참새·펭귄!", "🐦"),
          makeItem("csc1-l6-w5", "word", "자석필통", "자석의 끌어당기는 힘을 이용해 뚜껑이 잘 닫히는 필통", "생활 속 자석 활용!", "✏️"),
          makeItem("csc1-l6-w6", "word", "무선통신", "공기가 없는 우주에서 전파로 대화를 주고받는 방법", "달에서는 소리 대신 전파!", "📻"),
          makeItem("csc1-l6-w7", "word", "중력", "지구와 달이 물체를 중심으로 끌어당기는 힘", "달의 중력은 지구의 1/6!", "⬇️"),
          makeItem("csc1-l6-w8", "word", "발자국", "달에 바람과 비가 없어 우주인이 남긴 자국이 지워지지 않음", "공기와 물이 없는 증거!", "👣")
        ]
      }
    ]
  },
  {
    id: "sci3-s2",
    badge: "3학년 2학기 · 과학",
    title: "동물·지표·소리·식물·혼합물·화산·물 (12레슨)",
    caption: "초등 3학년 2학기 과학 · 1~12단원 (중간·기말고사)",
    examId: "sci3-s2-exam",
    lessons: [
      {
        id: "csci2-lesson-1",
        number: 1,
        titleEn: "동물의 생활과 서식지",
        titleKo: "동물의 생활과 서식지",
        topic: "땅·사막·물·하늘 동물의 생김새와 생체 모방 기술",
        accent: "#15803d",
        accentSoft: "#dcfce7",
        accentInk: "#14532d",
        items: [
          makeItem("csc2-l1-e1", "expression", "동물은 자신이 사는 환경(서식지)에 알맞은 생김새와 이동 방법을 가집니다.", "땅·물·사막·하늘마다 적응한 모습이 모두 달라요.", "사는 곳에 딱 맞는 몸 구조!", "🐪"),
          makeItem("csc2-l1-e2", "expression", "사막에 사는 낙타는 넓은 발바닥과 긴 속눈썹, 지방 혹을 가졌습니다.", "모래에 빠지지 않고 모래바람을 막으며 오래 버틸 수 있어요.", "사막의 해결사 = 낙타!", "🏜️"),
          makeItem("csc2-l1-e3", "expression", "물속 동물은 지느러미·아가미·물갈퀴로 헤엄치고 숨 쉽니다.", "물고기는 아가미와 지느러미, 오리·개구리는 물갈퀴가 있어요.", "물속 이동 = 지느러미·물갈퀴!", "🐟"),
          makeItem("csc2-l1-e4", "expression", "동물의 뛰어난 특징을 본떠 생활에 편리한 물건을 만듭니다.", "오리발(수영 오리발), 도마뱀붙이 발(흡착 장갑) 등이 있어요.", "자연에서 배운 생체 모방!", "🤿"),
          makeItem("csc2-l1-w1", "word", "서식지", "동물이 먹이를 구하고 살아가는 자연환경과 장소", "동물의 집 = 서식지!", "🌳"),
          makeItem("csc2-l1-w2", "word", "지느러미", "물고기가 물속에서 헤엄치고 방향을 잡는 기관", "물고기의 노!", "🐟"),
          makeItem("csc2-l1-w3", "word", "물갈퀴", "오리·개구리 발가락 사이에 있어 헤엄치기 쉽게 돕는 막", "수영 오리발의 모델!", "🦆"),
          makeItem("csc2-l1-w4", "word", "아가미", "물고기가 물속에 녹아 있는 산소로 숨 쉬는 호흡 기관", "물속 허파 역할!", "🫧"),
          makeItem("csc2-l1-w5", "word", "낙타", "넓은 발바닥과 긴 속눈썹으로 사막 환경에 적응한 동물", "모래 사막의 대표 동물!", "🐪"),
          makeItem("csc2-l1-w6", "word", "날개", "새와 곤충이 하늘을 날아 이동할 수 있게 돕는 기관", "깃털이 가볍고 튼튼해요!", "🦅"),
          makeItem("csc2-l1-w7", "word", "생체모방", "동물이나 식물의 특징을 본떠 유용한 물건을 발명하는 기술", "오리발·빨판·찍찍이!", "💡"),
          makeItem("csc2-l1-w8", "word", "보호색", "천적의 눈에 띄지 않도록 주변 환경과 비슷한 몸 색깔", "나뭇잎벌레·청개구리!", "🦎")
        ]
      },
      {
        id: "csci2-lesson-2",
        number: 2,
        titleEn: "지표의 변화",
        titleKo: "지표의 변화",
        topic: "흙의 생성, 운동장 흙 vs 화단 흙, 흐르는 물의 침식·운반·퇴적",
        accent: "#b45309",
        accentSoft: "#fef3c7",
        accentInk: "#78350f",
        items: [
          makeItem("csc2-l2-e1", "expression", "흙은 큰 바위와 돌이 오랜 세월 비·바람·식물 뿌리에 의해 잘게 부서져 만들어집니다.", "흙이 조금 만들어지는 데에도 아주 오랜 시간이 걸려 소중해요.", "바위 → 돌 → 자갈 → 모래 → 흙!", "🪨"),
          makeItem("csc2-l2-e2", "expression", "화단 흙은 운동장 흙보다 색이 어둡고 부식물이 많아 식물이 잘 자랍니다.", "운동장 흙은 모래 알갱이가 커서 물이 빨리 빠져나가요.", "화단 흙=어둡고 물 머금음, 운동장 흙=밝고 물 잘 빠짐!", "🌱"),
          makeItem("csc2-l2-e3", "expression", "흐르는 물은 지표면을 깎고(침식), 운반하고, 낮은 곳에 쌓습니다(퇴적).", "강 상류는 경사가 급해 깎이고, 하류는 완만해 모래가 쌓여요.", "침식(깎임) → 운반 → 퇴적(쌓임)!", "🏞️"),
          makeItem("csc2-l2-e4", "expression", "바닷가 파도 역시 바위를 깎아 해식 동굴을 만들고 모래를 쌓아 모래사장을 만듭니다.", "물과 바람이 지구의 겉모습(지표)을 끊임없이 바꿔요.", "파도의 침식과 퇴적!", "🏖️"),
          makeItem("csc2-l2-w1", "word", "지표", "산·들·강·바닷가 등 지구의 겉모습", "지구의 겉 표면!", "🏔️"),
          makeItem("csc2-l2-w2", "word", "풍화", "바위가 물·바람·온도 변화로 오랜 시간 잘게 부서지는 현상", "흙이 만들어지는 과정!", "🪨"),
          makeItem("csc2-l2-w3", "word", "부식물", "화단 흙에 많이 들어 있는 낙엽·생물 잔해가 썩어 생긴 양분", "식물이 쑥쑥 자라는 거름!", "🍂"),
          makeItem("csc2-l2-w4", "word", "침식", "흐르는 물이나 파도가 땅과 바위를 깎아 내는 작용", "강 상류·계곡에서 활발!", "🌊"),
          makeItem("csc2-l2-w5", "word", "운반", "깎인 흙과 모래·자갈을 흐르는 물이 아래로 실어 나르는 작용", "물길 따라 이동!", "🚚"),
          makeItem("csc2-l2-w6", "word", "퇴적", "운반된 흙과 모래가 물살이 느린 곳에 차곡차곡 쌓이는 작용", "강 하류·모래사장 형성!", "🏝️"),
          makeItem("csc2-l2-w7", "word", "상류", "강이 시작되는 산쪽의 높은 곳으로 경사가 급하고 바위가 많음", "큰 바위와 거친 물살!", "⛰️"),
          makeItem("csc2-l2-w8", "word", "하류", "강이 바다와 만나는 낮은 곳으로 폭이 넓고 고운 모래가 많음", "완만하고 넓은 강!", "🏞️")
        ]
      },
      {
        id: "csci2-lesson-3",
        number: 3,
        titleEn: "물질의 상태",
        titleKo: "물질의 상태",
        topic: "고체·액체·기체의 모양과 부피 변화, 공기의 공간과 무게",
        accent: "#0891b2",
        accentSoft: "#cffafe",
        accentInk: "#155e75",
        items: [
          makeItem("csc2-l3-e1", "expression", "고체는 담는 그릇이 바뀌어도 모양과 부피가 변하지 않습니다.", "나무 도막, 지우개, 얼음, 돌멩이는 단단한 고체예요.", "고체: 모양 X, 부피 X (그대로!)", "🧊"),
          makeItem("csc2-l3-e2", "expression", "액체는 담는 그릇에 따라 모양은 변하지만 부피는 변하지 않습니다.", "물, 우유, 주스, 식용유는 흐르는 성질이 있는 액체예요.", "액체: 모양 O, 부피 X!", "💧"),
          makeItem("csc2-l3-e3", "expression", "기체는 담는 그릇을 가득 채우며 모양과 부피가 모두 변할 수 있습니다.", "공기, 산소, 헬륨, 수증기는 눈에 잘 안 보이지만 기체예요.", "기체: 모양 O, 부피 O!", "🎈"),
          makeItem("csc2-l3-e4", "expression", "공기는 눈에 보이지 않지만 공간을 차지하고 무게도 가지고 있습니다.", "공기를 넣은 농구공이 바람 빠진 공보다 저울에서 더 무거워요.", "공기도 공간 O · 무게 O!", "⚖️"),
          makeItem("csc2-l3-w1", "word", "고체", "담는 그릇이 바뀌어도 모양과 부피가 일정한 물질 상태", "얼음·나무·책상!", "🧱"),
          makeItem("csc2-l3-w2", "word", "액체", "흐르는 성질이 있어 모양은 변하지만 부피는 일정한 상태", "물·주스·우유!", "💧"),
          makeItem("csc2-l3-w3", "word", "기체", "공간을 가득 채우며 모양과 부피가 변할 수 있는 상태", "공기·헬륨·수증기!", "🎈"),
          makeItem("csc2-l3-w4", "word", "부피", "물체나 물질이 공간에서 차지하는 크기", "컵 속 물의 양!", "📐"),
          makeItem("csc2-l3-w5", "word", "무게", "지구가 물체를 끌어당기는 힘의 크기(저울로 측정)", "공기도 무게가 있어요!", "⚖️"),
          makeItem("csc2-l3-w6", "word", "압축", "기체에 힘을 주어 부피를 작게 줄이는 것", "공기 주사기는 쑥 들어가요!", "💉"),
          makeItem("csc2-l3-w7", "word", "수증기", "물이 끓거나 증발해 눈에 보이지 않는 기체 상태가 된 것", "하얀 김이 아니라 투명 기체!", "🌫️"),
          makeItem("csc2-l3-w8", "word", "상태", "물질이 고체·액체·기체로 존재하는 모습", "3가지 물질의 상태!", "🔄")
        ]
      },
      {
        id: "csci2-lesson-4",
        number: 4,
        titleEn: "소리의 성질",
        titleKo: "소리의 성질",
        topic: "소리의 발생(떨림), 세기(크고 작음), 높낮이(높고 낮음), 소리 전달",
        accent: "#7c3aed",
        accentSoft: "#f3e8ff",
        accentInk: "#4c1d95",
        items: [
          makeItem("csc2-l4-e1", "expression", "소리가 날 때는 반드시 물체가 떨립니다(진동).", "북 위에 쌀알을 올리고 북을 치면 쌀알이 통통 튀어 올라요.", "소리 = 물체의 떨림(진동)!", "🥁"),
          makeItem("csc2-l4-e2", "expression", "물체를 세게 치면 큰 소리가 나고, 약하게 치면 작은 소리가 납니다.", "소리의 크고 작은 정도를 '소리의 세기'라고 해요.", "세게 치면 큰 소리!", "🔊"),
          makeItem("csc2-l4-e3", "expression", "실로폰의 짧은 막대는 높은 소리가, 긴 막대는 낮은 소리가 납니다.", "줄이 짧거나 가늘거나 팽팽할수록 높은 소리가 나요.", "짧고 얇으면 높은 소리, 길고 두꺼우면 낮은 소리!", "🎹"),
          makeItem("csc2-l4-e4", "expression", "소리는 공기(기체)뿐만 아니라 물(액체)과 나무·실(고체)을 통해서도 전달됩니다.", "책상에 귀를 대고 두드리면 공기보다 더 또렷하게 들려요.", "고체·액체·기체 모두 소리 전달!", "📞"),
          makeItem("csc2-l4-w1", "word", "진동", "소리가 날 때 물체가 빠르게 떨리는 현상", "떨림이 멈추면 소리도 멈춰요!", "〰️"),
          makeItem("csc2-l4-w2", "word", "소리의세기", "소리가 크거나 작은 정도(세게 칠수록 큰 소리)", "크다 ↔ 작다!", "🔊"),
          makeItem("csc2-l4-w3", "word", "소리의높낮이", "소리가 높거나 낮은 정도(짧고 가늘수록 높은 소리)", "높다 ↔ 낮다!", "🎵"),
          makeItem("csc2-l4-w4", "word", "실로폰", "막대 길이에 따라 서로 다른 높낮이의 소리를 내는 악기", "짧을수록 높은 음!", "🎹"),
          makeItem("csc2-l4-w5", "word", "전달", "소리의 떨림이 공기·물·고체를 타고 귀까지 이동하는 현상", "물질이 있어야 전달돼요!", "📡"),
          makeItem("csc2-l4-w6", "word", "실전화기", "팽팽한 실(고체)의 떨림을 통해 목소리를 전달하는 장치", "실이 팽팽해야 잘 들려요!", "☎️"),
          makeItem("csc2-l4-w7", "word", "음파", "물체의 떨림이 공기 등을 통해 퍼져 나가는 소리의 파동", "사방으로 퍼져 나가요!", "🌊"),
          makeItem("csc2-l4-w8", "word", "성대", "사람의 목 안에 있어 말할 때 떨리며 소리를 내는 기관", "목에 손 대고 '아~' 하면 떨려요!", "🗣️")
        ]
      },
      {
        id: "csci2-lesson-5",
        number: 5,
        titleEn: "소리의 반사·흡수와 소음 줄이기",
        titleKo: "소리의 반사·흡수와 소음 줄이기",
        topic: "소리의 반사(메아리), 소리 흡수(방음재), 소음 줄이기와 귀 보호",
        accent: "#db2777",
        accentSoft: "#fce7f3",
        accentInk: "#831843",
        items: [
          makeItem("csc2-l5-e1", "expression", "소리가 딱딱하고 매끄러운 벽에 부딪혀 되돌아오는 현상을 반사라고 합니다.", "산이나 넓은 강당에서 소리가 울려 돌아오는 '메아리'가 대표적이에요.", "딱딱한 벽 → 소리 반사(메아리)!", "🏔️"),
          makeItem("csc2-l5-e2", "expression", "소리가 부드럽고 구멍이 많은 물체에 스며들어 줄어드는 현상을 흡수라고 합니다.", "스펀지, 커튼, 카펫, 솜은 소리를 잘 흡수해 소음을 줄여 줘요.", "부드럽고 구멍 많음 → 소리 흡수!", "🧽"),
          makeItem("csc2-l5-e3", "expression", "사람을 불쾌하게 하거나 건강을 해치는 큰 소리를 소음이라고 합니다.", "도로 옆 방음벽, 실내 매트, 슬리퍼로 소음을 줄일 수 있어요.", "이웃을 배려해 층간소음 줄이기!", "🔇"),
          makeItem("csc2-l5-e4", "expression", "이어폰을 너무 크게 오래 들으면 귀가 다칠 수 있으므로 적당한 크기로 듣습니다.", "큰 소리가 나는 곳에서는 귀마개를 써서 소중한 귀를 지켜요.", "소중한 귀 건강 지키기!", "🎧"),
          makeItem("csc2-l5-w1", "word", "반사", "소리가 단단한 물체에 부딪혀 되돌아오는 성질", "메아리의 원리!", "↩️"),
          makeItem("csc2-l5-w2", "word", "메아리", "소리가 산이나 큰 건물 벽에 반사되어 다시 들리는 현상", "야호~ 야호~!", "🏔️"),
          makeItem("csc2-l5-w3", "word", "흡수", "소리가 스펀지·커튼 같은 물체에 스며들어 약해지는 성질", "방음의 핵심 원리!", "🧽"),
          makeItem("csc2-l5-w4", "word", "방음재", "소리를 잘 흡수하거나 막아 소음을 줄이는 재료", "스펀지·계란판 모양 폼!", "🧱"),
          makeItem("csc2-l5-w5", "word", "방음벽", "자동차 도로 옆에 세워 소음이 주택가로 퍼지는 것을 막는 벽", "도로 옆 높은 벽!", "🛣️"),
          makeItem("csc2-l5-w6", "word", "소음", "듣기 싫거나 생활에 방해가 되는 시끄러운 소리", "줄여야 할 소리!", "📢"),
          makeItem("csc2-l5-w7", "word", "층간소음", "아파트 등 위아래 층 사이로 전달되는 발소리·뛰는 소리", "매트·슬리퍼로 배려해요!", "🏠"),
          makeItem("csc2-l5-w8", "word", "청각", "귀로 소리를 듣고 구분하는 소중한 감각", "큰 소리에서 보호해야 해요!", "👂")
        ]
      },
      {
        id: "csci2-lesson-6",
        number: 6,
        titleEn: "2학기 과학 탐구 심화",
        titleKo: "2학기 과학 탐구 심화",
        topic: "생체 모방 발명, 해안 지형, 기체 압축 주사기, 실전화기 원리",
        accent: "#0369a1",
        accentSoft: "#e0f2fe",
        accentInk: "#0c4a6e",
        items: [
          makeItem("csc2-l6-e1", "expression", "물과 공기를 넣은 주사기 끝을 막고 누르면, 공기는 압축되지만 물은 거의 줄지 않습니다.", "기체는 입자 사이 공간이 넓어 힘을 주면 부피가 쉽게 줄어들어요.", "공기 압축 O, 물(액체) 압축 거의 X!", "💉"),
          makeItem("csc2-l6-e2", "expression", "실전화기는 실을 팽팽하게 당겨야 떨림이 잘 전달되어 목소리가 또렷합니다.", "실이 느슨하거나 중간을 손으로 꽉 잡으면 떨림이 멈춰 잘 안 들려요.", "팽팽한 실 = 떨림 전달 잘됨!", "☎️"),
          makeItem("csc2-l6-e3", "expression", "바닷가 파도는 절벽을 깎아 동굴을 만들고, 만 안쪽에 모래를 쌓아 해수욕장을 만듭니다.", "강물처럼 바닷물도 침식·운반·퇴적 작용을 해요.", "해안 지형 변화의 원리!", "🏖️"),
          makeItem("csc2-l6-e4", "expression", "도꼬마리 씨앗을 본뜬 찍찍이(벨크로)와 상어 비늘을 본뜬 수영복은 생체 모방 발명품입니다.", "자연 속 생물의 지혜를 관찰하면 멋진 과학 발명을 할 수 있어요.", "자연은 최고의 발명 선생님!", "💡"),
          makeItem("csc2-l6-w1", "word", "벨크로", "도꼬마리 열매의 갈고리 구조를 본떠 만든 찍찍이 테이프", "대표 생체 모방 발명품!", "👟"),
          makeItem("csc2-l6-w2", "word", "주사기", "공기와 물의 부피 변화(압축)를 비교 실험하는 도구", "끝을 막고 피스톤을 눌러요!", "💉"),
          makeItem("csc2-l6-w3", "word", "해식동굴", "바닷가 파도가 바위 절벽을 오래 깎아(침식) 만든 동굴", "파도의 침식 작용!", "🕳️"),
          makeItem("csc2-l6-w4", "word", "모래사장", "파도가 운반한 고운 모래가 바닷가에 쌓여(퇴적) 생긴 곳", "파도의 퇴적 작용!", "🏖️"),
          makeItem("csc2-l6-w5", "word", "에어쿠션", "공기가 압축되고 탄력이 있는 성질을 이용해 충격을 막는 장치", "운동화 바닥·포장 뽁뽁이!", "🫧"),
          makeItem("csc2-l6-w6", "word", "진공", "공기조차 전혀 없는 빈 공간(소리가 전달되지 않음)", "우주는 진공이라 소리 X!", "🌌"),
          makeItem("csc2-l6-w7", "word", "삼각주", "강 하류에 흙과 모래가 넓게 퇴적되어 만들어진 삼각형 땅", "강물 퇴적 지형!", "🔺"),
          makeItem("csc2-l6-w8", "word", "흡음재", "녹음실이나 음악실 벽에 붙여 소리를 흡수하는 부드러운 재료", "울림을 줄여 깨끗한 소리!", "🎙️")
        ]
      },
      ...CHANA_SCIENCE_L2_EXTRA_LESSONS
    ]
  }
];

export function renderChanaScienceDiagramSvg(lessonId) {
  const extraSvg = renderScienceExtraDiagramSvg(lessonId);
  if (extraSvg) return extraSvg;
  switch (lessonId) {
    case "csci1-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="물체와 물질, 5가지 물질의 성질 비교">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#f0f9ff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#0c4a6e">🧱 물체(물건)를 만드는 물질(재료) 5가지 성질</text>
          <rect x="18" y="46" width="114" height="184" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
          <text x="75" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">🔩 금속</text>
          <text x="75" y="106" text-anchor="middle" font-size="11.5" fill="#475569">단단·광택</text>
          <text x="75" y="130" text-anchor="middle" font-size="11.5" fill="#475569">물에 가라앉음</text>
          <text x="75" y="168" text-anchor="middle" font-size="11" fill="#0284c7">냄비·클립</text>

          <rect x="140" y="46" width="114" height="184" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <text x="197" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">🪵 나무</text>
          <text x="197" y="106" text-anchor="middle" font-size="11.5" fill="#475569">가볍고 따뜻</text>
          <text x="197" y="130" text-anchor="middle" font-size="11.5" fill="#475569">물에 잘 뜸!</text>
          <text x="197" y="168" text-anchor="middle" font-size="11" fill="#b45309">책상·연필</text>

          <rect x="262" y="46" width="116" height="184" rx="12" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="320" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">🧴 플라스틱</text>
          <text x="320" y="106" text-anchor="middle" font-size="11.5" fill="#475569">가볍고 안 깨짐</text>
          <text x="320" y="130" text-anchor="middle" font-size="11.5" fill="#475569">모양 만들기 쉬움</text>
          <text x="320" y="168" text-anchor="middle" font-size="11" fill="#0284c7">장난감·물병</text>

          <rect x="386" y="46" width="114" height="184" rx="12" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
          <text x="443" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#be185d">🧤 고무</text>
          <text x="443" y="106" text-anchor="middle" font-size="11.5" fill="#475569">잘 휘고 탄력</text>
          <text x="443" y="130" text-anchor="middle" font-size="11.5" fill="#475569">미끄럼 방지</text>
          <text x="443" y="168" text-anchor="middle" font-size="11" fill="#db2777">지우개·장화</text>

          <rect x="508" y="46" width="114" height="184" rx="12" fill="#ffffff" stroke="#06b6d4" stroke-width="2"/>
          <text x="565" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#0e7490">🪟 유리</text>
          <text x="565" y="106" text-anchor="middle" font-size="11.5" fill="#475569">투명·단단</text>
          <text x="565" y="130" text-anchor="middle" font-size="11.5" fill="#475569">깨지기 쉬움</text>
          <text x="565" y="168" text-anchor="middle" font-size="11" fill="#0891b2">창문·안경알</text>
        </svg>`;

    case "csci1-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 255" role="img" aria-label="배추흰나비 완전탈바꿈 4단계와 불완전탈바꿈 비교">
          <rect x="0" y="0" width="640" height="255" rx="14" fill="#f0fdf4"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">🦋 배추흰나비의 완전탈바꿈 (4단계)</text>
          <rect x="22" y="46" width="126" height="92" rx="12" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
          <text x="85" y="78" text-anchor="middle" font-size="22">🥚</text>
          <text x="85" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">1. 알</text>
          <text x="85" y="124" text-anchor="middle" font-size="11" fill="#475569">배춧잎에 낳음</text>

          <text x="163" y="98" text-anchor="middle" font-size="18" font-weight="700" fill="#16a34a">→</text>

          <rect x="178" y="46" width="126" height="92" rx="12" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
          <text x="241" y="78" text-anchor="middle" font-size="22">🐛</text>
          <text x="241" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">2. 애벌레</text>
          <text x="241" y="124" text-anchor="middle" font-size="11" fill="#475569">허물 벗며 쑥쑥!</text>

          <text x="319" y="98" text-anchor="middle" font-size="18" font-weight="700" fill="#16a34a">→</text>

          <rect x="334" y="46" width="126" height="92" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <text x="397" y="78" text-anchor="middle" font-size="22">🫘</text>
          <text x="397" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">3. 번데기</text>
          <text x="397" y="124" text-anchor="middle" font-size="11" fill="#78350f">안 먹고 변신 중!</text>

          <text x="475" y="98" text-anchor="middle" font-size="18" font-weight="700" fill="#16a34a">→</text>

          <rect x="490" y="46" width="128" height="92" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="554" y="78" text-anchor="middle" font-size="22">🦋</text>
          <text x="554" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">4. 어른벌레</text>
          <text x="554" y="124" text-anchor="middle" font-size="11" fill="#166534">날개 펴고 비행!</text>

          <rect x="22" y="156" width="596" height="80" rx="12" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
          <text x="320" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">🦗 불완전탈바꿈 (메뚜기·잠자리): 번데기 없이 알 → 애벌레 → 어른벌레!</text>
          <text x="320" y="210" text-anchor="middle" font-size="12.5" fill="#334155">🐶 포유류(개·고양이): 알이 아닌 새끼를 낳아 어미 젖을 먹고 자라요!</text>
        </svg>`;

    case "csci1-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="자석의 N극과 S극: 같은 극 척력, 다른 극 인력">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#fef2f2"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#991b1b">🧲 자석의 2가지 원리 (철 붙음 · 같은 극 밀고 다른 극 당김)</text>
          <!-- 인력 -->
          <rect x="20" y="48" width="290" height="114" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="165" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#15803d">🤝 다른 극끼리 = 끌어당김(인력)</text>
          <rect x="44" y="92" width="52" height="32" rx="4" fill="#ef4444"/><text x="70" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">N</text>
          <rect x="96" y="92" width="52" height="32" rx="4" fill="#2563eb"/><text x="122" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">S</text>
          <text x="165" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#16a34a">→←</text>
          <rect x="182" y="92" width="52" height="32" rx="4" fill="#ef4444"/><text x="208" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">N</text>
          <rect x="234" y="92" width="52" height="32" rx="4" fill="#2563eb"/><text x="260" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">S</text>
          <text x="165" y="146" text-anchor="middle" font-size="11.5" fill="#166534">N극과 S극이 착 달라붙어요!</text>

          <!-- 척력 -->
          <rect x="330" y="48" width="290" height="114" rx="14" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
          <text x="475" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#b91c1c">↔️ 같은 극끼리 = 밀어냄(척력)</text>
          <rect x="354" y="92" width="52" height="32" rx="4" fill="#2563eb"/><text x="380" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">S</text>
          <rect x="406" y="92" width="52" height="32" rx="4" fill="#ef4444"/><text x="432" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">N</text>
          <text x="475" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">←→</text>
          <rect x="492" y="92" width="52" height="32" rx="4" fill="#ef4444"/><text x="518" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">N</text>
          <rect x="544" y="92" width="52" height="32" rx="4" fill="#2563eb"/><text x="570" y="113" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">S</text>
          <text x="475" y="146" text-anchor="middle" font-size="11.5" fill="#b91c1c">N-N 또는 S-S는 서로 밀어내요!</text>

          <rect x="20" y="176" width="600" height="58" rx="12" fill="#ffffff" stroke="#fca5a5" stroke-width="2"/>
          <text x="320" y="200" text-anchor="middle" font-size="13" font-weight="700" fill="#7f1d1d">📎 자석에 붙음: 철(클립·철못·가위 날)  |  안 붙음: 알루미늄·구리·나무·유리</text>
          <text x="320" y="221" text-anchor="middle" font-size="12" fill="#475569">🧭 나침반 바늘(자석)은 항상 남북 방향을 가리켜요!</text>
        </svg>`;

    case "csci1-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="지구의 모습: 바다 70%, 육지 30%, 공기층과 생명체 조건">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#eff6ff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">🌍 푸른 행성 지구 · 생명체가 사는 3가지 비밀</text>
          <circle cx="145" cy="142" r="74" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/>
          <path d="M108 106 Q142 94 166 122 Q152 150 116 146 Z" fill="#4ade80"/>
          <path d="M150 158 Q182 152 194 176 Q170 198 144 186 Z" fill="#22c55e"/>
          <circle cx="145" cy="142" r="84" fill="none" stroke="#93c5fd" stroke-width="5" stroke-dasharray="6 4"/>
          <text x="145" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">바다 약 70% · 육지 약 30%</text>

          <rect x="266" y="48" width="350" height="184" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
          <text x="441" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">🌱 지구에 생명체가 살 수 있는 까닭</text>
          <rect x="286" y="92" width="310" height="36" rx="8" fill="#dbeafe"/>
          <text x="441" y="115" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">1. 💧 풍부한 액체 상태의 물 (바다 70%)</text>
          <rect x="286" y="136" width="310" height="36" rx="8" fill="#e0f2fe"/>
          <text x="441" y="159" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">2. 💨 숨 쉴 수 있는 공기층(대기)과 날씨</text>
          <rect x="286" y="180" width="310" height="36" rx="8" fill="#dcfce7"/>
          <text x="441" y="203" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">3. 🌡️ 태양과 알맞은 거리 → 적당한 온도</text>
        </svg>`;

    case "csci1-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="지구와 달의 크기 및 특징 비교">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#0f172a"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#f8fafc">🌍 지구 vs 🌕 달 한눈에 비교하기</text>
          <!-- 지구 -->
          <circle cx="155" cy="128" r="64" fill="#38bdf8" stroke="#7dd3fc" stroke-width="3"/>
          <path d="M126 98 Q158 92 178 122 Q152 146 124 134 Z" fill="#4ade80"/>
          <text x="155" y="214" text-anchor="middle" font-size="13" font-weight="700" fill="#7dd3fc">🌍 지구 (지름 약 4배)</text>
          <text x="155" y="233" text-anchor="middle" font-size="11.5" fill="#cbd5e1">물 O · 공기 O · 생명체 O</text>

          <!-- 달 -->
          <circle cx="320" cy="128" r="20" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="314" cy="122" r="4" fill="#94a3b8"/>
          <circle cx="326" cy="134" r="3" fill="#64748b"/>
          <text x="320" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#fde68a">달 = 지구의 약 1/4</text>

          <!-- 달 특징 카드 -->
          <rect x="394" y="48" width="224" height="184" rx="14" fill="rgba(255,255,255,0.1)" stroke="#64748b" stroke-width="2"/>
          <text x="506" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#fde047">🌕 달 표면의 특징</text>
          <text x="506" y="106" text-anchor="middle" font-size="12" fill="#f8fafc">• 운석 충돌 구덩이 많음</text>
          <text x="506" y="132" text-anchor="middle" font-size="12" fill="#f8fafc">• 달의 바다 (물 없는 어두운 평지)</text>
          <text x="506" y="158" text-anchor="middle" font-size="12" fill="#fca5a5">• 물 X · 공기 X · 생명체 X</text>
          <text x="506" y="184" text-anchor="middle" font-size="12" fill="#cbd5e1">• 낮에 하늘이 까맣게 보임</text>
          <text x="506" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fde68a">우주복 필수! 발자국 안 지워짐</text>
        </svg>`;

    case "csci1-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 245" role="img" aria-label="1학기 3학년 과학 심화 4대 원리">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#f0fdfa"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#115e59">🚀 1학기 3학년 과학 핵심 총정리</text>
          <rect x="20" y="46" width="290" height="86" rx="12" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="165" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">🧤 쓰임새에 맞는 물질</text>
          <text x="165" y="96" text-anchor="middle" font-size="11.5" fill="#334155">장화(방수·고무), 창문(투명·유리),</text>
          <text x="165" y="114" text-anchor="middle" font-size="11.5" fill="#334155">냄비(금속 몸통 + 플라스틱·나무 손잡이)</text>

          <rect x="330" y="46" width="290" height="86" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="475" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">🐣 알 낳기 vs 🐶 새끼 낳기</text>
          <text x="475" y="96" text-anchor="middle" font-size="11.5" fill="#334155">알: 곤충·새(조류)·개구리(양서류)·물고기</text>
          <text x="475" y="114" text-anchor="middle" font-size="11.5" fill="#334155">새끼: 개·고양이·고래(포유류·젖 먹임)</text>

          <rect x="20" y="144" width="290" height="86" rx="12" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
          <text x="165" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b91c1c">🧲 생활 속 자석 활용</text>
          <text x="165" y="194" text-anchor="middle" font-size="11.5" fill="#334155">냉장고 문, 자석 필통, 나침반,</text>
          <text x="165" y="212" text-anchor="middle" font-size="11.5" fill="#334155">같은 극 척력을 이용한 자기부상 열차</text>

          <rect x="330" y="144" width="290" height="86" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="475" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#6d28d9">👨‍🚀 달 탐사와 우주복</text>
          <text x="475" y="194" text-anchor="middle" font-size="11.5" fill="#334155">산소통 + 온도 유지 + 무선 통신기</text>
          <text x="475" y="212" text-anchor="middle" font-size="11.5" fill="#334155">(달엔 공기가 없어 소리가 안 들려요!)</text>
        </svg>`;

    case "csci2-lesson-1":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="서식지별 동물의 적응과 생체 모방">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#f0fdf4"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">🐪 서식지에 맞게 적응한 동물 & 💡 생체 모방</text>
          <rect x="20" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <text x="91" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e">🏜️ 사막</text>
          <text x="91" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">낙타 · 사막여우</text>
          <text x="91" y="134" text-anchor="middle" font-size="11.5" fill="#475569">넓은 발바닥</text>
          <text x="91" y="156" text-anchor="middle" font-size="11.5" fill="#475569">긴 속눈썹 · 큰 귀</text>
          <text x="91" y="200" text-anchor="middle" font-size="11" fill="#b45309">더위·모래 적응!</text>

          <rect x="172" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="243" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">🌊 물속·강</text>
          <text x="243" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">물고기 · 오리</text>
          <text x="243" y="134" text-anchor="middle" font-size="11.5" fill="#475569">지느러미 · 아가미</text>
          <text x="243" y="156" text-anchor="middle" font-size="11.5" fill="#475569">발가락 물갈퀴</text>
          <text x="243" y="200" text-anchor="middle" font-size="11" fill="#0284c7">→ 수영 오리발!</text>

          <rect x="324" y="46" width="142" height="184" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="395" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#6d28d9">☁️ 하늘</text>
          <text x="395" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">독수리 · 잠자리</text>
          <text x="395" y="134" text-anchor="middle" font-size="11.5" fill="#475569">가벼운 깃털</text>
          <text x="395" y="156" text-anchor="middle" font-size="11.5" fill="#475569">넓은 날개</text>
          <text x="395" y="200" text-anchor="middle" font-size="11" fill="#6d28d9">→ 비행기 날개!</text>

          <rect x="476" y="46" width="144" height="184" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="548" y="74" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">🌳 땅·숲</text>
          <text x="548" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">치타 · 두더지</text>
          <text x="548" y="134" text-anchor="middle" font-size="11.5" fill="#475569">튼튼한 다리</text>
          <text x="548" y="156" text-anchor="middle" font-size="11.5" fill="#475569">땅 파는 앞발</text>
          <text x="548" y="200" text-anchor="middle" font-size="11" fill="#15803d">→ 보호색 위장!</text>
        </svg>`;

    case "csci2-lesson-2":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="강물 상류 침식에서 하류 퇴적과 화단 흙 vs 운동장 흙">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#fffbeb"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#92400e">🏞️ 흐르는 물의 작용 (상류 침식 → 운반 → 하류 퇴적)</text>
          <path d="M24 148 L170 84 L380 128 L616 144 L616 164 L24 164 Z" fill="#d97706" opacity="0.25"/>
          <path d="M60 92 Q250 132 580 144" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
          <rect x="30" y="46" width="176" height="58" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
          <text x="118" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">1. 강 상류 (침식)</text>
          <text x="118" y="90" text-anchor="middle" font-size="11" fill="#334155">경사 급함 · 크고 뾰족한 돌</text>

          <rect x="232" y="46" width="176" height="58" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
          <text x="320" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">2. 강 중류 (운반)</text>
          <text x="320" y="90" text-anchor="middle" font-size="11" fill="#334155">돌과 모래가 굴러 둥글어짐</text>

          <rect x="434" y="46" width="176" height="58" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="522" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">3. 강 하류 (퇴적)</text>
          <text x="522" y="90" text-anchor="middle" font-size="11" fill="#334155">완만·폭 넓음 · 고운 모래 쌓임</text>

          <rect x="24" y="176" width="592" height="58" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
          <text x="320" y="200" text-anchor="middle" font-size="12.5" font-weight="700" fill="#78350f">🌱 화단 흙: 색이 어둡고 부식물이 많아 물 잘 머금음 (식물 잘 자람!)</text>
          <text x="320" y="221" text-anchor="middle" font-size="12" fill="#475569">⚽ 운동장 흙: 색이 밝고 모래 알갱이가 커서 물이 빨리 빠져나감</text>
        </svg>`;

    case "csci2-lesson-3":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="고체, 액체, 기체의 모양과 부피 비교">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#ecfeff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#155e75">🎈 물질의 3가지 상태 (고체 · 액체 · 기체)</text>
          <rect x="20" y="48" width="188" height="182" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
          <text x="114" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#1d4ed8">🧱 고체</text>
          <text x="114" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">모양: 안 변함 (일정)</text>
          <text x="114" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">부피: 안 변함 (일정)</text>
          <rect x="38" y="152" width="152" height="58" rx="8" fill="#dbeafe"/>
          <text x="114" y="176" text-anchor="middle" font-size="12" fill="#1e3a8a">나무 · 얼음 · 책상</text>
          <text x="114" y="196" text-anchor="middle" font-size="11.5" fill="#1d4ed8">눈에 보이고 잡을 수 있음</text>

          <rect x="226" y="48" width="188" height="182" rx="14" fill="#ffffff" stroke="#0891b2" stroke-width="2"/>
          <text x="320" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0e7490">💧 액체</text>
          <text x="320" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">모양: 그릇 따라 변함!</text>
          <text x="320" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">부피: 안 변함 (일정)</text>
          <rect x="244" y="152" width="152" height="58" rx="8" fill="#cffafe"/>
          <text x="320" y="176" text-anchor="middle" font-size="12" fill="#155e75">물 · 우유 · 주스</text>
          <text x="320" y="196" text-anchor="middle" font-size="11.5" fill="#0e7490">흐르는 성질이 있어요</text>

          <rect x="432" y="48" width="188" height="182" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="526" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#6d28d9">🎈 기체</text>
          <text x="526" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">모양: 가득 채우며 변함!</text>
          <text x="526" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">부피: 변할 수 있음!</text>
          <rect x="450" y="152" width="152" height="58" rx="8" fill="#f3e8ff"/>
          <text x="526" y="176" text-anchor="middle" font-size="12" fill="#5b21b6">공기 · 수증기 · 헬륨</text>
          <text x="526" y="196" text-anchor="middle" font-size="11.5" fill="#6d28d9">공간 O · 무게도 O!</text>
        </svg>`;

    case "csci2-lesson-4":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 250" role="img" aria-label="소리의 발생(진동), 세기, 높낮이">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#faf5ff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#5b21b6">🥁 소리는 물체의 떨림(진동)! · 세기와 높낮이</text>
          <rect x="20" y="48" width="290" height="118" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="165" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#6d28d9">🔊 소리의 세기 (크다 ↔ 작다)</text>
          <text x="165" y="106" text-anchor="middle" font-size="12.5" fill="#1e293b">• 세게 치면 크게 떨림 → <strong>큰 소리</strong></text>
          <text x="165" y="134" text-anchor="middle" font-size="12.5" fill="#1e293b">• 약하게 치면 작게 떨림 → <strong>작은 소리</strong></text>
          <text x="165" y="156" text-anchor="middle" font-size="11" fill="#64748b">북 위 쌀알이 크게 튀면 큰 소리!</text>

          <rect x="330" y="48" width="290" height="118" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
          <text x="475" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">🎹 소리의 높낮이 (높다 ↔ 낮다)</text>
          <text x="475" y="106" text-anchor="middle" font-size="12.5" fill="#1e293b">• 짧고·가늘고·팽팽 → <strong>높은 소리</strong></text>
          <text x="475" y="134" text-anchor="middle" font-size="12.5" fill="#1e293b">• 길고·두껍고·느슨 → <strong>낮은 소리</strong></text>
          <text x="475" y="156" text-anchor="middle" font-size="11" fill="#64748b">실로폰 짧은 막대 = 높은 음!</text>

          <rect x="20" y="180" width="600" height="54" rx="12" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
          <text x="320" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#4c1d95">📡 소리 전달: 고체(책상·실전화기) · 액체(물) · 기체(공기) 모두 전달! (우주 진공 X)</text>
        </svg>`;

    case "csci2-lesson-5":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 245" role="img" aria-label="소리의 반사(메아리)와 흡수(방음)">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#fdf2f8"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#9d174d">🏔️ 소리의 반사 vs 🧽 소리의 흡수 (소음 줄이기)</text>
          <rect x="24" y="48" width="282" height="176" rx="14" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
          <text x="165" y="78" text-anchor="middle" font-size="14.5" font-weight="700" fill="#be185d">↩️ 소리의 반사</text>
          <text x="165" y="108" text-anchor="middle" font-size="12.5" fill="#1e293b">딱딱하고 매끄러운 면에</text>
          <text x="165" y="132" text-anchor="middle" font-size="12.5" fill="#1e293b">부딪혀 되돌아오는 성질</text>
          <rect x="44" y="150" width="242" height="56" rx="10" fill="#fce7f3"/>
          <text x="165" y="174" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9d174d">예) 산속 메아리 · 강당 울림</text>
          <text x="165" y="194" text-anchor="middle" font-size="11.5" fill="#831843">유리·콘크리트 벽은 반사 잘됨!</text>

          <rect x="334" y="48" width="282" height="176" rx="14" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="475" y="78" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0369a1">🧽 소리의 흡수</text>
          <text x="475" y="108" text-anchor="middle" font-size="12.5" fill="#1e293b">부드럽고 구멍이 많은 면에</text>
          <text x="475" y="132" text-anchor="middle" font-size="12.5" fill="#1e293b">스며들어 소리가 줄어드는 성질</text>
          <rect x="354" y="150" width="242" height="56" rx="10" fill="#e0f2fe"/>
          <text x="475" y="174" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0c4a6e">예) 스펀지 · 커튼 · 카펫 · 방음재</text>
          <text x="475" y="194" text-anchor="middle" font-size="11.5" fill="#0369a1">층간소음 매트 · 도로 방음벽!</text>
        </svg>`;

    case "csci2-lesson-6":
      return `
        <svg class="social-diagram-svg" viewBox="0 0 640 245" role="img" aria-label="2학기 3학년 과학 심화 4대 원리">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#f0f9ff"/>
          <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#0c4a6e">🔬 2학기 3학년 과학 심화 총정리</text>
          <rect x="20" y="46" width="290" height="86" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
          <text x="165" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">💡 생체 모방 발명품</text>
          <text x="165" y="96" text-anchor="middle" font-size="11.5" fill="#334155">도꼬마리→벨크로(찍찍이)</text>
          <text x="165" y="114" text-anchor="middle" font-size="11.5" fill="#334155">오리 물갈퀴→수영 오리발</text>

          <rect x="330" y="46" width="290" height="86" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <text x="475" y="72" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e">🏖️ 파도의 침식과 퇴적</text>
          <text x="475" y="96" text-anchor="middle" font-size="11.5" fill="#334155">파도가 바위 깎음 → 해식 동굴</text>
          <text x="475" y="114" text-anchor="middle" font-size="11.5" fill="#334155">모래가 쌓임 → 넓은 모래사장</text>

          <rect x="20" y="144" width="290" height="86" rx="12" fill="#ffffff" stroke="#0891b2" stroke-width="2"/>
          <text x="165" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0e7490">💉 공기 vs 물 주사기</text>
          <text x="165" y="194" text-anchor="middle" font-size="11.5" fill="#334155">공기(기체): 누르면 부피 줄어듦(압축)</text>
          <text x="165" y="212" text-anchor="middle" font-size="11.5" fill="#334155">물(액체): 눌러도 부피 안 줄어듦</text>

          <rect x="330" y="144" width="290" height="86" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
          <text x="475" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#6d28d9">☎️ 실전화기 & 진공</text>
          <text x="475" y="194" text-anchor="middle" font-size="11.5" fill="#334155">실이 팽팽해야 떨림이 잘 전달!</text>
          <text x="475" y="212" text-anchor="middle" font-size="11.5" fill="#334155">공기 없는 진공에서는 소리 전달 X</text>
        </svg>`;

    default:
      return "";
  }
}

export const CHANA_SCIENCE_STUDY_PACKS = {
  "csci1-lesson-1": {
    diagramCaption: "물체(물건)와 물질(재료)의 차이 및 금속·나무·플라스틱·고무·유리의 성질",
    notes: [
      { title: "물체와 물질의 차이", text: "연필·컵처럼 모양이 있고 공간을 차지하는 것을 [[물체]], 나무·유리처럼 물체를 만드는 재료를 [[물질]]이라고 해요." },
      { title: "금속과 나무", text: "[[금속]]은 단단하고 광택이 나며 물에 가라앉고, [[나무]]는 가볍고 물에 잘 뜨며 따뜻한 느낌이 나요." },
      { title: "플라스틱과 고무", text: "[[플라스틱]]은 가볍고 잘 깨지지 않아 여러 모양으로 만들기 쉽고, [[고무]]는 탄력이 있어 잘 휘고 미끄러지지 않아요." },
      { title: "유리의 성질", text: "[[유리]]는 투명해서 속이 잘 보이지만 충격을 받으면 [[깨지기 쉬워]] 조심해야 해요." }
    ],
    sortActivity: {
      title: "개념 분류 · 물체 vs 물질 구분하기",
      instruction: "각 단어가 '물체(물건)'인지 '물질(재료)'인지 바구니에 넣어 보세요.",
      bins: [
        { id: "obj", label: "✏️ 물체 (물건)" },
        { id: "mat", label: "🪵 물질 (재료)" }
      ],
      cards: [
        { id: "cc1-1", text: "연필 · 가위 · 물병 · 축구공", bin: "obj", hint: "모양이 있고 쓰임새가 있는 물건은 '물체'예요." },
        { id: "cc1-2", text: "나무 · 금속 · 플라스틱 · 고무 · 유리", bin: "mat", hint: "물건을 만드는 바탕 재료는 '물질'이에요." },
        { id: "cc1-3", text: "유리컵 · 금속 냄비 · 나무 책상", bin: "obj", hint: "만들어진 완성 물건은 '물체'예요." },
        { id: "cc1-4", text: "철 · 구리 · 종이 · 섬유(천)", bin: "mat", hint: "물체를 이루는 재료이므로 '물질'이에요." }
      ]
    },
    oxQuestions: [
      { statement: "연필은 물체이고, 연필을 만드는 나무와 흑연은 물질이다.", answer: "O", explain: "맞아요! 물건 = 물체, 물건을 만드는 재료 = 물질!" },
      { statement: "금속으로 만든 쇠구슬은 나무 도막보다 가벼워서 물에 둥둥 잘 뜬다.", answer: "X", explain: "금속은 물에 가라앉고, 나무와 플라스틱은 대체로 물에 잘 떠요!" },
      { statement: "고무는 잘 구부러지고 미끄러지지 않아 장화나 운동화 바닥에 많이 쓰인다.", answer: "O", explain: "맞아요! 방수와 미끄럼 방지 성질이 뛰어나요." },
      { statement: "유리는 투명하지만 바닥에 떨어뜨리면 쉽게 깨질 수 있다.", answer: "O", explain: "맞아요! 그래서 아기 젖병이나 물병은 잘 안 깨지는 플라스틱으로 만들기도 해요." },
      { statement: "한 가지 물체는 반드시 한 가지 물질로만 만들어야 한다.", answer: "X", explain: "가위(금속 날 + 플라스틱 손잡이)나 연필처럼 여러 물질의 좋은 성질을 섞어 만들어요!" },
      { statement: "플라스틱은 가볍고 다양한 색과 모양으로 만들기 쉬운 성질이 있다.", answer: "O", explain: "맞아요! 장난감, 학용품, 생활용품에 널리 쓰여요." }
    ],
    sourceQuestions: [
      { sourceTag: "🧪 물질 비교 실험표", sourceBox: "[물질 A] 단단하고 반짝이며 물에 가라앉음\n[물질 B] 잘 휘어지고 미끄러지지 않음\n[물질 C] 투명해서 반대편이 훤히 보이나 떨어뜨리면 깨짐", question: "물질 A, B, C를 바르게 짝지은 것은?", options: ["A: 금속 / B: 고무 / C: 유리", "A: 나무 / B: 유리 / C: 금속", "A: 고무 / B: 플라스틱 / C: 나무", "A: 유리 / B: 금속 / C: 고무"], answer: "A: 금속 / B: 고무 / C: 유리", explain: "광택·단단=금속, 휘어짐·미끄럼방지=고무, 투명·깨짐=유리!" },
      { sourceTag: "✂️ 가위 관찰", sourceBox: "가위의 종이를 자르는 날 부분은 금속으로, 손가락을 넣는 손잡이 부분은 플라스틱으로 만들었습니다.", question: "날 부분을 금속으로 만든 가장 큰 까닭은?", options: ["단단하고 날카롭게 만들어 종이를 잘 자를 수 있어서", "투명하게 속을 보려고", "물에 띄워 놓으려고", "쉽게 구부러지게 하려고"], answer: "단단하고 날카롭게 만들어 종이를 잘 자를 수 있어서", explain: "금속은 단단해 자르는 도구 날에 알맞고, 손잡이는 가벼운 플라스틱이 편해요." },
      { sourceTag: "🌧️ 장화 만들기", sourceBox: "비 오는 날 웅덩이를 걸어도 물이 들어오지 않고 미끄러지지 않는 장화를 만들려고 합니다.", question: "장화를 만들기에 가장 알맞은 물질은?", options: ["고무", "종이", "유리", "철"], answer: "고무", explain: "고무는 물이 스며들지 않고(방수) 말랑하며 잘 미끄러지지 않아요." },
      { sourceTag: "🥛 컵 선택하기", sourceBox: "등산이나 소풍을 갈 때 가볍고 떨어뜨려도 깨지지 않는 물컵을 챙기려고 합니다.", question: "가장 알맞은 물질로 만든 컵은?", options: ["플라스틱 컵", "유리 컵", "종이 상자", "돌 컵"], answer: "플라스틱 컵", explain: "플라스틱은 가볍고 잘 깨지지 않아 야외 활동에 편리해요." },
      { sourceTag: "🔍 물에 뜨기 실험", sourceBox: "물통에 나무 막대, 철 못, 플라스틱 숟가락을 넣었더니 두 가지는 물에 뜨고 한 가지는 바닥에 가라앉았습니다.", question: "바닥에 가라앉은 물체와 재료는?", options: ["철 못 (금속)", "나무 막대 (나무)", "플라스틱 숟가락 (플라스틱)", "모두 물에 뜬다."], answer: "철 못 (금속)", explain: "철 같은 금속은 물에 가라앉고, 나무와 플라스틱은 대체로 물에 떠요." }
    ]
  },

  "csci1-lesson-2": {
    diagramCaption: "배추흰나비 완전탈바꿈(알→애벌레→번데기→어른벌레) vs 불완전탈바꿈(메뚜기) vs 포유류",
    notes: [
      { title: "동물의 한살이", text: "동물이 태어나 자라고 자손을 남기는 전 과정을 [[한살이]]라고 해요." },
      { title: "배추흰나비의 완전탈바꿈", text: "배추흰나비는 [[알]] → [[애벌레]] → [[번데기]] → [[어른벌레]] 4단계를 모두 거치는 [[완전탈바꿈]]을 해요." },
      { title: "불완전탈바꿈 곤충", text: "메뚜기와 잠자리는 [[번데기]] 단계 없이 알 → 애벌레 → 어른벌레로 자라는 [[불완전탈바꿈]]을 해요." },
      { title: "알 vs 새끼를 낳는 동물", text: "닭·개구리·물고기는 알을 낳고, 개·고양이 같은 [[포유류]]는 [[새끼]]를 낳아 어미 젖을 먹여 키워요." }
    ],
    sortActivity: {
      title: "개념 분류 · 완전탈바꿈 vs 불완전탈바꿈 vs 새끼 낳는 동물",
      instruction: "동물의 한살이 특징에 맞게 알맞은 바구니에 분류해 보세요.",
      bins: [
        { id: "comp", label: "🦋 완전탈바꿈 (번데기 O)" },
        { id: "incomp", label: "🦗 불완전탈바꿈 (번데기 X)" },
        { id: "mammal", label: "🐶 새끼 낳는 포유류" }
      ],
      cards: [
        { id: "cc2-1", text: "배추흰나비 · 장수풍뎅이 · 무당벌레", bin: "comp", hint: "번데기 단계를 거쳐 어른벌레가 되는 완전탈바꿈이에요." },
        { id: "cc2-2", text: "메뚜기 · 잠자리 · 사마귀", bin: "incomp", hint: "번데기 단계 없이 허물을 벗어 어른벌레가 돼요." },
        { id: "cc2-3", text: "강아지 · 고양이 · 토끼 · 고래", bin: "mammal", hint: "새끼를 낳고 젖을 먹여 키우는 포유류예요." },
        { id: "cc2-4", text: "꿀벌 · 모기 · 사슴벌레", bin: "comp", hint: "모두 번데기 시기를 거치는 완전탈바꿈 곤충이에요." }
      ]
    },
    oxQuestions: [
      { statement: "배추흰나비 애벌레는 자라면서 여러 번 허물을 벗는다.", answer: "O", explain: "맞아요! 애벌레는 4번 정도 허물을 벗으며 몸집이 크게 자라요." },
      { statement: "배추흰나비 번데기는 배춧잎을 아주 많이 갉아 먹으며 기어 다닌다.", answer: "X", explain: "먹이를 많이 먹는 것은 '애벌레'! 번데기는 먹지도 움직이지도 않고 몸속에서 나비로 변신해요." },
      { statement: "메뚜기와 잠자리는 번데기 단계가 없는 불완전탈바꿈을 한다.", answer: "O", explain: "맞아요! 알 → 애벌레 → 어른벌레 3단계로 자라요." },
      { statement: "닭과 개구리는 새끼를 낳아 어미 젖을 먹여 키운다.", answer: "X", explain: "닭(조류)과 개구리(양서류)는 '알'을 낳아요! 젖을 먹여 키우는 건 개·고양이 같은 포유류예요." },
      { statement: "배추흰나비 어른벌레가 되면 머리·가슴·배 3부분과 다리 6개, 날개 4장이 뚜렷해진다.", answer: "O", explain: "맞아요! 곤충의 기본 몸 구조인 머리·가슴·배와 다리 6개를 가져요." },
      { statement: "고래는 물속에 살므로 물고기처럼 알을 낳아 번식한다.", answer: "X", explain: "고래는 물속에 살지만 '새끼를 낳아 젖을 먹이는' 포유류예요!" }
    ],
    sourceQuestions: [
      { sourceTag: "🦋 관찰 일기", sourceBox: "5월 2일: 노란 옥수수 모양의 작은 알 발견\n5월 10일: 초록색으로 자라며 배춧잎을 계속 먹음\n5월 20일: 잎 뒷면에 붙어 먹지 않고 꼼짝도 안 함\n5월 28일: 껍질을 찢고 하얀 날개를 펼침!", question: "5월 20일에 관찰한 배추흰나비의 단계는?", options: ["번데기", "알", "애벌레", "어른벌레"], answer: "번데기", explain: "먹지도 움직이지도 않고 어른벌레로 변신하는 단계가 '번데기'예요." },
      { sourceTag: "🦗 곤충 비교표", sourceBox: "[곤충 A] 알 → 애벌레 → 번데기 → 어른벌레\n[곤충 B] 알 → 애벌레 → 어른벌레", question: "곤충 A와 곤충 B의 예로 바르게 짝지은 것은?", options: ["A: 배추흰나비 / B: 메뚜기", "A: 잠자리 / B: 장수풍뎅이", "A: 사마귀 / B: 꿀벌", "A: 메뚜기 / B: 나비"], answer: "A: 배추흰나비 / B: 메뚜기", explain: "번데기 있음(완전탈바꿈)=나비·장수풍뎅이, 번데기 없음(불완전탈바꿈)=메뚜기·잠자리!" },
      { sourceTag: "🐶 동물 번식 비교", sourceBox: "갓 태어난 강아지는 눈도 못 뜨지만 어미와 생김새가 비슷하고, 어미 젖을 먹으며 자랍니다.", question: "강아지처럼 새끼를 낳아 젖을 먹여 키우는 동물은?", options: ["고양이 · 토끼 · 고래", "닭 · 오리 · 참새", "개구리 · 도롱뇽", "배추흰나비 · 송사리"], answer: "고양이 · 토끼 · 고래", explain: "포유류는 새끼를 낳고 젖을 먹여 키워요." },
      { sourceTag: "🐛 사육 상자 관리", sourceBox: "교실에서 배추흰나비 애벌레를 기르고 있습니다.", question: "애벌레를 건강하게 기르기 위한 올바른 방법은?", options: ["신선한 배춧잎이나 케일 잎을 넣어 주고, 뚜껑에 숨구멍이 있는 방충망을 덮는다.", "물을 가득 채워 수영하게 한다.", "배춧잎 대신 과자와 사탕을 준다.", "뚜껑을 완전히 밀봉해 공기가 안 통하게 한다."], answer: "신선한 배춧잎이나 케일 잎을 넣어 주고, 뚜껑에 숨구멍이 있는 방충망을 덮는다.", explain: "애벌레 먹이(배춧잎·케일)와 통풍, 배설물 청소가 중요해요." },
      { sourceTag: "🐸 개구리 한살이", sourceBox: "물속 알에서 깨어난 올챙이는 꼬리가 있고 아가미로 숨 쉬다가, 뒷다리→앞다리가 나오고 꼬리가 줄어들며 개구리가 됩니다.", question: "개구리 한살이의 특징으로 알맞은 것은?", options: ["어릴 때(올챙이)와 어른(개구리)의 생김새와 사는 곳이 크게 변한다.", "태어날 때부터 어미와 똑같이 생겼다.", "번데기 단계를 거친다.", "어미 젖을 먹고 자란다."], answer: "어릴 때(올챙이)와 어른(개구리)의 생김새와 사는 곳이 크게 변한다.", explain: "양서류인 개구리는 물속 올챙이에서 땅·물을 오가는 개구리로 크게 변해요." }
    ]
  },

  "csci1-lesson-3": {
    diagramCaption: "자석에 붙는 물질(철), 양쪽 끝(N극·S극), 같은 극 척력·다른 극 인력, 나침반 원리",
    notes: [
      { title: "자석에 붙는 물체", text: "자석에는 주로 [[철]]로 만든 물체(클립·철못·가위 날)가 잘 붙고, 알루미늄·구리·나무·유리·플라스틱은 붙지 않아요." },
      { title: "자석의 극", text: "자석에서 철 물체가 가장 많이 붙는 양쪽 끝부분을 [[자석의 극]]([[N극]], [[S극]])이라고 해요." },
      { title: "인력과 척력", text: "자석의 다른 극(N-S)끼리는 서로 끌어당기고([[인력]]), 같은 극(N-N, S-S)끼리는 서로 밀어내요([[척력]])." },
      { title: "나침반의 원리", text: "자석이 항상 남북 방향을 가리키는 성질을 이용해 방향을 찾는 도구가 [[나침반]]이에요." }
    ],
    sortActivity: {
      title: "개념 분류 · 자석에 붙는 물체 vs 안 붙는 물체",
      instruction: "자석을 가까이 댔을 때 붙는지 안 붙는지 분류해 보세요.",
      bins: [
        { id: "stick", label: "🧲 자석에 붙어요 (철)" },
        { id: "no_stick", label: "🚫 자석에 안 붙어요" }
      ],
      cards: [
        { id: "cc3-1", text: "철 클립 · 철 못 · 강철 가위 날", bin: "stick", hint: "철로 만든 물체는 자석에 착 붙어요!" },
        { id: "cc3-2", text: "알루미늄 음료수 캔 · 구리 전선", bin: "no_stick", hint: "함정 주의! 금속이지만 철이 아닌 알루미늄·구리는 자석에 안 붙어요!" },
        { id: "cc3-3", text: "고무 지우개 · 나무 연필 · 플라스틱 자", bin: "no_stick", hint: "고무·나무·플라스틱은 자석에 붙지 않아요." },
        { id: "cc3-4", text: "철제 필통 · 스테이플러 심 · 철 캔", bin: "stick", hint: "철이 들어 있어 자석에 잘 붙어요!" }
      ]
    },
    oxQuestions: [
      { statement: "금속으로 만든 물체는 알루미늄 캔이나 구리 동전까지 모두 자석에 달라붙는다.", answer: "X", explain: "자주 나오는 함정! 자석에는 주로 '철'로 만든 물체만 붙고 알루미늄·구리·금은 붙지 않아요!" },
      { statement: "막대자석의 가운데 부분보다 양쪽 끝부분(극)에 클립이 훨씬 많이 붙는다.", answer: "O", explain: "맞아요! 자석의 양쪽 끝(N극·S극)이 자석의 힘이 가장 세요." },
      { statement: "막대자석의 N극과 N극을 가까이 대면 서로 강하게 끌어당겨 붙는다.", answer: "X", explain: "같은 극(N-N, S-S)끼리는 서로 '밀어내요(척력)'! 끌어당기는 건 다른 극(N-S)이에요." },
      { statement: "자석과 철 클립 사이에 얇은 종이나 플라스틱 판을 끼워도 자석의 힘은 작용한다.", answer: "O", explain: "맞아요! 종이·유리·물·플라스틱을 통과해서도 철을 끌어당겨요." },
      { statement: "나침반의 빨간 바늘(N극)에 막대자석의 N극을 가까이 대면 빨간 바늘이 밀려난다.", answer: "O", explain: "맞아요! 나침반 바늘도 자석이므로 같은 극끼리 밀어내고 다른 극끼리 끌어당겨요." },
      { statement: "자석을 물에 띄운 접시에 올려놓으면 항상 동쪽과 서쪽을 가리킨다.", answer: "X", explain: "자유롭게 움직이는 자석은 항상 '북쪽(N)과 남쪽(S)'을 가리켜요!" }
    ],
    sourceQuestions: [
      { sourceTag: "🧲 막대자석 실험", sourceBox: "막대자석 1개를 클립 더미에 넣었다가 꺼냈더니 왼쪽 끝과 오른쪽 끝에는 클립이 주렁주렁 많이 붙고, 정가운데에는 거의 붙지 않았습니다.", question: "이 실험으로 알 수 있는 사실은?", options: ["자석의 양쪽 끝부분(극)이 철을 끌어당기는 힘이 가장 세다.", "자석의 가운데가 가장 힘이 세다.", "클립은 자석에 붙지 않는다.", "자석에는 극이 1개뿐이다."], answer: "자석의 양쪽 끝부분(극)이 철을 끌어당기는 힘이 가장 세다.", explain: "자석의 힘이 가장 센 양쪽 끝을 '자석의 극(N극·S극)'이라고 해요." },
      { sourceTag: "↔️ 자석 두 개 가까이 대기", sourceBox: "극 표시가 지워진 자석 A의 끝을 막대자석의 N극에 가까이 댔더니 서로 밀려나며 멀어졌습니다.", question: "자석 A의 그 끝부분은 무슨 극인가요?", options: ["N극 (같은 극끼리 밀어냄)", "S극 (다른 극끼리 밀어냄)", "극이 없는 나무", "철 못"], answer: "N극 (같은 극끼리 밀어냄)", explain: "N극을 밀어냈으므로 같은 극인 'N극'이에요!" },
      { sourceTag: "🧭 나침반 실험", sourceBox: "나침반 옆에 막대자석의 S극을 가까이 댔더니 나침반의 빨간 바늘(N극)이 막대자석 쪽으로 돌아갔습니다.", question: "빨간 바늘(N극)이 S극 쪽으로 끌려온 원리는?", options: ["자석의 다른 극끼리 서로 끌어당기는 힘(인력)", "같은 극끼리 밀어내는 힘", "바람이 불어서", "나침반이 고장 나서"], answer: "자석의 다른 극끼리 서로 끌어당기는 힘(인력)", explain: "나침반 바늘도 자석이어서 다른 극(N-S)끼리 끌어당겨요." },
      { sourceTag: "📎 자석 낚시 놀이", sourceBox: "어항 속에 철 클립, 플라스틱 단추, 지우개, 알루미늄 호일 공을 넣고 자석 낚싯대로 낚아 올렸습니다.", question: "자석 낚싯대에 낚여 올라오는 물체는?", options: ["철 클립", "플라스틱 단추", "지우개", "알루미늄 호일 공"], answer: "철 클립", explain: "네 가지 중 철로 만들어진 '철 클립'만 자석에 붙어 올라와요." },
      { sourceTag: "🚝 생활 속 활용", sourceBox: "열차 바닥과 선로에 자석의 같은 극을 마주 보게 해 열차를 공중에 살짝 띄워 마찰 없이 빠르게 달립니다.", question: "이 열차에 이용된 자석의 성질은?", options: ["같은 극끼리 서로 밀어내는 힘(척력)", "다른 극끼리 당기는 힘", "철이 녹는 성질", "물이 어는 성질"], answer: "같은 극끼리 서로 밀어내는 힘(척력)", explain: "자기부상 열차는 자석의 밀어내는 힘(척력)으로 열차를 띄워요." }
    ]
  },

  "csci1-lesson-4": {
    diagramCaption: "둥근 푸른 지구(바다 70% > 육지 30%), 공기가 감싼 대기, 생명체 생존 3조건(물·공기·온도)",
    notes: [
      { title: "둥근 지구의 모습", text: "[[지구]]는 공처럼 둥근 모양이며, 항구로 다가오는 배의 돛대 위쪽부터 보이는 현상과 우주 사진으로 둥글다는 것을 알 수 있어요." },
      { title: "바다와 육지의 비율", text: "지구 표면은 육지(약 30%)보다 [[바다]](약 70%)가 2배 이상 훨씬 넓어서 우주에서 보면 푸르게 보여요." },
      { title: "지구를 감싸는 공기", text: "지구 바깥을 둘러싼 [[공기]]층([[대기]]) 덕분에 생물이 숨 쉬고, 비와 구름 같은 날씨 변화가 일어나며, 운석 충돌을 줄여 줘요." },
      { title: "생명체가 사는 3조건", text: "지구에 [[생명체]]가 살 수 있는 까닭은 풍부한 [[물]], 숨 쉴 [[공기]], 그리고 생물이 살기에 알맞은 [[온도]]가 있기 때문이에요." }
    ],
    sortActivity: {
      title: "개념 분류 · 지구의 육지 vs 바다 & 공기 역할",
      instruction: "지구 표면의 모습과 특징을 알맞은 바구니에 분류해 보세요.",
      bins: [
        { id: "land", label: "🏔️ 육지 (약 30%)" },
        { id: "ocean", label: "🌊 바다 (약 70%)" },
        { id: "air", label: "💨 공기 · 대기" }
      ],
      cards: [
        { id: "cc4-1", text: "산·들·사막·숲·빙하가 펼쳐진 땅", bin: "land", hint: "물에 잠기지 않은 땅은 육지예요." },
        { id: "cc4-2", text: "지구 표면의 약 70%를 차지하는 넓은 짠물", bin: "ocean", hint: "지구에서 가장 넓은 면적을 차지하는 바다예요." },
        { id: "cc4-3", text: "생물이 숨 쉬고 구름·비·바람이 생김", bin: "air", hint: "지구를 둘러싼 공기의 소중한 역할이에요." },
        { id: "cc4-4", text: "우주에서 지구가 푸르게 보이는 가장 큰 이유", bin: "ocean", hint: "넓은 바다 덕분에 지구가 푸르게 보여요!" },
        { id: "cc4-5", text: "우주에서 날아오는 작은 운석을 태워 막아 줌", bin: "air", hint: "두꺼운 대기층이 지구를 보호해 줘요." },
        { id: "cc4-6", text: "사람과 육지 동물이 집을 짓고 살아가는 땅", bin: "land", hint: "육지는 지구 표면의 약 30%를 차지해요." }
      ]
    },
    oxQuestions: [
      { statement: "지구 표면은 바다보다 육지가 훨씬 더 넓다.", answer: "X", explain: "반대예요! 지구 표면은 바다가 약 70%, 육지가 약 30%로 바다가 훨씬 넓어요." },
      { statement: "지구는 공처럼 둥근 모양이기 때문에 멀리서 다가오는 배는 돛대 꼭대기부터 먼저 보인다.", answer: "O", explain: "맞아요! 만약 지구가 평평하다면 배 전체가 작아졌다가 커 보이기만 할 거예요." },
      { statement: "지구에 공기가 없어도 비와 눈, 바람 같은 날씨 변화는 지금처럼 일어난다.", answer: "X", explain: "공기(대기)와 수증기가 있어야 구름, 비, 눈, 바람 같은 날씨 변화가 일어나요!" },
      { statement: "지구에 생명체가 살 수 있는 까닭은 물, 공기, 알맞은 온도가 있기 때문이다.", answer: "O", explain: "맞아요! 이 세 가지 조건이 완벽하게 갖추어진 푸른 행성이 지구예요." },
      { statement: "지구는 둥글기 때문에 평면 지도보다 공 모양의 지구본이 실제 모습에 더 가깝다.", answer: "O", explain: "맞아요! 지구본은 바다와 대륙의 크기·위치를 왜곡 없이 잘 보여 줘요." },
      { statement: "지구의 공기는 동물만 필요하고 식물은 공기가 없어도 잘 자란다.", answer: "X", explain: "식물도 숨 쉬고(산소) 광합성(이산화탄소)을 하는 데 공기가 꼭 필요해요!" }
    ],
    sourceQuestions: [
      { sourceTag: "🌍 우주 사진 분석", sourceBox: "인공위성에서 찍은 지구 사진을 보니 대부분이 푸른색이고, 갈색·초록색 땅과 하얀 구름 소용돌이가 보입니다.", question: "지구 사진에서 푸른색 부분이 가장 넓은 까닭은?", options: ["지구 표면의 약 70%가 넓은 바다로 덮여 있기 때문", "지구 전체가 파란 페인트로 칠해져서", "육지가 바다보다 3배 넓어서", "지구에 물이 전혀 없어서"], answer: "지구 표면의 약 70%가 넓은 바다로 덮여 있기 때문", explain: "넓은 바다 덕분에 지구는 '푸른 행성'이라고 불려요." },
      { sourceTag: "⛵ 항구 관찰 실험", sourceBox: "바닷가에서 먼 수평선 너머로 배가 다가오는 것을 관찰했더니, 처음엔 돛대 끝만 보이다가 점점 배 아래쪽까지 보였습니다.", question: "이 현상이 증명하는 지구의 모습은?", options: ["지구는 둥근 공 모양이다.", "지구는 네모난 상자 모양이다.", "지구는 평평한 접시 모양이다.", "바닷물이 점점 사라지고 있다."], answer: "지구는 둥근 공 모양이다.", explain: "지구가 둥글게 휘어져 있어 먼 배는 위쪽부터 먼저 보여요." },
      { sourceTag: "💨 공기의 역할 카드", sourceBox: "① 사람과 동식물이 숨을 쉴 수 있게 한다.\n② 비·구름·바람 같은 날씨를 만든다.\n③ ( ㉠ )", question: "공기의 역할로 ( ㉠ )에 들어가기 가장 알맞은 것은?", options: ["우주에서 날아오는 작은 운석을 막고 온도를 알맞게 유지한다.", "지구를 네모나게 바꾼다.", "바닷물을 모두 얼린다.", "태양 빛을 100% 차단한다."], answer: "우주에서 날아오는 작은 운석을 막고 온도를 알맞게 유지한다.", explain: "지구의 대기층은 지구를 보호하는 소중한 이불 역할을 해요." },
      { sourceTag: "🌱 생명체 조건", sourceBox: "과학자들이 우주에서 생명체가 살 수 있는 행성을 찾을 때 가장 먼저 확인하는 조건입니다.", question: "지구에 생명체가 살 수 있는 핵심 조건 3가지는?", options: ["물 · 공기 · 알맞은 온도", "철 · 유리 · 플라스틱", "운석 · 충돌 구덩이 · 어둠", "고무 · 자석 · 소음"], answer: "물 · 공기 · 알맞은 온도", explain: "액체 상태의 물, 숨 쉴 공기, 알맞은 온도가 생명 유지의 핵심이에요." },
      { sourceTag: "🌐 지구본 관찰", sourceBox: "지구본을 빙글빙글 돌리며 손가락으로 아무 곳이나 10번 짚었더니 7번은 바다, 3번은 육지가 나왔습니다.", question: "이 활동으로 알 수 있는 사실은?", options: ["지구에는 육지보다 바다가 훨씬 넓게 분포한다.", "지구에는 육지가 바다보다 많다.", "지구에는 바다가 전혀 없다.", "육지와 바다의 넓이가 똑같다."], answer: "지구에는 육지보다 바다가 훨씬 넓게 분포한다.", explain: "약 7:3 비율로 바다가 육지보다 2배 이상 넓어요." }
    ]
  },

  "csci1-lesson-5": {
    diagramCaption: "지구 지름의 1/4 크기인 달 · 수많은 충돌 구덩이 · 물 없는 '달의 바다' · 물/공기/생명체 없음",
    notes: [
      { title: "달의 모양과 크기", text: "[[달]]은 지구처럼 둥근 모양이지만 크기는 지구 지름의 약 [[4분의 1]]로 훨씬 작아요." },
      { title: "충돌 구덩이와 달의 바다", text: "달 표면에는 운석이 부딪혀 파인 [[충돌 구덩이]]가 아주 많고, 어둡고 평평한 곳을 [[달의 바다]]라고 부르지만 실제 물은 없어요." },
      { title: "물과 공기가 없는 달", text: "달에는 [[물]]과 [[공기]]가 없어서 생명체가 살 수 없고, 비·바람·구름 같은 날씨 변화도 전혀 일어나지 않아요." },
      { title: "스스로 빛내지 않는 달", text: "달은 스스로 빛을 내지 못하고 [[태양 빛]]을 [[반사]]하여 우리 눈에 밝게 보여요." }
    ],
    sortActivity: {
      title: "개념 분류 · 지구의 특징 vs 달의 특징",
      instruction: "각 특징 카드를 '지구'와 '달' 바구니에 알맞게 넣어 보세요.",
      bins: [
        { id: "earth", label: "🌍 지구" },
        { id: "moon", label: "🌕 달" }
      ],
      cards: [
        { id: "cc5-1", text: "물과 공기가 있어 다양한 생명체가 산다", bin: "earth", hint: "생명체가 사는 곳은 지구예요." },
        { id: "cc5-2", text: "물과 공기가 없고 운석 충돌 구덩이가 아주 많다", bin: "moon", hint: "공기가 없어 구덩이가 그대로 남는 달이에요." },
        { id: "cc5-3", text: "구름·비·바람 같은 날씨 변화가 일어난다", bin: "earth", hint: "대기와 물이 있는 지구의 특징이에요." },
        { id: "cc5-4", text: "낮에도 하늘이 까맣게 보이고 우주인의 발자국이 안 지워진다", bin: "moon", hint: "공기와 바람이 없는 달의 특징이에요." },
        { id: "cc5-5", text: "지름이 달의 약 4배로 훨씬 크다", bin: "earth", hint: "지구가 달보다 지름이 약 4배 커요." },
        { id: "cc5-6", text: "'달의 바다'라 불리는 어둡고 평평한 땅이 있다", bin: "moon", hint: "물 없는 어두운 평지 = 달의 바다!" }
      ]
    },
    oxQuestions: [
      { statement: "달의 바다에는 지구의 바다처럼 수많은 물고기와 바닷물이 가득 차 있다.", answer: "X", explain: "가장 유명한 함정! '달의 바다'는 어둡고 평평해서 붙은 이름일 뿐 실제 물은 한 방울도 없어요!" },
      { statement: "달은 지구보다 작으며 지름이 지구의 약 4분의 1 정도이다.", answer: "O", explain: "맞아요! 지구가 훨씬 크고 달은 지구 주위를 도는 위성이에요." },
      { statement: "달에 공기와 바람이 없기 때문에 우주인이 남긴 발자국은 오랫동안 지워지지 않는다.", answer: "O", explain: "맞아요! 비도 오지 않고 바람도 불지 않아 발자국이 그대로 남아요." },
      { statement: "달은 태양처럼 스스로 뜨겁게 빛과 열을 만들어 내는 별이다.", answer: "X", explain: "달은 스스로 빛을 내지 못하고 '태양 빛을 반사'해서 밝게 보이는 지구의 위성이에요!" },
      { statement: "달 표면에 크고 작은 충돌 구덩이가 많은 까닭은 운석이 자주 부딪히고 공기와 물이 없어 깎이지 않기 때문이다.", answer: "O", explain: "맞아요! 지구처럼 대기에서 타 없어지거나 비바람에 지워지지 않아요." },
      { statement: "달에서도 지구처럼 낮에는 하늘이 파랗게 보이고 하얀 구름이 떠다닌다.", answer: "X", explain: "달에는 공기가 없어 낮에도 하늘이 까맣고 구름도 전혀 없어요!" }
    ],
    sourceQuestions: [
      { sourceTag: "🔭 망원경 관찰 사진", sourceBox: "보름달을 망원경으로 자세히 보니 밝은 곳에는 크고 작은 둥근 구덩이가 빽빽하고, 어둡고 평평해 보이는 넓은 지역도 보입니다.", question: "어둡고 평평해 보이는 지역을 부르는 이름과 실제 모습은?", options: ["달의 바다 · 실제 물은 없는 어두운 평지", "달의 바다 · 짠물이 가득한 바다", "충돌 구덩이 · 빙하가 녹은 호수", "대기층 · 구름이 모인 곳"], answer: "달의 바다 · 실제 물은 없는 어두운 평지", explain: "이름만 바다일 뿐 실제로는 물이 전혀 없는 어두운 평지예요." },
      { sourceTag: "☄️ 밀가루 구덩이 실험", sourceBox: "쟁반에 밀가루를 평평하게 담고 위에서 크기가 다른 쇠구슬을 떨어뜨렸더니 움푹 파인 둥근 구덩이가 생겼습니다.", question: "이 실험에서 쇠구슬과 둥근 구덩이는 달의 무엇을 비유한 것인가요?", options: ["쇠구슬: 운석 / 둥근 구덩이: 충돌 구덩이", "쇠구슬: 구름 / 둥근 구덩이: 바다", "쇠구슬: 태양 / 둥근 구덩이: 나무", "쇠구슬: 물방울 / 둥근 구덩이: 강"], answer: "쇠구슬: 운석 / 둥근 구덩이: 충돌 구덩이", explain: "우주에서 날아온 운석이 달 표면에 부딪혀 충돌 구덩이를 만드는 모형 실험이에요." },
      { sourceTag: "👨‍🚀 달 탐사 일지", sourceBox: "“달에 내렸더니 하늘이 대낮인데도 새까맣고, 바람이 전혀 불지 않아요. 내가 찍은 발자국이 그대로 남아 있어요!”", question: "이러한 현상이 나타나는 가장 큰 까닭은?", options: ["달에는 공기와 물이 없기 때문", "달이 지구보다 커서", "달에 나무가 너무 많아서", "달에서 비가 매일 내려서"], answer: "달에는 공기와 물이 없기 때문", explain: "공기와 물이 없어 하늘이 까맣고 바람·비도 없어요." },
      { sourceTag: "⚽ 크기 비교 모형", sourceBox: "지구를 지름 20cm 크기의 축구공으로 나타낸다면, 달 모형으로 가장 알맞은 지름은?", options: ["약 5cm (지구의 1/4 크기)", "약 20cm (지구와 같음)", "약 80cm (지구의 4배)", "약 40cm (지구의 2배)"], answer: "약 5cm (지구의 1/4 크기)", explain: "달의 지름은 지구 지름의 약 1/4이므로 20cm ÷ 4 = 약 5cm예요!" },
      { sourceTag: "🌍 공통점 찾기", sourceBox: "지구와 달을 비교할 때 두 천체의 공통점으로 가장 알맞은 것은?", options: ["둘 다 공처럼 둥근 모양이며 스스로 빛을 내지 않는다.", "둘 다 물과 공기가 풍부하다.", "둘 다 수많은 생명체가 산다.", "둘 다 비와 눈이 자주 내린다."], answer: "둘 다 공처럼 둥근 모양이며 스스로 빛을 내지 않는다.", explain: "둥근 모양이고, 스스로 빛내지 않고 태양 빛을 반사한다는 공통점이 있어요." }
    ]
  },

  "csci1-lesson-6": {
    diagramCaption: "쓰임새별 물질 선택 · 알/새끼 번식 비교 · 생활 속 자석 · 달 탐사 우주복과 무선 통신",
    notes: [
      { title: "쓰임새에 맞는 물질 조합", text: "비 오는 날 장화는 물이 스며들지 않는 [[방수]] 성질의 고무를, 냄비 손잡이는 열이 덜 통하는 나무·플라스틱을 써요." },
      { title: "동물 번식 방법 비교", text: "개구리([[양서류]])·닭([[조류]])·곤충은 알을 낳고, 개·고래 같은 [[포유류]]는 새끼를 낳아 키워요." },
      { title: "생활 속 자석의 쓰임", text: "냉장고 문, [[자석필통]], 나침반, 자기부상 열차처럼 자석의 인력과 척력을 생활 곳곳에 활용해요." },
      { title: "달 탐사와 무선 통신", text: "공기가 없는 달에서는 소리가 전달되지 않으므로 우주복 속 [[무선통신]]기로 대화하며, 달의 [[중력]]은 지구의 1/6이라 높이 뛸 수 있어요." }
    ],
    sortActivity: {
      title: "개념 분류 · 알을 낳는 동물 vs 새끼를 낳는 동물",
      instruction: "동물을 번식 방법에 따라 바르게 분류해 보세요.",
      bins: [
        { id: "egg", label: "🥚 알을 낳는 동물" },
        { id: "baby", label: "🐾 새끼를 낳는 동물" }
      ],
      cards: [
        { id: "cc6-1", text: "배추흰나비 · 장수풍뎅이 · 메뚜기 (곤충)", bin: "egg", hint: "곤충은 알을 낳아 탈바꿈하며 자라요." },
        { id: "cc6-2", text: "강아지 · 고양이 · 소 · 돌고래 (포유류)", bin: "baby", hint: "포유류는 새끼를 낳고 젖을 먹여 키워요." },
        { id: "cc6-3", text: "닭 · 펭귄 · 참새 (조류) · 개구리 (양서류)", bin: "egg", hint: "새와 양서류는 알을 낳아요." },
        { id: "cc6-4", text: "코끼리 · 사자 · 다람쥐 · 박쥐", bin: "baby", hint: "박쥐도 하늘을 날지만 새끼를 낳는 포유류예요!" }
      ]
    },
    oxQuestions: [
      { statement: "달에는 공기가 없기 때문에 우주인들이 헬멧을 벗고 소리치면 멀리까지 아주 잘 들린다.", answer: "X", explain: "달에는 공기가 없어서 숨도 쉴 수 없고 소리도 전달되지 않아요! 우주복의 '무선 통신기'로 대화해요." },
      { statement: "장화나 우산은 물이 스며들지 않는 방수 성질을 가진 물질로 만든다.", answer: "O", explain: "맞아요! 고무나 방수 천, 플라스틱 등을 사용해요." },
      { statement: "냉장고 문이 꼭 닫히는 것과 자석 필통 뚜껑이 잘 닫히는 것은 자석의 끌어당기는 힘을 이용한 것이다.", answer: "O", explain: "맞아요! 생활 속 편리한 물건에 자석이 많이 숨어 있어요." },
      { statement: "박쥐와 고래는 각각 하늘과 바다에 살므로 알을 낳는다.", answer: "X", explain: "박쥐와 고래는 둘 다 '새끼를 낳아 젖을 먹이는' 포유류예요!" },
      { statement: "달의 중력은 지구의 약 6분의 1이라서 달에서는 지구보다 훨씬 가볍게 높이 뛸 수 있다.", answer: "O", explain: "맞아요! 30kg인 어린이는 달에서 약 5kg처럼 가볍게 느껴져요." },
      { statement: "냄비의 바닥과 손잡이를 모두 똑같이 열이 아주 잘 통하는 구리로만 만들면 잡을 때 안전하다.", answer: "X", explain: "손잡이까지 금속이면 너무 뜨거워서 화상을 입어요! 손잡이는 나무나 플라스틱을 쓰는 게 안전해요." }
    ],
    sourceQuestions: [
      { sourceTag: "👨‍🚀 우주복 설계도", sourceBox: "달 탐사 우주인이 입을 우주복에 꼭 넣어야 할 기능을 고르고 있습니다.", question: "달 탐사 우주복에 반드시 필요한 기능이 아닌 것은?", options: ["비 오는 날을 막는 종이 우산", "숨 쉴 수 있는 산소 공급 장치", "극심한 낮·밤 온도 차를 막는 체온 조절 장치", "공기 없이도 대화하는 무선 통신기"], answer: "비 오는 날을 막는 종이 우산", explain: "달에는 물과 공기가 없어 비가 오지 않아요! 산소·체온 조절·무선 통신기가 필수예요." },
      { sourceTag: "🍳 주방 도구 분석", sourceBox: "프라이팬의 음식 닿는 부분은 금속으로, 손으로 잡는 손잡이는 플라스틱으로 만들었습니다.", question: "한 물건에 두 가지 물질을 함께 쓴 까닭은?", options: ["각 부분의 쓰임새에 가장 알맞은 물질의 성질을 활용하기 위해", "금속이 모자라서 아무거나 붙였기 때문", "프라이팬을 물에 띄우기 위해", "투명하게 보이게 하려고"], answer: "각 부분의 쓰임새에 가장 알맞은 물질의 성질을 활용하기 위해", explain: "몸통은 튼튼하고 열전도 좋은 금속, 손잡이는 덜 뜨거운 플라스틱을 써요." },
      { sourceTag: "🧲 자석 장난감 원리", sourceBox: "도넛 모양 자석 2개를 연필에 끼웠더니 위쪽 자석이 아래쪽 자석에 닿지 않고 공중에 붕 떠 있습니다.", question: "위쪽 자석이 공중에 떠 있는 원리는?", options: ["마주 보는 두 자석의 같은 극끼리 서로 밀어내는 힘(척력)", "다른 극끼리 끌어당기는 힘", "연필이 나무라서", "공기가 자석을 위로 밀어서"], answer: "마주 보는 두 자석의 같은 극끼리 서로 밀어내는 힘(척력)", explain: "N-N 또는 S-S 같은 극이 마주 보면 밀어내어 공중에 떠요!" },
      { sourceTag: "🐣 동물 분류표", sourceBox: "[모둠 가] 닭, 개구리, 배추흰나비, 송사리\n[모둠 나] 강아지, 고양이, 고래, 박쥐", question: "모둠 가와 모둠 나를 나눈 분류 기준은?", options: ["알을 낳는가, 새끼를 낳는가", "하늘을 날 수 있는가", "물속에 사는가", "다리가 6개인가"], answer: "알을 낳는가, 새끼를 낳는가", explain: "가 = 알을 낳는 동물, 나 = 새끼를 낳는 포유류예요." },
      { sourceTag: "👣 달 표면 사진", sourceBox: "1969년 아폴로 우주인이 달 표면에 찍은 발자국이 50년이 지난 지금도 거의 그대로 남아 있습니다.", question: "지구와 달리 달에서 발자국이 지워지지 않는 이유는?", options: ["달에는 바람과 비를 일으키는 공기와 물이 없기 때문", "달 표면이 단단한 강철이라서", "우주인이 풀을 발라 놓아서", "달에 매일 눈이 와서"], answer: "달에는 바람과 비를 일으키는 공기와 물이 없기 때문", explain: "비바람이 없는 달에서는 발자국과 충돌 구덩이가 오래도록 그대로 남아요." }
    ]
  },

  // =========================================================================
  // 3학년 2학기 1~6단원
  // =========================================================================
  "csci2-lesson-1": {
    diagramCaption: "사막(낙타)·물(물고기·오리)·하늘(새)·땅(치타·두더지) 서식지 적응과 생체 모방",
    notes: [
      { title: "서식지와 동물의 생김새", text: "동물이 살아가는 자연환경을 [[서식지]]라고 하며, 동물은 사는 곳에 알맞은 몸의 구조와 이동 방법을 가져요." },
      { title: "사막 동물의 적응", text: "모래 사막에 사는 [[낙타]]는 모래에 빠지지 않는 넓은 발바닥과 모래바람을 막는 긴 속눈썹, 지방 혹을 가졌어요." },
      { title: "물속과 하늘 동물", text: "물고기는 [[아가미]]로 숨 쉬고 [[지느러미]]로 헤엄치며, 오리와 개구리는 발가락 사이 [[물갈퀴]]가 있어요. 새는 가벼운 깃털과 [[날개]]로 날아요." },
      { title: "자연에서 배운 생체 모방", text: "오리 물갈퀴를 본뜬 수영 오리발처럼 동물의 특징을 본떠 유용한 물건을 만드는 기술을 [[생체모방]]이라고 해요." }
    ],
    sortActivity: {
      title: "개념 분류 · 서식지별 동물 적응 특징",
      instruction: "각 동물의 특징이 어느 서식지에 적응한 모습인지 분류해 보세요.",
      bins: [
        { id: "desert", label: "🏜️ 사막" },
        { id: "water", label: "🌊 물속 · 강가" },
        { id: "sky", label: "☁️ 하늘" }
      ],
      cards: [
        { id: "cc21-1", text: "낙타의 넓은 발바닥과 긴 속눈썹", bin: "desert", hint: "뜨거운 모래와 모래바람이 부는 사막에 적응했어요." },
        { id: "cc21-2", text: "물고기의 아가미와 지느러미 · 유선형 몸", bin: "water", hint: "물속에서 숨 쉬고 헤엄치는 데 알맞아요." },
        { id: "cc21-3", text: "독수리의 가벼운 깃털과 커다란 날개", bin: "sky", hint: "하늘을 높이 날기에 알맞은 구조예요." },
        { id: "cc21-4", text: "오리와 개구리의 발가락 사이 물갈퀴", bin: "water", hint: "물을 밀어내며 잘 헤엄치도록 도와줘요." },
        { id: "cc21-5", text: "사막여우의 열을 식히는 커다란 귀", bin: "desert", hint: "더운 사막에서 몸의 열을 밖으로 내보내요." },
        { id: "cc21-6", text: "잠자리와 나비의 얇고 튼튼한 두 쌍의 날개", bin: "sky", hint: "공중을 자유롭게 날아다녀요." }
      ]
    },
    oxQuestions: [
      { statement: "물고기는 사람처럼 허파(폐)로만 숨 쉬므로 물속에서 숨을 참아야 한다.", answer: "X", explain: "물고기는 '아가미'를 이용해 물속에 녹아 있는 산소로 호흡해요!" },
      { statement: "오리와 개구리의 발가락 사이에 있는 물갈퀴는 물속에서 헤엄치는 데 도움을 준다.", answer: "O", explain: "맞아요! 이 특징을 본떠 수영용 오리발을 만들었어요." },
      { statement: "낙타의 넓은 발바닥은 뜨거운 사막 모래에 발이 푹 빠지지 않도록 도와준다.", answer: "O", explain: "맞아요! 긴 속눈썹과 콧구멍을 닫는 능력도 모래바람을 막아 줘요." },
      { statement: "청개구리나 나뭇잎벌레처럼 주변 환경과 비슷한 몸 색깔을 '보호색'이라고 한다.", answer: "O", explain: "맞아요! 천적의 눈을 피해 자신을 지키는 지혜예요." },
      { statement: "사막여우는 추운 북극여우보다 귀가 훨씬 작아서 체온을 지킨다.", answer: "X", explain: "반대예요! 더운 곳에 사는 사막여우가 열을 식히기 위해 귀가 크고, 추운 북극여우가 귀가 작아요!" },
      { statement: "동물의 특징을 본떠 생활용품을 발명하는 것을 생체 모방이라고 한다.", answer: "O", explain: "맞아요! 오리발, 벨크로(찍찍이), 흡착 장갑 등이 대표적이에요." }
    ],
    sourceQuestions: [
      { sourceTag: "🐪 동물 관찰 카드", sourceBox: "① 발바닥이 넓어 모래에 잘 빠지지 않는다.\n② 속눈썹이 길고 두 겹이라 모래바람을 막는다.\n③ 등에 지방이 저장된 혹이 있다.", question: "이 동물이 주로 살아가는 서식지는 어디인가요?", options: ["사막", "깊은 바닷속", "얼음 남극", "높은 하늘"], answer: "사막", explain: "건조하고 모래가 많은 사막 환경에 완벽하게 적응한 낙타예요." },
      { sourceTag: "🤿 발명 아이디어", sourceBox: "사람이 물속에서 더 빠르게 헤엄칠 수 있도록 발에 신는 넓은 판 모양 장비를 만들었습니다.", question: "이 발명품이 본뜬 동물의 신체 특징은?", options: ["오리·개구리의 물갈퀴", "낙타의 속눈썹", "두더지의 앞발", "사자의 송곳니"], answer: "오리·개구리의 물갈퀴", explain: "발가락 사이 막(물갈퀴)을 모방한 수영 오리발이에요." },
      { sourceTag: "🦎 숲속 숨바꼭질", sourceBox: "초록색 나뭇잎 위에 앉은 청개구리와 나뭇가지 모양을 닮은 대벌레는 천적의 눈에 잘 띄지 않습니다.", question: "이처럼 주변과 비슷한 색이나 모양으로 몸을 숨기는 특징을 무엇이라 하나요?", options: ["보호색 · 의태", "완전탈바꿈", "침식 작용", "소리의 반사"], answer: "보호색 · 의태", explain: "천적으로부터 살아남기 위해 주변 환경과 닮은 색(보호색)을 띠어요." },
      { sourceTag: "🐟 수중 동물 특징", sourceBox: "붕어와 고등어는 몸이 매끈한 유선형이고, 옆구리에 아가미, 몸 곳곳에 지느러미가 있습니다.", question: "지느러미의 가장 중요한 역할은?", options: ["물속에서 헤엄치고 방향과 균형을 잡는 것", "하늘을 높이 나는 것", "땅속 굴을 파는 것", "사막 모래 위를 걷는 것"], answer: "물속에서 헤엄치고 방향과 균형을 잡는 것", explain: "꼬리지느러미로 앞으로 나아가고 가슴·등지느러미로 방향과 균형을 잡아요." },
      { sourceTag: "🦊 여우 비교", sourceBox: "북극여우는 귀가 작고 털이 하얗고 두꺼운 반면, 사막여우는 귀가 아주 크고 모래빛 털을 가졌습니다.", question: "두 여우의 귀 크기가 다른 까닭은?", options: ["사는 곳의 온도(추위 vs 더위)에 맞게 체온을 조절하기 위해", "사막여우가 노래를 더 잘 들으려고", "북극에는 소리가 없어서", "우연히 다르게 태어나서"], answer: "사는 곳의 온도(추위 vs 더위)에 맞게 체온을 조절하기 위해", explain: "사막여우는 큰 귀로 열을 내보내고, 북극여우는 작은 귀로 열 손실을 줄여요." }
    ]
  },

  "csci2-lesson-2": {
    diagramCaption: "바위가 부서져 흙이 되는 풍화 · 화단 흙 vs 운동장 흙 · 강물 상류(침식)→하류(퇴적)",
    notes: [
      { title: "흙이 만들어지는 과정 (풍화)", text: "큰 바위와 돌이 오랜 세월 물·바람·온도 변화·식물 뿌리에 의해 잘게 부서지는 [[풍화]]를 거쳐 흙이 만들어져요." },
      { title: "화단 흙 vs 운동장 흙", text: "[[화단 흙]]은 색이 어둡고 낙엽 등이 썩은 [[부식물]]이 많아 물을 잘 머금어 식물이 잘 자라고, [[운동장 흙]]은 모래가 많아 물이 빨리 빠져요." },
      { title: "흐르는 물의 3가지 작용", text: "강물은 땅을 깎는 [[침식]], 실어 나르는 [[운반]], 쌓아 놓는 [[퇴적]] 작용으로 지표면을 바꿔요." },
      { title: "강 상류와 강 하류의 차이", text: "강 [[상류]]는 경사가 급해 크고 뾰족한 바위가 많고(침식), 강 [[하류]]는 폭이 넓고 완만해 고운 모래가 많이 쌓여요([[퇴적]])." }
    ],
    sortActivity: {
      title: "개념 분류 · 강 상류 vs 강 하류 & 흙 특징",
      instruction: "각 특징 카드를 알맞은 바구니에 넣어 보세요.",
      bins: [
        { id: "upper", label: "⛰️ 강 상류 (침식 활발)" },
        { id: "lower", label: "🏞️ 강 하류 (퇴적 활발)" }
      ],
      cards: [
        { id: "cc22-1", text: "강폭이 좁고 경사가 급하며 물살이 매우 빠름", bin: "upper", hint: "산에서 시작되는 강 상류의 모습이에요." },
        { id: "cc22-2", text: "강폭이 넓고 완만하며 고운 모래가 많이 쌓임", bin: "lower", hint: "바다와 가까워지는 강 하류의 모습이에요." },
        { id: "cc22-3", text: "크고 모서리가 뾰족한 바위와 돌이 많음", bin: "upper", hint: "아직 멀리 굴러가지 않아 크고 각진 돌이 많아요." },
        { id: "cc22-4", text: "물살이 느려 흙과 모래가 쌓여 넓은 들판·모래톱 형성", bin: "lower", hint: "퇴적 작용이 활발한 강 하류예요." }
      ]
    },
    oxQuestions: [
      { statement: "화단 흙은 운동장 흙보다 색이 더 밝고 알갱이가 커서 물이 아주 빨리 빠진다.", answer: "X", explain: "반대예요! 화단 흙은 색이 어둡고 부식물이 많아 물을 오래 머금고, 운동장 흙이 밝고 물이 빨리 빠져요!" },
      { statement: "흙은 바위와 돌이 비·바람·식물 뿌리 등에 의해 아주 오랜 시간 부서져 만들어진다.", answer: "O", explain: "맞아요! 한 줌의 흙이 생기는 데 수백~수천 년이 걸려 매우 소중해요." },
      { statement: "강 상류에서 하류로 내려갈수록 돌의 크기가 점점 작아지고 모서리가 둥글어진다.", answer: "O", explain: "맞아요! 물에 떠내려가며 서로 부딪히고 깎여 작고 둥근 자갈·모래가 돼요." },
      { statement: "흐르는 물이 흙과 모래를 깎아 내는 것을 퇴적, 쌓아 놓는 것을 침식이라고 한다.", answer: "X", explain: "반대예요! 깎아 내는 것 = '침식', 차곡차곡 쌓아 놓는 것 = '퇴적'이에요!" },
      { statement: "화단 흙을 물에 넣고 저으면 물 위에 뜨는 부식물(나뭇잎 조각 등)을 볼 수 있다.", answer: "O", explain: "맞아요! 이 부식물이 식물이 잘 자라도록 돕는 천연 거름 역할을 해요." },
      { statement: "바닷가의 파도는 바위를 깎거나 모래를 쌓는 일을 하지 못한다.", answer: "X", explain: "파도도 끊임없이 바위를 깎아 동굴을 만들고, 모래를 쌓아 모래사장을 만들어요!" }
    ],
    sourceQuestions: [
      { sourceTag: "🌱 흙 비교 실험표", sourceBox: "[흙 A] 색이 밝음 · 알갱이가 큼 · 물 빠짐이 매우 빠름 · 부식물 적음\n[흙 B] 색이 어두움 · 알갱이가 고움 · 물을 잘 머금음 · 부식물 많음", question: "흙 A와 흙 B는 각각 어디의 흙이며, 식물이 잘 자라는 흙은?", options: ["A: 운동장 흙 / B: 화단 흙 (식물은 B에서 잘 자람)", "A: 화단 흙 / B: 운동장 흙 (식물은 A에서 잘 자람)", "둘 다 바닷가 모래", "식물은 흙 없이 돌에서만 자란다."], answer: "A: 운동장 흙 / B: 화단 흙 (식물은 B에서 잘 자람)", explain: "화단 흙(B)은 부식물과 수분이 풍부해 식물이 쑥쑥 자라요." },
      { sourceTag: "🏞️ 흙 언덕 물 흘리기 실험", sourceBox: "경사진 흙 언덕 위쪽에서 물을 계속 부었더니 위쪽 흙이 깊게 패어 골짜기가 생기고, 아래쪽 평평한 곳에 흙과 모래가 부채 모양으로 쌓였습니다.", question: "위쪽과 아래쪽에서 각각 일어난 물의 작용은?", options: ["위쪽: 침식(깎임) / 아래쪽: 퇴적(쌓임)", "위쪽: 퇴적 / 아래쪽: 침식", "위쪽: 풍화 / 아래쪽: 반사", "둘 다 아무 변화 없음"], answer: "위쪽: 침식(깎임) / 아래쪽: 퇴적(쌓임)", explain: "경사가 급한 위쪽은 깎이고(침식), 완만한 아래쪽은 쌓여요(퇴적)!" },
      { sourceTag: "🪨 돌멩이 관찰", sourceBox: "강가에서 주운 돌 두 개를 비교했습니다.\n• 돌 가: 주먹보다 크고 모서리가 날카롭게 각져 있음\n• 돌 나: 작고 매끈하며 둥글둥글함", question: "돌 가와 돌 나 중 강 상류에서 주웠을 가능성이 높은 돌은?", options: ["돌 가 (강 상류)", "돌 나 (강 상류)", "둘 다 바다 깊은 곳", "둘 다 하늘에서 떨어짐"], answer: "돌 가 (강 상류)", explain: "상류에는 크고 각진 돌이, 하류로 갈수록 굴러 깎여 작고 둥근 자갈·모래가 많아요." },
      { sourceTag: "🍂 물 띄우기 관찰", sourceBox: "화단 흙을 비커에 넣고 물을 부어 저은 뒤 가만히 두었더니 물 표면에 검은 나뭇잎 조각과 작은 뿌리들이 둥둥 떠올랐습니다.", question: "물 위에 떠오른 이 물질의 이름과 역할은?", options: ["부식물 · 식물이 자라는 데 필요한 양분 공급", "철 가루 · 자석에 붙음", "플라스틱 · 물 빠짐 방해", "소금 · 흙을 짜게 함"], answer: "부식물 · 식물이 자라는 데 필요한 양분 공급", explain: "생물의 잔해가 썩어 생긴 '부식물'이 식물의 영양분이 돼요." },
      { sourceTag: "🏔️ 바위에서 흙까지", sourceBox: "커다란 바위 틈에 스며든 물이 얼어 틈을 넓히고, 식물 뿌리가 파고들며 오랜 세월 바람과 비에 깎여 흙이 됩니다.", question: "이렇게 바위가 잘게 부서지는 현상을 무엇이라 하나요?", options: ["풍화", "진동", "압축", "자화"], answer: "풍화", explain: "바위가 자연의 힘으로 오랜 세월 부서져 흙이 되는 과정이 '풍화'예요." }
    ]
  },

  "csci2-lesson-3": {
    diagramCaption: "고체(모양X·부피X), 액체(모양O·부피X), 기체(모양O·부피O) & 공기의 공간과 무게",
    notes: [
      { title: "고체의 성질", text: "[[고체]]는 담는 그릇이 바뀌어도 [[모양]]과 [[부피]]가 변하지 않아요. (예: 나무 도막, 얼음, 지우개)" },
      { title: "액체의 성질", text: "[[액체]]는 흐르는 성질이 있어 담는 그릇에 따라 [[모양]]은 변하지만 [[부피]]는 변하지 않아요. (예: 물, 우유, 주스)" },
      { title: "기체의 성질", text: "[[기체]]는 담는 그릇을 가득 채우며 모양과 부피가 모두 변할 수 있어요. (예: [[공기]], 수증기, 헬륨)" },
      { title: "공기의 공간과 무게", text: "공기는 눈에 보이지 않지만 [[공간]]을 차지하고 저울로 잴 수 있는 [[무게]]도 가지고 있어요." }
    ],
    sortActivity: {
      title: "개념 분류 · 고체 vs 액체 vs 기체",
      instruction: "우리 주변 물질들을 알맞은 상태 바구니에 분류해 보세요.",
      bins: [
        { id: "solid", label: "🧱 고체" },
        { id: "liquid", label: "💧 액체" },
        { id: "gas", label: "🎈 기체" }
      ],
      cards: [
        { id: "cc23-1", text: "얼음 · 나무 블록 · 연필 · 돌멩이", bin: "solid", hint: "모양과 부피가 일정한 '고체'예요." },
        { id: "cc23-2", text: "물 · 우유 · 식용유 · 오렌지 주스", bin: "liquid", hint: "그릇에 따라 모양은 변하지만 부피는 일정한 '액체'예요." },
        { id: "cc23-3", text: "풍선 속 공기 · 헬륨 · 투명한 수증기", bin: "gas", hint: "공간을 가득 채우고 압축되는 '기체'예요." },
        { id: "cc23-4", text: "쇠숟가락 · 지우개 · 책상", bin: "solid", hint: "단단하게 모양이 유지되는 '고체'예요." },
        { id: "cc23-5", text: "간장 · 식초 · 빗물", bin: "liquid", hint: "흐르는 성질이 있는 '액체'예요." },
        { id: "cc23-6", text: "숨 쉴 때 들이마시는 산소 · 이산화탄소", bin: "gas", hint: "눈에 보이지 않는 공기 속 '기체'예요." }
      ]
    },
    oxQuestions: [
      { statement: "물을 둥근 병에서 네모난 병으로 옮겨 부으면 물의 모양과 부피가 모두 커진다.", answer: "X", explain: "액체(물)는 그릇에 따라 '모양'은 변하지만, 차지하는 양인 '부피'는 변하지 않아요!" },
      { statement: "고체는 담는 그릇을 바꾸어도 모양과 부피가 그대로 유지된다.", answer: "O", explain: "맞아요! 나무 블록을 동그란 컵에 넣어도 네모 모양과 크기 그대로예요." },
      { statement: "공기는 눈에 보이지 않고 가벼워서 무게가 전혀 0g이다.", answer: "X", explain: "공기도 무게가 있어요! 바람을 빵빵하게 넣은 농구공이 바람 빠진 공보다 전자저울에서 더 무거워요." },
      { statement: "빈 컵 바닥에 마른 휴지를 붙이고 거꾸로 물속에 똑바로 넣으면 공기가 공간을 차지해 휴지가 젖지 않는다.", answer: "O", explain: "맞아요! 공기가 컵 안 공간을 채우고 있어 물이 들어오지 못해요." },
      { statement: "기체는 담는 그릇 전체를 가득 채우며 힘을 주면 부피가 줄어들 수 있다.", answer: "O", explain: "맞아요! 공기 주사기를 누르면 부피가 줄어드는 '압축'이 일어나요." },
      { statement: "주전자 주둥이에서 나오는 하얀 김은 눈에 보이므로 기체인 수증기이다.", answer: "X", explain: "수증기는 눈에 보이지 않는 투명한 기체예요! 눈에 보이는 하얀 김은 수증기가 식어 생긴 아주 작은 '물방울(액체)'이에요." }
    ],
    sourceQuestions: [
      { sourceTag: "⚖️ 농구공 무게 실험", sourceBox: "바람이 빠진 농구공의 무게를 전자저울로 쟀더니 510g이었습니다. 펌프로 공기를 가득 넣고 다시 쟀더니 516g이 되었습니다.", question: "이 실험으로 증명할 수 있는 공기의 성질은?", options: ["눈에 보이지 않는 공기도 무게를 가지고 있다.", "공기는 무게가 전혀 없다.", "공기를 넣으면 공이 더 가벼워진다.", "농구공은 액체이다."], answer: "눈에 보이지 않는 공기도 무게를 가지고 있다.", explain: "공기를 넣은 뒤 6g 늘어났으므로 공기도 무게가 있다는 것을 알 수 있어요!" },
      { sourceTag: "🥛 컵 속 마른 휴지 실험", sourceBox: "투명 컵 안쪽 바닥에 마른 휴지를 테이프로 붙이고 컵을 거꾸로 뒤집어 수조 물속에 똑바로 눌렀다가 꺼냈더니 휴지가 전혀 젖지 않았습니다.", question: "휴지가 젖지 않은 까닭은?", options: ["컵 속에 들어 있던 공기가 공간을 차지해 물이 들어오지 못했기 때문", "휴지가 방수 고무로 만들어져서", "컵에 구멍이 뚫려 있어서", "물이 고체로 얼어서"], answer: "컵 속에 들어 있던 공기가 공간을 차지해 물이 들어오지 못했기 때문", explain: "공기가 공간을 차지하고 있다는 것을 보여 주는 대표 실험이에요!" },
      { sourceTag: "📊 상태 비교표", sourceBox: "[물질 A] 모양 일정 / 부피 일정\n[물질 B] 모양 변함 / 부피 일정\n[물질 C] 모양 변함 / 부피 변함", question: "물질 A, B, C의 상태를 바르게 짝지은 것은?", options: ["A: 고체 / B: 액체 / C: 기체", "A: 액체 / B: 고체 / C: 기체", "A: 기체 / B: 액체 / C: 고체", "A: 고체 / B: 기체 / C: 액체"], answer: "A: 고체 / B: 액체 / C: 기체", explain: "고체(X,X), 액체(O,X), 기체(O,O)로 외우면 딱 맞아요!" },
      { sourceTag: "🧃 주스 옮겨 붓기", sourceBox: "눈금실린더에 담긴 주스 100mL를 넓적한 접시에 모두 부었습니다.", question: "접시에 부은 주스의 모양과 부피 변화는?", options: ["모양은 접시 모양으로 변하지만, 부피는 100mL 그대로이다.", "모양과 부피가 모두 변한다.", "모양과 부피가 모두 그대로이다.", "부피가 200mL로 늘어난다."], answer: "모양은 접시 모양으로 변하지만, 부피는 100mL 그대로이다.", explain: "주스는 액체이므로 모양만 변하고 부피는 그대로예요." },
      { sourceTag: "🎈 생활 속 기체 활용", sourceBox: "공기(기체)가 공간을 차지하고 충격을 막아 주는 성질을 우리 생활에서 다양하게 활용합니다.", question: "기체의 성질을 활용한 예로 알맞은 것은?", options: ["자동차 타이어 · 물놀이 튜브 · 에어캡(뽁뽁이)", "쇠숟가락 · 유리창", "소금물 · 주스", "돌멩이 · 나무 책상"], answer: "자동차 타이어 · 물놀이 튜브 · 에어캡(뽁뽁이)", explain: "타이어, 튜브, 에어쿠션 운동화 모두 공기의 성질을 활용한 예예요." }
    ]
  },

  "csci2-lesson-4": {
    diagramCaption: "소리 = 물체의 떨림(진동) · 세게 치면 큰 소리 · 짧고 가늘면 높은 소리 · 고체·액체·기체 전달",
    notes: [
      { title: "소리가 나는 까닭 (진동)", text: "모든 소리는 물체가 빠르게 떨리는 [[진동]] 때문에 생겨요. 떨림이 멈추면 소리도 멈춰요." },
      { title: "소리의 세기", text: "북이나 악기를 세게 치면 물체가 크게 떨려 [[큰 소리]]가 나고, 약하게 치면 작게 떨려 [[작은 소리]]가 나요." },
      { title: "소리의 높낮이", text: "실로폰 막대나 현악기 줄이 [[짧고 가늘수록]] [[높은 소리]]가 나고, 길고 두꺼울수록 낮은 소리가 나요." },
      { title: "소리의 전달", text: "소리는 공기([[기체]])뿐만 아니라 물([[액체]])과 책상·실전화기([[고체]])를 통해서도 잘 전달돼요." }
    ],
    sortActivity: {
      title: "개념 분류 · 소리의 세기(크고 작음) vs 소리의 높낮이(높고 낮음)",
      instruction: "각 소리 변화를 '소리의 세기'와 '소리의 높낮이'로 분류해 보세요.",
      bins: [
        { id: "vol", label: "🔊 소리의 세기 (크다·작다)" },
        { id: "pitch", label: "🎹 소리의 높낮이 (높다·낮다)" }
      ],
      cards: [
        { id: "cc24-1", text: "북을 세게 쳐서 큰 소리를 냄", bin: "vol", hint: "크고 작은 차이는 '소리의 세기'예요." },
        { id: "cc24-2", text: "실로폰의 짧은 막대를 쳐서 '높은 도' 소리를 냄", bin: "pitch", hint: "높고 낮은 음 차이는 '소리의 높낮이'예요." },
        { id: "cc24-3", text: "텔레비전 볼륨을 낮추어 작은 소리로 들음", bin: "vol", hint: "볼륨 조절은 소리의 세기 변화예요." },
        { id: "cc24-4", text: "기타의 가는 줄을 튕겨 높은 음을 냄", bin: "pitch", hint: "줄의 굵기·길이에 따른 변화는 높낮이예요." }
      ]
    },
    oxQuestions: [
      { statement: "소리가 나는 북 위에 쌀알을 올려놓으면 북이 떨리기 때문에 쌀알이 통통 튄다.", answer: "O", explain: "맞아요! 눈에 보이지 않는 떨림(진동)을 쌀알의 움직임으로 확인할 수 있어요." },
      { statement: "실로폰에서 가장 긴 막대를 치면 가장 높은 소리가 난다.", answer: "X", explain: "반대예요! 실로폰은 '짧은 막대'가 높은 소리, '긴 막대'가 낮은 소리가 나요!" },
      { statement: "소리는 공기 중에서만 전달되고, 물속이나 고체(나무·실)에서는 전혀 전달되지 않는다.", answer: "X", explain: "소리는 기체(공기)·액체(물)·고체(책상·실전화기) 모두를 통해 전달돼요! 오히려 고체에서 더 잘 들려요." },
      { statement: "소리 나는 트라이앵글을 손으로 꽉 잡으면 떨림이 멈추면서 소리도 바로 멈춘다.", answer: "O", explain: "맞아요! 소리는 물체의 진동 때문에 나므로 진동을 멈추면 소리도 멈춰요." },
      { statement: "같은 북을 약하게 칠 때보다 세게 칠 때 더 큰 소리가 난다.", answer: "O", explain: "맞아요! 세게 칠수록 떨림의 폭이 커져 큰 소리가 나요." },
      { statement: "사람이 말할 때 목 앞쪽에 손을 대어 보면 성대가 떨리는 것을 느낄 수 있다.", answer: "O", explain: "맞아요! 목 안의 성대가 진동해 목소리가 나와요." }
    ],
    sourceQuestions: [
      { sourceTag: "🥁 북과 쌀알 실험", sourceBox: "북 가죽 위에 쌀알을 올려놓고 [실험 1] 약하게 쳤더니 쌀알이 살짝 움직였고, [실험 2] 세게 쳤더니 쌀알이 높이 튀어 올랐습니다.", question: "이 실험으로 알 수 있는 사실은?", options: ["소리가 클수록 물체가 더 크게 떨린다(진동한다).", "소리가 클수록 북이 전혀 떨리지 않는다.", "쌀알은 소리 없이도 저절로 튄다.", "약하게 칠수록 더 큰 소리가 난다."], answer: "소리가 클수록 물체가 더 크게 떨린다(진동한다).", explain: "세게 치면 진동이 커지고 큰 소리가 나요!" },
      { sourceTag: "🎹 실로폰 탐구", sourceBox: "길이가 다른 4개의 금속 막대(10cm, 14cm, 18cm, 22cm)를 같은 힘으로 쳤습니다.", question: "가장 높은 소리가 나는 막대와 가장 낮은 소리가 나는 막대는?", options: ["가장 높은 소리: 10cm / 가장 낮은 소리: 22cm", "가장 높은 소리: 22cm / 가장 낮은 소리: 10cm", "네 막대 모두 소리가 똑같다.", "18cm가 가장 높은 소리이다."], answer: "가장 높은 소리: 10cm / 가장 낮은 소리: 22cm", explain: "길이가 짧을수록 빠르게 떨려 높은 소리, 길수록 낮은 소리가 나요!" },
      { sourceTag: "👂 책상 두드리기 실험", sourceBox: "친구가 책상 반대편을 살짝 톡톡 두드릴 때, 고개를 들고 들을 때보다 책상에 귀를 바짝 대고 들으니 소리가 훨씬 크고 또렷하게 들렸습니다.", question: "이 실험으로 알 수 있는 것은?", options: ["소리는 나무 책상 같은 고체를 통해서도 아주 잘 전달된다.", "소리는 고체를 통과하지 못한다.", "공기가 없으면 소리가 더 커진다.", "책상은 진동하지 않는다."], answer: "소리는 나무 책상 같은 고체를 통해서도 아주 잘 전달된다.", explain: "소리는 고체에서 공기보다 훨씬 또렷하고 빠르게 전달돼요." },
      { sourceTag: "🎸 고무줄 악기 만들기", sourceBox: "상자에 고무줄을 걸고 튕겨 보았습니다. 고무줄을 더 팽팽하게 잡아당겨 튕겼더니 소리 높낮이가 달라졌습니다.", question: "고무줄을 더 팽팽하고 짧게 만들면 소리는 어떻게 변할까요?", options: ["더 높은 소리가 난다.", "더 낮은 소리가 난다.", "소리가 완전히 사라진다.", "높낮이는 절대 변하지 않는다."], answer: "더 높은 소리가 난다.", explain: "줄이 짧고·가늘고·팽팽할수록 높은 소리가 나요!" },
      { sourceTag: "🗣️ 목소리의 비밀", sourceBox: "목 앞쪽에 손가락을 가볍게 대고 ‘아~’ 소리를 내면 손끝에 진동이 느껴지다가, 소리를 멈추면 진동도 사라집니다.", question: "목 안에서 떨리며 목소리를 만드는 기관은?", options: ["성대", "아가미", "물갈퀴", "방위표"], answer: "성대", explain: "목 안의 '성대'가 진동하여 사람의 목소리가 만들어져요." }
    ]
  },

  "csci2-lesson-5": {
    diagramCaption: "딱딱한 벽 → 소리 반사(메아리) vs 부드럽고 구멍 많은 물체 → 소리 흡수(스펀지·방음재)",
    notes: [
      { title: "소리의 반사 (메아리)", text: "소리가 딱딱하고 매끄러운 벽이나 산에 부딪혀 되돌아오는 성질을 [[반사]]라고 하며, 대표 현상이 [[메아리]]예요." },
      { title: "소리의 흡수 (방음)", text: "소리가 스펀지·커튼·카펫처럼 부드럽고 구멍이 많은 물체에 스며들어 약해지는 성질을 [[흡수]]라고 해요." },
      { title: "소음 줄이기", text: "도로 옆 [[방음벽]], 집 안의 [[층간소음]] 방지 매트와 슬리퍼는 소음을 줄여 이웃을 배려하는 방법이에요." },
      { title: "귀 건강 지키기", text: "이어폰 볼륨을 적절히 조절하고 시끄러운 곳에서는 귀마개를 써서 소중한 [[청각]]을 보호해야 해요." }
    ],
    sortActivity: {
      title: "개념 분류 · 소리를 잘 반사하는 물체 vs 잘 흡수하는 물체",
      instruction: "각 재료가 소리를 잘 반사하는지, 잘 흡수(방음)하는지 분류해 보세요.",
      bins: [
        { id: "reflect", label: "↩️ 소리를 잘 반사 (딱딱·매끈)" },
        { id: "absorb", label: "🧽 소리를 잘 흡수 (부드러움·구멍)" }
      ],
      cards: [
        { id: "cc25-1", text: "유리창 · 타일 벽 · 콘크리트 벽", bin: "reflect", hint: "딱딱하고 매끄러워 소리가 잘 튕겨 돌아와요." },
        { id: "cc25-2", text: "스펀지 · 두꺼운 커튼 · 솜 이불", bin: "absorb", hint: "부드럽고 구멍이 많아 소리를 잘 흡수해요." },
        { id: "cc25-3", text: "넓은 강당 바닥과 산의 바위 절벽", bin: "reflect", hint: "단단한 표면이라 울림과 메아리가 잘 생겨요." },
        { id: "cc25-4", text: "카펫 · 방음 매트 · 구멍 뚫린 흡음판", bin: "absorb", hint: "소음을 줄이는 대표적인 소리 흡수 재료예요." }
      ]
    },
    oxQuestions: [
      { statement: "산에서 '야호' 하고 외쳤을 때 소리가 되돌아오는 메아리는 소리의 반사 현상이다.", answer: "O", explain: "맞아요! 소리가 멀리 있는 산에 부딪혀 반사되어 다시 귀로 돌아와요." },
      { statement: "스펀지나 두꺼운 커튼은 유리판보다 소리를 훨씬 잘 반사한다.", answer: "X", explain: "반대예요! 스펀지와 커튼은 소리를 잘 '흡수'하고, 딱딱한 유리판이 소리를 잘 '반사'해요!" },
      { statement: "아파트에서 실내화를 신고 매트를 깔면 아래층으로 전달되는 층간소음을 줄일 수 있다.", answer: "O", explain: "맞아요! 소리와 충격을 흡수해 이웃을 배려할 수 있어요." },
      { statement: "이어폰으로 매일 최대 볼륨 음악을 오래 들어도 귀 건강에는 전혀 문제가 없다.", answer: "X", explain: "너무 큰 소리에 오래 노출되면 청력이 손상될 수 있어요! 적당한 크기로 듣고 귀를 쉬게 해 줘요." },
      { statement: "영화관이나 음악 녹음실 벽에 부드럽고 구멍이 많은 흡음재를 붙이는 이유는 소리가 울리지 않게 흡수하기 위해서이다.", answer: "O", explain: "맞아요! 불필요한 울림(반사)을 줄여 소리가 깔끔하게 들리게 해요." },
      { statement: "도로 옆에 높은 방음벽을 세우면 자동차 소음이 아파트 쪽으로 퍼지는 것을 줄일 수 있다.", answer: "O", explain: "맞아요! 소리를 막고 흡수·반사시켜 주택가의 소음을 줄여 줘요." }
    ],
    sourceQuestions: [
      { sourceTag: "🔇 간이 방음 상자 실험", sourceBox: "울리는 자명종 시계를 상자에 넣고 안쪽 벽에 재료를 달리 붙여 바깥에서 소음 크기를 쟀습니다.\n• 유리판: 78dB  • 나무판: 72dB  • 두꺼운 스펀지: 54dB", question: "소리를 가장 잘 흡수해 소음을 줄인 재료는?", options: ["두꺼운 스펀지", "유리판", "나무판", "세 재료가 똑같다."], answer: "두꺼운 스펀지", explain: "부드럽고 작은 구멍이 많은 스펀지가 소리를 가장 잘 흡수해 소음이 크게 줄었어요." },
      { sourceTag: "🏔️ 메아리 체험", sourceBox: "빈 체육관 안에서 박수를 치면 소리가 웅웅 크게 울리지만, 커튼을 치고 관객이 가득 차면 울림이 줄어듭니다.", question: "빈 체육관에서 소리가 크게 울리는 원리는?", options: ["소리가 딱딱한 벽과 바닥에 부딪혀 여러 번 반사되기 때문", "소리가 벽에 모두 흡수되어서", "체육관에 공기가 없어서", "박수 소리가 빛으로 변해서"], answer: "소리가 딱딱한 벽과 바닥에 부딪혀 여러 번 반사되기 때문", explain: "딱딱한 벽에 소리가 반사되어 울리고, 커튼·옷이 있으면 소리를 흡수해 울림이 줄어요." },
      { sourceTag: "🏠 이웃 배려 캠페인", sourceBox: "아파트에서 층간소음을 줄이기 위해 찬하 가족이 실천할 수 있는 일을 의논했습니다.", question: "층간소음을 줄이는 방법으로 알맞지 않은 것은?", options: ["밤늦은 시간에 거실에서 줄넘기와 달리기를 한다.", "바닥에 두꺼운 놀이 매트를 깐다.", "집 안에서 푹신한 실내화를 신고 뒤꿈치를 살짝 들고 걷는다.", "의자 다리에 소음 방지 패드를 붙인다."], answer: "밤늦은 시간에 거실에서 줄넘기와 달리기를 한다.", explain: "밤에 뛰는 행동은 아래층에 큰 층간소음을 주므로 주의해야 해요." },
      { sourceTag: "🛣️ 도로 옆 시설", sourceBox: "고속도로 바로 옆에 아파트가 있어 자동차 소음이 컸는데, 도로 가에 높은 벽을 설치하자 집 안이 훨씬 조용해졌습니다.", question: "이 시설의 이름은 무엇인가요?", options: ["방음벽", "양식장", "봉수대", "방위표"], answer: "방음벽", explain: "소음을 막아 주는 벽 = 방음벽!" },
      { sourceTag: "🎧 귀 건강 수칙", sourceBox: "소중한 청각을 지키기 위해 어린이들이 지켜야 할 올바른 습관은?", options: ["이어폰은 적당한 소리로 짧은 시간만 사용하고 큰 소음이 나는 곳을 피한다.", "볼륨을 끝까지 올리고 하루 종일 이어폰을 낀다.", "친구 귀에 가까이 대고 큰 소리를 지른다.", "공사장 옆에서 귀마개 없이 오래 서 있는다."], answer: "이어폰은 적당한 소리로 짧은 시간만 사용하고 큰 소음이 나는 곳을 피한다.", explain: "한 번 나빠진 청력은 회복이 어렵기 때문에 어릴 때부터 귀를 소중히 지켜야 해요." }
    ]
  },

  "csci2-lesson-6": {
    diagramCaption: "생체 모방(벨크로·오리발) · 파도 침식(해식동굴)/퇴적(모래사장) · 공기 압축 주사기 · 실전화기",
    notes: [
      { title: "자연에서 배운 발명품", text: "도꼬마리 열매의 갈고리를 본뜬 [[벨크로]](찍찍이)와 오리 발을 본뜬 오리발은 대표적인 [[생체모방]] 발명품이에요." },
      { title: "파도의 침식과 퇴적 지형", text: "파도가 바위를 깎아 만든 [[해식동굴]]은 침식 작용, 모래가 쌓여 만든 [[모래사장]]과 강 하류의 [[삼각주]]는 퇴적 작용의 결과예요." },
      { title: "공기 vs 물 주사기 압축", text: "[[주사기]] 입구를 막고 피스톤을 누르면 기체인 [[공기]]는 부피가 줄어들지만([[압축]]), 액체인 [[물]]은 거의 줄지 않아요." },
      { title: "실전화기와 진공", text: "[[실전화기]]는 실이 [[팽팽]]해야 떨림이 잘 전달되고, 공기가 전혀 없는 [[진공]](우주)에서는 소리가 전달되지 않아요." }
    ],
    sortActivity: {
      title: "개념 분류 · 2학기 4대 핵심 원리 정리",
      instruction: "심화 현상 카드를 알맞은 과학 영역 바구니에 분류해 보세요.",
      bins: [
        { id: "bio_earth", label: "🐪 동물 · 🏞️ 지표 변화" },
        { id: "state_sound", label: "🎈 물질 상태 · 🥁 소리" }
      ],
      cards: [
        { id: "cc26-1", text: "도꼬마리 열매를 본뜬 찍찍이(벨크로)", bin: "bio_earth", hint: "자연 생물을 본뜬 생체 모방 기술이에요." },
        { id: "cc26-2", text: "공기 주사기는 눌리지만 물 주사기는 안 눌림", bin: "state_sound", hint: "기체와 액체의 부피(압축) 차이예요." },
        { id: "cc26-3", text: "파도의 침식으로 생긴 해식동굴과 퇴적으로 생긴 모래사장", bin: "bio_earth", hint: "바닷가 지표 변화 원리예요." },
        { id: "cc26-4", text: "실전화기 실을 팽팽하게 당겨야 목소리가 또렷함", bin: "state_sound", hint: "고체를 통한 소리 진동 전달 원리예요." }
      ]
    },
    oxQuestions: [
      { statement: "입구를 막은 주사기에 물을 가득 넣고 세게 누르면 공기처럼 부피가 절반으로 쑥 줄어든다.", answer: "X", explain: "액체(물)는 눌러도 부피가 거의 줄지 않아요! 부피가 쉽게 줄어드는 건 기체(공기)예요." },
      { statement: "실전화기로 대화할 때 중간의 실을 손으로 꽉 잡으면 실의 떨림이 막혀 소리가 잘 안 들린다.", answer: "O", explain: "맞아요! 실이 팽팽하게 자유롭게 떨려야 목소리가 반대편 컵까지 잘 전달돼요." },
      { statement: "공기가 전혀 없는 진공 상태의 우주 공간에서는 아무리 크게 소리를 질러도 전달되지 않는다.", answer: "O", explain: "맞아요! 소리는 전달해 줄 물질(공기·물·고체)이 꼭 필요해요." },
      { statement: "도꼬마리 열매의 갈고리 모양을 관찰해 옷과 신발에 쓰는 벨크로(찍찍이)를 발명했다.", answer: "O", explain: "맞아요! 자연의 지혜를 응용한 대표적인 생체 모방 발명품이에요." },
      { statement: "바닷가의 넓은 모래사장은 파도가 모래를 깎아 없애 버린 침식 지형이다.", answer: "X", explain: "모래사장은 파도가 운반해 온 모래가 차곡차곡 쌓인 '퇴적' 지형이에요! 바위 동굴이 침식 지형이에요." },
      { statement: "운동화 바닥의 에어쿠션은 공기가 압축되었다가 원래대로 돌아오는 성질을 이용해 발의 충격을 줄여 준다.", answer: "O", explain: "맞아요! 기체의 압축과 탄력을 생활에 멋지게 활용한 예예요." }
    ],
    sourceQuestions: [
      { sourceTag: "💉 주사기 압축 실험", sourceBox: "주사기 A에는 공기를 20mL, 주사기 B에는 물을 20mL 넣고 입구를 손가락으로 막은 뒤 피스톤을 힘껏 눌렀습니다.", question: "피스톤을 눌렀을 때의 결과로 옳은 것은?", options: ["공기가 든 A는 피스톤이 들어가 부피가 줄고, 물이 든 B는 거의 들어가지 않는다.", "물이 든 B만 절반으로 줄어든다.", "A와 B 모두 끝까지 들어간다.", "A와 B 모두 전혀 움직이지 않는다."], answer: "공기가 든 A는 피스톤이 들어가 부피가 줄고, 물이 든 B는 거의 들어가지 않는다.", explain: "기체는 압축되어 부피가 줄어들고, 액체는 부피가 거의 변하지 않아요!" },
      { sourceTag: "☎️ 실전화기 실험", sourceBox: "종이컵 두 개를 실로 연결해 친구와 실전화기 놀이를 했습니다. [상황 1] 실을 팽팽하게 당김 / [상황 2] 실을 축 늘어뜨림", question: "목소리가 더 또렷하게 들리는 상황과 그 이유는?", options: ["상황 1 · 실이 팽팽해야 떨림(진동)이 반대편 컵까지 잘 전달되기 때문", "상황 2 · 실이 느슨할수록 소리가 빨라지기 때문", "둘 다 전혀 들리지 않는다.", "상황 2 · 공기가 실을 끊기 때문"], answer: "상황 1 · 실이 팽팽해야 떨림(진동)이 반대편 컵까지 잘 전달되기 때문", explain: "실전화기는 고체(실)의 진동으로 소리를 전달하므로 팽팽해야 잘 들려요." },
      { sourceTag: "🏖️ 해안 지형 사진", sourceBox: "[사진 A] 파도가 오랜 세월 바위 절벽을 깎아 뚫린 동굴\n[사진 B] 파도가 실어 온 고운 모래가 넓게 쌓인 해수욕장", question: "사진 A와 사진 B를 만든 바닷물의 작용은?", options: ["A: 침식 / B: 퇴적", "A: 퇴적 / B: 침식", "A: 압축 / B: 반사", "A: 흡수 / B: 자화"], answer: "A: 침식 / B: 퇴적", explain: "깎인 동굴 = 침식, 모래가 쌓인 곳 = 퇴적!" },
      { sourceTag: "👟 발명 이야기", sourceBox: "산책하다가 강아지 털에 도꼬마리 열매가 단단히 달라붙은 것을 현미경으로 관찰해 작은 갈고리 구조를 발견했습니다.", question: "이 관찰로 탄생한 생활 발명품은?", options: ["벨크로 (찍찍이 테이프)", "나침반", "자석 필통", "방음벽"], answer: "벨크로 (찍찍이 테이프)", explain: "도꼬마리 열매의 갈고리 구조를 모방한 '벨크로(찍찍이)'예요!" },
      { sourceTag: "🌌 진공 종 실험", sourceBox: "유리병 안에서 울리고 있는 자명종 시계의 공기를 진공 펌프로 모두 빼냈더니, 망치가 종을 치는 모습은 보이지만 소리가 들리지 않았습니다.", question: "이 실험으로 알 수 있는 과학 원리는?", options: ["소리가 전달되려면 공기 같은 물질이 필요하며 진공에서는 전달되지 않는다.", "유리병이 소리를 모두 먹어 버린다.", "시계 배터리가 공기와 함께 사라진다.", "진공에서 소리가 2배 더 커진다."], answer: "소리가 전달되려면 공기 같은 물질이 필요하며 진공에서는 전달되지 않는다.", explain: "소리는 진동을 전달할 물질(매질)이 있어야 들리므로 진공에서는 안 들려요!" }
    ]
  }
};
