import { YUHA_ECONOMY_LV2_COURSE } from "./economy-lv2-data.js?v=72";

// 초등학교 5학년 경제금융 Level 1 & Level 2 (각 12레슨 × 10항목 = 레벨당 120항목)
// - 각 단원 expression 5개: 핵심 경제금융 원리·표현
// - 각 단원 word 5개: 한글 전용 핵심 용어 (초성 주관식 호환 · 띄어쓰기 없음 · 6자 이하)

const ECO_PALETTE = [
  { accent: "#047857", accentSoft: "#ecfdf5", accentInk: "#065f46" },
  { accent: "#059669", accentSoft: "#d1fae5", accentInk: "#065f46" },
  { accent: "#15803d", accentSoft: "#f0fdf4", accentInk: "#14532d" },
  { accent: "#0f766e", accentSoft: "#f0fdfa", accentInk: "#134e4a" }
];

const pickTheme = (n) => ECO_PALETTE[(n - 1) % ECO_PALETTE.length];

export const YUHA_ECONOMY_COURSES = [
  {
    id: "eco5-lv1",
    badge: "Level 1",
    title: "5학년 경제금융",
    examId: "eco5-lv1-exam",
    lessons: [
      {
        id: "eco5-l1-1",
        number: 1,
        titleEn: "Scarcity & Opportunity Cost",
        titleKo: "희소성과 기회비용",
        subtitle: "자원이 한정되어 있기 때문에 생기는 선택의 원리",
        ...pickTheme(1),
        items: [
          { id: "e5-1-e1", type: "expression", en: "원하는 것에 비해 자원이 부족한 상태", ko: "돈·시간·자원이 모두 한정되어 있어 희소성이 생겨요.", emoji: "⚖️", tip: "희소성은 ‘무조건 적은 것’이 아니라 ‘필요보다 부족한 것’이에요." },
          { id: "e5-1-e2", type: "expression", en: "하나를 선택할 때 포기하는 가장 큰 가치", ko: "기회비용은 선택하지 못한 대안 중 가장 아까운 가치예요.", emoji: "🤔", tip: "용돈 5,000원으로 책을 사면, 포기한 영화 관람이 기회비용이에요." },
          { id: "e5-1-e3", type: "expression", en: "이미 써서 돌려받을 수 없는 돈", ko: "매몰비용은 앞으로의 선택에 영향을 주면 안 돼요.", emoji: "🕳️", tip: "재미없는 영화라도 이미 낸 표값 때문에 억지로 볼 필요는 없어요." },
          { id: "e5-1-e4", type: "expression", en: "자원이 부족해 반드시 선택이 필요함", ko: "희소성 때문에 우리는 늘 우선순위를 정해 선택해요.", emoji: "🧭", tip: "시간도 하루 24시간으로 한정된 소중한 자원이에요." },
          { id: "e5-1-e5", type: "expression", en: "편익이 비용보다 큰지 비교하기", ko: "얻는 만족(편익)과 포기하는 가치(비용)를 따져 선택해요.", emoji: "📊", tip: "편익 > 기회비용일 때 합리적인 선택이에요." },
          { id: "e5-1-w1", type: "word", en: "희소성", ko: "원하는 양에 비해 자원이 부족한 성질", emoji: "💎", tip: "ㅅㅅ → ㅎㅅㅅ" },
          { id: "e5-1-w2", type: "word", en: "기회비용", ko: "선택으로 인해 포기한 대안 중 가장 큰 가치", emoji: "🔀", tip: "ㄱㅎㅂㅇ" },
          { id: "e5-1-w3", type: "word", en: "매몰비용", ko: "이미 지출되어 되돌릴 수 없는 비용", emoji: "💸", tip: "ㅁㅁㅂㅇ" },
          { id: "e5-1-w4", type: "word", en: "선택", ko: "여러 대안 가운데 하나를 고르는 일", emoji: "✅", tip: "ㅅㅌ" },
          { id: "e5-1-w5", type: "word", en: "자원", ko: "생활과 생산에 필요한 돈·시간·물건", emoji: "🌱", tip: "ㅈㅇ" }
        ]
      },
      {
        id: "eco5-l1-2",
        number: 2,
        titleEn: "Supply, Demand & Market Price",
        titleKo: "수요와 공급, 시장가격",
        subtitle: "사고자 하는 힘과 팔고자 하는 힘이 만나는 시장",
        ...pickTheme(2),
        items: [
          { id: "e5-2-e1", type: "expression", en: "사고자 하는 사람이 많으면 가격이 오름", ko: "수요가 공급보다 많으면 가격 상승 압력이 커져요.", emoji: "📈", tip: "유행하는 한정판 굿즈는 가격이 쉽게 올라가요." },
          { id: "e5-2-e2", type: "expression", en: "팔고자 하는 물건이 많으면 가격이 내림", ko: "공급이 수요보다 많으면 재고를 팔기 위해 가격을 내려요.", emoji: "📉", tip: "제철 과일이 풍년이면 값이 싸져요." },
          { id: "e5-2-e3", type: "expression", en: "수요량과 공급량이 같아지는 가격", ko: "시장에서 거래가 가장 원활하게 이루어지는 균형가격이에요.", emoji: "🎯", tip: "남거나 모자라는 물건 없이 딱 맞는 지점이에요." },
          { id: "e5-2-e4", type: "expression", en: "물건이 남는 상태가 되면 할인 시작", ko: "초과공급이 생기면 판매자들이 가격을 낮춰 경쟁해요.", emoji: "🏷️", tip: "계절이 지난 옷을 세일하는 이유예요." },
          { id: "e5-2-e5", type: "expression", en: "가격은 시장의 신호등 역할", ko: "가격이 오르면 더 만들고, 내리면 덜 만들도록 알려 줘요.", emoji: "🚦", tip: "가격이 생산자와 소비자의 행동을 자연스럽게 조절해요." },
          { id: "e5-2-w1", type: "word", en: "수요", ko: "일정 가격에 물건을 사려고 하는 욕구", emoji: "🛒", tip: "ㅅㅇ" },
          { id: "e5-2-w2", type: "word", en: "공급", ko: "일정 가격에 물건을 팔려고 내놓는 일", emoji: "📦", tip: "ㄱㄱ" },
          { id: "e5-2-w3", type: "word", en: "시장가격", ko: "수요와 공급이 만나 정해지는 가격", emoji: "💲", tip: "ㅅㅈㄱㄱ" },
          { id: "e5-2-w4", type: "word", en: "균형", ko: "수요와 공급이 서로 같아 안정된 상태", emoji: "⚖️", tip: "ㄱㅎ" },
          { id: "e5-2-w5", type: "word", en: "경쟁", ko: "더 좋은 조건으로 거래하려고 겨루는 일", emoji: "🏁", tip: "ㄱㅈ" }
        ]
      },
      {
        id: "eco5-l1-3",
        number: 3,
        titleEn: "Income & Rational Consumption",
        titleKo: "소득과 합리적 소비",
        subtitle: "땀 흘려 번 돈을 똑똑하고 계획적으로 쓰기",
        ...pickTheme(3),
        items: [
          { id: "e5-3-e1", type: "expression", en: "일해서 얻는 근로소득과 기타 소득", ko: "소득에는 근로·사업·재산·이전소득이 있어요.", emoji: "💼", tip: "월급은 근로소득, 은행 이자는 재산소득이에요." },
          { id: "e5-3-e2", type: "expression", en: "비용과 만족을 비교해 고르는 소비", ko: "합리적 소비는 같은 값이면 품질 좋고 만족 큰 것을 고르는 일이에요.", emoji: "🧠", tip: "가격만 싼 것보다 품질·수명까지 함께 따져요." },
          { id: "e5-3-e3", type: "expression", en: "남을 따라 사거나 뽐내며 쓰는 소비", ko: "과시소비·모방소비는 내 형편과 필요를 잊게 만들어요.", emoji: "🦚", tip: "친구 따라 무리하게 사는 건 비합리적 소비예요." },
          { id: "e5-3-e4", type: "expression", en: "단위 가격을 비교해 알뜰하게 고르기", ko: "100g당 가격처럼 기준을 같게 맞추면 비교가 정확해져요.", emoji: "🔍", tip: "큰 봉지가 항상 더 싼 것은 아니니 꼭 나눠 봐요." },
          { id: "e5-3-e5", type: "expression", en: "환경과 이웃을 함께 생각하는 소비", ko: "착한 소비는 공정무역·친환경 제품처럼 사회에 도움을 줘요.", emoji: "🌍", tip: "내 만족뿐 아니라 사회 전체의 이익도 살펴요." },
          { id: "e5-3-w1", type: "word", en: "소득", ko: "일이나 자산을 통해 얻는 수입", emoji: "💰", tip: "ㅅㄷ" },
          { id: "e5-3-w2", type: "word", en: "소비", ko: "만족을 얻기 위해 돈과 물건을 쓰는 일", emoji: "🛍️", tip: "ㅅㅂ" },
          { id: "e5-3-w3", type: "word", en: "충동구매", ko: "계획 없이 순간 기분으로 물건을 사는 일", emoji: "⚡", tip: "ㅊㄷㄱㅁ" },
          { id: "e5-3-w4", type: "word", en: "과시소비", ko: "남에게 자랑하려고 비싼 것을 사는 소비", emoji: "👑", tip: "ㄱㅅㅅㅂ" },
          { id: "e5-3-w5", type: "word", en: "편익", ko: "선택이나 소비로 얻는 이익과 만족", emoji: "😊", tip: "ㅍㅇ" }
        ]
      },
      {
        id: "eco5-l1-4",
        number: 4,
        titleEn: "Budgeting & Saving",
        titleKo: "예산 세우기와 저축",
        subtitle: "먼저 저축하고 계획 안에서 쓰는 돈 관리 습관",
        ...pickTheme(4),
        items: [
          { id: "e5-4-e1", type: "expression", en: "수입에서 저축을 먼저 떼어 놓기", ko: "쓰고 남은 돈을 모으기보다 ‘선저축 후지출’이 훨씬 잘 모여요.", emoji: "🐷", tip: "용돈의 20~30%를 먼저 저축 통장에 넣어 보세요." },
          { id: "e5-4-e2", type: "expression", en: "정해진 기간의 수입과 지출 계획표", ko: "예산을 세우면 어디에 얼마를 쓸지 한눈에 관리할 수 있어요.", emoji: "📋", tip: "예산 = 예상 수입과 지출의 계획표예요." },
          { id: "e5-4-e3", type: "expression", en: "꼭 써야 하는 고정지출 구분하기", ko: "준비물·교통비처럼 필수 지출과 선택 지출을 나눠요.", emoji: "📌", tip: "필수 지출을 먼저 확보한 뒤 선택 지출을 정해요." },
          { id: "e5-4-e4", type: "expression", en: "갑자기 생길 일을 대비한 비상금", ko: "비상금이 있으면 예기치 않은 지출에도 당황하지 않아요.", emoji: "☂️", tip: "비를 맞지 않으려고 미리 챙기는 우산 같은 돈이에요." },
          { id: "e5-4-e5", type: "expression", en: "결산으로 다음 달 계획 고치기", ko: "실제 쓴 금액(결산)을 예산과 비교해 낭비를 찾아요.", emoji: "📝", tip: "계획 → 실행 → 점검의 순서가 돈 관리의 핵심이에요." },
          { id: "e5-4-w1", type: "word", en: "예산", ko: "앞으로의 수입과 지출에 대한 계획", emoji: "🗓️", tip: "ㅇㅅ" },
          { id: "e5-4-w2", type: "word", en: "결산", ko: "실제로 들어오고 나간 돈을 정리하는 일", emoji: "🧾", tip: "ㄱㅅ" },
          { id: "e5-4-w3", type: "word", en: "저축", ko: "소득의 일부를 쓰지 않고 모아 두는 일", emoji: "🏦", tip: "ㅈㅊ" },
          { id: "e5-4-w4", type: "word", en: "지출", ko: "물건이나 서비스를 사며 돈을 내보내는 일", emoji: "📤", tip: "ㅈㅊ" },
          { id: "e5-4-w5", type: "word", en: "비상금", ko: "갑작스러운 일을 대비해 따로 모은 돈", emoji: "🛟", tip: "ㅂㅅㄱ" }
        ]
      },
      {
        id: "eco5-l1-5",
        number: 5,
        titleEn: "Banks, Interest & Compounding",
        titleKo: "은행과 이자·복리",
        subtitle: "은행이 하는 일과 눈덩이처럼 불어나는 복리의 힘",
        ...pickTheme(1),
        items: [
          { id: "e5-5-e1", type: "expression", en: "예금을 받아 필요한 곳에 빌려주는 은행", ko: "은행은 예금자에게 이자를 주고, 대출자에게 이자를 받아요.", emoji: "🏦", tip: "대출이자율이 예금이자율보다 높아 은행이 운영돼요." },
          { id: "e5-5-e2", type: "expression", en: "원금에만 붙는 이자는 단리", ko: "단리는 매번 처음 맡긴 원금에 대해서만 이자를 계산해요.", emoji: "📏", tip: "100만 원에 연 10% 단리면 매년 10만 원씩 똑같이 붙어요." },
          { id: "e5-5-e3", type: "expression", en: "원금과 이자를 합한 금액에 붙는 복리", ko: "복리는 이자에 이자가 붙어 시간이 갈수록 크게 불어나요.", emoji: "⛄", tip: "시간이 길수록 눈덩이 효과가 엄청나게 커져요." },
          { id: "e5-5-e4", type: "expression", en: "매달 일정 금액을 모아 만기에 받는 적금", ko: "목돈을 모을 때는 정기적금, 이미 있는 목돈은 정기예금이에요.", emoji: "📆", tip: "적금은 ‘차곡차곡 쌓기’, 예금은 ‘한꺼번에 맡기기’예요." },
          { id: "e5-5-e5", type: "expression", en: "금융회사가 망해도 보호받는 예금자보호", ko: "정해진 한도 안에서 나라가 예금 원금과 이자를 지켜 줘요.", emoji: "🛡️", tip: "우리나라는 예금자보호제도가 있어 안심하고 저축해요." },
          { id: "e5-5-w1", type: "word", en: "원금", ko: "처음 은행에 맡기거나 빌린 본래 돈", emoji: "💵", tip: "ㅇㄱ" },
          { id: "e5-5-w2", type: "word", en: "이자", ko: "돈을 맡기거나 빌린 대가로 주고받는 돈", emoji: "➕", tip: "ㅇㅈ" },
          { id: "e5-5-w3", type: "word", en: "단리", ko: "원금에만 일정하게 이자가 붙는 방식", emoji: "➖", tip: "ㄷㄹ" },
          { id: "e5-5-w4", type: "word", en: "복리", ko: "원금과 불어난 이자에 다시 이자가 붙는 방식", emoji: "📈", tip: "ㅂㄹ" },
          { id: "e5-5-w5", type: "word", en: "대출", ko: "이자를 갚기로 하고 은행에서 돈을 빌리는 일", emoji: "🤝", tip: "ㄷㅊ" }
        ]
      },
      {
        id: "eco5-l1-6",
        number: 6,
        titleEn: "Prices & Inflation",
        titleKo: "물가와 인플레이션",
        subtitle: "물건값이 전체적으로 오를 때 내 돈의 가치 변화",
        ...pickTheme(2),
        items: [
          { id: "e5-6-e1", type: "expression", en: "여러 물건의 평균적인 가격 수준", ko: "한두 물건이 아니라 사회 전체 가격의 평균이 물가예요.", emoji: "📊", tip: "딸기 한 팩만 비싼 게 아니라 장바구니 전체 가격을 봐요." },
          { id: "e5-6-e2", type: "expression", en: "물가가 계속 오르면 돈의 가치는 떨어짐", ko: "같은 1,000원으로 살 수 있는 물건이 줄어드는 현상이에요.", emoji: "🎈", tip: "인플레이션 = 물가 상승 + 돈 가치 하락이에요." },
          { id: "e5-6-e3", type: "expression", en: "물가가 꾸준히 내리는 디플레이션", ko: "물건값이 너무 내려가면 기업 이익이 줄고 경기가 식을 수 있어요.", emoji: "🥶", tip: "안 오르는 것도 지나치게 내리는 것도 경제에 부담이에요." },
          { id: "e5-6-e4", type: "expression", en: "원자재 가격이 올라 물가가 뛰는 경우", ko: "기름값·밀가루값이 오르면 과자·빵·운송비도 함께 올라요.", emoji: "⛽", tip: "만드는 비용이 늘어나면 판매 가격도 오르기 쉬워요." },
          { id: "e5-6-e5", type: "expression", en: "시중에 돈이 너무 많이 풀릴 때", ko: "돈의 양이 갑자기 늘어나면 물건을 사려는 힘이 커져 물가가 올라요.", emoji: "🖨️", tip: "중앙은행은 기준금리로 돈의 양과 물가를 조절해요." },
          { id: "e5-6-w1", type: "word", en: "물가", ko: "시장의 여러 상품 가격을 평균한 수준", emoji: "🏷️", tip: "ㅁㄱ" },
          { id: "e5-6-w2", type: "word", en: "화폐가치", ko: "일정한 돈으로 물건을 살 수 있는 힘", emoji: "💪", tip: "ㅎㅍㄱㅊ" },
          { id: "e5-6-w3", type: "word", en: "금리", ko: "원금에 대한 이자의 비율", emoji: "％", tip: "ㄱㄹ" },
          { id: "e5-6-w4", type: "word", en: "중앙은행", ko: "나라의 화폐를 발행하고 물가를 관리하는 은행", emoji: "🏛️", tip: "ㅈㅇㅇㅎ" },
          { id: "e5-6-w5", type: "word", en: "경기", ko: "나라 경제 전체의 활발하거나 침체된 상태", emoji: "🌤️", tip: "ㄱㄱ" }
        ]
      },
      {
        id: "eco5-l1-7",
        number: 7,
        titleEn: "Credit & Payment Methods",
        titleKo: "신용과 결제 수단",
        subtitle: "약속을 지켜 쌓는 신용과 체크카드·신용카드의 차이",
        ...pickTheme(3),
        items: [
          { id: "e5-7-e1", type: "expression", en: "약속한 날에 돈을 갚을 수 있는 믿음", ko: "신용은 한 번 깨지면 다시 쌓기 어렵기 때문에 평소 관리가 중요해요.", emoji: "🤝", tip: "작은 약속·연체 없는 습관이 신용을 키워 줘요." },
          { id: "e5-7-e2", type: "expression", en: "내 통장 잔액 안에서 바로 빠지는 카드", ko: "체크카드는 통장에 들어 있는 돈만큼만 결제돼 과소비를 막아 줘요.", emoji: "💳", tip: "초·중학생에게 알맞은 안전한 결제 수단이에요." },
          { id: "e5-7-e3", type: "expression", en: "먼저 쓰고 다음 달에 갚는 신용카드", ko: "신용카드는 외상으로 사는 것이라 갚을 능력을 넘으면 빚이 돼요.", emoji: "⚠️", tip: "결제일에 돈이 부족하면 연체 이자와 신용 하락이 생겨요." },
          { id: "e5-7-e4", type: "expression", en: "간편결제·모바일페이도 실제 돈이 나감", ko: "화면 터치로 쉽게 내도 현금과 똑같이 내 통장에서 빠져나가요.", emoji: "📱", tip: "눈에 안 보인다고 더 많이 쓰지 않도록 결제 내역을 확인해요." },
          { id: "e5-7-e5", type: "expression", en: "갚지 못한 빚이 쌓이는 연체의 위험", ko: "연체는 높은 이자와 신용점수 하락으로 이어져 큰 불편이 생겨요.", emoji: "🚨", tip: "갚을 날짜를 꼭 달력에 기록하고 지켜야 해요." },
          { id: "e5-7-w1", type: "word", en: "신용", ko: "약속을 잘 지킬 것이라는 경제적 믿음", emoji: "🌟", tip: "ㅅㅇ" },
          { id: "e5-7-w2", type: "word", en: "체크카드", ko: "계좌 잔액만큼 바로 결제되는 카드", emoji: "💚", tip: "ㅊㅋㅋㄷ" },
          { id: "e5-7-w3", type: "word", en: "신용카드", ko: "먼저 결제하고 나중에 한꺼번에 갚는 카드", emoji: "💳", tip: "ㅅㅇㅋㄷ" },
          { id: "e5-7-w4", type: "word", en: "연체", ko: "약속한 날짜까지 돈을 갚지 못하는 일", emoji: "⏰", tip: "ㅇㅊ" },
          { id: "e5-7-w5", type: "word", en: "부채", ko: "다른 사람이나 은행에 갚아야 할 빚", emoji: "⚖️", tip: "ㅂㅊ" }
        ]
      },
      {
        id: "eco5-l1-8",
        number: 8,
        titleEn: "Taxes & Public Goods",
        titleKo: "세금과 공공재",
        subtitle: "함께 내고 함께 누리는 도로·학교·소방의 경제 원리",
        ...pickTheme(4),
        items: [
          { id: "e5-8-e1", type: "expression", en: "모두의 안전과 복지를 위해 내는 돈", ko: "세금은 나라와 지방자치단체가 공공서비스를 운영하려고 걷는 돈이에요.", emoji: "🏛️", tip: "국세는 나라가, 지방세는 시·도·군이 걷어요." },
          { id: "e5-8-e2", type: "expression", en: "누구나 함께 쓰는 도로·공원·가로등", ko: "공공재는 한 사람이 써도 줄지 않고 돈을 안 내도 막기 어려워요.", emoji: "🌳", tip: "기업이 이익을 내기 어려워 정부가 세금으로 만들어요." },
          { id: "e5-8-e3", type: "expression", en: "물건값에 포함된 부가가치세", ko: "과자를 살 때 낸 영수증에는 소비세의 일종인 부가가치세가 들어 있어요.", emoji: "🧾", tip: "물건을 살 때 내는 세금을 간접세라고 해요." },
          { id: "e5-8-e4", type: "expression", en: "소득이 많을수록 더 높은 비율로 내는 세금", ko: "소득세는 형편에 맞게 부담해 사회의 격차를 줄이는 역할을 해요.", emoji: "⚖️", tip: "능력에 따라 나누어 부담하는 누진 원리가 쓰여요." },
          { id: "e5-8-e5", type: "expression", en: "대가 없이 혜택만 누리려는 무임승차", ko: "세금이나 규칙을 피하고 혜택만 누리면 공공서비스가 무너져요.", emoji: "🚫", tip: "정직하게 세금을 내고 공공시설을 아껴 써야 해요." },
          { id: "e5-8-w1", type: "word", en: "세금", ko: "국가 운영과 공공복지를 위해 걷는 돈", emoji: "💰", tip: "ㅅㄱ" },
          { id: "e5-8-w2", type: "word", en: "공공재", ko: "모든 사람이 함께 이용하는 시설과 서비스", emoji: "🌉", tip: "ㄱㄱㅈ" },
          { id: "e5-8-w3", type: "word", en: "국세", ko: "중앙정부가 걷어 나라 전체에 쓰는 세금", emoji: "🇰🇷", tip: "ㄱㅅ" },
          { id: "e5-8-w4", type: "word", en: "지방세", ko: "지방자치단체가 걷어 우리 지역에 쓰는 세금", emoji: "🏘️", tip: "ㅈㅂㅅ" },
          { id: "e5-8-w5", type: "word", en: "무임승차", ko: "부담 없이 혜택만 누리려는 행동", emoji: "🚌", tip: "ㅁㅇㅅㅊ" }
        ]
      },
      {
        id: "eco5-l1-9",
        number: 9,
        titleEn: "Firms, Entrepreneurship & Profit",
        titleKo: "기업과 창업·이윤",
        subtitle: "상품을 만들어 가치를 키우는 기업과 도전하는 기업가 정신",
        ...pickTheme(1),
        items: [
          { id: "e5-9-e1", type: "expression", en: "총수입에서 비용을 뺀 나머지가 이윤", ko: "기업은 손님이 낸 매출(총수입)에서 재료·월급 등 비용을 빼 이윤을 남겨요.", emoji: "🧮", tip: "이윤 = 매출 − 비용! 매출이 커도 비용이 더 크면 손해예요." },
          { id: "e5-9-e2", type: "expression", en: "새로운 아이디어로 문제를 푸는 도전", ko: "기업가 정신은 불편함을 발견해 새 상품·서비스를 만드는 태도예요.", emoji: "🚀", tip: "창의성·도전·책임감이 핵심이에요." },
          { id: "e5-9-e3", type: "expression", en: "노동·토지·자본을 합쳐 상품을 생산", ko: "기업은 일하는 사람과 장소, 기계·돈을 모아 재화와 서비스를 만들어요.", emoji: "🏭", tip: "생산요소 3가지: 노동, 토지, 자본이에요." },
          { id: "e5-9-e4", type: "expression", en: "환경과 이웃을 돌보는 사회적 책임", ko: "건강한 기업은 정직한 품질, 직원 안전, 환경 보호까지 함께 지켜요.", emoji: "🌱", tip: "돈만 버는 기업보다 오래 사랑받는 기업이 강해요." },
          { id: "e5-9-e5", type: "expression", en: "일자리와 세금으로 사회와 함께 성장", ko: "기업이 잘되면 직원 월급과 세금이 늘고 경제 전체가 활기차져요.", emoji: "🤝", tip: "가계·기업·정부가 서로 주고받으며 순환해요." },
          { id: "e5-9-w1", type: "word", en: "기업", ko: "이윤을 목표로 재화와 서비스를 만드는 조직", emoji: "🏢", tip: "ㄱㅇ" },
          { id: "e5-9-w2", type: "word", en: "이윤", ko: "매출에서 모든 생산 비용을 뺀 순이익", emoji: "📈", tip: "ㅇㅇ" },
          { id: "e5-9-w3", type: "word", en: "매출", ko: "물건이나 서비스를 팔아 얻은 총수입", emoji: "💵", tip: "ㅁㅊ" },
          { id: "e5-9-w4", type: "word", en: "창업", ko: "새 아이디어로 기업이나 가게를 여는 일", emoji: "💡", tip: "ㅊㅇ" },
          { id: "e5-9-w5", type: "word", en: "자본", ko: "생산에 필요한 기계·시설·돈", emoji: "⚙️", tip: "ㅈㅂ" }
        ]
      },
      {
        id: "eco5-l1-10",
        number: 10,
        titleEn: "Saving vs. Investing Basics",
        titleKo: "저축과 투자의 기초",
        subtitle: "안전한 저축과 위험·수익이 함께 있는 투자의 균형",
        ...pickTheme(2),
        items: [
          { id: "e5-10-e1", type: "expression", en: "원금을 지키며 이자를 받는 저축", ko: "저축은 원금 손실 위험이 거의 없지만 수익률이 비교적 낮아요.", emoji: "🛟", tip: "곧 써야 할 돈이나 비상금은 안전한 저축이 알맞아요." },
          { id: "e5-10-e2", type: "expression", en: "기업 성장에 참여하며 수익을 기대하는 투자", ko: "투자는 주식·채권 등에 돈을 넣어 가치 상승이나 배당을 기대해요.", emoji: "📊", tip: "수익이 큰 만큼 원금 손실 위험도 함께 따를 수 있어요." },
          { id: "e5-10-e3", type: "expression", en: "달걀을 한 바구니에 담지 않기", ko: "분산투자는 여러 종류와 기업에 나누어 담아 위험을 줄이는 방법이에요.", emoji: "🧺", tip: "한 곳이 흔들려도 다른 곳이 지켜 줄 수 있어요." },
          { id: "e5-10-e4", type: "expression", en: "시간을 친구 삼는 장기투자의 힘", ko: "좋은 자산에 오래 꾸준히 투자하면 짧은 출렁임을 이기기 쉬워요.", emoji: "⏳", tip: "급한 돈이 아닌 여유 돈으로 계획적으로 접근해요." },
          { id: "e5-10-e5", type: "expression", en: "높은 수익에는 반드시 높은 위험이 따름", ko: "‘무조건 원금 보장·고수익’이라고 하면 사기일 가능성이 아주 커요.", emoji: "🚨", tip: "수익률과 위험은 늘 한 쌍으로 움직여요." },
          { id: "e5-10-w1", type: "word", en: "투자", ko: "이익을 기대하며 자금을 자산에 넣는 일", emoji: "💹", tip: "ㅌㅈ" },
          { id: "e5-10-w2", type: "word", en: "주식", ko: "회사의 소유권 일부를 나타내는 증서", emoji: "📄", tip: "ㅈㅅ" },
          { id: "e5-10-w3", type: "word", en: "배당", ko: "회사가 이익 일부를 주주에게 나누어 주는 돈", emoji: "🎁", tip: "ㅂㄷ" },
          { id: "e5-10-w4", type: "word", en: "분산투자", ko: "여러 곳에 나누어 투자해 위험을 줄이는 방법", emoji: "🧩", tip: "ㅂㅅㅌㅈ" },
          { id: "e5-10-w5", type: "word", en: "수익률", ko: "투자한 원금 대비 이익의 비율", emoji: "％", tip: "ㅅㅇㄹ" }
        ]
      },
      {
        id: "eco5-l1-11",
        number: 11,
        titleEn: "Exchange Rates & Global Trade",
        titleKo: "환율과 세계 무역",
        subtitle: "나라마다 다른 돈을 바꾸는 비율과 수출·수입의 이해",
        ...pickTheme(3),
        items: [
          { id: "e5-11-e1", type: "expression", en: "우리 돈과 외국 돈을 바꾸는 비율", ko: "환율은 1달러를 사는 데 필요한 원화처럼 두 화폐의 교환 비율이에요.", emoji: "💱", tip: "예: 1달러 = 1,400원이면 미국 과자 1달러가 1,400원이에요." },
          { id: "e5-11-e2", type: "expression", en: "환율이 오르면 해외여행·수입품이 비싸짐", ko: "1달러 값이 1,200원에서 1,400원으로 오르면 원화 가치가 내려간 거예요.", emoji: "✈️", tip: "반대로 수출 기업은 같은 달러로 더 많은 원화를 받아요." },
          { id: "e5-11-e3", type: "expression", en: "잘 만드는 물건을 서로 바꾸는 무역", ko: "나라마다 자원과 기술이 달라 잘 만드는 물건을 수출하고 필요한 것을 수입해요.", emoji: "🚢", tip: "우리나라는 반도체·자동차를 수출하고 원유를 수입해요." },
          { id: "e5-11-e4", type: "expression", en: "수출액이 수입액보다 많으면 무역흑자", ko: "반대로 수입이 더 많으면 무역적자가 발생해요.", emoji: "📊", tip: "외화를 벌어들이면 나라 경제가 튼튼해져요." },
          { id: "e5-11-e5", type: "expression", en: "해외 직구할 때 환율과 배송비 확인", ko: "달러 가격만 보지 말고 환율·배송비·관세까지 더해 계산해요.", emoji: "📦", tip: "계산해 보면 국내에서 사는 게 더 쌀 때도 있어요." },
          { id: "e5-11-w1", type: "word", en: "환율", ko: "서로 다른 나라의 화폐를 바꾸는 비율", emoji: "🌍", tip: "ㅎㅇ" },
          { id: "e5-11-w2", type: "word", en: "수출", ko: "우리나라 상품을 외국에 파는 일", emoji: "🚢", tip: "ㅅㅊ" },
          { id: "e5-11-w3", type: "word", en: "수입", ko: "외국 상품을 우리나라로 사 들여오는 일", emoji: "🛬", tip: "ㅅㅇ" },
          { id: "e5-11-w4", type: "word", en: "무역", ko: "나라와 나라 사이에 물건을 사고파는 일", emoji: "🌐", tip: "ㅁㅇ" },
          { id: "e5-11-w5", type: "word", en: "외화", ko: "달러·엔·유로처럼 외국에서 쓰는 돈", emoji: "💵", tip: "ㅇㅎ" }
        ]
      },
      {
        id: "eco5-l1-12",
        number: 12,
        titleEn: "Consumer Rights & Scam Prevention",
        titleKo: "소비자 권리와 금융 사기 예방",
        subtitle: "내 권리를 당당히 지키고 달콤한 금융 사기를 피하는 법",
        ...pickTheme(4),
        items: [
          { id: "e5-12-e1", type: "expression", en: "물건에 하자가 있을 때 교환·환불 요청", ko: "영수증과 거래 내역을 보관하면 소비자 권리를 쉽게 지킬 수 있어요.", emoji: "🧾", tip: "청약철회 기간 안에 정당하게 교환·환불을 요구해요." },
          { id: "e5-12-e2", type: "expression", en: "개인정보·비밀번호는 누구에게도 주지 않기", ko: "가족이나 친구를 사칭해도 문자 링크·인증번호는 절대 넘기지 마세요.", emoji: "🔐", tip: "수상하면 전화를 끊고 부모님께 먼저 확인해요." },
          { id: "e5-12-e3", type: "expression", en: "너무 좋은 조건의 투자·이벤트 의심하기", ko: "‘무조건 두 배’, ‘당첨 수수료 입금’은 대표적인 금융 사기 수법이에요.", emoji: "🚫", tip: "세상에 공짜 점심과 위험 없는 고수익은 없어요." },
          { id: "e5-12-e4", type: "expression", en: "문제가 생기면 1372 소비자상담센터", ko: "혼자 해결하기 어려우면 부모님과 함께 공식 상담 기관에 도움받아요.", emoji: "📞", tip: "거래 증빙(영수증·대화 캡처)을 꼭 남겨 두세요." },
          { id: "e5-12-e5", type: "expression", en: "중고 거래는 안전한 방법과 확인이 기본", ko: "직거래나 안전결제를 쓰고 너무 싼 매물은 사기를 먼저 의심해요.", emoji: "🤝", tip: "먼저 입금하라고 재촉하면 거래를 멈춰요." },
          { id: "e5-12-w1", type: "word", en: "환불", ko: "산 물건을 돌려주고 낸 돈을 되받는 일", emoji: "↩️", tip: "ㅎㅂ" },
          { id: "e5-12-w2", type: "word", en: "교환", ko: "하자나 변심으로 다른 물건으로 바꾸는 일", emoji: "🔄", tip: "ㄱㅎ" },
          { id: "e5-12-w3", type: "word", en: "영수증", ko: "물건을 사고 돈을 낸 사실을 증명하는 종이", emoji: "🧾", tip: "ㅇㅅㅈ" },
          { id: "e5-12-w4", type: "word", en: "보이스피싱", ko: "전화·문자로 속여 돈이나 정보를 빼앗는 사기", emoji: "📵", tip: "ㅂㅇㅅㅍㅅ" },
          { id: "e5-12-w5", type: "word", en: "개인정보", ko: "이름·번호·주소처럼 나를 알 수 있는 정보", emoji: "🔒", tip: "ㄱㅇㅈㅂ" }
        ]
      }
    ]
  },
  YUHA_ECONOMY_LV2_COURSE
];
