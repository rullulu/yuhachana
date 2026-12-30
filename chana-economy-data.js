import { CHANA_ECONOMY_LV2_COURSE } from "./economy-lv2-data.js?v=72";

// 초등학교 3학년 경제금융 Level 1 & Level 2 (각 12레슨 × 10항목 = 레벨당 120항목)
// - 각 단원 expression 5개: 쉬운 생활 경제 원리·표현
// - 각 단원 word 5개: 한글 전용 핵심 용어 (초성 주관식 호환 · 띄어쓰기 없음 · 6자 이하)

const ECO_PALETTE = [
  { accent: "#047857", accentSoft: "#ecfdf5", accentInk: "#065f46" },
  { accent: "#059669", accentSoft: "#d1fae5", accentInk: "#065f46" },
  { accent: "#15803d", accentSoft: "#f0fdf4", accentInk: "#14532d" },
  { accent: "#0f766e", accentSoft: "#f0fdfa", accentInk: "#134e4a" }
];

const pickTheme = (n) => ECO_PALETTE[(n - 1) % ECO_PALETTE.length];

export const CHANA_ECONOMY_COURSES = [
  {
    id: "eco3-lv1",
    badge: "Level 1",
    title: "3학년 경제금융",
    examId: "eco3-lv1-exam",
    lessons: [
      {
        id: "eco3-l1-1",
        number: 1,
        titleEn: "Birth & Role of Money",
        titleKo: "돈의 탄생과 역할",
        subtitle: "물물교환의 불편함을 해결해 준 똑똑한 돈",
        ...pickTheme(1),
        items: [
          { id: "e3-1-e1", type: "expression", en: "물건과 물건을 직접 바꾸던 옛날 방식", ko: "물물교환은 서로 원하는 물건이 딱 맞아야 해서 불편했어요.", emoji: "🔄", tip: "생선이 필요한데 상대는 쌀만 원하면 바꾸기 어려워요." },
          { id: "e3-1-e2", type: "expression", en: "누구나 믿고 받아 주는 교환 도구", ko: "돈(화폐) 덕분에 원하는 물건을 쉽고 빠르게 살 수 있어요.", emoji: "💰", tip: "나라에서 만들었기 때문에 모두가 믿고 써요." },
          { id: "e3-1-e3", type: "expression", en: "물건의 가치를 숫자로 비교하게 해 줌", ko: "공책은 1,000원, 필통은 5,000원처럼 가격을 쉽게 비교해요.", emoji: "🏷️", tip: "돈은 물건 값을 재는 자(눈금) 역할을 해요." },
          { id: "e3-1-e4", type: "expression", en: "상하지 않고 모아 둘 수 있는 힘", ko: "생선은 썩지만 돈은 저금통과 은행에 오래 모아 둘 수 있어요.", emoji: "🏺", tip: "나중에 큰 물건을 사기 위해 가치를 저장할 수 있어요." },
          { id: "e3-1-e5", type: "expression", en: "동전과 지폐는 우리나라 원화로 사용", ko: "한국은 원(₩)을 쓰고, 미국은 달러($), 일본은 엔(¥)을 써요.", emoji: "🇰🇷", tip: "지폐에는 역사 속 위인과 문화유산이 그려져 있어요." },
          { id: "e3-1-w1", type: "word", en: "물물교환", ko: "돈 없이 물건과 물건을 서로 바꾸는 일", emoji: "🤝", tip: "ㅁㅁㄱㅎ" },
          { id: "e3-1-w2", type: "word", en: "화폐", ko: "물건을 사고팔 때 쓰는 공식적인 돈", emoji: "💵", tip: "ㅎㅍ" },
          { id: "e3-1-w3", type: "word", en: "동전", ko: "금속으로 만든 둥근 모양의 돈", emoji: "🪙", tip: "ㄷㅈ" },
          { id: "e3-1-w4", type: "word", en: "지폐", ko: "특수 종이로 만든 네모 모양의 돈", emoji: "💴", tip: "ㅈㅍ" },
          { id: "e3-1-w5", type: "word", en: "원화", ko: "우리나라에서 사용하는 돈의 단위", emoji: "₩", tip: "ㅇㅎ" }
        ]
      },
      {
        id: "eco3-l1-2",
        number: 2,
        titleEn: "Needs vs. Wants",
        titleKo: "필요한 것과 원하는 것",
        subtitle: "꼭 있어야 하는 것과 갖고 싶은 것을 똑똑하게 구분하기",
        ...pickTheme(2),
        items: [
          { id: "e3-2-e1", type: "expression", en: "생활에 꼭 있어야 하는 필요", ko: "물·밥·겨울옷·학용품처럼 없으면 생활이 불편한 것이에요.", emoji: "🍚", tip: "먼저 챙겨야 할 가장 중요한 지출이에요." },
          { id: "e3-2-e2", type: "expression", en: "없어도 괜찮지만 갖고 싶은 원함", ko: "장난감·스티커·간식처럼 있으면 기분 좋은 것이에요.", emoji: "🎮", tip: "용돈이 남았을 때 차근차근 모아 사요." },
          { id: "e3-2-e3", type: "expression", en: "살 물건을 적기 전에 두 번 생각하기", ko: "‘이건 꼭 필요한가, 잠깐 갖고 싶은가?’를 먼저 물어봐요.", emoji: "🤔", tip: "3초만 멈춰 생각해도 충동구매가 확 줄어요." },
          { id: "e3-2-e4", type: "expression", en: "집에 비슷한 물건이 있는지 먼저 확인", ko: "이미 있는 색연필이나 인형을 또 사면 돈이 아까워요.", emoji: "🔍", tip: "사기 전에 내 필통과 방을 먼저 살펴봐요." },
          { id: "e3-2-e5", type: "expression", en: "꼭 필요한 것부터 차례대로 사기", ko: "돈은 정해져 있어서 우선순위를 정하면 후회가 줄어들어요.", emoji: "📋", tip: "1순위 필요 → 2순위 저축 → 3순위 원함!" },
          { id: "e3-2-w1", type: "word", en: "필요", ko: "생활하는 데 꼭 있어야 하는 것", emoji: "✅", tip: "ㅍㅇ" },
          { id: "e3-2-w2", type: "word", en: "욕구", ko: "마음속에서 갖고 싶거나 하고 싶은 마음", emoji: "✨", tip: "ㅇㄱ" },
          { id: "e3-2-w3", type: "word", en: "우선순위", ko: "무엇을 먼저 할지 정한 차례", emoji: "🥇", tip: "ㅇㅅㅅㅇ" },
          { id: "e3-2-w4", type: "word", en: "낭비", ko: "돈이나 물건을 쓸데없이 마구 쓰는 일", emoji: "🗑️", tip: "ㄴㅂ" },
          { id: "e3-2-w5", type: "word", en: "절약", ko: "돈이나 물건을 아껴서 알맞게 쓰는 일", emoji: "🌿", tip: "ㅈㅇ" }
        ]
      },
      {
        id: "eco3-l1-3",
        number: 3,
        titleEn: "Smart Choices & Opportunity Cost",
        titleKo: "현명한 선택과 기회비용",
        subtitle: "하나를 고르면 다른 하나는 포기해야 해요",
        ...pickTheme(3),
        items: [
          { id: "e3-3-e1", type: "expression", en: "돈과 시간이 정해져 있어 다 가질 수 없음", ko: "한정된 용돈으로 둘 다 못 살 때는 하나를 골라야 해요.", emoji: "⏳", tip: "토요일 오후에 축구와 영화 중 하나를 고르는 것도 선택이에요." },
          { id: "e3-3-e2", type: "expression", en: "고르느라 포기해야 했던 가장 좋은 것", ko: "아이스크림 대신 떡볶이를 고르면 포기한 아이스크림이 기회비용이에요.", emoji: "🍦", tip: "잘 비교해서 덜 아까운 쪽을 고르면 현명해요." },
          { id: "e3-3-e3", type: "expression", en: "고르기 전에 좋은 점과 아쉬운 점 적기", ko: "장점과 단점을 나란히 비교하면 가장 좋은 선택이 보여요.", emoji: "📝", tip: "머리로만 생각할 때보다 훨씬 정확해져요." },
          { id: "e3-3-e4", type: "expression", en: "시간도 돈만큼 소중한 나의 자원", ko: "놀기·공부·잠자기 모두 하루 24시간 안에서 나눠 써요.", emoji: "⏰", tip: "시간을 계획하면 하고 싶은 일을 더 많이 할 수 있어요." },
          { id: "e3-3-e5", type: "expression", en: "스스로 고른 뒤 결과를 소중히 여기기", ko: "선택에는 늘 포기가 따르니 고른 것을 아끼고 즐겨요.", emoji: "😊", tip: "신중하게 고르고 후회하지 않는 연습을 해요." },
          { id: "e3-3-w1", type: "word", en: "선택", ko: "여럿 중에서 하나를 결정해 고르는 일", emoji: "🎯", tip: "ㅅㅌ" },
          { id: "e3-3-w2", type: "word", en: "기회비용", ko: "선택하지 못하고 포기한 가장 큰 가치", emoji: "🔀", tip: "ㄱㅎㅂㅇ" },
          { id: "e3-3-w3", type: "word", en: "비교", ko: "둘 이상의 좋은 점과 다른 점을 살핌", emoji: "⚖️", tip: "ㅂㄱ" },
          { id: "e3-3-w4", type: "word", en: "포기", ko: "하나를 택하며 다른 하나를 내려놓음", emoji: "✋", tip: "ㅍㄱ" },
          { id: "e3-3-w5", type: "word", en: "시간", ko: "돈처럼 아껴 써야 하는 소중한 자원", emoji: "⌛", tip: "ㅅㄱ" }
        ]
      },
      {
        id: "eco3-l1-4",
        number: 4,
        titleEn: "Allowance & Spending Diary",
        titleKo: "용돈 관리와 용돈기입장",
        subtitle: "들어온 돈과 쓴 돈을 적으면 돈이 새지 않아요",
        ...pickTheme(4),
        items: [
          { id: "e3-4-e1", type: "expression", en: "날짜·내용·수입·지출·잔액 적기", ko: "용돈기입장은 내 돈의 발자국을 기록하는 보물 노트예요.", emoji: "📒", tip: "잔액 = 이전 잔액 + 수입 − 지출!" },
          { id: "e3-4-e2", type: "expression", en: "용돈을 받으면 쓸 곳을 먼저 나누기", ko: "저축·필요한 것·간식·나눔으로 나누어 담으면 쉬워요.", emoji: "🗂️", tip: "봉투나 통장을 나누면 헷갈리지 않아요." },
          { id: "e3-4-e3", type: "expression", en: "쓴 돈을 그날 바로 기록하는 습관", ko: "며칠 지나면 잊어버리니 집에 와서 바로 적어요.", emoji: "✍️", tip: "영수증을 모아 두면 적기가 훨씬 편해요." },
          { id: "e3-4-e4", type: "expression", en: "남은 돈이 맞는지 저금통과 맞춰 보기", ko: "기록한 잔액과 실제 돈을 비교하면 빠진 기록을 찾아요.", emoji: "🔍", tip: "숫자가 딱 맞을 때 기분이 정말 뿌듯해요." },
          { id: "e3-4-e5", type: "expression", en: "일주일마다 가장 잘 쓴 돈 칭찬하기", ko: "무조건 아끼기보다 잘 쓴 소비를 찾으며 즐거워해요.", emoji: "🌟", tip: "아쉬운 지출 1개만 줄여도 실력이 쑥쑥 늘어요." },
          { id: "e3-4-w1", type: "word", en: "용돈", ko: "필요한 곳에 쓰라고 받는 나의 돈", emoji: "💰", tip: "ㅇㄷ" },
          { id: "e3-4-w2", type: "word", en: "수입", ko: "나에게 새로 들어온 돈", emoji: "📥", tip: "ㅅㅇ" },
          { id: "e3-4-w3", type: "word", en: "지출", ko: "물건을 사며 밖으로 나간 돈", emoji: "📤", tip: "ㅈㅊ" },
          { id: "e3-4-w4", type: "word", en: "잔액", ko: "수입에서 지출을 빼고 남은 돈", emoji: "🧮", tip: "ㅈㅇ" },
          { id: "e3-4-w5", type: "word", en: "기록", ko: "들어오고 나간 돈을 잊지 않게 적음", emoji: "📝", tip: "ㄱㄹ" }
        ]
      },
      {
        id: "eco3-l1-5",
        number: 5,
        titleEn: "Saving, Piggy Banks & Banks",
        titleKo: "저축과 저금통·은행",
        subtitle: "돈을 안전하게 보관하고 이자로 키우는 은행 여행",
        ...pickTheme(1),
        items: [
          { id: "e3-5-e1", type: "expression", en: "목표를 정하면 저축이 훨씬 신남", ko: "‘새 책 사기’, ‘생일 선물’처럼 목표와 날짜를 붙여 보세요.", emoji: "🎯", tip: "목표 그림을 저금통에 붙여 두면 동기부여 최고!" },
          { id: "e3-5-e2", type: "expression", en: "저금통보다 은행이 더 안전한 이유", ko: "은행은 돈을 안전하게 지켜 주고 맡긴 대가로 이자도 줘요.", emoji: "🏦", tip: "집에 둔 돈은 잃어버리기 쉽고 이자가 안 붙어요." },
          { id: "e3-5-e3", type: "expression", en: "은행에 돈을 맡기면 받는 고마운 이자", ko: "오래 꾸준히 맡겨 두면 원금에 이자가 더해져 커져요.", emoji: "🌱", tip: "돈이 나를 위해 조금씩 일해 주는 거예요." },
          { id: "e3-5-e4", type: "expression", en: "통장에 내 돈의 역사가 차곡차곡 기록", ko: "입금과 출금 날짜·금액이 찍혀 믿을 수 있어요.", emoji: "📘", tip: "나만의 첫 통장은 정말 멋진 보물이에요." },
          { id: "e3-5-e5", type: "expression", en: "남은 돈이 아니라 먼저 저축하기", ko: "용돈 받자마자 조금이라도 먼저 넣으면 꼭 모여요.", emoji: "🐷", tip: "작은 동전도 꾸준히 모으면 큰돈이 돼요." },
          { id: "e3-5-w1", type: "word", en: "저축", ko: "돈을 쓰지 않고 차곡차곡 모아 두는 일", emoji: "🐷", tip: "ㅈㅊ" },
          { id: "e3-5-w2", type: "word", en: "은행", ko: "돈을 안전하게 맡기고 빌려주는 곳", emoji: "🏦", tip: "ㅇㅎ" },
          { id: "e3-5-w3", type: "word", en: "통장", ko: "은행에 맡긴 돈과 내역을 적은 책", emoji: "📘", tip: "ㅌㅈ" },
          { id: "e3-5-w4", type: "word", en: "이자", ko: "은행에 돈을 맡긴 대가로 받는 돈", emoji: "➕", tip: "ㅇㅈ" },
          { id: "e3-5-w5", type: "word", en: "예금", ko: "은행 통장에 돈을 맡겨 보관하는 일", emoji: "💵", tip: "ㅇㄱ" }
        ]
      },
      {
        id: "eco3-l1-6",
        number: 6,
        titleEn: "Value of Work & Income",
        titleKo: "일과 소득의 소중함",
        subtitle: "모든 직업이 서로 돕고 땀 흘려 소득을 만들어요",
        ...pickTheme(2),
        items: [
          { id: "e3-6-e1", type: "expression", en: "열심히 일한 대가로 받는 소득", ko: "부모님과 이웃이 땀 흘려 일해서 소중한 돈을 벌어요.", emoji: "💼", tip: "물건을 함부로 쓰지 않아야 하는 이유예요." },
          { id: "e3-6-e2", type: "expression", en: "세상의 모든 직업은 서로 연결됨", ko: "농부·요리사·선생님·택배기사님이 모두 우리 생활을 지켜 줘요.", emoji: "🤝", tip: "어떤 일도 소중하지 않은 직업은 없어요." },
          { id: "e3-6-e3", type: "expression", en: "물건을 만드는 재화와 돕는 서비스", ko: "빵·옷은 재화, 머리 자르기·진료·배달은 서비스예요.", emoji: "🍞", tip: "만질 수 있으면 재화, 도움을 주면 서비스!" },
          { id: "e3-6-e4", type: "expression", en: "고맙다는 인사가 일을 더 기쁘게 함", ko: "일하시는 분들께 감사 인사를 전하는 멋진 습관을 가져요.", emoji: "🙇", tip: "따뜻한 말 한마디가 큰 힘이 돼요." },
          { id: "e3-6-e5", type: "expression", en: "나의 꿈과 잘하는 일을 미리 생각해 보기", ko: "다른 사람에게 어떤 도움을 주고 싶은지 떠올려 봐요.", emoji: "🌈", tip: "내가 좋아하고 남을 돕는 일이 멋진 직업이 돼요." },
          { id: "e3-6-w1", type: "word", en: "소득", ko: "일하거나 물건을 팔아 번 돈", emoji: "💰", tip: "ㅅㄷ" },
          { id: "e3-6-w2", type: "word", en: "직업", ko: "사람들이 생계를 위해 하는 여러 일", emoji: "👩‍⚕️", tip: "ㅈㅇ" },
          { id: "e3-6-w3", type: "word", en: "재화", ko: "빵·옷처럼 만지고 쓸 수 있는 물건", emoji: "🍎", tip: "ㅈㅎ" },
          { id: "e3-6-w4", type: "word", en: "서비스", ko: "진료·배달처럼 다른 사람을 돕는 활동", emoji: "✂️", tip: "ㅅㅂㅅ" },
          { id: "e3-6-w5", type: "word", en: "생산", ko: "재화나 서비스를 만들어 내는 일", emoji: "🏭", tip: "ㅅㅅ" }
        ]
      },
      {
        id: "eco3-l1-7",
        number: 7,
        titleEn: "Markets & Shops",
        titleKo: "시장과 가게 이야기",
        subtitle: "전통시장·마트·인터넷 시장이 모두 만나는 곳",
        ...pickTheme(3),
        items: [
          { id: "e3-7-e1", type: "expression", en: "사는 사람과 파는 사람이 만나는 시장", ko: "꼭 장터뿐 아니라 온라인 쇼핑몰도 시장이에요.", emoji: "🏪", tip: "거래가 이루어지면 어디든 시장이 될 수 있어요." },
          { id: "e3-7-e2", type: "expression", en: "정과 싱싱한 물건이 가득한 전통시장", ko: "상인과 인사하고 덤도 받으며 우리 동네 경제를 살려요.", emoji: "🧺", tip: "가까운 동네 가게를 이용하면 마을이 활발해져요." },
          { id: "e3-7-e3", type: "expression", en: "한눈에 보고 쉽게 사는 대형마트", ko: "여러 물건이 깔끔하게 정리돼 있어 비교하기 편리해요.", emoji: "🛒", tip: "필요한 것만 메모해 가면 낭비를 줄일 수 있어요." },
          { id: "e3-7-e4", type: "expression", en: "집에서도 주문하는 온라인 시장", ko: "편리하지만 직접 만져 볼 수 없어 후기와 배송비를 잘 봐요.", emoji: "📱", tip: "구매하기 전에 꼭 부모님과 상의해요." },
          { id: "e3-7-e5", type: "expression", en: "물건이 우리 집까지 오는 유통 과정", ko: "농부 → 도매시장 → 가게 → 소비자의 손을 차례로 거쳐요.", emoji: "🚚", tip: "여러 단계를 거칠수록 운송비와 수고비가 더해져요." },
          { id: "e3-7-w1", type: "word", en: "시장", ko: "물건을 사고파는 사람들이 만나는 곳", emoji: "🏬", tip: "ㅅㅈ" },
          { id: "e3-7-w2", type: "word", en: "거래", ko: "돈과 물건·서비스를 서로 주고받는 일", emoji: "🤝", tip: "ㄱㄹ" },
          { id: "e3-7-w3", type: "word", en: "소비자", ko: "돈을 내고 물건이나 서비스를 사는 사람", emoji: "🧒", tip: "ㅅㅂㅈ" },
          { id: "e3-7-w4", type: "word", en: "생산자", ko: "물건이나 서비스를 만들거나 기르는 사람", emoji: "👨‍🌾", tip: "ㅅㅅㅈ" },
          { id: "e3-7-w5", type: "word", en: "유통", ko: "물건이 생산자에서 소비자에게 오는 과정", emoji: "🚚", tip: "ㅇㅌ" }
        ]
      },
      {
        id: "eco3-l1-8",
        number: 8,
        titleEn: "Why Prices Go Up and Down",
        titleKo: "가격은 왜 오르고 내릴까",
        subtitle: "사고 싶은 마음과 준비된 물건 양의 시소 놀이",
        ...pickTheme(4),
        items: [
          { id: "e3-8-e1", type: "expression", en: "사고 싶은 사람이 많아지면 값이 오름", ko: "인기 장난감이나 제철 아닌 딸기는 값이 비싸져요.", emoji: "📈", tip: "물건이 귀할수록 서로 사려고 경쟁하기 때문이에요." },
          { id: "e3-8-e2", type: "expression", en: "물건이 많이 나오면 값이 내려감", ko: "수확이 잘된 과일이나 계절 지난 옷은 할인해서 싸져요.", emoji: "📉", tip: "팔리지 않고 남을까 봐 값을 낮추어 팔아요." },
          { id: "e3-8-e3", type: "expression", en: "날씨와 계절도 가격을 바꿈", ko: "태풍이 오면 채소가 줄어 값이 올라가고, 풍년이면 내려가요.", emoji: "🌦️", tip: "자연환경이 농산물 공급량에 큰 영향을 줘요." },
          { id: "e3-8-e4", type: "expression", en: "가격을 보고 살 때를 똑똑하게 고르기", ko: "제철 과일처럼 싸고 맛있을 때 사면 돈을 아껴요.", emoji: "🍓", tip: "세일할 때 꼭 필요한 물건만 고르면 알뜰해요." },
          { id: "e3-8-e5", type: "expression", en: "재미있는 가격표 읽기 연습", ko: "가격표에는 무게·개수·할인율이 함께 적혀 있어요.", emoji: "🏷️", tip: "‘1+1’도 정말 필요한지 먼저 확인해 봐요." },
          { id: "e3-8-w1", type: "word", en: "가격", ko: "물건을 살 때 내야 하는 돈의 값", emoji: "💲", tip: "ㄱㄱ" },
          { id: "e3-8-w2", type: "word", en: "할인", ko: "원래 값보다 일정 금액을 깎아 주는 일", emoji: "🏷️", tip: "ㅎㅇ" },
          { id: "e3-8-w3", type: "word", en: "풍년", ko: "농작물이 아주 많이 잘 자란 해", emoji: "🌾", tip: "ㅍㄴ" },
          { id: "e3-8-w4", type: "word", en: "흉년", ko: "날씨가 나빠 농작물이 적게 열린 해", emoji: "🌧️", tip: "ㅎㄴ" },
          { id: "e3-8-w5", type: "word", en: "재고", ko: "가게나 창고에 아직 안 팔리고 남은 물건", emoji: "📦", tip: "ㅈㄱ" }
        ]
      },
      {
        id: "eco3-l1-9",
        number: 9,
        titleEn: "Reading Ads Smartly",
        titleKo: "광고 똑똑하게 보기",
        subtitle: "멋진 광고 속 숨은 사실을 찾는 명탐정 소비자",
        ...pickTheme(1),
        items: [
          { id: "e3-9-e1", type: "expression", en: "광고는 좋은 점만 크게 보여 주는 편", ko: "물건을 팔려고 멋진 음악과 배우를 써서 눈길을 끌어요.", emoji: "📺", tip: "광고 속 장면이 실제와 똑같지 않을 수도 있어요." },
          { id: "e3-9-e2", type: "expression", en: "광고의 도움: 새 물건 정보 알기", ko: "새로운 책이나 전시회 소식을 쉽게 알 수 있어 좋은 점도 있어요.", emoji: "💡", tip: "광고는 나쁜 게 아니라 잘 가려서 봐야 하는 정보예요." },
          { id: "e3-9-e3", type: "expression", en: "‘오늘만 할인!’ 말에 서두르지 않기", ko: "마음을 급하게 만들어 충동구매하게 하는 표현을 조심해요.", emoji: "⏰", tip: "정말 필요 없으면 100% 할인도 살 필요 없어요." },
          { id: "e3-9-e4", type: "expression", en: "작은 글씨와 진짜 후기 함께 확인하기", ko: "‘연출된 이미지입니다’, ‘별도 구매’ 같은 작은 글씨를 읽어요.", emoji: "🔎", tip: "가격에 무엇이 포함됐는지 꼭 확인해요." },
          { id: "e3-9-e5", type: "expression", en: "연예인이 쓰는 것과 내 필요는 다름", ko: "좋아하는 캐릭터가 그려져 있어도 먼저 품질과 필요를 봐요.", emoji: "⭐", tip: "캐릭터 값 때문에 훨씬 비싼 경우도 많아요." },
          { id: "e3-9-w1", type: "word", en: "광고", ko: "물건이나 서비스를 널리 알리는 활동", emoji: "📣", tip: "ㄱㄱ" },
          { id: "e3-9-w2", type: "word", en: "정보", ko: "선택에 도움이 되는 여러 사실과 소식", emoji: "ℹ️", tip: "ㅈㅂ" },
          { id: "e3-9-w3", type: "word", en: "후기", ko: "먼저 써 본 사람들이 남긴 솔직한 이야기", emoji: "💬", tip: "ㅎㄱ" },
          { id: "e3-9-w4", type: "word", en: "과장", ko: "실제보다 지나치게 크게 부풀리는 일", emoji: "🎈", tip: "ㄱㅈ" },
          { id: "e3-9-w5", type: "word", en: "품질", ko: "물건이 얼마나 튼튼하고 좋은지 나타내는 수준", emoji: "🏅", tip: "ㅍㅈ" }
        ]
      },
      {
        id: "eco3-l1-10",
        number: 10,
        titleEn: "Cash, Cards & Receipts",
        titleKo: "현금과 카드, 영수증",
        subtitle: "결제할 때 거스름돈과 영수증을 꼭 확인해요",
        ...pickTheme(2),
        items: [
          { id: "e3-10-e1", type: "expression", en: "현금을 낼 때는 거스름돈 바로 세기", ko: "낸 돈에서 물건값을 뺀 금액을 정확히 받았는지 확인해요.", emoji: "🪙", tip: "예: 5,000원 내고 3,200원 사면 거스름돈은 1,800원!" },
          { id: "e3-10-e2", type: "expression", en: "카드로 결제해도 내 돈이 줄어듦", ko: "카드는 마법이 아니에요! 통장에 있던 진짜 돈이 빠져나가요.", emoji: "💳", tip: "결제할 때마다 얼마 남았는지 함께 확인해요." },
          { id: "e3-10-e3", type: "expression", en: "영수증은 구매를 증명하는 약속 종이", ko: "물건에 문제가 있어 바꾸거나 돌려받을 때 꼭 필요해요.", emoji: "🧾", tip: "가격이 잘못 찍혔는지도 영수증으로 확인할 수 있어요." },
          { id: "e3-10-e4", type: "expression", en: "영수증 버릴 땐 개인정보 조심하기", ko: "카드 번호나 이름 일부가 보일 수 있으니 잘 찢어 버려요.", emoji: "🔐", tip: "요즘은 종이 아끼는 전자영수증도 많이 써요." },
          { id: "e3-10-e5", type: "expression", en: "용돈기입장에 쓸 금액의 든든한 힌트", ko: "모아 둔 영수증만 보면 오늘 쓴 돈이 한눈에 정리돼요.", emoji: "📒", tip: "영수증 = 돈 관리 탐정의 증거 자료!" },
          { id: "e3-10-w1", type: "word", en: "현금", ko: "손으로 직접 주고받는 동전과 지폐", emoji: "💵", tip: "ㅎㄱ" },
          { id: "e3-10-w2", type: "word", en: "카드", ko: "현금 대신 결제할 때 쓰는 플라스틱 카드", emoji: "💳", tip: "ㅋㄷ" },
          { id: "e3-10-w3", type: "word", en: "거스름돈", ko: "낸 돈이 값보다 많아 돌려받는 돈", emoji: "🪙", tip: "ㄱㅅㄹㄷ" },
          { id: "e3-10-w4", type: "word", en: "영수증", ko: "무엇을 얼마에 샀는지 적힌 확인 종이", emoji: "🧾", tip: "ㅇㅅㅈ" },
          { id: "e3-10-w5", type: "word", en: "환불", ko: "물건을 돌려주고 낸 돈을 되받는 일", emoji: "↩️", tip: "ㅎㅂ" }
        ]
      },
      {
        id: "eco3-l1-11",
        number: 11,
        titleEn: "Neighborhood Facilities & Taxes",
        titleKo: "우리 동네 공공시설과 세금",
        subtitle: "어른들이 모은 세금으로 만드는 도서관·놀이터·도로",
        ...pickTheme(3),
        items: [
          { id: "e3-11-e1", type: "expression", en: "함께 쓰는 도서관·공원·소방서", ko: "모두가 편리하고 안전하게 살도록 세금으로 만든 시설이에요.", emoji: "📚", tip: "학교와 신호등, 가로등도 모두 세금으로 만들었어요." },
          { id: "e3-11-e2", type: "expression", en: "어른들이 함께 모으는 약속의 돈, 세금", ko: "나라와 동네가 필요한 일을 하려면 함께 힘을 모아야 해요.", emoji: "🏛️", tip: "우리도 과자를 살 때 작은 세금을 함께 내고 있어요." },
          { id: "e3-11-e3", type: "expression", en: "함께 쓰는 물건은 내 것처럼 아끼기", ko: "놀이터 기구나 도서관 책이 망가지면 다시 세금으로 고쳐야 해요.", emoji: "🌳", tip: "아껴 쓰면 그 돈으로 더 멋진 시설을 만들 수 있어요." },
          { id: "e3-11-e4", type: "expression", en: "소방관·경찰관님을 돕는 소중한 예산", ko: "불이 나거나 위험할 때 바로 도와주시는 분들도 세금 덕분에 활동해요.", emoji: "🚒", tip: "고마운 마음을 갖고 규칙을 잘 지켜요." },
          { id: "e3-11-e5", type: "expression", en: "공공시설의 규칙을 지키는 멋진 어린이", ko: "도서관에서 조용히, 공원에 쓰레기 버리지 않기가 시작이에요.", emoji: "✨", tip: "모두의 시설을 모두가 즐겁게 쓰는 비법이에요." },
          { id: "e3-11-w1", type: "word", en: "세금", ko: "모두가 함께 잘 살려고 나라에 내는 돈", emoji: "💰", tip: "ㅅㄱ" },
          { id: "e3-11-w2", type: "word", en: "도서관", ko: "모두가 책을 빌려 읽는 공공시설", emoji: "📚", tip: "ㄷㅅㄱ" },
          { id: "e3-11-w3", type: "word", en: "공원", ko: "동네 사람이 쉬고 노는 열린 공간", emoji: "🌳", tip: "ㄱㅇ" },
          { id: "e3-11-w4", type: "word", en: "소방서", ko: "불을 끄고 위급한 사람을 구하는 곳", emoji: "🚒", tip: "ㅅㅂㅅ" },
          { id: "e3-11-w5", type: "word", en: "규칙", ko: "모두가 함께 지키기로 한 약속", emoji: "📏", tip: "ㄱㅊ" }
        ]
      },
      {
        id: "eco3-l1-12",
        number: 12,
        titleEn: "Sharing & Eco-Friendly Consumption",
        titleKo: "나눔과 환경 소비",
        subtitle: "지구를 지키고 이웃과 따뜻함을 나누는 멋진 어린이 경제",
        ...pickTheme(4),
        items: [
          { id: "e3-12-e1", type: "expression", en: "쓰레기를 줄이고 다시 쓰는 습관", ko: "장바구니와 텀블러를 쓰면 돈도 아끼고 지구도 건강해져요.", emoji: "♻️", tip: "일회용 컵 대신 내 물병을 챙겨요." },
          { id: "e3-12-e2", type: "expression", en: "작아진 옷과 장난감을 이웃과 나누기", ko: "나눔장터나 기부로 물건이 새 주인을 만나 오래 쓰여요.", emoji: "🎁", tip: "버리면 쓰레기지만 나누면 보물이 돼요." },
          { id: "e3-12-e3", type: "expression", en: "전기·물·종이를 아끼는 것도 절약", ko: "안 쓰는 방 불을 끄면 에너지도 아끼고 요금도 줄어들어요.", emoji: "💡", tip: "작은 실천이 우리 집과 지구를 함께 지켜요." },
          { id: "e3-12-e4", type: "expression", en: "용돈의 작은 일부를 기부해 보기", ko: "어려운 이웃이나 동물을 돕는 기부는 마음까지 부자로 만들어요.", emoji: "❤️", tip: "금액이 작아도 꾸준히 나누는 마음이 가장 커요." },
          { id: "e3-12-e5", type: "expression", en: "오래 튼튼하게 쓸 수 있는 물건 고르기", ko: "금방 망가지는 싼 물건보다 오래 쓰는 물건이 더 친환경적이에요.", emoji: "🌍", tip: "환경도 살리고 내 용돈도 아끼는 똑똑한 소비!" },
          { id: "e3-12-w1", type: "word", en: "나눔", ko: "내가 가진 것을 이웃과 함께 나누는 일", emoji: "🤲", tip: "ㄴㄴ" },
          { id: "e3-12-w2", type: "word", en: "기부", ko: "도움이 필요한 곳에 돈이나 물건을 보냄", emoji: "💝", tip: "ㄱㅂ" },
          { id: "e3-12-w3", type: "word", en: "재활용", ko: "다 쓴 물건을 모아 다시 자원으로 쓰는 일", emoji: "♻️", tip: "ㅈㅎㅇ" },
          { id: "e3-12-w4", type: "word", en: "친환경", ko: "자연을 해치지 않고 지구를 지키는 태도", emoji: "🌱", tip: "ㅊㅎㄱ" },
          { id: "e3-12-w5", type: "word", en: "장바구니", ko: "일회용 봉투 대신 쓰는 여러 번 쓰는 가방", emoji: "🛍️", tip: "ㅈㅂㄱㄴ" }
        ]
      }
    ]
  },
  CHANA_ECONOMY_LV2_COURSE
];
