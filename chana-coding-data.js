import { CHANA_CODING_LV2_COURSE } from "./coding-lv2-data.js?v=74";

// 초등학교 3학년 논리코딩 Level 1 & Level 2 (각 12레슨 × 10항목 = 레벨당 120항목)
// - 각 단원 expression 5개: 놀이로 익히는 쉬운 코딩 원리
// - 각 단원 word 5개: 한글 전용 핵심 용어 (초성 주관식 호환 · 띄어쓰기 없음 · 6자 이하)

const COD_PALETTE = [
  { accent: "#0369a1", accentSoft: "#f0f9ff", accentInk: "#0c4a6e" },
  { accent: "#0284c7", accentSoft: "#e0f2fe", accentInk: "#075985" },
  { accent: "#2563eb", accentSoft: "#eff6ff", accentInk: "#1e40af" },
  { accent: "#0891b2", accentSoft: "#ecfeff", accentInk: "#155e75" }
];

const pickTheme = (n) => COD_PALETTE[(n - 1) % COD_PALETTE.length];

export const CHANA_CODING_COURSES = [
  {
    id: "cod3-lv1",
    badge: "Level 1",
    title: "3학년 논리코딩",
    examId: "cod3-lv1-exam",
    lessons: [
      {
        id: "cod3-l1-1",
        number: 1,
        titleEn: "Commands & Order",
        titleKo: "명령과 순서 움직이기",
        subtitle: "로봇에게 정확하고 차례대로 명령 내리기",
        ...pickTheme(1),
        items: [
          { id: "c3-1-e1", type: "expression", en: "컴퓨터에게 시키는 정확한 지시", ko: "‘저기 가’ 대신 ‘오른쪽으로 2칸’처럼 분명하게 말해요.", emoji: "🤖", tip: "명령이 분명해야 로봇이 헷갈리지 않아요." },
          { id: "c3-1-e2", type: "expression", en: "앞에 적은 명령부터 차례대로 실행", ko: "위에서 아래로 한 걸음씩 차례를 지켜 움직여요.", emoji: "➡️", tip: "순서가 바뀌면 전혀 다른 곳에 도착해요." },
          { id: "c3-1-e3", type: "expression", en: "출발점에서 도착점까지 길 잇기", ko: "벽을 피해 깃발까지 가장 좋은 길을 먼저 상상해요.", emoji: "🚩", tip: "눈으로 먼저 길을 따라가면 실수가 줄어요." },
          { id: "c3-1-e4", type: "expression", en: "생활 속 모든 일에도 순서가 있음", ko: "치약 짜기 → 이 닦기 → 물로 헹구기 모두 순서예요.", emoji: "🪥", tip: "우리 하루가 모두 작은 순서 놀이예요." },
          { id: "c3-1-e5", type: "expression", en: "여러 명령을 차례로 모으면 프로그램", ko: "명령 블록을 차곡차곡 쌓아 멋진 동작을 만들어요.", emoji: "🧱", tip: "블록 하나하나가 로봇의 한 걸음이에요." },
          { id: "c3-1-w1", type: "word", en: "명령", ko: "로봇이나 컴퓨터에 내리는 정확한 지시", emoji: "📣", tip: "ㅁㄹ" },
          { id: "c3-1-w2", type: "word", en: "순서", ko: "일을 진행하는 앞뒤 차례", emoji: "🔢", tip: "ㅅㅅ" },
          { id: "c3-1-w3", type: "word", en: "로봇", ko: "명령을 받아 움직이는 똑똑한 기계", emoji: "🤖", tip: "ㄹㅂ" },
          { id: "c3-1-w4", type: "word", en: "프로그램", ko: "컴퓨터가 할 명령을 모아 놓은 것", emoji: "💻", tip: "ㅍㄹㄱㄹ" },
          { id: "c3-1-w5", type: "word", en: "도착", ko: "원하는 목표 지점에 다다르는 일", emoji: "🚩", tip: "ㄷㅊ" }
        ]
      },
      {
        id: "cod3-l1-2",
        number: 2,
        titleEn: "Rules & Patterns",
        titleKo: "규칙과 패턴 찾기",
        subtitle: "되풀이되는 무늬와 숫자 속 숨은 규칙 발견하기",
        ...pickTheme(2),
        items: [
          { id: "c3-2-e1", type: "expression", en: "똑같이 반복되는 모양 묶음 찾기", ko: "빨강-파랑-빨강-파랑처럼 반복되는 조각이 패턴이에요.", emoji: "🔴", tip: "다음 색깔이 뭔지 눈 감고도 맞힐 수 있어요." },
          { id: "c3-2-e2", type: "expression", en: "숫자가 얼마나 커지는지 살펴보기", ko: "2, 4, 6, 8 다음은 +2 규칙으로 10이 나와요.", emoji: "🔢", tip: "앞 숫자와 뒷 숫자의 차이를 빼 봐요." },
          { id: "c3-2-e3", type: "expression", en: "규칙을 알면 다음 일을 미리 예측", ko: "달력의 요일도 7일마다 같은 패턴으로 돌아와요.", emoji: "📅", tip: "규칙 찾기는 코딩 탐정의 첫 번째 무기예요." },
          { id: "c3-2-e4", type: "expression", en: "패턴을 쓰면 명령이 훨씬 짧아짐", ko: "‘오른쪽, 위’가 2번 반복된다고 간단히 말해요.", emoji: "⚡", tip: "똑같은 말을 여러 번 쓸 필요가 없어요." },
          { id: "c3-2-e5", type: "expression", en: "노래·춤·타일 무늬에도 패턴이 가득", ko: "우리 주변에서 숨은 규칙을 찾아보는 게 재미있어요.", emoji: "🎵", tip: "박수-박수-발구르기처럼 리듬도 패턴이에요." },
          { id: "c3-2-w1", type: "word", en: "패턴", ko: "일정하게 되풀이되는 모양이나 흐름", emoji: "🔷", tip: "ㅍㅌ" },
          { id: "c3-2-w2", type: "word", en: "규칙", ko: "모양과 숫자가 따르는 약속", emoji: "📏", tip: "ㄱㅊ" },
          { id: "c3-2-w3", type: "word", en: "예측", ko: "규칙을 보고 다음에 올 것을 미리 맞힘", emoji: "🔮", tip: "ㅇㅊ" },
          { id: "c3-2-w4", type: "word", en: "반복", ko: "같은 모양이나 동작을 계속 되풀이함", emoji: "🔁", tip: "ㅂㅂ" },
          { id: "c3-2-w5", type: "word", en: "무늬", ko: "모양과 색이 규칙 있게 이어진 그림", emoji: "🎨", tip: "ㅁㄴ" }
        ]
      },
      {
        id: "cod3-l1-3",
        number: 3,
        titleEn: "Breaking Big Tasks Down",
        titleKo: "큰 일 잘게 나누기",
        subtitle: "어려운 숙제도 작은 단계로 나누면 식은 죽 먹기!",
        ...pickTheme(3),
        items: [
          { id: "c3-3-e1", type: "expression", en: "큰 숙제를 작은 조각으로 쪼개기", ko: "‘방 치우기’를 장난감·책·옷 정리 3조각으로 나눠요.", emoji: "🧩", tip: "하나씩 끝낼 때마다 성취감이 쑥쑥 올라가요." },
          { id: "c3-3-e2", type: "expression", en: "작은 단계 하나씩 차근차근 해결", ko: "복잡한 미로도 모퉁이 하나씩 끊어 보면 쉬워져요.", emoji: "🪜", tip: "어려운 블록도 한 층씩 쌓으면 완성!" },
          { id: "c3-3-e3", type: "expression", en: "친구와 조각을 나누어 함께 완성", ko: "나는 그림, 친구는 글씨를 맡으면 더 빨라요.", emoji: "🤝", tip: "역할 나누기는 멋진 팀워크 비법이에요." },
          { id: "c3-3-e4", type: "expression", en: "필요한 준비물부터 먼저 챙기기", ko: "샌드위치 만들 때도 빵·치즈·상추로 재료를 나눠요.", emoji: "🥪", tip: "단계 목록을 적으면 빠뜨리지 않아요." },
          { id: "c3-3-e5", type: "expression", en: "작은 해결책을 합치면 큰 문제 끝", ko: "끝난 조각에 체크(✓)하며 즐겁게 앞으로 가요.", emoji: "✅", tip: "작은 성공이 모여 큰 완성품을 만들어요." },
          { id: "c3-3-w1", type: "word", en: "나누기", ko: "큰 일을 작은 조각으로 쪼개는 일", emoji: "✂️", tip: "ㄴㄴㄱ" },
          { id: "c3-3-w2", type: "word", en: "단계", ko: "차례로 밟아 가는 작은 과정", emoji: "🪜", tip: "ㄷㄱ" },
          { id: "c3-3-w3", type: "word", en: "조각", ko: "큰 문제에서 떼어 낸 작은 부분", emoji: "🧩", tip: "ㅈㄱ" },
          { id: "c3-3-w4", type: "word", en: "목록", ko: "할 일을 차례대로 적어 놓은 표", emoji: "📋", tip: "ㅁㄹ" },
          { id: "c3-3-w5", type: "word", en: "완성", ko: "모든 단계를 마쳐 끝내는 일", emoji: "🏆", tip: "ㅇㅅ" }
        ]
      },
      {
        id: "cod3-l1-4",
        number: 4,
        titleEn: "If-Then Conditions",
        titleKo: "만약에 조건 놀이",
        subtitle: "상황에 따라 알맞은 행동을 고르는 똑똑한 ‘만약에’",
        ...pickTheme(4),
        items: [
          { id: "c3-4-e1", type: "expression", en: "‘만약 비가 오면 우산을 쓴다’", ko: "조건이 맞을 때만 정해진 행동을 하는 규칙이에요.", emoji: "☔", tip: "맑은 날에는 우산을 쓰지 않아도 돼요." },
          { id: "c3-4-e2", type: "expression", en: "맞으면 A, 아니면 B 두 갈래 길", ko: "빨간불이면 멈추고, 아니면 조심해서 건너요.", emoji: "🚦", tip: "두 가지 중 하나를 꼭 고르게 해 줘요." },
          { id: "c3-4-e3", type: "expression", en: "예(참)와 아니오(거짓)로 판별하기", ko: "‘오늘 비 와?’ 질문에 예/아니오로 답할 수 있어요.", emoji: "⚖️", tip: "분명한 질문이어야 조건이 작동해요." },
          { id: "c3-4-e4", type: "expression", en: "게임 속 아이템도 조건으로 작동", ko: "‘별을 먹으면 점수 +10!’도 만약에 규칙이에요.", emoji: "⭐", tip: "모든 게임이 조건문으로 가득 차 있어요." },
          { id: "c3-4-e5", type: "expression", en: "여러 가지 조건을 잘 살펴 고르기", ko: "추우면 패딩, 더우면 반팔, 선선하면 가디건!", emoji: "🧥", tip: "상황에 맞게 움직이는 똑똑한 로봇이 돼요." },
          { id: "c3-4-w1", type: "word", en: "조건", ko: "행동을 결정하는 ‘만약에’ 기준", emoji: "🚦", tip: "ㅈㄱ" },
          { id: "c3-4-w2", type: "word", en: "만약에", ko: "특정 상황을 가정해 묻는 말", emoji: "🤔", tip: "ㅁㅇㅇ" },
          { id: "c3-4-w3", type: "word", en: "갈래길", ko: "답에 따라 나뉘는 여러 방향", emoji: "🔀", tip: "ㄱㄹㄱ" },
          { id: "c3-4-w4", type: "word", en: "신호등", ko: "불 색깔에 따라 멈추고 가는 약속", emoji: "🚦", tip: "ㅅㅎㄷ" },
          { id: "c3-4-w5", type: "word", en: "판단", ko: "맞는지 틀린지 스스로 가려 결정", emoji: "⚖️", tip: "ㅍㄷ" }
        ]
      },
      {
        id: "cod3-l1-5",
        number: 5,
        titleEn: "Repeating Actions",
        titleKo: "똑같은 동작 반복하기",
        subtitle: "같은 블록을 여러 번 놓는 대신 ‘N번 반복’으로 깔끔하게!",
        ...pickTheme(1),
        items: [
          { id: "c3-5-e1", type: "expression", en: "같은 명령을 반복 상자로 줄이기", ko: "‘오른쪽 4번’이라고 쓰면 블록 4개가 1줄로 줄어요.", emoji: "🔁", tip: "게으른 게 아니라 똑똑한 코딩이에요!" },
          { id: "c3-5-e2", type: "expression", en: "네모 그릴 땐 ‘이동+회전’ 4번 반복", ko: "똑같은 두 동작을 4번 되풀이하면 정사각형이 돼요.", emoji: "⬜", tip: "삼각형은 3번 반복하면 완성돼요." },
          { id: "c3-5-e3", type: "expression", en: "언제 멈출지 횟수를 꼭 정해 두기", ko: "끝을 안 정하면 로봇이 빙글빙글 계속 돌아요.", emoji: "🛑", tip: "목표 칸에 도착하면 멈추도록 정해요." },
          { id: "c3-5-e4", type: "expression", en: "짧은 코드는 읽기도 고치기도 쉬움", ko: "3번을 5번으로 바꾸려면 숫자 하나만 고치면 끝!", emoji: "✨", tip: "실수를 줄여 주는 마법의 상자예요." },
          { id: "c3-5-e5", type: "expression", en: "양치질·줄넘기도 반복 놀이의 예", ko: "우리 몸도 반복하며 실력이 쑥쑥 늘어요.", emoji: "🪢", tip: "‘열 번 뛰기’가 바로 반복 명령이에요." },
          { id: "c3-5-w1", type: "word", en: "반복", ko: "같은 동작을 여러 번 되풀이함", emoji: "🔁", tip: "ㅂㅂ" },
          { id: "c3-5-w2", type: "word", en: "횟수", ko: "몇 번 되풀이할지 정한 숫자", emoji: "🔢", tip: "ㅎㅅ" },
          { id: "c3-5-w3", type: "word", en: "멈춤", ko: "반복을 끝내고 정지하는 일", emoji: "🛑", tip: "ㅁㅊ" },
          { id: "c3-5-w4", type: "word", en: "줄이기", ko: "긴 명령을 짧고 깔끔하게 바꿈", emoji: "✂️", tip: "ㅈㅇㄱ" },
          { id: "c3-5-w5", type: "word", en: "되풀이", ko: "같은 일을 다시 반복해서 실행", emoji: "⭕", tip: "ㄷㅍㅇ" }
        ]
      },
      {
        id: "cod3-l1-6",
        number: 6,
        titleEn: "Memory Box Variables",
        titleKo: "기억 상자 변수 놀이",
        subtitle: "점수와 별을 기억했다가 바꿔 주는 이름표 상자",
        ...pickTheme(2),
        items: [
          { id: "c3-6-e1", type: "expression", en: "이름표가 붙은 마법의 기억 상자", ko: "‘점수’ 상자에 숫자를 담아 두고 필요할 때 꺼내 봐요.", emoji: "📦", tip: "공부방의 ‘별 상자’도 똑같은 변수예요!" },
          { id: "c3-6-e2", type: "expression", en: "새 값을 넣으면 예전 값은 바뀜", ko: "상자에 5가 있었는데 8을 넣으면 이제 8이 들어 있어요.", emoji: "🔄", tip: "상자 하나에는 한 번에 하나의 값만 들어가요." },
          { id: "c3-6-e3", type: "expression", en: "별을 모을 때마다 숫자 +1 올리기", ko: "게임에서 동전 먹으면 점수가 1씩 올라가는 원리예요.", emoji: "⭐", tip: "처음 시작할 때는 0부터 깔끔하게 시작해요." },
          { id: "c3-6-e4", type: "expression", en: "누구나 알기 쉬운 이름표 붙이기", ko: "‘별개수’, ‘남은시간’처럼 뜻이 보이는 이름을 써요.", emoji: "🏷️", tip: "이상한 이름이면 나중에 헷갈려요." },
          { id: "c3-6-e5", type: "expression", en: "숫자뿐 아니라 이름 글자도 저장", ko: "‘찬하’ 같은 이름도 상자 안에 예쁘게 담겨요.", emoji: "💬", tip: "숫자 상자와 글자 상자를 구별해 써요." },
          { id: "c3-6-w1", type: "word", en: "변수", ko: "바뀌는 값을 담아 두는 기억 상자", emoji: "📦", tip: "ㅂㅅ" },
          { id: "c3-6-w2", type: "word", en: "기억", ko: "값을 잊지 않고 저장해 두는 일", emoji: "🧠", tip: "ㄱㅇ" },
          { id: "c3-6-w3", type: "word", en: "점수", ko: "맞힐 때마다 바뀌어 쌓이는 숫자", emoji: "🏆", tip: "ㅈㅅ" },
          { id: "c3-6-w4", type: "word", en: "이름표", ko: "상자에 무엇이 들었는지 알리는 글자", emoji: "🏷️", tip: "ㅇㄹㅍ" },
          { id: "c3-6-w5", type: "word", en: "저장", ko: "상자나 컴퓨터에 값을 넣어 둠", emoji: "💾", tip: "ㅈㅈ" }
        ]
      },
      {
        id: "cod3-l1-7",
        number: 7,
        titleEn: "True & False Detective",
        titleKo: "참과 거짓 논리 탐정",
        subtitle: "‘그리고’와 ‘또는’, ‘아님’으로 수수께끼를 푸는 탐정!",
        ...pickTheme(3),
        items: [
          { id: "c3-7-e1", type: "expression", en: "둘 다 맞아야 통과하는 ‘그리고’", ko: "양치 ‘그리고’ 숙제를 둘 다 해야 놀이 시간이 열려요.", emoji: "🔗", tip: "하나라도 안 하면 아직 통과 못 해요." },
          { id: "c3-7-e2", type: "expression", en: "하나만 맞아도 통과하는 ‘또는’", ko: "사과 ‘또는’ 딸기 중 하나만 먹어도 간식 완료!", emoji: "↔️", tip: "둘 다 먹어도 당연히 통과예요." },
          { id: "c3-7-e3", type: "expression", en: "정반대로 뒤집어 주는 ‘아님’", ko: "‘빨강이 아님’은 파랑·노랑·초록이 모두 맞아요.", emoji: "🔄", tip: "참은 거짓으로, 거짓은 참으로 바뀌어요." },
          { id: "c3-7-e4", type: "expression", en: "단서를 모으면 정답이 딱 보임", ko: "탐정처럼 조건을 하나씩 체크하며 지워 나가요.", emoji: "🕵️", tip: "머릿속이 맑아지는 논리 놀이예요." },
          { id: "c3-7-e5", type: "expression", en: "문장은 참 아니면 거짓으로 정확히", ko: "‘3은 5보다 작다’는 참, ‘2+2=5’는 거짓이에요.", emoji: "✅", tip: "컴퓨터는 참·거짓으로 똑똑하게 판단해요." },
          { id: "c3-7-w1", type: "word", en: "참", ko: "사실이 맞아 옳은 것", emoji: "⭕", tip: "ㅊ" },
          { id: "c3-7-w2", type: "word", en: "거짓", ko: "사실과 달라 틀린 것", emoji: "❌", tip: "ㄱㅈ" },
          { id: "c3-7-w3", type: "word", en: "그리고", ko: "둘 다 참이어야 통과하는 연결 말", emoji: "🔗", tip: "ㄱㄹㄱ" },
          { id: "c3-7-w4", type: "word", en: "또는", ko: "하나만 참이어도 통과하는 연결 말", emoji: "↔️", tip: "ㄸㄴ" },
          { id: "c3-7-w5", type: "word", en: "아님", ko: "참과 거짓을 반대로 바꾸는 말", emoji: "🔄", tip: "ㅇㄴ" }
        ]
      },
      {
        id: "cod3-l1-8",
        number: 8,
        titleEn: "Bug Hunting & Debugging",
        titleKo: "틀린 곳 찾기 디버깅",
        subtitle: "실수는 실력의 씨앗! 숨은 버그를 찾아 고쳐요",
        ...pickTheme(4),
        items: [
          { id: "c3-8-e1", type: "expression", en: "계획과 다르게 움직이게 만든 실수", ko: "로봇이 벽에 부딪혔다면 코드 속에 버그가 숨은 거예요.", emoji: "🐛", tip: "화내지 말고 즐거운 보물찾기처럼 찾아요." },
          { id: "c3-8-e2", type: "expression", en: "한 칸씩 손가락으로 따라가 보기", ko: "어디서 처음으로 잘못됐는지 보면 금방 고칠 수 있어요.", emoji: "👆", tip: "차근차근 따라가면 정답이 손을 들어요." },
          { id: "c3-8-e3", type: "expression", en: "고친 뒤 다시 실행해서 확인하기", ko: "끝까지 도착하는지 다시 한 번 시험해 봐요.", emoji: "▶️", tip: "확인까지 마쳐야 진짜 디버깅 성공!" },
          { id: "c3-8-e4", type: "expression", en: "실수 덕분에 더 튼튼한 코드 탄생", ko: "가장 멋진 발명가들도 수없이 고치며 만들었어요.", emoji: "🌟", tip: "버그는 실패가 아니라 힌트예요." },
          { id: "c3-8-e5", type: "expression", en: "오른쪽·왼쪽 방향 헷갈리지 않기", ko: "로봇의 길에서 좌우를 두 번 확인하면 실수가 줄어요.", emoji: "🧭", tip: "가장 흔한 버그는 방향과 횟수 실수예요." },
          { id: "c3-8-w1", type: "word", en: "버그", ko: "코드 안에 숨어 있는 잘못된 실수", emoji: "🐛", tip: "ㅂㄱ" },
          { id: "c3-8-w2", type: "word", en: "디버깅", ko: "숨은 버그를 찾아 알맞게 고침", emoji: "🛠️", tip: "ㄷㅂㄱ" },
          { id: "c3-8-w3", type: "word", en: "확인", ko: "고친 뒤 제대로 되는지 다시 살핌", emoji: "🔍", tip: "ㅎㅇ" },
          { id: "c3-8-w4", type: "word", en: "실수", ko: "생각과 다르게 잘못 누르거나 적은 것", emoji: "😅", tip: "ㅅㅅ" },
          { id: "c3-8-w5", type: "word", en: "수정", ko: "틀린 부분을 올바르게 바로잡음", emoji: "✏️", tip: "ㅅㅈ" }
        ]
      },
      {
        id: "cod3-l1-9",
        number: 9,
        titleEn: "Secret Codes & 0/1",
        titleKo: "비밀 암호와 0·1 숫자",
        subtitle: "전구를 켜고(1) 끄는(0) 것만으로 비밀 메시지를 전해요",
        ...pickTheme(1),
        items: [
          { id: "c3-9-e1", type: "expression", en: "전구 켜짐은 1, 꺼짐은 0으로 약속", ko: "컴퓨터는 이 두 가지 신호만으로 모든 숫자를 만들어요.", emoji: "💡", tip: "켜기(1)와 끄기(0) 스위치 놀이와 같아요!" },
          { id: "c3-9-e2", type: "expression", en: "검은 칸(0)과 흰 칸(1)으로 그림 그리기", ko: "작은 네모 칸을 채우면 예쁜 하트·별 그림이 완성돼요.", emoji: "⬛", tip: "모눈종이에 칠한 그림이 컴퓨터 그림의 원리예요." },
          { id: "c3-9-e3", type: "expression", en: "서로 약속한 규칙으로 만드는 암호", ko: "ㄱ=1, ㄴ=2처럼 숫자로 글자를 숨겨 전달해요.", emoji: "🔐", tip: "받는 친구도 같은 규칙표를 알아야 풀 수 있어요." },
          { id: "c3-9-e4", type: "expression", en: "0과 1 카드의 점 개수는 1·2·4·8", ko: "점을 더해 1부터 15까지 모든 숫자를 만들 수 있어요.", emoji: "🃏", tip: "카드 4장만 있으면 숫자 마술사 완성!" },
          { id: "c3-9-e5", type: "expression", en: "소리와 사진도 모두 숫자로 바뀜", ko: "컴퓨터 속에서는 노래도 숫자 묶음으로 저장돼요.", emoji: "🎵", tip: "숫자로 바꾸면 멀리까지 빠르게 보낼 수 있어요." },
          { id: "c3-9-w1", type: "word", en: "암호", ko: "약속한 사람만 읽게 숨긴 비밀 글", emoji: "🔐", tip: "ㅇㅎ" },
          { id: "c3-9-w2", type: "word", en: "이진수", ko: "0과 1 두 숫자만 쓰는 숫자 약속", emoji: "0️⃣", tip: "ㅇㅈㅅ" },
          { id: "c3-9-w3", type: "word", en: "스위치", ko: "전구를 켜고(1) 끄는(0) 장치", emoji: "💡", tip: "ㅅㅇㅊ" },
          { id: "c3-9-w4", type: "word", en: "신호", ko: "정보를 전하기 위한 약속된 표시", emoji: "📶", tip: "ㅅㅎ" },
          { id: "c3-9-w5", type: "word", en: "모눈", ko: "작은 네모 칸을 바둑판처럼 그린 종이", emoji: "🟩", tip: "ㅁㄴ" }
        ]
      },
      {
        id: "cod3-l1-10",
        number: 10,
        titleEn: "Smart Up-Down Search",
        titleKo: "똑똑하게 찾기 업다운",
        subtitle: "절반씩 쏙쏙 잘라내어 숨은 숫자를 빠르게 찾는 마법",
        ...pickTheme(2),
        items: [
          { id: "c3-10-e1", type: "expression", en: "1부터 차례대로 묻기보다 가운데부터!", ko: "1~10 숫자에서 5를 부르면 한 번에 절반이 사라져요.", emoji: "🎯", tip: "운이 나빠도 4번 안에 무조건 찾을 수 있어요." },
          { id: "c3-10-e2", type: "expression", en: "‘업(더 큼)’이면 작은 쪽은 전부 버리기", ko: "답이 아닌 쪽을 과감히 지우면 범위가 쭉 줄어들어요.", emoji: "⬆️", tip: "가위처럼 절반씩 싹둑 잘라 내요." },
          { id: "c3-10-e3", type: "expression", en: "먼저 순서대로 정리하면 찾기 빨라짐", ko: "책꽂이도 번호순으로 꽂혀 있어야 바로 찾아요.", emoji: "📚", tip: "정리(정렬)는 빠른 탐색의 비밀 열쇠예요." },
          { id: "c3-10-e4", type: "expression", en: "작은 것부터 큰 것으로 세우기", ko: "키 순서대로 줄 서기처럼 기준을 정해 세워요.", emoji: "📏", tip: "가장 큰 것→작은 것 순서도 가능해요." },
          { id: "c3-10-e5", type: "expression", en: "적은 질문으로 빨리 찾는 똑똑한 방법", ko: "누가 더 적게 질문하고 맞히는지 시합해 봐요.", emoji: "⚡", tip: "컴퓨터가 1초 만에 검색하는 비법이에요." },
          { id: "c3-10-w1", type: "word", en: "찾기", ko: "많은 것 가운데 원하는 걸 골라냄", emoji: "🔎", tip: "ㅊㄱ" },
          { id: "c3-10-w2", type: "word", en: "정리", ko: "기준에 따라 순서대로 줄 세움", emoji: "📚", tip: "ㅈㄹ" },
          { id: "c3-10-w3", type: "word", en: "절반", ko: "전체를 똑같이 둘로 나눈 것", emoji: "½", tip: "ㅈㅂ" },
          { id: "c3-10-w4", type: "word", en: "가운데", ko: "맨 앞과 맨 뒤의 딱 중간 위치", emoji: "🎯", tip: "ㄱㅇㄷ" },
          { id: "c3-10-w5", type: "word", en: "범위", ko: "답이 들어 있을 만한 숫자의 구간", emoji: "📏", tip: "ㅂㅇ" }
        ]
      },
      {
        id: "cod3-l1-11",
        number: 11,
        titleEn: "My Own Command Blocks",
        titleKo: "나만의 명령 블록 만들기",
        subtitle: "자주 쓰는 동작 묶음에 멋진 이름을 붙여 재사용하기",
        ...pickTheme(3),
        items: [
          { id: "c3-11-e1", type: "expression", en: "자주 하는 동작을 하나의 블록으로 묶기", ko: "‘세수하기’ 안에 물 묻히기·비누칠·헹구기가 다 들어 있어요.", emoji: "🧰", tip: "이걸 코딩에서는 ‘함수’라고 불러요." },
          { id: "c3-11-e2", type: "expression", en: "이름만 부르면 안의 동작이 모두 실행", ko: "매번 길게 설명할 필요 없이 ‘점프’ 한 번이면 끝!", emoji: "📣", tip: "명령이 정말 짧고 깔끔해져요." },
          { id: "c3-11-e3", type: "expression", en: "한 번 만든 블록을 여러 번 다시 쓰기", ko: "‘꽃그리기’ 블록으로 예쁜 꽃밭을 순식간에 만들어요.", emoji: "🌸", tip: "복사해서 여기저기 부르면 편리해요." },
          { id: "c3-11-e4", type: "expression", en: "고칠 때 블록 안쪽만 한 번 고치기", ko: "모든 곳을 다 고치지 않아도 한 번에 다 바뀌어요.", emoji: "✨", tip: "똑똑한 정리 습관이 시간을 아껴 줘요." },
          { id: "c3-11-e5", type: "expression", en: "딱 한 가지 멋진 일만 맡기기", ko: "역할이 분명한 이름표를 붙여 두면 찾기 쉬워요.", emoji: "🏷️", tip: "‘오른쪽점프’, ‘인사하기’처럼 이름 짓기!" },
          { id: "c3-11-w1", type: "word", en: "함수", ko: "자주 쓰는 명령을 묶어 이름 붙인 블록", emoji: "🧰", tip: "ㅎㅅ" },
          { id: "c3-11-w2", type: "word", en: "묶기", ko: "여러 명령을 한 상자에 모으는 일", emoji: "🎁", tip: "ㅁㄱ" },
          { id: "c3-11-w3", type: "word", en: "부르기", ko: "만든 블록을 이름으로 실행하는 일", emoji: "📣", tip: "ㅂㄹㄱ" },
          { id: "c3-11-w4", type: "word", en: "다시쓰기", ko: "만든 블록을 여러 번 활용함", emoji: "♻️", tip: "ㄷㅅㅆㄱ" },
          { id: "c3-11-w5", type: "word", en: "블록", ko: "조립해 명령을 만드는 코딩 조각", emoji: "🧱", tip: "ㅂㄹ" }
        ]
      },
      {
        id: "cod3-l1-12",
        number: 12,
        titleEn: "AI Friends & Safe Digital",
        titleKo: "AI 친구와 안전한 디지털",
        subtitle: "똑똑한 AI를 예의 바르고 안전하게 활용하는 멋진 어린이",
        ...pickTheme(4),
        items: [
          { id: "c3-12-e1", type: "expression", en: "많은 그림과 글을 보고 배우는 AI", ko: "고양이와 강아지 사진을 많이 보며 구별하는 법을 익혀요.", emoji: "🤖", tip: "열심히 연습해서 잘 맞히는 우리와 비슷해요!" },
          { id: "c3-12-e2", type: "expression", en: "AI가 하는 말도 한 번 더 확인하기", ko: "AI도 가끔 헷갈릴 수 있으니 책이나 부모님께 확인해요.", emoji: "🔍", tip: "스스로 생각하는 힘이 가장 중요해요." },
          { id: "c3-12-e3", type: "expression", en: "내 이름·학교·비밀번호는 소중히 숨기기", ko: "온라인에서는 모르는 사람에게 개인정보를 주지 않아요.", emoji: "🔐", tip: "집 주소와 사진도 꼭 부모님 허락을 받아요." },
          { id: "c3-12-e4", type: "expression", en: "화면 너머 친구에게도 고운 말 쓰기", ko: "예쁜 말로 댓글을 쓰고 남의 그림을 소중히 여겨요.", emoji: "❤️", tip: "디지털 세상에도 따뜻한 마음이 필요해요." },
          { id: "c3-12-e5", type: "expression", en: "궁금한 건 질문하고 내 생각 보태기", ko: "AI를 숙제 대신 쓰는 게 아니라 함께 배우는 친구로 써요.", emoji: "🌟", tip: "생각하고 결정하는 멋진 주인은 바로 나!" },
          { id: "c3-12-w1", type: "word", en: "인공지능", ko: "자료를 배워 우리를 돕는 똑똑한 기술", emoji: "🤖", tip: "ㅇㄱㅈㄴ" },
          { id: "c3-12-w2", type: "word", en: "학습", ko: "많은 자료를 보며 규칙을 익히는 과정", emoji: "📚", tip: "ㅎㅅ" },
          { id: "c3-12-w3", type: "word", en: "안전", ko: "위험으로부터 내 정보를 잘 지키는 일", emoji: "🛡️", tip: "ㅇㅈ" },
          { id: "c3-12-w4", type: "word", en: "예절", ko: "온라인 친구와 사이좋게 지내는 약속", emoji: "🤝", tip: "ㅇㅈ" },
          { id: "c3-12-w5", type: "word", en: "비밀번호", ko: "나만 알아야 하는 소중한 열쇠 숫자", emoji: "🔑", tip: "ㅂㅁㅂㅎ" }
        ]
      }
    ]
  },
  CHANA_CODING_LV2_COURSE
];
