import { YUHA_CODING_LV2_COURSE } from "./coding-lv2-data.js?v=74";

// 초등학교 5학년 논리코딩 Level 1 & Level 2 (각 12레슨 × 10항목 = 레벨당 120항목)
// - 각 단원 expression 5개: 핵심 컴퓨팅 사고력·코딩 원리
// - 각 단원 word 5개: 한글 전용 핵심 용어 (초성 주관식 호환 · 띄어쓰기 없음 · 6자 이하)

const COD_PALETTE = [
  { accent: "#0369a1", accentSoft: "#f0f9ff", accentInk: "#0c4a6e" },
  { accent: "#0284c7", accentSoft: "#e0f2fe", accentInk: "#075985" },
  { accent: "#2563eb", accentSoft: "#eff6ff", accentInk: "#1e40af" },
  { accent: "#0891b2", accentSoft: "#ecfeff", accentInk: "#155e75" }
];

const pickTheme = (n) => COD_PALETTE[(n - 1) % COD_PALETTE.length];

export const YUHA_CODING_COURSES = [
  {
    id: "cod5-lv1",
    badge: "Level 1",
    title: "5학년 논리코딩",
    examId: "cod5-lv1-exam",
    lessons: [
      {
        id: "cod5-l1-1",
        number: 1,
        titleEn: "Algorithms & Sequence",
        titleKo: "알고리즘과 순차",
        subtitle: "문제를 해결하는 정확한 순서와 단계별 명령",
        ...pickTheme(1),
        items: [
          { id: "c5-1-e1", type: "expression", en: "문제를 해결하는 단계별 절차", ko: "알고리즘은 누구나 따라 하면 같은 결과를 얻는 명확한 순서예요.", emoji: "🧭", tip: "라면 끓이기 레시피도 훌륭한 알고리즘이에요." },
          { id: "c5-1-e2", type: "expression", en: "명령을 위에서 아래로 차례대로 실행", ko: "순차 구조는 컴퓨터가 적힌 순서 그대로 하나씩 처리하는 기본이에요.", emoji: "⬇️", tip: "양말을 신고 신발을 신어야지 순서가 바뀌면 안 돼요." },
          { id: "c5-1-e3", type: "expression", en: "입력·처리·출력으로 이어지는 흐름", ko: "재료를 넣어(입력) 계산하고(처리) 결과(출력)를 돌려줘요.", emoji: "🔄", tip: "자판기에 동전 투입→음료 선택→음료 나옴!" },
          { id: "c5-1-e4", type: "expression", en: "애매한 말 대신 정확한 명령 쓰기", ko: "‘적당히’가 아니라 ‘오른쪽으로 2칸’처럼 분명하게 적어야 해요.", emoji: "🎯", tip: "컴퓨터는 눈치가 없어 시킨 그대로만 움직여요." },
          { id: "c5-1-e5", type: "expression", en: "화살표와 도형으로 그리는 순서도", ko: "흐름을 한눈에 보여 주면 복잡한 절차도 쉽게 이해해요.", emoji: "📐", tip: "시작·처리·판단·끝 도형을 화살표로 이어 줘요." },
          { id: "c5-1-w1", type: "word", en: "알고리즘", ko: "문제를 해결하기 위한 명확한 절차와 순서", emoji: "🗺️", tip: "ㅇㄱㄹㅈ" },
          { id: "c5-1-w2", type: "word", en: "순차", ko: "명령이 정해진 순서대로 차례차례 실행됨", emoji: "➡️", tip: "ㅅㅊ" },
          { id: "c5-1-w3", type: "word", en: "입력", ko: "컴퓨터나 프로그램에 자료를 넣는 일", emoji: "📥", tip: "ㅇㄹ" },
          { id: "c5-1-w4", type: "word", en: "출력", ko: "처리된 결과를 화면이나 소리로 내보냄", emoji: "📤", tip: "ㅊㄹ" },
          { id: "c5-1-w5", type: "word", en: "순서도", ko: "명령의 흐름을 기호와 화살표로 나타낸 그림", emoji: "📊", tip: "ㅅㅅㄷ" }
        ]
      },
      {
        id: "cod5-l1-2",
        number: 2,
        titleEn: "Decomposition & Patterns",
        titleKo: "문제 분해와 패턴",
        subtitle: "큰 문제를 작은 조각으로 나누고 반복 규칙을 찾기",
        ...pickTheme(2),
        items: [
          { id: "c5-2-e1", type: "expression", en: "크고 어려운 문제를 작은 단위로 나누기", ko: "분해하면 하나하나 해결하기 쉬워져 전체도 금방 완성돼요.", emoji: "🧩", tip: "방 청소도 책상·옷장·바닥으로 나누면 쉬워요." },
          { id: "c5-2-e2", type: "expression", en: "반복되는 모양과 규칙을 발견하기", ko: "패턴을 찾으면 같은 일을 두 번 고민하지 않고 빠르게 풀어요.", emoji: "🔁", tip: "계단 오르기는 ‘한 칸 올라가기’ 패턴의 반복이에요." },
          { id: "c5-2-e3", type: "expression", en: "나눈 조각을 다시 이어 완성하기", ko: "작은 해결책을 차례로 합치면 큰 프로그램이 완성돼요.", emoji: "🏗️", tip: "블록을 나눠 조립한 뒤 합치는 것과 같아요." },
          { id: "c5-2-e4", type: "expression", en: "팀 친구와 역할을 나누어 협업하기", ko: "문제를 분해하면 여러 사람이 동시에 나누어 작업할 수 있어요.", emoji: "🤝", tip: "게임 제작도 그림·소리·코드로 역할을 나눠요." },
          { id: "c5-2-e5", type: "expression", en: "수열이나 도형에서 다음 값 예측하기", ko: "2, 4, 8, 16처럼 규칙을 알면 다음 숫자를 바로 구해요.", emoji: "🔮", tip: "차이나 곱해지는 수를 먼저 비교해 봐요." },
          { id: "c5-2-w1", type: "word", en: "분해", ko: "큰 문제를 풀기 쉬운 작은 문제로 나눔", emoji: "✂️", tip: "ㅂㅎ" },
          { id: "c5-2-w2", type: "word", en: "패턴", ko: "일정한 규칙으로 되풀이되는 모습", emoji: "🔷", tip: "ㅍㅌ" },
          { id: "c5-2-w3", type: "word", en: "규칙", ko: "서로 일관되게 따르는 질서와 약속", emoji: "📏", tip: "ㄱㅊ" },
          { id: "c5-2-w4", type: "word", en: "모듈", ko: "따로 만들고 재사용하는 기능 조각", emoji: "🧱", tip: "ㅁㄷ" },
          { id: "c5-2-w5", type: "word", en: "협업", ko: "여럿이 역할을 나누어 함께 완성함", emoji: "🤝", tip: "ㅎㅇ" }
        ]
      },
      {
        id: "cod5-l1-3",
        number: 3,
        titleEn: "Abstraction & Modeling",
        titleKo: "추상화와 모델링",
        subtitle: "불필요한 건 덜어 내고 핵심 특징만 간단히 표현하기",
        ...pickTheme(3),
        items: [
          { id: "c5-3-e1", type: "expression", en: "핵심만 남기고 불필요한 정보 빼기", ko: "추상화는 복잡함을 줄여 문제의 본질만 또렷하게 보여 줘요.", emoji: "🎨", tip: "지하철 노선도는 건물 그림 대신 역과 선만 남겨요." },
          { id: "c5-3-e2", type: "expression", en: "현실의 특징을 간단한 그림·기호로 표현", ko: "모델링을 하면 컴퓨터가 계산할 수 있는 모양으로 바뀌어요.", emoji: "🗺️", tip: "화장실 픽토그램도 사람을 단순화한 추상화예요." },
          { id: "c5-3-e3", type: "expression", en: "목적에 따라 남겨야 할 정보가 달라짐", ko: "길 찾기에는 거리가, 날씨에는 기온과 구름이 핵심이에요.", emoji: "🎯", tip: "같은 지도라도 목적에 따라 다른 정보를 표시해요." },
          { id: "c5-3-e4", type: "expression", en: "핵심 정보를 표나 그래프로 요약하기", ko: "긴 글을 표로 정리하면 비교와 판단이 훨씬 빨라져요.", emoji: "📊", tip: "시간표와 달력도 생활 속 훌륭한 모델이에요." },
          { id: "c5-3-e5", type: "expression", en: "복잡한 시뮬레이션을 단순하게 만들기", ko: "기상청도 핵심 날씨 요소를 모아 모델로 비를 예측해요.", emoji: "🌤️", tip: "중요한 것부터 남기는 힘이 추상화예요." },
          { id: "c5-3-w1", type: "word", en: "추상화", ko: "핵심 정보만 남기고 나머지는 단순화함", emoji: "✨", tip: "ㅊㅅㅎ" },
          { id: "c5-3-w2", type: "word", en: "모델링", ko: "현실을 이해하기 쉬운 모형이나 규칙으로 표현", emoji: "🗺️", tip: "ㅁㄷㄹ" },
          { id: "c5-3-w3", type: "word", en: "핵심", ko: "문제 해결에 가장 중요한 중심 정보", emoji: "💎", tip: "ㅎㅅ" },
          { id: "c5-3-w4", type: "word", en: "기호", ko: "의미를 간단히 줄여 나타낸 표시", emoji: "🪧", tip: "ㄱㅎ" },
          { id: "c5-3-w5", type: "word", en: "요약", ko: "긴 내용의 중심만 짧게 추려 정리함", emoji: "📝", tip: "ㅇㅇ" }
        ]
      },
      {
        id: "cod5-l1-4",
        number: 4,
        titleEn: "Conditionals & Branching",
        titleKo: "조건문과 분기",
        subtitle: "‘만약 ~라면’으로 상황에 따라 다르게 움직이는 코드",
        ...pickTheme(4),
        items: [
          { id: "c5-4-e1", type: "expression", en: "조건이 참일 때만 특정 명령 실행", ko: "‘만약 비가 오면 → 우산을 챙긴다’가 대표적인 조건문이에요.", emoji: "☔", tip: "조건은 항상 참(True) 또는 거짓(False)으로 판별돼요." },
          { id: "c5-4-e2", type: "expression", en: "참과 거짓에 따라 두 길로 갈라짐", ko: "‘만약 ~면 A, 아니면 B’ 구조로 모든 상황을 다 다뤄요.", emoji: "🔀", tip: "점수가 90점 이상이면 합격, 아니면 재시험!" },
          { id: "c5-4-e3", type: "expression", en: "여러 조건을 차례로 검사하는 다중 분기", ko: "90 이상 A, 80 이상 B, 그 외 C처럼 단계별로 나눠요.", emoji: "📶", tip: "위 조건부터 차례대로 검사하므로 순서가 중요해요." },
          { id: "c5-4-e4", type: "expression", en: "비교 연산자로 크고 작음을 판별하기", ko: ">, <, = 같은 기호로 숫자나 값을 정확히 비교해요.", emoji: "⚖️", tip: "같다는 조건과 값을 넣는 대입은 구분해서 써요." },
          { id: "c5-4-e5", type: "expression", en: "경계값까지 빠짐없이 꼼꼼히 확인", ko: "딱 90점일 때 어느 쪽에 들어가는지 꼭 확인해요.", emoji: "🔍", tip: "‘초과(>)'와 ‘이상(≥)’의 차이를 조심하세요!" },
          { id: "c5-4-w1", type: "word", en: "조건문", ko: "조건이 참인지 거짓인지에 따라 실행을 나눔", emoji: "🚦", tip: "ㅈㄱㅁ" },
          { id: "c5-4-w2", type: "word", en: "분기", ko: "상황에 따라 실행 경로가 갈라지는 일", emoji: "🔀", tip: "ㅂㄱ" },
          { id: "c5-4-w3", type: "word", en: "선택구조", ko: "조건에 따라 알맞은 명령을 골라 실행", emoji: "🧩", tip: "ㅅㅌㄱㅈ" },
          { id: "c5-4-w4", type: "word", en: "경계값", ko: "조건이 바뀌는 기준이 되는 딱 맞은 숫자", emoji: "📏", tip: "ㄱㄱㄱ" },
          { id: "c5-4-w5", type: "word", en: "비교", ko: "두 값의 크기나 같음을 따져 보는 일", emoji: "⚖️", tip: "ㅂㄱ" }
        ]
      },
      {
        id: "cod5-l1-5",
        number: 5,
        titleEn: "Loops & Repetition",
        titleKo: "반복문과 루프",
        subtitle: "같은 코드를 여러 번 쓰지 않고 간결하게 되풀이하기",
        ...pickTheme(1),
        items: [
          { id: "c5-5-e1", type: "expression", en: "정해진 횟수만큼 똑같이 되풀이하기", ko: "사각형을 그릴 땐 ‘앞으로 이동 + 90도 회전’을 4번 반복해요.", emoji: "🔁", tip: "같은 명령 8줄이 반복 블록 하나로 깔끔해져요." },
          { id: "c5-5-e2", type: "expression", en: "조건이 맞는 동안 계속 반복 실행하기", ko: "‘벽에 닿을 때까지 앞으로’처럼 끝 조건이 있는 반복이에요.", emoji: "🏃", tip: "끝나는 조건이 없으면 영원히 멈추지 않아요." },
          { id: "c5-5-e3", type: "expression", en: "멈추지 않는 무한 루프 조심하기", ko: "탈출 조건을 빠뜨리면 프로그램이 멈춘 것처럼 보여요.", emoji: "♾️", tip: "반복 안에 값이 바뀌는 명령이 꼭 있어야 해요." },
          { id: "c5-5-e4", type: "expression", en: "반복 안에 또 반복을 넣는 중첩 루프", ko: "구구단이나 별 찍기 표를 만들 때 가로·세로 반복을 겹쳐요.", emoji: "📐", tip: "안쪽 반복이 한 바퀴 끝나야 바깥쪽이 1번 늘어나요." },
          { id: "c5-5-e5", type: "expression", en: "반복을 쓰면 수정과 읽기가 쉬워짐", ko: "이동 거리를 바꿀 때 딱 한 곳만 고치면 전부 바뀌어요.", emoji: "✨", tip: "짧고 깨끗한 코드가 좋은 코드예요." },
          { id: "c5-5-w1", type: "word", en: "반복문", ko: "같은 명령을 여러 번 되풀이해 실행하는 구조", emoji: "🔁", tip: "ㅂㅂㅁ" },
          { id: "c5-5-w2", type: "word", en: "루프", ko: "명령을 빙글빙글 돌며 반복 실행하는 흐름", emoji: "⭕", tip: "ㄹㅍ" },
          { id: "c5-5-w3", type: "word", en: "횟수", ko: "어떤 일을 몇 번 되풀이하는지 세는 수", emoji: "🔢", tip: "ㅎㅅ" },
          { id: "c5-5-w4", type: "word", en: "무한루프", ko: "종료 조건이 없어 끝나지 않는 반복", emoji: "♾️", tip: "ㅁㅎㄹㅍ" },
          { id: "c5-5-w5", type: "word", en: "중첩", ko: "반복 안에 또 다른 반복이 겹쳐 들어감", emoji: "🪆", tip: "ㅈㅊ" }
        ]
      },
      {
        id: "cod5-l1-6",
        number: 6,
        titleEn: "Variables & Data",
        titleKo: "변수와 데이터",
        subtitle: "점수·체력·이름을 기억하는 이름표 달린 상자",
        ...pickTheme(2),
        items: [
          { id: "c5-6-e1", type: "expression", en: "변하는 값을 담는 이름표 달린 상자", ko: "변수는 점수나 체력처럼 실행 중에 바뀌는 값을 저장해요.", emoji: "📦", tip: "새 값을 넣으면 예전 값은 지워지고 새 값으로 바뀌어요." },
          { id: "c5-6-e2", type: "expression", en: "변수는 한 번에 하나의 값만 기억", ko: "점수 상자에 10을 넣었다가 20을 넣으면 이제 20만 남아요.", emoji: "1️⃣", tip: "여러 값을 나란히 담으려면 리스트(배열)를 써요." },
          { id: "c5-6-e3", type: "expression", en: "알아보기 쉬운 변수 이름 짓기", ko: "‘a’보다 ‘score’나 ‘life’처럼 뜻이 보이는 이름이 좋아요.", emoji: "🏷️", tip: "나중에 내가 봐도, 친구가 봐도 바로 이해돼요." },
          { id: "c5-6-e4", type: "expression", en: "숫자·문자·참거짓 같은 데이터 종류", ko: "10(숫자)과 ‘사과’(문자열), 참/거짓은 다르게 다뤄져요.", emoji: "🔤", tip: "숫자 10+10은 20, 문자 ‘10’+‘10’은 ‘1010’이 돼요." },
          { id: "c5-6-e5", type: "expression", en: "기존 값에 더해 점수 올리기", ko: "‘점수 = 점수 + 10’은 지금 값에 10을 더해 다시 담는 뜻이에요.", emoji: "➕", tip: "시작할 때 변수를 0으로 초기화하는 게 안전해요." },
          { id: "c5-6-w1", type: "word", en: "변수", ko: "바뀔 수 있는 값을 저장하는 이름 붙은 공간", emoji: "📦", tip: "ㅂㅅ" },
          { id: "c5-6-w2", type: "word", en: "데이터", ko: "숫자·글자·사진처럼 프로그램이 다루는 값", emoji: "💾", tip: "ㄷㅇㅌ" },
          { id: "c5-6-w3", type: "word", en: "초기화", ko: "시작할 때 변수에 처음 값을 넣어 주는 일", emoji: "🔄", tip: "ㅊㄱㅎ" },
          { id: "c5-6-w4", type: "word", en: "문자열", ko: "글자들을 이어 붙여 만든 문자 데이터", emoji: "💬", tip: "ㅁㅈㅇ" },
          { id: "c5-6-w5", type: "word", en: "리스트", ko: "여러 값을 순서대로 한 줄에 담는 목록", emoji: "📋", tip: "ㄹㅅㅌ" }
        ]
      },
      {
        id: "cod5-l1-7",
        number: 7,
        titleEn: "Logical Operators",
        titleKo: "논리 연산 (AND·OR·NOT)",
        subtitle: "여러 조건을 영리하게 묶어 참·거짓을 판별하는 논리",
        ...pickTheme(3),
        items: [
          { id: "c5-7-e1", type: "expression", en: "둘 다 참일 때만 참인 AND(그리고)", ko: "‘숙제도 끝내고 AND 방도 치웠으면’ 게임 허용처럼 엄격해요.", emoji: "🔗", tip: "하나라도 거짓이면 전체 결과는 거짓이에요." },
          { id: "c5-7-e2", type: "expression", en: "하나만 참이어도 참인 OR(또는)", ko: "‘비 OR 눈이 오면’ 우산 챙기기처럼 둘 중 하나만 맞아도 OK!", emoji: "🔀", tip: "둘 다 거짓일 때만 전체 결과가 거짓이에요." },
          { id: "c5-7-e3", type: "expression", en: "참과 거짓을 반대로 뒤집는 NOT(아님)", ko: "‘NOT 배고픔’은 배고프지 않을 때만 참이 돼요.", emoji: "🔄", tip: "NOT 참 = 거짓, NOT 거짓 = 참이에요." },
          { id: "c5-7-e4", type: "expression", en: "괄호로 먼저 계산할 논리 정하기", ko: "조건이 길면 괄호로 묶어야 뜻이 헷갈리지 않아요.", emoji: "🧮", tip: "수학처럼 안쪽부터 차례대로 계산해요." },
          { id: "c5-7-e5", type: "expression", en: "로그인·검색에서도 쓰이는 논리 연산", ko: "아이디가 맞고 AND 비밀번호도 맞아야 문이 열려요.", emoji: "🔐", tip: "우리 주변 앱의 보안이 모두 논리 연산 위에 서 있어요." },
          { id: "c5-7-w1", type: "word", en: "논리", ko: "참과 거짓의 규칙에 따라 바르게 판단함", emoji: "🧠", tip: "ㄴㄹ" },
          { id: "c5-7-w2", type: "word", en: "그리고", ko: "두 조건이 모두 참일 때만 참인 연산(AND)", emoji: "🔗", tip: "ㄱㄹㄱ" },
          { id: "c5-7-w3", type: "word", en: "또는", ko: "하나라도 참이면 참인 연산(OR)", emoji: "↔️", tip: "ㄸㄴ" },
          { id: "c5-7-w4", type: "word", en: "부정", ko: "참과 거짓을 반대로 바꾸는 연산(NOT)", emoji: "🔄", tip: "ㅂㅈ" },
          { id: "c5-7-w5", type: "word", en: "연산자", ko: "값이나 조건을 계산·비교하는 기호", emoji: "➕", tip: "ㅇㅅㅈ" }
        ]
      },
      {
        id: "cod5-l1-8",
        number: 8,
        titleEn: "Functions & Reuse",
        titleKo: "함수와 명령 묶기",
        subtitle: "자주 쓰는 명령 묶음에 이름을 붙여 언제든 불러오기",
        ...pickTheme(4),
        items: [
          { id: "c5-8-e1", type: "expression", en: "자주 쓰는 명령 묶음에 이름 붙이기", ko: "함수를 한 번 만들어 두면 이름만 불러 몇 번이고 다시 써요.", emoji: "🧰", tip: "‘별그리기()’ 블록 하나로 어디서든 별을 그려요." },
          { id: "c5-8-e2", type: "expression", en: "재료 값을 건네주는 매개변수", ko: "‘인사(이름)’처럼 넣는 값에 따라 조금씩 다른 결과를 내요.", emoji: "📥", tip: "믹서기에 사과를 넣으면 사과주스, 딸기를 넣으면 딸기주스!" },
          { id: "c5-8-e3", type: "expression", en: "결과 값을 돌려주는 반환값", ko: "함수가 계산을 마친 뒤 결과를 호출한 곳에 돌려줘요.", emoji: "📤", tip: "‘더하기(3, 5)’를 부르면 8을 돌려줘요." },
          { id: "c5-8-e4", type: "expression", en: "코드 재사용으로 실수와 길이 줄이기", ko: "고칠 때 함수 내부 한 번만 수정하면 모든 곳에 적용돼요.", emoji: "♻️", tip: "긴 코드를 보기 좋게 정리하는 최고의 도구예요." },
          { id: "c5-8-e5", type: "expression", en: "하나의 함수는 한 가지 역할만 맡기", ko: "역할이 분명해야 찾기 쉽고 다른 친구도 재사용해요.", emoji: "🎯", tip: "작고 깔끔한 함수가 가장 강력해요." },
          { id: "c5-8-w1", type: "word", en: "함수", ko: "특정 작업을 묶어 이름을 붙인 코드 블록", emoji: "🧰", tip: "ㅎㅅ" },
          { id: "c5-8-w2", type: "word", en: "호출", ko: "만들어 둔 함수를 이름으로 불러 실행함", emoji: "📣", tip: "ㅎㅊ" },
          { id: "c5-8-w3", type: "word", en: "매개변수", ko: "함수 안으로 전달해 주는 재료 값 이름", emoji: "📥", tip: "ㅁㄱㅂㅅ" },
          { id: "c5-8-w4", type: "word", en: "반환값", ko: "함수가 작업을 마치고 돌려주는 결과", emoji: "📤", tip: "ㅂㅎㄱ" },
          { id: "c5-8-w5", type: "word", en: "재사용", ko: "한 번 만든 코드를 여러 곳에서 다시 씀", emoji: "♻️", tip: "ㅈㅅㅇ" }
        ]
      },
      {
        id: "cod5-l1-9",
        number: 9,
        titleEn: "Debugging & Testing",
        titleKo: "디버깅과 버그 찾기",
        subtitle: "실수를 겁내지 않고 탐정처럼 오류를 고치는 힘",
        ...pickTheme(1),
        items: [
          { id: "c5-9-e1", type: "expression", en: "프로그램 속 잘못된 오류를 버그라고 함", ko: "오타·순서 실수·조건 착각 등 모든 실수가 버그가 될 수 있어요.", emoji: "🐛", tip: "프로그래머는 하루에도 수십 번 버그를 만나고 고쳐요." },
          { id: "c5-9-e2", type: "expression", en: "버그의 원인을 찾아 고치는 디버깅", ko: "기대한 결과와 실제 결과를 비교해 다른 지점을 찾아요.", emoji: "🔍", tip: "한 줄씩 천천히 따라가면 범인이 금방 보여요." },
          { id: "c5-9-e3", type: "expression", en: "예상과 다른 값을 넣으며 테스트하기", ko: "0, 음수, 아주 큰 수 같은 경계값도 꼭 시험해 봐요.", emoji: "🧪", tip: "다양한 경우를 시험해야 튼튼한 프로그램이 돼요." },
          { id: "c5-9-e4", type: "expression", en: "문법 오류와 논리 오류 구분하기", ko: "철자가 틀린 건 문법 오류, 돌아가지만 답이 틀린 건 논리 오류!", emoji: "⚖️", tip: "논리 오류는 직접 값을 따라가며 찾아야 해요." },
          { id: "c5-9-e5", type: "expression", en: "문제가 생긴 범위를 절반씩 줄이기", ko: "앞쪽이 맞는지 뒤쪽이 맞는지 나누어 확인하면 아주 빨라요.", emoji: "✂️", tip: "차분한 추적 습관이 최고의 디버거를 만들어요." },
          { id: "c5-9-w1", type: "word", en: "버그", ko: "프로그램이 의도대로 움직이지 않는 오류", emoji: "🐛", tip: "ㅂㄱ" },
          { id: "c5-9-w2", type: "word", en: "디버깅", ko: "버그의 원인을 추적해 찾아 고치는 과정", emoji: "🛠️", tip: "ㄷㅂㄱ" },
          { id: "c5-9-w3", type: "word", en: "테스트", ko: "여러 값을 넣어 잘 작동하는지 확인함", emoji: "🧪", tip: "ㅌㅅㅌ" },
          { id: "c5-9-w4", type: "word", en: "오류", ko: "계산이나 명령에 생긴 잘못된 부분", emoji: "⚠️", tip: "ㅇㄹ" },
          { id: "c5-9-w5", type: "word", en: "추적", ko: "명령 실행 과정을 한 단계씩 따라가 확인", emoji: "👣", tip: "ㅊㅈ" }
        ]
      },
      {
        id: "cod5-l1-10",
        number: 10,
        titleEn: "Search & Sorting",
        titleKo: "탐색과 정렬",
        subtitle: "수많은 데이터 속에서 빠르게 찾고 깔끔히 줄 세우기",
        ...pickTheme(2),
        items: [
          { id: "c5-10-e1", type: "expression", en: "처음부터 하나씩 확인하는 순차 탐색", ko: "정렬 안 된 목록에서도 쓸 수 있지만 많으면 느려져요.", emoji: "🐢", tip: "카드 100장을 한 장씩 뒤집으면 최대 100번 걸려요." },
          { id: "c5-10-e2", type: "expression", en: "가운데를 찍어 반씩 줄이는 이진 탐색", ko: "정렬된 자료에서 100개 중 최대 7번 만에 찾을 수 있어요!", emoji: "🚀", tip: "업다운 게임에서 50부터 부르는 게 바로 이진 탐색이에요." },
          { id: "c5-10-e3", type: "expression", en: "기준에 따라 크기·이름순으로 정렬하기", ko: "오름차순은 작은→큰 순서, 내림차순은 큰→작은 순서예요.", emoji: "📊", tip: "미리 정렬해 두면 나중에 찾는 속도가 폭발적으로 빨라져요." },
          { id: "c5-10-e4", type: "expression", en: "이웃한 두 값을 바꿔 가며 정렬하기", ko: "버블 정렬처럼 단순한 규칙을 반복해도 깔끔히 정리돼요.", emoji: "🫧", tip: "큰 숫자가 거품처럼 맨 뒤로 밀려나요." },
          { id: "c5-10-e5", type: "expression", en: "자료가 커질수록 효율적인 방법 선택", ko: "같은 결과라도 더 적은 횟수로 끝나는 알고리즘이 좋아요.", emoji: "⚡", tip: "효율성은 코딩 실력을 가르는 큰 차이예요." },
          { id: "c5-10-w1", type: "word", en: "탐색", ko: "많은 데이터 속에서 원하는 값을 찾는 일", emoji: "🔎", tip: "ㅌㅅ" },
          { id: "c5-10-w2", type: "word", en: "정렬", ko: "자료를 정해진 기준대로 순서 있게 세움", emoji: "📶", tip: "ㅈㄹ" },
          { id: "c5-10-w3", type: "word", en: "오름차순", ko: "작은 값에서 큰 값 순서로 줄 세움", emoji: "📈", tip: "ㅇㄹㅊㅅ" },
          { id: "c5-10-w4", type: "word", en: "내림차순", ko: "큰 값에서 작은 값 순서로 줄 세움", emoji: "📉", tip: "ㄴㄹㅊㅅ" },
          { id: "c5-10-w5", type: "word", en: "효율", ko: "적은 시간과 노력으로 좋은 결과를 얻는 힘", emoji: "⚡", tip: "ㅎㅇ" }
        ]
      },
      {
        id: "cod5-l1-11",
        number: 11,
        titleEn: "Binary & Computer Language",
        titleKo: "이진수와 컴퓨터 언어",
        subtitle: "0과 1 두 가지 신호로 글자·그림·소리를 표현하는 비밀",
        ...pickTheme(3),
        items: [
          { id: "c5-11-e1", type: "expression", en: "0(꺼짐)과 1(켜짐)만 쓰는 이진수", ko: "컴퓨터는 전기 신호가 있다(1)/없다(0)로 모든 것을 계산해요.", emoji: "💡", tip: "전구 스위치 1개가 0 또는 1을 나타내요." },
          { id: "c5-11-e2", type: "expression", en: "이진수의 자릿값은 오른쪽부터 1·2·4·8", ko: "101(2)은 4 + 0 + 1 = 5를 뜻하는 숫자예요.", emoji: "🧮", tip: "왼쪽으로 한 칸 갈 때마다 자릿값이 2배씩 커져요." },
          { id: "c5-11-e3", type: "expression", en: "정보의 가장 작은 단위 1비트(bit)", ko: "비트 8개를 모으면 1바이트(byte)가 되어 글자 하나를 담아요.", emoji: "🧱", tip: "1바이트 = 8비트! 저장 용량 단위의 출발점이에요." },
          { id: "c5-11-e4", type: "expression", en: "사진은 작은 점(픽셀)의 숫자로 저장", ko: "픽셀마다 색 숫자 값이 들어 있어 확대하면 네모 칸이 보여요.", emoji: "🖼️", tip: "픽셀 수가 많을수록 사진이 더 선명해져요." },
          { id: "c5-11-e5", type: "expression", en: "글자도 약속된 숫자 표로 바꾸어 기억", ko: "컴퓨터는 ‘A’도 65처럼 정해진 번호로 바꾸어 주고받아요.", emoji: "🔤", tip: "모든 디지털 정보는 결국 0과 1의 조합이에요." },
          { id: "c5-11-w1", type: "word", en: "이진수", ko: "0과 1 두 숫자만으로 수를 나타내는 방식", emoji: "0️⃣", tip: "ㅇㅈㅅ" },
          { id: "c5-11-w2", type: "word", en: "비트", ko: "0 또는 1 하나를 담는 정보 최소 단위", emoji: "💡", tip: "ㅂㅌ" },
          { id: "c5-11-w3", type: "word", en: "바이트", ko: "비트 8개가 모여 이루는 정보 단위", emoji: "📦", tip: "ㅂㅇㅌ" },
          { id: "c5-11-w4", type: "word", en: "픽셀", ko: "디지털 그림을 이루는 아주 작은 색 점", emoji: "🟩", tip: "ㅍㅅ" },
          { id: "c5-11-w5", type: "word", en: "신호", ko: "정보를 전하는 전기의 켜짐과 꺼짐", emoji: "📶", tip: "ㅅㅎ" }
        ]
      },
      {
        id: "cod5-l1-12",
        number: 12,
        titleEn: "AI & Digital Ethics",
        titleKo: "인공지능과 디지털 윤리",
        subtitle: "데이터로 배우는 AI를 지혜롭고 책임감 있게 쓰는 법",
        ...pickTheme(4),
        items: [
          { id: "c5-12-e1", type: "expression", en: "많은 데이터에서 패턴을 배우는 AI", ko: "인공지능은 고양이 사진 수만 장을 보고 특징을 스스로 익혀요.", emoji: "🤖", tip: "좋은 데이터가 많아야 더 정확하게 배워요." },
          { id: "c5-12-e2", type: "expression", en: "치우친 데이터는 편향된 결과를 만듦", ko: "한쪽 자료만 배우면 AI도 공정하지 않은 판단을 할 수 있어요.", emoji: "⚖️", tip: "AI가 내린 답도 사람이 꼭 다시 확인해야 해요." },
          { id: "c5-12-e3", type: "expression", en: "AI가 그럴듯하게 틀리는 할루시네이션", ko: "자신 있게 말해도 사실이 아닐 수 있으니 교차 확인이 필수예요.", emoji: "🔎", tip: "신뢰할 만한 책이나 공식 자료로 한 번 더 체크!" },
          { id: "c5-12-e4", type: "expression", en: "개인정보·저작권·예절을 지키는 태도", ko: "남의 사진·글을 허락 없이 베끼거나 올리지 않아요.", emoji: "🛡️", tip: "디지털 세상에서도 현실과 똑같은 예절이 중요해요." },
          { id: "c5-12-e5", type: "expression", en: "AI는 사람을 돕는 똑똑한 도구", ko: "질문을 잘하고 결과에 책임지는 주인은 언제나 사람이에요.", emoji: "🌟", tip: "창의적인 생각과 따뜻한 마음은 사람의 강점이에요." },
          { id: "c5-12-w1", type: "word", en: "인공지능", ko: "데이터를 배워 판단·예측을 돕는 컴퓨터 기술", emoji: "🤖", tip: "ㅇㄱㅈㄴ" },
          { id: "c5-12-w2", type: "word", en: "편향", ko: "데이터가 한쪽으로 치우쳐 공정치 못한 상태", emoji: "⚖️", tip: "ㅍㅎ" },
          { id: "c5-12-w3", type: "word", en: "저작권", ko: "창작물을 만든 사람이 가지는 소중한 권리", emoji: "©️", tip: "ㅈㅈㄱ" },
          { id: "c5-12-w4", type: "word", en: "윤리", ko: "디지털 세상에서 지켜야 할 바른 도리", emoji: "🛡️", tip: "ㅇㄹ" },
          { id: "c5-12-w5", type: "word", en: "프롬프트", ko: "AI에게 원하는 일을 설명하는 질문 문장", emoji: "💬", tip: "ㅍㄹㅍㅌ" }
        ]
      }
    ]
  },
  YUHA_CODING_LV2_COURSE
];
