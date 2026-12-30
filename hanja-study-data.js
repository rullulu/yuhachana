import { HANJA_LV2_STUDY_PACKS } from "./hanja-lv2-data.js?v=72";

// 초등학교 5학년(han5-l1/l2) & 3학년(han3-l1/l2) 한자 전용 학습 팩
// 1단계: 한자 핵심 도식 + 훈·음·부수·획수·유래 이야기 노트 ([[핵심어]] 빈칸 가리기)
// 2단계: 모바일 손가락 획순 따라쓰기 (HanziWriter + 로컬 stroke JSON 218자 번들)
// 3단계: 훈음·한자어 OX 판별 (단원당 6문제)
// 4단계: 한자어 문맥 퀴즈 (단원당 4문제, 4지선다 + 정답 확인)

export const HANJA_STUDY_PACKS = {
  // =========================================================================
  // 5학년 한자 Level 1 (han5-l1-1 ~ han5-l1-12)
  // =========================================================================
  "han5-l1-1": {
    diagramCaption: "배움(學)·연습(習)·가르침(教)·기름(育)·과목(科)을 한눈에 익혀요.",
    characters: [
      { char: "學", hun: "배울", eum: "학", radical: "子", radicalName: "아들 자", strokes: 16, story: "두 손으로 지붕 아래의 [[아이]](子)를 감싸 지식을 가르치고 배운다는 뜻이에요.", words: ["학습", "학교", "과학"] },
      { char: "習", hun: "익힐", eum: "습", radical: "羽", radicalName: "깃 우", strokes: 11, story: "아기 새가 [[날개]](羽)를 거듭 퍼덕이며 나는 법을 연습해 몸에 익히는 모습이에요.", words: ["학습", "복습", "습관"] },
      { char: "教", hun: "가르칠", eum: "교", radical: "攵", radicalName: "등글월문", strokes: 11, story: "아이(子)가 바르게 자라도록 손에 회초리(攵)를 들고 [[가르친다]]는 뜻이에요.", words: ["교육", "교과", "교실"] },
      { char: "育", hun: "기를", eum: "육", radical: "月", radicalName: "육달월", strokes: 8, story: "태어난 아기를 사랑과 정성으로 보살펴 [[건강하게 기른다]]는 뜻이에요.", words: ["교육", "체육", "육성"] },
      { char: "科", hun: "과목", eum: "과", radical: "禾", radicalName: "벼 화", strokes: 9, story: "곡식(禾)을 말(斗)로 정확히 헤아려 [[종류별로 나눈다]]는 데서 과목·학문 뜻이 됐어요.", words: ["과학", "교과", "과목"] }
    ],
    oxQuestions: [
      { statement: "‘學’의 훈과 음은 ‘배울 학’이다.", answer: "O", explain: "학교·학습·과학에 모두 들어가는 ‘배울 학(學)’이에요." },
      { statement: "‘習’에는 새의 날개를 뜻하는 깃 우(羽)가 들어 있다.", answer: "O", explain: "아기 새가 날갯짓을 반복해 익히는 모습에서 ‘익힐 습(習)’이 만들어졌어요." },
      { statement: "‘교육(教育)’은 ‘교과 과목’만을 뜻하는 말이다.", answer: "X", explain: "‘교육’은 가르칠 교(教)와 기를 육(育)이 만나 지식과 덕을 가르치고 기른다는 뜻이에요." },
      { statement: "‘科’의 부수는 벼 화(禾)이다.", answer: "O", explain: "왼쪽의 禾(벼 화)가 곡식을 뜻하고, 오른쪽 斗(말 두)로 양을 나누어 헤아려요." },
      { statement: "‘복습(復習)’은 배우기 전에 미리 훑어보는 것이다.", answer: "X", explain: "미리 보는 것은 ‘예습(豫習)’, 배운 것을 다시 익히는 것이 ‘복습(復習)’이에요." },
      { statement: "‘育’은 총 8획으로 쓰인다.", answer: "O", explain: "育(기를 육)은 총 8획이에요. 2단계 획순 따라쓰기로 직접 써 보세요!" }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“유하는 오늘 배운 내용을 집에 와서 다시 (   )하며 스스로 정리했다.”",
        question: "빈칸에 들어갈 알맞은 한자어는?",
        options: ["복습", "과목", "교육", "학교"],
        answer: "복습",
        explain: "배운 내용을 다시(復) 익히는(習) 것이므로 ‘복습’이 가장 알맞아요."
      },
      {
        sourceTag: "漢 글자 풀이",
        sourceBox: "가르칠 ( 教 ) + 기를 ( 育 )",
        question: "두 한자가 만나 이루는 낱말의 뜻은?",
        options: ["지식과 덕을 가르치고 기름", "자연의 원리를 실험함", "노래를 듣고 따라 부름", "물건을 사고파는 약속"],
        answer: "지식과 덕을 가르치고 기름",
        explain: "教(가르칠 교) + 育(기를 육) = 教育(교육)이에요."
      },
      {
        sourceTag: "漢 부수 찾기",
        sourceBox: "오늘 배운 다섯 글자: 學 · 習 · 教 · 育 · 科",
        question: "다음 중 ‘종류별로 나눈 학문·갈래’를 뜻하는 한자는?",
        options: ["科", "習", "育", "教"],
        answer: "科",
        explain: "科(과목 과)는 곡식을 나누듯 갈래를 나눈 학문과 과목을 뜻해요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“우리나라 초등학교는 국어·수학·사회·(   ) 등 여러 교과를 배운다.”",
        question: "빈칸에 들어갈 ‘科(과목 과) + 學(배울 학)’ 한자어는?",
        options: ["과학", "학습", "교과", "교육"],
        answer: "과학",
        explain: "자연 현상과 원리를 탐구하는 과목은 科學(과학)이에요."
      }
    ]
  },
  "han5-l1-2": {
    diagramCaption: "나라(國)·백성(民)·역사(歷史)·우리나라(韓)의 뜻을 이어서 외워요.",
    characters: [
      { char: "國", hun: "나라", eum: "국", radical: "囗", radicalName: "큰입구몸", strokes: 11, story: "네모난 [[성벽]](囗) 안에서 무기로 백성(口)과 땅(一)을 굳건히 지키는 나라예요.", words: ["국민", "한국", "국사"] },
      { char: "民", hun: "백성", eum: "민", radical: "氏", radicalName: "각시 씨", strokes: 5, story: "오랜 세월 나라의 땅에서 함께 살아가는 모든 [[국민과 백성]]을 뜻해요.", words: ["국민", "민족", "시민"] },
      { char: "歷", hun: "지낼", eum: "력", radical: "止", radicalName: "그칠 지", strokes: 16, story: "오랜 시간 발(止)로 걸으며 [[지나고 겪어 온 세월]]을 나타내요.", words: ["역사", "경력", "학력"] },
      { char: "史", hun: "역사", eum: "사", radical: "口", radicalName: "입 구", strokes: 5, story: "손(又)으로 중요한 문서를 붙들고 지나간 일을 [[기록]]하는 모습이에요.", words: ["역사", "국사", "사료"] },
      { char: "韓", hun: "나라", eum: "한", radical: "韋", radicalName: "다룸가죽 위", strokes: 17, story: "우리 겨레와 [[대한민국]]을 뜻하는 자랑스러운 글자예요.", words: ["한국", "한글", "한복"] }
    ],
    oxQuestions: [
      { statement: "‘歷’이 단어 첫머리에 오면 두음법칙으로 ‘역’이라고 읽는다.", answer: "O", explain: "歷史는 ‘력사’가 아니라 두음법칙을 적용해 ‘역사’로 읽고 써요." },
      { statement: "‘國’의 바깥 네모 테두리(囗)는 성벽·국경을 뜻한다.", answer: "O", explain: "나라의 경계 안에서 백성과 영토를 지킨다는 뜻이 담겨 있어요." },
      { statement: "‘史(역사 사)’는 미래에 일어날 일을 미리 상상한 그림이다.", answer: "X", explain: "‘史’는 손으로 문서를 잡고 지나간 일을 기록한 ‘역사’를 뜻해요." },
      { statement: "‘國民(국민)’은 한 나라의 백성·사람들을 뜻한다.", answer: "O", explain: "나라 국(國) + 백성 민(民) = 국민이에요." },
      { statement: "‘民’은 총 10획이 넘는 복잡한 한자이다.", answer: "X", explain: "‘民(백성 민)’은 총 5획의 간결한 글자예요." },
      { statement: "‘韓國(한국)’에는 나라를 뜻하는 한자가 두 글자 들어 있다.", answer: "O", explain: "나라 한(韓)과 나라 국(國)이 만나 우리나라 대한민국을 뜻해요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“박물관에 가면 우리나라의 오랜 (   )를 알 수 있는 유물이 많다.”",
        question: "빈칸에 들어갈 ‘歷(지낼 력) + 史(역사 사)’ 낱말은?",
        options: ["역사", "국민", "한국", "민족"],
        answer: "역사",
        explain: "歷史(역사)는 인류가 겪어 온 과거의 기록이에요."
      },
      {
        sourceTag: "漢 두음법칙",
        sourceBox: "歷은 본래 음이 ‘력’이지만 단어의 맨 앞에 올 때는 소리가 바뀝니다.",
        question: "다음 중 ‘歷’이 바르게 읽힌 낱말은?",
        options: ["역사 (歷史)", "력사 (歷史)", "국력 (國歷)", "민력 (民歷)"],
        answer: "역사 (歷史)",
        explain: "두음법칙에 따라 단어 첫머리의 ‘력’은 ‘역’으로 읽어요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "國(나라 국) + 史(역사 사)",
        question: "‘국사(國史)’의 뜻으로 알맞은 것은?",
        options: ["한 나라의 역사", "외국의 지도", "날씨의 변화", "학교의 규칙"],
        answer: "한 나라의 역사",
        explain: "國(나라 국) + 史(역사 사)는 한 나라의 역사를 뜻해요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“대한민국의 모든 (   )은 법 앞에서 평등한 권리를 가진다.”",
        question: "빈칸에 들어갈 ‘國 + 民’ 한자어는?",
        options: ["국민", "한국", "역사", "사료"],
        answer: "국민",
        explain: "한 나라를 이루는 모든 사람은 國民(국민)이에요."
      }
    ]
  },
  "han5-l1-3": {
    diagramCaption: "효(孝)·예(禮)·의(義)·지(智)·신(信) 다섯 가지 바른 품성 한자예요.",
    characters: [
      { char: "孝", hun: "효도", eum: "효", radical: "子", radicalName: "아들 자", strokes: 7, story: "어른(耂) 아래에 [[아들]](子)이 있어 부모님을 정성껏 업고 섬긴다는 뜻이에요.", words: ["효도", "효자", "불효"] },
      { char: "禮", hun: "예절", eum: "례", radical: "示", radicalName: "보일 시", strokes: 17, story: "제단(示)에 정성껏 제물을 올리는 모습에서 사람 사이의 [[예절]] 뜻이 나왔어요.", words: ["예절", "예의", "경례"] },
      { char: "義", hun: "옳을", eum: "의", radical: "羊", radicalName: "양 양", strokes: 13, story: "선하고 아름다운 양(羊) 아래 나(我)를 두어 [[바르고 공정한 도리]]를 뜻해요.", words: ["정의", "의리", "의무"] },
      { char: "智", hun: "슬기", eum: "지", radical: "日", radicalName: "날 일", strokes: 12, story: "알 지(知) 아래 환한 해(日)가 더해져 사리를 밝게 아는 [[지혜]]를 뜻해요.", words: ["지혜", "지식", "지능"] },
      { char: "信", hun: "믿을", eum: "신", radical: "亻", radicalName: "사람인변", strokes: 9, story: "사람(亻)이 한 [[말]](言)을 꼭 지키는 것이 바로 믿음이에요.", words: ["신뢰", "신용", "통신"] }
    ],
    oxQuestions: [
      { statement: "‘信(믿을 신)’은 사람(亻)과 말씀(言)이 합쳐진 글자이다.", answer: "O", explain: "사람이 말한 약속을 꼭 지키는 것이 믿음이라는 뜻이에요." },
      { statement: "‘禮’가 단어 맨 앞에 오면 두음법칙으로 ‘예’라고 읽는다.", answer: "O", explain: "禮節(예절), 禮儀(예의)처럼 첫소리에서 ‘례’가 ‘예’가 돼요." },
      { statement: "‘孝(효도 효)’의 아래쪽에 들어 있는 글자는 물 수(水)이다.", answer: "X", explain: "孝 아래에는 아들 자(子)가 들어 있어요." },
      { statement: "‘정의(正義)’는 바르고 공정한 도리를 뜻한다.", answer: "O", explain: "바를 정(正) + 옳을 의(義) = 정의예요." },
      { statement: "‘智’는 슬기나 지혜와 관련 있는 한자이다.", answer: "O", explain: "알 지(知) 아래 해(日)가 있어 환하게 깨닫는 슬기를 뜻해요." },
      { statement: "‘신뢰(信賴)’는 친구를 의심하고 믿지 않는다는 뜻이다.", answer: "X", explain: "신뢰는 믿을 신(信)이 들어가 굳게 믿고 의지한다는 뜻이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“약속 시간을 매번 꼭 지켜 친구들에게 깊은 (   )를 얻었다.”",
        question: "빈칸에 들어갈 ‘信(믿을 신)’이 들어간 낱말은?",
        options: ["신뢰", "효도", "예절", "지혜"],
        answer: "신뢰",
        explain: "굳게 믿고 의지하는 마음은 信賴(신뢰)예요."
      },
      {
        sourceTag: "漢 한자 짜임",
        sourceBox: "人(사람) + 言(말씀) = ( ? )",
        question: "‘사람이 한 말을 반드시 지킨다’는 뜻을 가진 한자는?",
        options: ["信", "孝", "智", "義"],
        answer: "信",
        explain: "亻(사람인변) + 言(말씀 언) = 信(믿을 신)이에요."
      },
      {
        sourceTag: "漢 두음법칙",
        sourceBox: "어른께 공손하게 인사하는 바른 몸가짐: 禮節",
        question: "‘禮節’의 올바른 한글 읽기는?",
        options: ["예절", "례절", "의절", "지절"],
        answer: "예절",
        explain: "두음법칙에 따라 禮節은 ‘예절’로 읽어요."
      },
      {
        sourceTag: "漢 뜻 연결",
        sourceBox: "유하는 어려운 문제 앞에서 침착하게 (   )를 발휘해 해결했다.",
        question: "빈칸에 알맞은 ‘智(슬기 지)’ 한자어는?",
        options: ["지혜", "효도", "정의", "예의"],
        answer: "지혜",
        explain: "사리의 이치를 잘 깨닫는 슬기는 智慧(지혜)예요."
      }
    ]
  },
  "han5-l1-4": {
    diagramCaption: "사회(社會)·법률(法律)·권리(權利)를 이루는 5학년 사회 핵심 한자예요.",
    characters: [
      { char: "社", hun: "모일", eum: "사", radical: "示", radicalName: "보일 시", strokes: 7, story: "땅(土)의 신에게 제사(示)를 지내며 사람들이 [[한곳에 모인다]]는 뜻이에요.", words: ["사회", "회사", "신문사"] },
      { char: "會", hun: "모일", eum: "회", radical: "曰", radicalName: "가로 왈", strokes: 13, story: "여럿이 한 지붕 아래 [[모여]] 서로 이야기를 나눈다는 뜻이에요.", words: ["사회", "회의", "대회"] },
      { char: "法", hun: "법", eum: "법", radical: "氵", radicalName: "삼수변", strokes: 8, story: "[[물]](氵)처럼 어느 쪽으로도 치우치지 않고 평평하고 공정한 규칙이에요.", words: ["법률", "문법", "방법"] },
      { char: "權", hun: "권세", eum: "권", radical: "木", radicalName: "나무 목", strokes: 22, story: "저울추처럼 공정하게 무게를 재는 [[힘과 정당한 자격]]을 뜻해요.", words: ["권리", "인권", "주권"] },
      { char: "利", hun: "이로울", eum: "리", radical: "刂", radicalName: "선칼도방", strokes: 7, story: "잘 익은 벼(禾)를 낫(刂)으로 거두어 사람에게 [[유익하고 이롭다]]는 뜻이에요.", words: ["권리", "이익", "편리"] }
    ],
    oxQuestions: [
      { statement: "‘法(법 법)’의 왼쪽에는 물 수 변(氵)이 들어 있다.", answer: "O", explain: "물처럼 고르고 치우침 없이 공정해야 한다는 뜻이 담겨 있어요." },
      { statement: "‘權利(권리)’는 법으로 보장된 정당한 자격과 이익을 뜻한다.", answer: "O", explain: "권세 권(權) + 이로울 리(利)가 만나 ‘권리’가 돼요." },
      { statement: "‘社會(사회)’의 두 글자는 모두 ‘헤어진다’는 뜻을 가진다.", answer: "X", explain: "社(모일 사)와 會(모일 회) 모두 사람이 ‘모인다’는 뜻이에요." },
      { statement: "‘利’는 총 7획이고 선칼도방(刂)이 부수이다.", answer: "O", explain: "왼쪽 禾(벼 화)와 오른쪽 刂(선칼도방)으로 이루어진 7획 한자예요." },
      { statement: "‘權’은 오늘 배운 5자 중 가장 획수가 적은 글자이다.", answer: "X", explain: "權(권세 권)은 22획으로 오늘 배운 5자 중 가장 획수가 많아요." },
      { statement: "‘會議(회의)’는 여럿이 모여 의논하는 모임이다.", answer: "O", explain: "모일 회(會) + 의논할 의(議) = 회의예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“모든 어린이는 안전하게 자라고 교육받을 정당한 (   )가 있다.”",
        question: "빈칸에 알맞은 ‘權 + 利’ 한자어는?",
        options: ["권리", "법률", "회의", "이익"],
        answer: "권리",
        explain: "정당하게 누릴 수 있는 자격은 權利(권리)예요."
      },
      {
        sourceTag: "漢 글자 원리",
        sourceBox: "“이 한자는 왼쪽에 물(氵)이 들어가, 물처럼 평평하고 공정한 규칙을 뜻합니다.”",
        question: "설명하는 한자는?",
        options: ["法", "社", "利", "會"],
        answer: "法",
        explain: "法(법 법)은 氵(삼수변)이 들어간 8획 한자예요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "모일 社 + 모일 會 = 社會",
        question: "‘사회(社會)’와 관련이 가장 먼 것은?",
        options: ["혼자만 떨어져 지내는 무인도", "함께 사는 동네 공동체", "학급 규칙을 정하는 회의", "서로 돕는 이웃 관계"],
        answer: "혼자만 떨어져 지내는 무인도",
        explain: "사회는 사람들이 ‘모여’ 살아가는 공동체를 뜻해요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“나라가 정한 공식적인 약속과 규칙을 (   )이라고 한다.”",
        question: "빈칸에 들어갈 한자어는?",
        options: ["법률", "권리", "사회", "이익"],
        answer: "법률",
        explain: "法律(법률)은 나라가 정해 모두가 지키는 법이에요."
      }
    ]
  },
  "han5-l1-5": {
    diagramCaption: "스스로 있는 자연(自然)과 우리를 둘러싼 환경(環境)을 지켜요(保).",
    characters: [
      { char: "自", hun: "스스로", eum: "자", radical: "自", radicalName: "스스로 자", strokes: 6, story: "사람의 코를 본뜬 글자로, ‘[[나 자신]], 저절로’를 가리킬 때 써요.", words: ["자연", "자신", "자유"] },
      { char: "然", hun: "그러할", eum: "연", radical: "灬", radicalName: "연화발", strokes: 12, story: "고기를 불(灬)에 구워 익힌 데서 ‘[[있는 그대로 그러하다]]’는 뜻이 됐어요.", words: ["자연", "당연", "우연"] },
      { char: "環", hun: "고리", eum: "환", radical: "王", radicalName: "구슬옥변", strokes: 17, story: "둥근 옥 고리처럼 사방을 [[빙 둘러싼 것]]을 뜻해요.", words: ["환경", "순환", "고리"] },
      { char: "境", hun: "지경", eum: "경", radical: "土", radicalName: "흙 토", strokes: 14, story: "[[땅]](土)의 경계와 둘러싼 처지·상황을 뜻하는 한자예요.", words: ["환경", "국경", "경계"] },
      { char: "保", hun: "지킬", eum: "보", radical: "亻", radicalName: "사람인변", strokes: 9, story: "어른(亻)이 어린아이를 품어 안전하게 [[지키고 아낀다]]는 뜻이에요.", words: ["보호", "보존", "보관"] }
    ],
    oxQuestions: [
      { statement: "‘自然(자연)’은 스스로 그러하다는 뜻이다.", answer: "O", explain: "스스로 자(自) + 그러할 연(然)으로 사람의 손을 거치지 않은 자연을 뜻해요." },
      { statement: "‘然’ 아래에 있는 점 4개(灬)는 불(火)을 뜻하는 연화발이다.", answer: "O", explain: "灬(연화발)이 아래에 붙어 열과 불을 나타내요." },
      { statement: "‘環’의 부수는 흙 토(土)이다.", answer: "X", explain: "‘環(고리 환)’의 부수는 왼쪽의 王(구슬옥변)이에요." },
      { statement: "‘境(지경 경)’의 부수는 흙 토(土)이다.", answer: "O", explain: "땅의 경계와 환경을 뜻하므로 왼쪽에 土(흙 토)가 들어 있어요." },
      { statement: "‘보호(保護)’는 자연이나 생물을 망가뜨리는 일이다.", answer: "X", explain: "保(지킬 보) + 護(도울 호)로 위험하지 않게 아껴 지키는 일이에요." },
      { statement: "‘自(스스로 자)’는 본래 사람의 코 모양에서 나온 글자이다.", answer: "O", explain: "자신을 가리킬 때 코를 가리키던 데서 ‘스스로 자’가 생겼어요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“일회용품 사용을 줄이는 일은 지구의 (   )을 지키는 작은 실천이다.”",
        question: "빈칸에 들어갈 ‘環 + 境’ 한자어는?",
        options: ["환경", "자연", "보호", "자신"],
        answer: "환경",
        explain: "생물을 둘러싸고 있는 모든 것은 環境(환경)이에요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "스스로 ( 自 ) + 그러할 ( 然 )",
        question: "‘자연(自然)’의 뜻으로 가장 알맞은 것은?",
        options: ["사람이 꾸미지 않고 스스로 이루어진 세상", "공장에서 만든 물건", "나라의 경계를 그린 선", "아이를 안고 있는 어른"],
        answer: "사람이 꾸미지 않고 스스로 이루어진 세상",
        explain: "自然은 있는 그대로 스스로 존재하는 산·강·바다·하늘을 뜻해요."
      },
      {
        sourceTag: "漢 글자 구별",
        sourceBox: "環(고리 환) · 境(지경 경) · 保(지킬 보)",
        question: "다음 중 ‘위험에서 안전하게 아껴 지킴’과 가장 가까운 한자는?",
        options: ["保", "環", "境", "然"],
        answer: "保",
        explain: "保(지킬 보)는 보호·보존·보관 등에 쓰이는 한자예요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“멸종 위기 야생 동물을 (   )하기 위해 국립 공원을 지정한다.”",
        question: "빈칸에 들어갈 ‘保(지킬 보)’가 포함된 낱말은?",
        options: ["보호", "자연", "환경", "자신"],
        answer: "보호",
        explain: "위험하지 않게 아껴 지키는 일은 保護(보호)예요."
      }
    ]
  },
  "han5-l1-6": {
    diagramCaption: "생명(生命)·식물(植物)·동물(動物)을 구분해 주는 핵심 한자예요.",
    characters: [
      { char: "生", hun: "날", eum: "생", radical: "生", radicalName: "날 생", strokes: 5, story: "땅 위로 파릇한 [[새싹]]이 돋아나는 모습을 본떠 ‘살다, 태어나다’를 뜻해요.", words: ["생명", "생물", "학생"] },
      { char: "命", hun: "목숨", eum: "명", radical: "口", radicalName: "입 구", strokes: 8, story: "하늘이 내려 준 귀한 숨결과 [[목숨]], 그리고 중요한 명령을 뜻해요.", words: ["생명", "명령", "운명"] },
      { char: "植", hun: "심을", eum: "식", radical: "木", radicalName: "나무 목", strokes: 12, story: "[[나무]](木)를 똑바로(直) 땅에 심는 모습에서 ‘식물’ 뜻이 나왔어요.", words: ["식물", "식목일", "이식"] },
      { char: "物", hun: "물건", eum: "물", radical: "牛", radicalName: "소 우", strokes: 8, story: "소(牛)처럼 세상에 존재하는 귀한 [[만물과 물건]]을 통틀어 일컬어요.", words: ["식물", "동물", "생물"] },
      { char: "動", hun: "움직일", eum: "동", radical: "力", radicalName: "힘 력", strokes: 11, story: "무거운 것(重)을 [[힘]](力)으로 밀어 자리를 옮겨 움직이는 모습이에요.", words: ["동물", "활동", "운동"] }
    ],
    oxQuestions: [
      { statement: "‘植(심을 식)’에는 나무 목(木)과 곧을 직(直)이 들어 있다.", answer: "O", explain: "나무를 땅에 똑바로 세워 심는다는 뜻이에요." },
      { statement: "‘動(움직일 동)’의 오른쪽에는 힘 력(力)이 들어 있다.", answer: "O", explain: "重(무거울 중) + 力(힘 력) = 動(움직일 동)이에요." },
      { statement: "‘生物(생물)’은 돌이나 흙처럼 살아 있지 않은 물건이다.", answer: "X", explain: "生(날 생) + 物(물건 물)로 살아 숨 쉬는 모든 존재를 뜻해요." },
      { statement: "‘命’은 ‘목숨 명’으로 총 8획이다.", answer: "O", explain: "生命(생명)의 命은 8획이에요." },
      { statement: "‘植物(식물)’의 첫 글자 植은 ‘움직이다’라는 뜻이다.", answer: "X", explain: "植은 ‘심을 식’, 動이 ‘움직일 동’이에요." },
      { statement: "‘生’은 땅을 뚫고 올라오는 새싹 모양에서 비롯됐다.", answer: "O", explain: "한자 생김새가 싹이 자라나는 모습과 아주 닮았어요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“햇빛과 물로 양분을 만들며 한자리에 심겨 자라는 생물을 (   )이라고 한다.”",
        question: "빈칸에 알맞은 한자어는?",
        options: ["식물", "동물", "활동", "명령"],
        answer: "식물",
        explain: "심을 식(植) + 물건 물(物) = 植物(식물)이에요."
      },
      {
        sourceTag: "漢 한자 비교",
        sourceBox: "植物(식물) vs 動物(동물)",
        question: "두 낱말의 차이를 가장 잘 나타낸 한자 쌍은?",
        options: ["植(심을 식) vs 動(움직일 동)", "生(날 생) vs 命(목숨 명)", "木(나무 목) vs 力(힘 력)", "物(물건 물) vs 生(날 생)"],
        answer: "植(심을 식) vs 動(움직일 동)",
        explain: "공통 글자 物(물건 물) 앞에 植(심음)과 動(움직임)이 와서 뜻이 갈려요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“작은 씨앗 하나에도 소중한 (   )이 깃들어 있다.”",
        question: "빈칸에 들어갈 ‘生 + 命’ 낱말은?",
        options: ["생명", "식물", "동물", "운동"],
        answer: "생명",
        explain: "살아 있는 귀한 목숨은 生命(생명)이에요."
      },
      {
        sourceTag: "漢 한자 짜임",
        sourceBox: "重(무거울 중) + 力(힘 력) = ( ? )",
        question: "무거운 것을 힘으로 움직인다는 뜻의 한자는?",
        options: ["動", "植", "生", "命"],
        answer: "動",
        explain: "動(움직일 동)은 활동·운동·동물에 모두 쓰여요."
      }
    ]
  },
  "han5-l1-7": {
    diagramCaption: "날씨의 기운(氣)·온도(溫)·빛(光)·열(熱)·전기(電)를 한눈에 묶었어요.",
    characters: [
      { char: "氣", hun: "기운", eum: "기", radical: "气", radicalName: "기운 기", strokes: 10, story: "쌀(米)밥을 지을 때 위로 피어오르는 [[김과 기운]]의 모습이에요.", words: ["기온", "전기", "공기"] },
      { char: "溫", hun: "따뜻할", eum: "온", radical: "氵", radicalName: "삼수변", strokes: 13, story: "그릇(皿) 안의 물(氵)이 [[알맞게 따뜻하다]]는 뜻을 나타내요.", words: ["기온", "온도", "체온"] },
      { char: "光", hun: "빛", eum: "광", radical: "儿", radicalName: "어진사람인발", strokes: 6, story: "사람(儿) 머리 위로 불꽃이 환하게 비추는 [[빛]]을 뜻해요.", words: ["일광", "광선", "빛"] },
      { char: "熱", hun: "더울", eum: "열", radical: "灬", radicalName: "연화발", strokes: 15, story: "아래 불(灬)을 지펴 매우 [[뜨겁고 덥다]]는 뜻이에요.", words: ["열기", "고열", "단열"] },
      { char: "電", hun: "번개", eum: "전", radical: "雨", radicalName: "비 우", strokes: 13, story: "[[비]](雨) 오는 구름 사이로 번쩍이는 번개와 전기를 뜻해요.", words: ["전기", "전구", "전화"] }
    ],
    oxQuestions: [
      { statement: "‘電(번개 전)’의 윗부분에는 비 우(雨)가 들어 있다.", answer: "O", explain: "비구름 속에서 번쩍이는 번개를 보고 만든 글자예요." },
      { statement: "‘氣溫(기온)’은 공기의 따뜻하고 차가운 정도를 뜻한다.", answer: "O", explain: "기운 기(氣) + 따뜻할 온(溫) = 기온이에요." },
      { statement: "‘光(빛 광)’은 어둠을 뜻하는 한자이다.", answer: "X", explain: "光은 햇빛·전등빛처럼 환한 ‘빛’을 뜻해요." },
      { statement: "‘熱(더울 열)’의 아래에는 불을 뜻하는 연화발(灬)이 있다.", answer: "O", explain: "灬(연화발)이 들어가 뜨거움과 열기를 표현해요." },
      { statement: "‘溫(따뜻할 온)’은 매우 차갑고 얼어붙은 상태만을 뜻한다.", answer: "X", explain: "溫은 따뜻할 온으로 기온·온도·체온에 쓰여요." },
      { statement: "‘電氣(전기)’는 번개 전(電)과 기운 기(氣)가 합쳐진 말이다.", answer: "O", explain: "전등과 전자제품을 움직이는 에너지 ‘전기’예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“가을이 되니 아침저녁으로 (   )이 내려가 선선해졌다.”",
        question: "빈칸에 들어갈 ‘氣 + 溫’ 한자어는?",
        options: ["기온", "전기", "열기", "일광"],
        answer: "기온",
        explain: "공기의 온도는 氣溫(기온)이에요."
      },
      {
        sourceTag: "漢 부수 찾기",
        sourceBox: "氣 · 溫 · 光 · 熱 · 電",
        question: "위 글자 중 ‘비 우(雨)’가 부수인 글자는?",
        options: ["電", "溫", "熱", "氣"],
        answer: "電",
        explain: "電(번개 전)은 비구름과 번개를 뜻해 위쪽에 雨(비 우)가 있어요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "일광(日光) 소독은 이불을 햇볕에 말려 깨끗하게 하는 일이다.",
        question: "‘日光’에서 ‘光’이 뜻하는 것은?",
        options: ["빛", "물", "바람", "소리"],
        answer: "빛",
        explain: "日(해 일) + 光(빛 광) = 햇빛(일광)이에요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“여름철 한낮에는 아스팔트에서 뜨거운 (   )가 올라온다.”",
        question: "빈칸에 알맞은 ‘熱 + 氣’ 낱말은?",
        options: ["열기", "온도", "전기", "광선"],
        answer: "열기",
        explain: "뜨거운 기운은 熱氣(열기)예요."
      }
    ]
  },
  "han5-l1-8": {
    diagramCaption: "땅(地)·지도(圖)·길(道路)·소통(通)의 한자를 사회 지리 단원과 연결해요.",
    characters: [
      { char: "地", hun: "땅", eum: "지", radical: "土", radicalName: "흙 토", strokes: 6, story: "[[흙]](土)이 넓게 펼쳐져 있는 육지와 땅을 뜻해요.", words: ["지도", "지형", "지구"] },
      { char: "圖", hun: "그림", eum: "도", radical: "囗", radicalName: "큰입구몸", strokes: 14, story: "네모난 테두리(囗) 안에 꼼꼼히 그려 넣은 [[그림과 지도]]예요.", words: ["지도", "도서", "도표"] },
      { char: "道", hun: "길", eum: "도", radical: "辶", radicalName: "책받침", strokes: 12, story: "머리(首)를 향한 곳으로 발(辶)을 옮겨 걷는 [[길]]과 도리를 뜻해요.", words: ["도로", "도덕", "효도"] },
      { char: "路", hun: "길", eum: "로", radical: "足", radicalName: "발 족", strokes: 13, story: "각자 [[발]](足)로 디디며 오가는 넓은 길이에요.", words: ["도로", "진로", "산책로"] },
      { char: "通", hun: "통할", eum: "통", radical: "辶", radicalName: "책받침", strokes: 10, story: "막힌 곳 없이 뻥 뚫린 길을 시원하게 [[통하고 오간다]]는 뜻이에요.", words: ["교통", "통신", "통과"] }
    ],
    oxQuestions: [
      { statement: "‘地圖(지도)’는 땅 지(地)와 그림 도(圖)가 만난 말이다.", answer: "O", explain: "땅의 생김새를 그림으로 줄여 나타낸 것이 지도예요." },
      { statement: "‘道路(도로)’에는 ‘길’을 뜻하는 한자가 두 글자 들어 있다.", answer: "O", explain: "길 도(道)와 길 로(路)가 함께 쓰인 말이에요." },
      { statement: "‘路(길 로)’의 왼쪽 부수는 입 구(口)이다.", answer: "X", explain: "길은 발로 걸어 다니므로 왼쪽에 足(발 족)이 있어요." },
      { statement: "‘道’와 ‘通’에는 모두 책받침(辶)이 들어 있다.", answer: "O", explain: "辶(책받침)은 ‘걷다·지나가다’는 뜻을 더해 줘요." },
      { statement: "‘通信(통신)’은 서로 막혀 소식을 끊는다는 뜻이다.", answer: "X", explain: "통할 통(通) + 믿을 신(信)으로 멀리 소식과 정보를 주고받는 일이에요." },
      { statement: "‘地(땅 지)’의 왼쪽에는 흙 토(土)가 들어 있다.", answer: "O", explain: "흙이 모여 땅을 이루므로 흙 토(土)가 부수예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“처음 가는 여행지에서는 (   )를 펼쳐 길을 찾는 것이 편리하다.”",
        question: "빈칸에 들어갈 ‘地 + 圖’ 한자어는?",
        options: ["지도", "도로", "교통", "지형"],
        answer: "지도",
        explain: "땅(地)을 그린 그림(圖)은 地圖(지도)예요."
      },
      {
        sourceTag: "漢 부수 공통점",
        sourceBox: "道(길 도) · 通(통할 통)",
        question: "두 한자에 공통으로 들어 있는 부수의 뜻은?",
        options: ["가다·걷다 (辶)", "물·강 (氵)", "말·글 (言)", "불·열 (灬)"],
        answer: "가다·걷다 (辶)",
        explain: "책받침(辶)은 길과 이동에 관한 한자에 자주 등장해요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "“비행기·기차·버스가 발전하면서 나라 사이의 (   )이 아주 빨라졌다.”",
        question: "빈칸에 알맞은 ‘交 + 通’ 한자어는?",
        options: ["교통", "통신", "도로", "도표"],
        answer: "교통",
        explain: "사람과 물건이 오가는 일은 交通(교통)이에요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“산·강·평야처럼 땅의 생김새를 (   )이라고 한다.”",
        question: "빈칸에 들어갈 ‘地(땅 지)’가 포함된 낱말은?",
        options: ["지형", "도로", "교통", "통신"],
        answer: "지형",
        explain: "地形(지형)은 땅(地)의 모양(形)을 뜻해요."
      }
    ]
  },
  "han5-l1-9": {
    diagramCaption: "문장(文章)·언어(語)·독서(讀書)로 국어 어휘력을 키워요.",
    characters: [
      { char: "文", hun: "글월", eum: "문", radical: "文", radicalName: "글월 문", strokes: 4, story: "아름다운 [[무늬]]를 본뜬 글자로, 글자와 문장을 뜻해요.", words: ["문장", "문법", "문학"] },
      { char: "章", hun: "글", eum: "장", radical: "立", radicalName: "설 립", strokes: 11, story: "소리(音)와 열(十)이 모여 짜임새 있게 완성된 [[한 편의 글]]이에요.", words: ["문장", "단장", "장절"] },
      { char: "語", hun: "말씀", eum: "어", radical: "言", radicalName: "말씀 언", strokes: 14, story: "말씀(言)과 나(吾)가 만나 생각을 주고받는 [[말과 언어]]를 뜻해요.", words: ["국어", "어휘", "영어"] },
      { char: "讀", hun: "읽을", eum: "독", radical: "言", radicalName: "말씀 언", strokes: 22, story: "[[말]](言)로 글자를 또박또박 소리 내거나 눈으로 읽는다는 뜻이에요.", words: ["독서", "음독", "묵독"] },
      { char: "書", hun: "글", eum: "서", radical: "曰", radicalName: "가로 왈", strokes: 10, story: "손으로 붓(聿)을 잡고 종이에 [[글을 쓰거나 묶은 책]]을 뜻해요.", words: ["독서", "도서", "서점"] }
    ],
    oxQuestions: [
      { statement: "‘語’와 ‘讀’에는 모두 말씀 언(言)이 부수로 들어 있다.", answer: "O", explain: "말하고 읽는 활동이므로 두 글자 모두 왼쪽에 言(말씀 언)이 있어요." },
      { statement: "‘讀書(독서)’는 책을 깊이 읽는 일을 뜻한다.", answer: "O", explain: "읽을 독(讀) + 글 서(書) = 독서예요." },
      { statement: "‘文章(문장)’은 숫자 계산만 모아 놓은 표이다.", answer: "X", explain: "글월 문(文) + 글 장(章)으로 완결된 생각의 글을 뜻해요." },
      { statement: "‘文(글월 문)’은 총 4획의 간단한 한자이다.", answer: "O", explain: "文은 점·가로·삐침·파임의 4획으로 쓰여요." },
      { statement: "‘國語(국어)’는 다른 나라의 옛날 옷을 뜻한다.", answer: "X", explain: "나라 국(國) + 말씀 어(語)로 한 나라 사람들이 쓰는 말이에요." },
      { statement: "‘圖書(도서)’의 書는 책을 뜻한다.", answer: "O", explain: "圖(그림 도) + 書(글 서)는 그림과 글이 담긴 책이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“매일 저녁 20분씩 (   )를 하면 어휘력과 상상력이 크게 자란다.”",
        question: "빈칸에 들어갈 ‘讀 + 書’ 한자어는?",
        options: ["독서", "문장", "문법", "국어"],
        answer: "독서",
        explain: "책(書)을 읽는(讀) 활동은 讀書(독서)예요."
      },
      {
        sourceTag: "漢 부수 공통점",
        sourceBox: "語(말씀 어) · 讀(읽을 독)",
        question: "두 한자에 공통으로 들어 있는 부수는?",
        options: ["言 (말씀 언)", "木 (나무 목)", "氵 (삼수변)", "土 (흙 토)"],
        answer: "言 (말씀 언)",
        explain: "言(말씀 언)은 말·글·읽기와 관련된 한자에 들어가요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "文(글월 문) + 法(법 법) = ( ? )",
        question: "말과 글을 바르게 쓰는 규칙을 뜻하는 한자어는?",
        options: ["문법", "독서", "도서", "국어"],
        answer: "문법",
        explain: "글(文)의 규칙(法)은 文法(문법)이에요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“완결된 하나의 생각을 담은 (   )을 쓸 때는 마침표를 찍는다.”",
        question: "빈칸에 알맞은 ‘文 + 章’ 낱말은?",
        options: ["문장", "도서", "독서", "국어"],
        answer: "문장",
        explain: "文章(문장)은 주어와 서술어 등으로 생각을 완결해 쓴 글이에요."
      }
    ]
  },
  "han5-l1-10": {
    diagramCaption: "생각(思想)·이유(理由)·판단(判斷)을 또렷하게 표현하는 한자예요.",
    characters: [
      { char: "思", hun: "생각", eum: "사", radical: "心", radicalName: "마음 심", strokes: 9, story: "머리(田)와 [[마음]](心)으로 곰곰이 깊이 헤아려 생각한다는 뜻이에요.", words: ["사상", "사고", "의사"] },
      { char: "想", hun: "생각", eum: "상", radical: "心", radicalName: "마음 심", strokes: 13, story: "서로(相) 마주 보듯 [[마음]](心)속에 모습을 그려 떠올린다는 뜻이에요.", words: ["사상", "상상", "감상"] },
      { char: "理", hun: "다스릴", eum: "리", radical: "王", radicalName: "구슬옥변", strokes: 11, story: "옥(王)의 아름다운 [[결]](里)을 살피듯 바른 이치를 깨닫는다는 뜻이에요.", words: ["이유", "논리", "이해"] },
      { char: "由", hun: "말미암을", eum: "유", radical: "田", radicalName: "밭 전", strokes: 5, story: "씨앗에서 줄기가 뻗어 나오는 [[출발점과 까닭]]을 나타내요.", words: ["이유", "자유", "유래"] },
      { char: "判", hun: "판단할", eum: "판", radical: "刂", radicalName: "선칼도방", strokes: 7, story: "반(半)으로 [[칼]](刂)처럼 똑 부러지게 나누어 옳고 그름을 가려요.", words: ["판단", "재판", "비판"] }
    ],
    oxQuestions: [
      { statement: "‘思’와 ‘想’의 아래쪽에는 모두 마음 심(心)이 들어 있다.", answer: "O", explain: "생각은 마음과 머리로 하므로 두 글자 모두 心이 부수예요." },
      { statement: "‘理’가 단어 맨 앞에 오면 두음법칙으로 ‘이’라고 읽는다.", answer: "O", explain: "理由는 ‘리유’가 아니라 ‘이유’로 읽고 써요." },
      { statement: "‘判(판단할 판)’에는 물 수 변(氵)이 들어 있다.", answer: "X", explain: "오른쪽에 칼을 뜻하는 선칼도방(刂)이 들어 있어요." },
      { statement: "‘理由(이유)’는 어떤 일이 일어난 까닭을 뜻한다.", answer: "O", explain: "다스릴 리(理) + 말미암을 유(由) = 이유예요." },
      { statement: "‘論理(논리)’는 생각과 말에 앞뒤 이치가 맞지 않는 것이다.", answer: "X", explain: "論理는 말과 생각의 이치와 순서가 바른 것을 뜻해요." },
      { statement: "‘由’는 총 5획으로 쓰이는 한자이다.", answer: "O", explain: "由(말미암을 유)는 밭 전(田) 위로 줄기가 한 획 더 솟은 5획이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“주장을 펼칠 때는 반드시 알맞은 근거와 (   )를 함께 대야 한다.”",
        question: "빈칸에 들어갈 ‘理 + 由’ 한자어는?",
        options: ["이유", "상상", "판단", "사상"],
        answer: "이유",
        explain: "어떤 일의 까닭은 理由(이유)예요."
      },
      {
        sourceTag: "漢 부수 공통점",
        sourceBox: "思(생각 사) · 想(생각 상)",
        question: "두 한자의 아래쪽에 공통으로 들어 있는 부수는?",
        options: ["心 (마음 심)", "言 (말씀 언)", "木 (나무 목)", "口 (입 구)"],
        answer: "心 (마음 심)",
        explain: "마음속으로 생각하고 떠올리므로 心(마음 심)이 들어가요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“가짜 뉴스인지 진짜 정보인지 꼼꼼히 따져 (   )하는 힘이 중요하다.”",
        question: "빈칸에 알맞은 ‘判(판단할 판)’ 한자어는?",
        options: ["판단", "이유", "상상", "사상"],
        answer: "판단",
        explain: "옳고 그름을 가려 결정하는 것은 判斷(판단)이에요."
      },
      {
        sourceTag: "漢 두음법칙",
        sourceBox: "理(다스릴 리)는 ‘논리’에서는 ‘리’, 단어 맨 앞에서는 ‘이’로 읽혀요.",
        question: "다음 중 ‘理’의 읽기가 잘못된 것은?",
        options: ["리유 (理由)", "이유 (理由)", "논리 (論理)", "이해 (理解)"],
        answer: "리유 (理由)",
        explain: "단어 첫머리의 ‘리’는 두음법칙에 따라 ‘이’로 적고 읽어야 해요."
      }
    ]
  },
  "han5-l1-11": {
    diagramCaption: "평화(平和)·협동(協同)·도덕(道德)의 따뜻한 공동체 한자예요.",
    characters: [
      { char: "和", hun: "화목할", eum: "화", radical: "口", radicalName: "입 구", strokes: 8, story: "벼(禾)를 함께 나누어 [[입]](口)에 넣으면 사이가 화목해진다는 뜻이에요.", words: ["평화", "화합", "조화"] },
      { char: "平", hun: "평평할", eum: "평", radical: "干", radicalName: "방패 간", strokes: 5, story: "어느 쪽으로도 기울지 않고 [[고르고 평온하다]]는 뜻이에요.", words: ["평화", "평등", "수평"] },
      { char: "協", hun: "화합할", eum: "협", radical: "十", radicalName: "열 십", strokes: 8, story: "여러 사람이 [[힘]](力)을 하나로 모아 서로 돕는다는 뜻이에요.", words: ["협동", "협력", "협의"] },
      { char: "同", hun: "한가지", eum: "동", radical: "口", radicalName: "입 구", strokes: 6, story: "같은 공간에서 같은 [[입]](口)으로 한마음을 낸다는 뜻이에요.", words: ["협동", "동료", "공통"] },
      { char: "德", hun: "큰", eum: "덕", radical: "彳", radicalName: "두인변", strokes: 15, story: "곧은 마음(心)으로 바른 길(彳)을 걷는 [[너그럽고 착한 품성]]이에요.", words: ["도덕", "미덕", "인덕"] }
    ],
    oxQuestions: [
      { statement: "‘和(화목할 화)’에는 벼 화(禾)와 입 구(口)가 들어 있다.", answer: "O", explain: "곡식을 서로 나누어 먹으며 사이좋게 지낸다는 뜻이에요." },
      { statement: "‘協同(협동)’은 각자 따로 일하며 경쟁하는 것이다.", answer: "X", explain: "화합할 협(協) + 한가지 동(同)으로 마음과 힘을 하나로 합치는 거예요." },
      { statement: "‘平和(평화)’는 다툼 없이 고르고 평온한 상태를 뜻한다.", answer: "O", explain: "평평할 평(平) + 화목할 화(和) = 평화예요." },
      { statement: "‘同’의 아래쪽 안에는 입 구(口)가 들어 있다.", answer: "O", explain: "한곳에서 같은 목소리를 낸다는 뜻이에요." },
      { statement: "‘道德(도덕)’의 德은 총 5획이다.", answer: "X", explain: "德(큰 덕)은 총 15획이에요." },
      { statement: "‘平(평평할 평)’은 기울지 않고 고르다는 뜻이다.", answer: "O", explain: "평등·수평·평화에 모두 쓰이는 5획 한자예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“어려운 모둠 과제는 친구들과 서로 (   )해야 빠르고 멋지게 완성된다.”",
        question: "빈칸에 들어갈 ‘協 + 同’ 한자어는?",
        options: ["협동", "평화", "도덕", "동료"],
        answer: "협동",
        explain: "힘을 하나로 합치는 것은 協同(협동)이에요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "道(길 도) + 德(큰 덕) = ( ? )",
        question: "사람이 마땅히 지켜야 할 바른 도리를 뜻하는 말은?",
        options: ["도덕", "평화", "협동", "화합"],
        answer: "도덕",
        explain: "道德(도덕)은 바른 길과 착한 품성을 뜻해요."
      },
      {
        sourceTag: "漢 글자 구별",
        sourceBox: "和 · 平 · 協 · 同 · 德",
        question: "‘힘(力) 셋이 모여 서로 힘을 합친다’는 뜻을 가진 글자는?",
        options: ["協", "平", "同", "和"],
        answer: "協",
        explain: "協(화합할 협)의 오른쪽에 力(힘 력) 세 개가 모여 있어요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“세계 모든 나라가 전쟁 없이 (   )롭게 살아가길 바란다.”",
        question: "빈칸에 알맞은 ‘平 + 和’ 낱말은?",
        options: ["평화", "동료", "도덕", "협동"],
        answer: "평화",
        explain: "平和(평화)는 다툼 없이 평온하고 화목한 상태예요."
      }
    ]
  },
  "han5-l1-12": {
    diagramCaption: "경제(經濟)·가치(價值)·미래(未來)의 한자로 마지막 단원을 완성해요.",
    characters: [
      { char: "經", hun: "지날", eum: "경", radical: "糸", radicalName: "실 사", strokes: 13, story: "[[실]](糸)을 가지런히 엮어 옷감을 짜듯 세상을 다스리고 지난다는 뜻이에요.", words: ["경제", "경험", "경영"] },
      { char: "濟", hun: "건널", eum: "제", radical: "氵", radicalName: "삼수변", strokes: 17, story: "[[강]](氵)을 함께 건너 어려운 사람들을 돕고 살린다는 뜻이에요.", words: ["경제", "구제", "결제"] },
      { char: "價", hun: "값", eum: "가", radical: "亻", radicalName: "사람인변", strokes: 15, story: "사람(亻)이 물건이나 일에 매기는 정당한 [[값]]을 뜻해요.", words: ["가치", "가격", "물가"] },
      { char: "值", hun: "값", eum: "치", radical: "亻", radicalName: "사람인변", strokes: 10, story: "사람(亻)이 곧게(直) 헤아려 매긴 [[값어치와 숫자]]예요.", words: ["가치", "수치", "가치관"] },
      { char: "未", hun: "아닐", eum: "미", radical: "木", radicalName: "나무 목", strokes: 5, story: "나무(木)의 새가지가 [[아직]] 다 자라지 않은 데서 ‘미래’ 뜻이 됐어요.", words: ["미래", "미완성", "미정"] }
    ],
    oxQuestions: [
      { statement: "‘經濟(경제)’에는 ‘지날 경(經)’과 ‘건널 제(濟)’가 들어 있다.", answer: "O", explain: "‘경세제민(세상을 다스리고 백성을 살림)’에서 줄어든 말이에요." },
      { statement: "‘價’와 ‘值’는 모두 왼쪽에 사람인변(亻)이 들어 있다.", answer: "O", explain: "물건의 값어치는 사람이 헤아려 매기므로 亻이 붙어요." },
      { statement: "‘未來(미래)’는 이미 지나가 버린 어제를 뜻한다.", answer: "X", explain: "아닐 미(未) + 올 래(來)로 ‘아직 오지 않은 앞날’을 뜻해요." },
      { statement: "‘價格(가격)’은 물건을 사고파는 돈의 값이다.", answer: "O", explain: "값 가(價) + 격식 격(格) = 가격이에요." },
      { statement: "‘經驗(경험)’의 첫 글자는 經(지날 경)이다.", answer: "O", explain: "직접 지나며 겪어 본 것이 경험이에요." },
      { statement: "‘未’는 총 10획이 넘는 글자이다.", answer: "X", explain: "未(아닐 미)는 나무 목(木)에 가로선 하나를 더한 5획 글자예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“용돈을 알뜰하게 아끼고 저축하는 것은 좋은 (   ) 습관이다.”",
        question: "빈칸에 들어갈 ‘經 + 濟’ 한자어는?",
        options: ["경제", "가치", "미래", "가격"],
        answer: "경제",
        explain: "돈과 물건을 잘 만들고 나누어 쓰는 활동은 經濟(경제)예요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "價(값 가) + 值(값 치)",
        question: "두 한자가 만나 이루는 낱말과 뜻은?",
        options: ["가치 — 쓸모나 소중한 값어치", "미래 — 아직 오지 않은 앞날", "경험 — 직접 겪은 지식", "경제 — 살림을 꾸리는 일"],
        answer: "가치 — 쓸모나 소중한 값어치",
        explain: "價值(가치)는 가격뿐 아니라 소중한 의미·쓸모를 뜻해요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“오늘 열심히 공부하면 나의 (   )가 더욱 빛날 것이다.”",
        question: "빈칸에 알맞은 ‘未 + 來’ 낱말은?",
        options: ["미래", "가격", "경험", "경제"],
        answer: "미래",
        explain: "아직 오지 않고 다가올 앞날은 未來(미래)예요."
      },
      {
        sourceTag: "漢 부수 찾기",
        sourceBox: "價(값 가) · 值(값 치) · 經(지날 경) · 濟(건널 제)",
        question: "다음 중 왼쪽에 물 수 변(氵)이 들어 있는 한자는?",
        options: ["濟", "經", "價", "值"],
        answer: "濟",
        explain: "濟(건널 제)는 강물을 건넌다는 뜻이라 왼쪽에 氵(삼수변)이 있어요."
      }
    ]
  },

  // =========================================================================
  // 3학년 한자 Level 1 (han3-l1-1 ~ han3-l1-12)
  // =========================================================================
  "han3-l1-1": {
    diagramCaption: "해(日)·달(月)·불(火)·물(水)·나무(木)의 그림을 닮은 기초 한자예요.",
    characters: [
      { char: "日", hun: "날", eum: "일", radical: "日", radicalName: "날 일", strokes: 4, story: "하늘에 둥글게 뜬 [[해]]의 모양을 반듯한 네모로 다듬었어요.", words: ["일기", "일요일"] },
      { char: "月", hun: "달", eum: "월", radical: "月", radicalName: "달 월", strokes: 4, story: "밤하늘에 반짝이는 갸름한 [[초승달]]을 보고 만든 글자예요.", words: ["월요일", "세월"] },
      { char: "火", hun: "불", eum: "화", radical: "火", radicalName: "불 화", strokes: 4, story: "장작 위에서 활활 타오르는 [[불꽃]]의 모습이에요.", words: ["화재", "화요일"] },
      { char: "水", hun: "물", eum: "수", radical: "水", radicalName: "물 수", strokes: 4, story: "가운데 큰 [[물줄기]]와 양옆으로 튀는 물방울을 그렸어요.", words: ["수영", "수요일"] },
      { char: "木", hun: "나무", eum: "목", radical: "木", radicalName: "나무 목", strokes: 4, story: "곧은 기둥과 위쪽 가지, 아래쪽 [[뿌리]]가 뻗은 나무예요.", words: ["목재", "목요일"] }
    ],
    oxQuestions: [
      { statement: "오늘 배운 日·月·火·水·木은 모두 총 4획이다.", answer: "O", explain: "다섯 글자 모두 딱 4획이라 찬하도 쉽게 따라 쓸 수 있어요!" },
      { statement: "‘日’은 달을 본뜬 한자이고, ‘月’은 해를 본뜬 한자이다.", answer: "X", explain: "日은 해(날 일), 月은 달(달 월)이에요." },
      { statement: "‘水泳(수영)’은 물속에서 헤엄치는 운동이다.", answer: "O", explain: "물 수(水) + 헤엄칠 영(泳) = 수영이에요." },
      { statement: "‘火(불 화)’는 월요일~일요일 중 ‘화요일’에 들어 있다.", answer: "O", explain: "일(日)·월(月)·화(火)·수(水)·목(木)이 모두 요일 이름이에요!" },
      { statement: "‘木(나무 목)’은 물고기 모양을 본뜬 글자이다.", answer: "X", explain: "가지와 뿌리가 있는 ‘나무’의 모습을 본떴어요." },
      { statement: "‘日記(일기)’는 그날그날 있었던 일을 기록한 글이다.", answer: "O", explain: "날 일(日) + 기록할 기(記) = 일기예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 요일 한자",
        sourceBox: "日요일 → ( ? )요일 → 火요일 → 水요일 → 木요일",
        question: "빈칸에 들어갈 ‘달’을 뜻하는 한자는?",
        options: ["月", "火", "木", "水"],
        answer: "月",
        explain: "일요일 다음은 달 월(月)이 들어간 월요일이에요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“더운 여름에는 시원한 (   )장에 가서 물놀이를 한다.”",
        question: "빈칸에 알맞은 ‘水(물 수)’가 들어간 낱말은?",
        options: ["수영", "화재", "목재", "일기"],
        answer: "수영",
        explain: "물(水)에서 헤엄(泳)치는 곳은 수영장이에요."
      },
      {
        sourceTag: "漢 그림 한자",
        sourceBox: "가지가 양옆으로 뻗고 아래로 뿌리가 내려온 모양을 닮은 한자예요.",
        question: "어떤 한자에 대한 설명일까요?",
        options: ["木", "日", "月", "火"],
        answer: "木",
        explain: "木(나무 목)은 나무의 줄기·가지·뿌리를 닮았어요."
      },
      {
        sourceTag: "漢 한자어 뜻",
        sourceBox: "잠들기 전에 하루 동안 있었던 일을 노트에 적는 것: 日記",
        question: "‘日記’의 올바른 읽기는?",
        options: ["일기", "월기", "화기", "수기"],
        answer: "일기",
        explain: "날 일(日) + 기록할 기(記) = 일기예요."
      }
    ]
  },
  "han3-l1-2": {
    diagramCaption: "쇠(金)·흙(土)·산(山)·내(川)·돌(石) 자연의 보물 한자예요.",
    characters: [
      { char: "金", hun: "쇠", eum: "금", radical: "金", radicalName: "쇠 금", strokes: 8, story: "지붕 아래 땅속에 반짝이는 [[쇠 조각]] 두 개가 숨어 있어요.", words: ["금요일", "황금"] },
      { char: "土", hun: "흙", eum: "토", radical: "土", radicalName: "흙 토", strokes: 3, story: "평평한 땅(一) 위로 [[흙더미]]가 볼록 솟아 있는 모습이에요.", words: ["토요일", "토양"] },
      { char: "山", hun: "뫼", eum: "산", radical: "山", radicalName: "뫼 산", strokes: 3, story: "높은 봉우리 하나와 양옆의 낮은 [[산봉우리]]를 그렸어요.", words: ["등산", "산맥"] },
      { char: "川", hun: "내", eum: "천", radical: "巛", radicalName: "개미허리", strokes: 3, story: "물줄기 세 가닥이 나란히 흘러가는 [[시냇물]] 모양이에요.", words: ["하천", "개천"] },
      { char: "石", hun: "돌", eum: "석", radical: "石", radicalName: "돌 석", strokes: 5, story: "언덕(厂) 아래에 단단한 [[돌과 바위]](口)가 놓여 있어요.", words: ["화석", "보석"] }
    ],
    oxQuestions: [
      { statement: "‘山(뫼 산)’은 세 개의 산봉우리를 본뜬 3획 한자이다.", answer: "O", explain: "가운데 봉우리가 높고 양옆 봉우리가 나란히 있어요." },
      { statement: "‘金’과 ‘土’는 금요일과 토요일에 쓰이는 한자이다.", answer: "O", explain: "金(쇠 금)은 금요일, 土(흙 토)는 토요일에 들어가요." },
      { statement: "‘川(내 천)’은 불이 타오르는 모양이다.", answer: "X", explain: "세 가닥으로 졸졸 흐르는 ‘시냇물’ 모양이에요." },
      { statement: "‘土(흙 토)’는 아래 가로선이 위 가로선보다 더 길다.", answer: "O", explain: "위 짧은 획이 흙더미, 아래 긴 획이 넓은 땅을 뜻해요." },
      { statement: "‘化石(화석)’의 石은 ‘돌 석’이다.", answer: "O", explain: "옛 생물의 흔적이 돌처럼 굳어진 것이 화석이에요." },
      { statement: "‘登山(등산)’은 바다에 배를 띄우는 일이다.", answer: "X", explain: "오를 등(登) + 뫼 산(山)으로 산에 오르는 일이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 요일 완성",
        sourceBox: "木요일 → 金요일 → ( ? )요일 → 日요일",
        question: "금요일 다음 토요일에 들어가는 ‘흙’ 한자는?",
        options: ["土", "山", "川", "石"],
        answer: "土",
        explain: "土(흙 토)가 들어가면 토요일이 돼요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“과학 시간에 공룡 발자국이 남은 (   )을 관찰했다.”",
        question: "빈칸에 알맞은 ‘石(돌 석)’ 한자어는?",
        options: ["화석", "등산", "하천", "토양"],
        answer: "화석",
        explain: "돌처럼 굳은 옛 생물의 흔적은 化石(화석)이에요."
      },
      {
        sourceTag: "漢 글자 구별",
        sourceBox: "山 · 川 · 土 · 石 · 金",
        question: "세 가닥 물줄기가 나란히 흐르는 모양을 본뜬 한자는?",
        options: ["川", "山", "土", "石"],
        answer: "川",
        explain: "川(내 천)은 3획으로 시냇물이 흐르는 모양이에요."
      },
      {
        sourceTag: "漢 한자어 뜻",
        sourceBox: "주말에 가족과 함께 설악( 山 )에 올랐다.",
        question: "‘산에 오르는 일’을 뜻하는 한자어는?",
        options: ["등산", "하천", "토양", "화석"],
        answer: "등산",
        explain: "登山(등산)은 오를 등(登) + 뫼 산(山)이에요."
      }
    ]
  },
  "han3-l1-3": {
    diagramCaption: "가로선과 네모로 익히는 한자 숫자 1(一)~5(五)예요.",
    characters: [
      { char: "一", hun: "한", eum: "일", radical: "一", radicalName: "한 일", strokes: 1, story: "막대기 [[하나]]를 옆으로 반듯하게 놓은 1획 한자예요.", words: ["일등", "일요일"] },
      { char: "二", hun: "두", eum: "이", radical: "二", radicalName: "두 이", strokes: 2, story: "가로선 [[두 줄]]을 나란히 놓아 숫자 2를 나타내요.", words: ["이층", "이월"] },
      { char: "三", hun: "석", eum: "삼", radical: "一", radicalName: "한 일", strokes: 3, story: "가로선 [[세 줄]]을 쌓아 올려 숫자 3을 나타내요.", words: ["삼각형", "삼월"] },
      { char: "四", hun: "넉", eum: "사", radical: "囗", radicalName: "큰입구몸", strokes: 5, story: "네모난 상자 안에 두 다리를 넣어 숫자 [[4(넷)]]를 표현해요.", words: ["사계절", "사월"] },
      { char: "五", hun: "다섯", eum: "오", radical: "二", radicalName: "두 이", strokes: 4, story: "위아래 선 사이를 힘차게 꺾어 숫자 [[5(다섯)]]를 나타내요.", words: ["오감", "오월"] }
    ],
    oxQuestions: [
      { statement: "‘一(한 일)’은 한자 중에서 가장 획수가 적은 1획 글자이다.", answer: "O", explain: "왼쪽에서 오른쪽으로 한 번만 쭉 그으면 돼요." },
      { statement: "‘三’은 ‘석 삼’으로 숫자 3을 뜻한다.", answer: "O", explain: "삼각형(三角形)은 변과 각이 3개인 도형이에요." },
      { statement: "‘四(넉 사)’는 숫자 5를 뜻한다.", answer: "X", explain: "四는 4(넷), 五가 5(다섯)예요." },
      { statement: "‘五(다섯 오)’는 총 4획으로 쓰인다.", answer: "O", explain: "五는 가로·세로·꺾음·가로 총 4획이에요." },
      { statement: "‘四季節(사계절)’은 봄·여름·가을·겨울의 4계절이다.", answer: "O", explain: "넉 사(四)가 들어가 네 계절을 뜻해요." },
      { statement: "‘二(두 이)’는 위쪽 선이 아래쪽 선보다 항상 훨씬 길다.", answer: "X", explain: "보통 위쪽 선이 짧고, 아래쪽 선이 안정감 있게 더 길어요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 숫자 한자",
        sourceBox: "一(1) · 二(2) · ( ? ) · 四(4) · 五(5)",
        question: "빈칸에 들어갈 숫자 3 한자는?",
        options: ["三", "十", "五", "二"],
        answer: "三",
        explain: "가로선 세 줄인 三(석 삼)이 숫자 3이에요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“변이 세 개, 각이 세 개인 도형을 (   )이라고 한다.”",
        question: "빈칸에 알맞은 ‘三’ 한자어는?",
        options: ["삼각형", "사계절", "이층", "오감"],
        answer: "삼각형",
        explain: "석 삼(三) + 뿔 각(角) + 모양 형(形) = 삼각형이에요."
      },
      {
        sourceTag: "漢 한자어 뜻",
        sourceBox: "봄·여름·가을·겨울이 차례로 돌아오는 것: 四季節",
        question: "‘四季節’의 읽기는?",
        options: ["사계절", "삼계절", "오계절", "이계절"],
        answer: "사계절",
        explain: "四(넉 사)가 들어가 ‘사계절’이에요."
      },
      {
        sourceTag: "漢 숫자 순서",
        sourceBox: "우리 집은 건물 ( 二 )층에 있어요.",
        question: "‘二층’은 몇 번째 층일까요?",
        options: ["2층", "1층", "3층", "4층"],
        answer: "2층",
        explain: "二(두 이)는 숫자 2를 뜻해요."
      }
    ]
  },
  "han3-l1-4": {
    diagramCaption: "학년·날짜·곱셈표에서 만나는 한자 숫자 6(六)~10(十)이에요.",
    characters: [
      { char: "六", hun: "여섯", eum: "육", radical: "八", radicalName: "여덟 팔", strokes: 4, story: "지붕 아래 두 발이 든든하게 서 있는 숫자 [[6(여섯)]]이에요.", words: ["육학년", "유월"] },
      { char: "七", hun: "일곱", eum: "칠", radical: "一", radicalName: "한 일", strokes: 2, story: "가로선 하나를 꺾은 세로선이 지나가는 숫자 [[7(일곱)]]이에요.", words: ["칠월", "칠일"] },
      { char: "八", hun: "여덟", eum: "팔", radical: "八", radicalName: "여덟 팔", strokes: 2, story: "두 선이 양옆으로 시원하게 갈라지는 숫자 [[8(여덟)]]이에요.", words: ["팔방", "팔월"] },
      { char: "九", hun: "아홉", eum: "구", radical: "乙", radicalName: "새 을", strokes: 2, story: "팔꿈치를 구부린 모양에서 나온 숫자 [[9(아홉)]]이에요.", words: ["구구단", "구월"] },
      { char: "十", hun: "열", eum: "십", radical: "十", radicalName: "열 십", strokes: 2, story: "가로선과 세로선이 십자(+)로 반듯하게 만난 숫자 [[10(열)]]이에요.", words: ["십자", "십월"] }
    ],
    oxQuestions: [
      { statement: "‘七·八·九·十’은 모두 딱 2획으로 쓰는 쉬운 한자이다.", answer: "O", explain: "6(六)은 4획, 7·8·9·10은 모두 2획이에요!" },
      { statement: "‘九九段(구구단)’은 숫자 9가 두 번 들어가는 곱셈표이다.", answer: "O", explain: "아홉 구(九) × 아홉 구(九)의 곱셈표라 ‘구구단’이라고 불러요." },
      { statement: "‘十’은 숫자 8을 뜻한다.", answer: "X", explain: "十은 숫자 10(열 십), 八이 8(여덟 팔)이에요." },
      { statement: "‘六(여섯 육)’은 2획이다.", answer: "X", explain: "六은 점·가로·왼쪽삐침·오른쪽점, 총 4획이에요." },
      { statement: "‘十字(십자)’는 가로와 세로가 十 모양으로 만난 선이다.", answer: "O", explain: "열 십(十) + 글자 자(字) = 십자예요." },
      { statement: "‘八方(팔방)’의 八은 ‘여덟 팔’이다.", answer: "O", explain: "동서남북과 그 사이 4방향을 더해 8방향(팔방)이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 숫자 한자",
        sourceBox: "六(6) · 七(7) · 八(8) · ( ? ) · 十(10)",
        question: "빈칸에 들어갈 숫자 9 한자는?",
        options: ["九", "五", "三", "六"],
        answer: "九",
        explain: "九(아홉 구)는 8 다음, 10 앞의 숫자 9예요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“수학 시간에 2단부터 9단까지 (   )을 외웠다.”",
        question: "빈칸에 들어갈 ‘九 + 九’ 낱말은?",
        options: ["구구단", "팔방", "십자", "칠월"],
        answer: "구구단",
        explain: "九九段(구구단)은 곱셈을 쉽게 외우기 위한 표예요."
      },
      {
        sourceTag: "漢 달 이름",
        sourceBox: "무더운 여름 방학이 시작되는 한 해의 7번째 달: 七月",
        question: "‘七月’의 읽기는?",
        options: ["칠월", "육월", "팔월", "구월"],
        answer: "칠월",
        explain: "七(일곱 칠) + 月(달 월) = 칠월이에요."
      },
      {
        sourceTag: "漢 한자 모양",
        sourceBox: "가로선과 세로선이 더하기(+) 기호처럼 딱 맞게 만나는 글자예요.",
        question: "설명하는 한자는?",
        options: ["十", "八", "七", "六"],
        answer: "十",
        explain: "十(열 십)은 더하기 기호와 아주 닮았어요."
      }
    ]
  },
  "han3-l1-5": {
    diagramCaption: "사람(人)과 우리 몸의 입(口)·눈(目)·귀(耳)·손(手) 한자예요.",
    characters: [
      { char: "人", hun: "사람", eum: "인", radical: "人", radicalName: "사람 인", strokes: 2, story: "두 사람이 서로 기대어 서 있는 [[사람]]의 모습이에요.", words: ["인구", "한국인"] },
      { char: "口", hun: "입", eum: "구", radical: "口", radicalName: "입 구", strokes: 3, story: "말하고 맛있는 밥을 먹는 [[입]] 모양을 네모로 그렸어요.", words: ["인구", "입구"] },
      { char: "目", hun: "눈", eum: "목", radical: "目", radicalName: "눈 목", strokes: 5, story: "세상을 바라보는 [[눈]]을 세워서 눈동자 선 두 개로 표시했어요.", words: ["목표", "제목"] },
      { char: "耳", hun: "귀", eum: "이", radical: "耳", radicalName: "귀 이", strokes: 6, story: "소리를 잘 듣는 귓바퀴 테두리를 닮은 [[귀]] 한자예요.", words: ["이비인후", "이목"] },
      { char: "手", hun: "손", eum: "수", radical: "手", radicalName: "손 수", strokes: 4, story: "다섯 손가락을 펼친 [[손]]의 모양을 그대로 본떴어요.", words: ["수건", "선수"] }
    ],
    oxQuestions: [
      { statement: "‘人口(인구)’는 어떤 나라나 고장에 사는 사람 수이다.", answer: "O", explain: "사람 인(人) + 입 구(口)로 밥 먹는 사람 수라는 뜻이에요." },
      { statement: "‘目(눈 목)’ 안에는 가로선이 3개 들어 있다.", answer: "X", explain: "바깥 네모 아래쪽 닫는 선까지 포함하면 안쪽 가로선은 2개예요." },
      { statement: "‘手巾(수건)’의 手는 ‘손 수’이다.", answer: "O", explain: "손이나 얼굴을 닦는 천을 수건(手巾)이라고 해요." },
      { statement: "‘人(사람 인)’은 5획이다.", answer: "X", explain: "人은 왼쪽 삐침과 오른쪽 파임 딱 2획이에요." },
      { statement: "‘口(입 구)’는 ‘입구(入口)’와 ‘인구(人口)’에 모두 쓰인다.", answer: "O", explain: "네모 모양 입 구(口)는 아주 자주 쓰이는 기초 한자예요." },
      { statement: "‘耳(귀 이)’는 소리를 듣는 귀를 본떴다.", answer: "O", explain: "귀 이(耳)는 총 6획의 몸 관련 한자예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“운동장에서 뛰고 난 뒤 깨끗한 (   )으로 손을 닦았다.”",
        question: "빈칸에 들어갈 ‘手(손 수)’가 포함된 낱말은?",
        options: ["수건", "인구", "목표", "입구"],
        answer: "수건",
        explain: "手巾(수건)은 손(手)을 닦는 천(巾)이에요."
      },
      {
        sourceTag: "漢 우리 몸 한자",
        sourceBox: "귀·코·목이 아플 때 가는 병원 이름: ( 耳 )鼻咽喉科",
        question: "맨 앞 글자 ‘耳’가 가리키는 몸의 부위는?",
        options: ["귀", "눈", "입", "손"],
        answer: "귀",
        explain: "耳(귀 이)는 귀를 뜻해요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "사람( 人 ) + 입( 口 ) = 人口",
        question: "‘인구(人口)’의 뜻은?",
        options: ["어느 곳에 사는 사람 수", "방 안으로 들어가는 문", "가게에서 파는 수건", "우리가 이루려는 목표"],
        answer: "어느 곳에 사는 사람 수",
        explain: "人口(인구)는 한 고장이나 나라의 사람 수를 뜻해요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“눈으로 바라보고 꼭 이루려고 정한 뜻을 (   )라고 한다.”",
        question: "빈칸에 알맞은 ‘目(눈 목)’ 한자어는?",
        options: ["목표", "입구", "수건", "인구"],
        answer: "목표",
        explain: "目標(목표)는 눈(目)으로 가리켜 바라보는 목적이에요."
      }
    ]
  },
  "han3-l1-6": {
    diagramCaption: "사랑하는 우리 가족: 아버지(父)·어머니(母)·형(兄)·동생(弟)·아들(子).",
    characters: [
      { char: "父", hun: "아버지", eum: "부", radical: "父", radicalName: "아버지 부", strokes: 4, story: "가족을 지키며 부지런히 일하시는 [[아버지]]의 손을 본떴어요.", words: ["부모", "부자"] },
      { char: "母", hun: "어머니", eum: "모", radical: "毋", radicalName: "말 무", strokes: 5, story: "아기를 품에 꼭 안고 따뜻하게 돌보시는 [[어머니]]의 모습이에요.", words: ["부모", "모국어"] },
      { char: "兄", hun: "형", eum: "형", radical: "儿", radicalName: "어진사람인발", strokes: 5, story: "동생을 먼저 챙기고 말해 주는 큰 입(口)과 사람(儿)으로 [[형·오빠]]를 뜻해요.", words: ["형제", "형님"] },
      { char: "弟", hun: "아우", eum: "제", radical: "弓", radicalName: "활 궁", strokes: 7, story: "차례대로 줄을 서서 형을 잘 따르는 [[동생(아우)]]을 뜻해요.", words: ["형제", "자매"] },
      { char: "子", hun: "아들", eum: "자", radical: "子", radicalName: "아들 자", strokes: 3, story: "포대기에 싸인 아기가 두 팔을 활짝 벌린 [[아이·아들]] 모습이에요.", words: ["자녀", "부자"] }
    ],
    oxQuestions: [
      { statement: "‘父母(부모)’는 아버지 부(父)와 어머니 모(母)가 합쳐진 말이다.", answer: "O", explain: "우리를 낳아 길러 주신 아버지와 어머니를 ‘부모’라고 불러요." },
      { statement: "‘兄(형 형)’과 ‘弟(아우 제)’가 만나면 ‘형제(兄弟)’가 된다.", answer: "O", explain: "형과 아우(동생)를 함께 부르는 말이에요." },
      { statement: "‘子(아들 자)’는 총 10획으로 쓰는 어려운 한자이다.", answer: "X", explain: "子(아들 자)는 딱 3획의 아주 쉬운 한자예요." },
      { statement: "‘父子(부자)’는 이 단원에서는 ‘아버지와 아들’을 뜻한다.", answer: "O", explain: "父(아버지 부) + 子(아들 자) = 아버지와 아들이에요." },
      { statement: "‘母國語(모국어)’는 내가 태어난 나라의 말이다.", answer: "O", explain: "어머니 모(母) + 나라 국(國) + 말씀 어(語) = 모국어예요." },
      { statement: "‘兄’의 훈과 음은 ‘아우 제’이다.", answer: "X", explain: "兄은 ‘형 형’, 弟가 ‘아우 제’예요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 가족 한자",
        sourceBox: "父(아버지) + ( ? ) = 父母",
        question: "빈칸에 들어갈 ‘어머니’ 한자는?",
        options: ["母", "兄", "弟", "子"],
        answer: "母",
        explain: "母(어머니 모)가 들어가 父母(부모)가 돼요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“찬하와 형처럼 사이좋은 (   )는 서로 양보하며 논다.”",
        question: "빈칸에 알맞은 ‘兄 + 弟’ 한자어는?",
        options: ["형제", "부모", "자녀", "부자"],
        answer: "형제",
        explain: "형과 동생을 함께 부르는 말은 兄弟(형제)예요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "子(아들 자) + 女(계집 녀) = ( ? )",
        question: "아들과 딸을 함께 이르는 말은?",
        options: ["자녀", "부모", "형제", "모국어"],
        answer: "자녀",
        explain: "子女(자녀)는 아들과 딸을 뜻해요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“한국에서 태어난 우리가 쓰는 (   )는 한국어이다.”",
        question: "빈칸에 들어갈 ‘母(어머니 모)’ 한자어는?",
        options: ["모국어", "부모", "형제", "부자"],
        answer: "모국어",
        explain: "母國語(모국어)는 어머니의 품에서 처음 배운 나라의 말이에요."
      }
    ]
  },
  "han3-l1-7": {
    diagramCaption: "위(上)·아래(下)·왼쪽(左)·오른쪽(右)·가운데(中) 방향 한자예요.",
    characters: [
      { char: "上", hun: "위", eum: "상", radical: "一", radicalName: "한 일", strokes: 3, story: "기준선(一) [[위쪽]]으로 표식이 올라가 있어요.", words: ["상하", "상승"] },
      { char: "下", hun: "아래", eum: "하", radical: "一", radicalName: "한 일", strokes: 3, story: "기준선(一) [[아래쪽]]으로 표식이 내려가 있어요.", words: ["상하", "하교"] },
      { char: "左", hun: "왼", eum: "좌", radical: "工", radicalName: "장인 공", strokes: 5, story: "[[왼쪽]](左) 안에는 도구 모양인 장인 공(工)이 들어 있어요.", words: ["좌우", "좌회전"] },
      { char: "右", hun: "오른", eum: "우", radical: "口", radicalName: "입 구", strokes: 5, story: "오른손으로 밥을 먹기 때문에 [[오른쪽]](右) 안에 입 구(口)가 있어요!", words: ["좌우", "우회전"] },
      { char: "中", hun: "가운데", eum: "중", radical: "丨", radicalName: "뚫을 곤", strokes: 4, story: "네모난 과녁의 [[정가운데]]를 화살이 뚫고 지나가는 모습이에요.", words: ["중심", "중학교"] }
    ],
    oxQuestions: [
      { statement: "‘上下(상하)’는 위와 아래를 뜻한다.", answer: "O", explain: "위 상(上) + 아래 하(下) = 상하예요." },
      { statement: "‘右(오른 우)’ 안에는 입 구(口)가 들어 있다.", answer: "O", explain: "오른손으로 밥을 먹는다고 기억하면 절대 안 헷갈려요!" },
      { statement: "‘左’는 오른쪽, ‘右’는 왼쪽이다.", answer: "X", explain: "左가 왼쪽(왼 좌), 右가 오른쪽(오른 우)이에요." },
      { statement: "‘中心(중심)’은 가장 가운데가 되는 곳이다.", answer: "O", explain: "가운데 중(中) + 마음 심(心) = 중심이에요." },
      { statement: "‘上’과 ‘下’는 모두 3획으로 쓴다.", answer: "O", explain: "둘 다 기준선과 짧은 선으로 이루어진 3획 한자예요." },
      { statement: "‘上昇(상승)’은 아래로 내려간다는 뜻이다.", answer: "X", explain: "위 상(上)이 들어가 위로 올라간다는 뜻이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 방향 찾기",
        sourceBox: "“횡단보도를 건널 때는 먼저 (   )를 잘 살피고 건너야 한다.”",
        question: "‘왼쪽과 오른쪽’을 뜻하는 한자어는?",
        options: ["좌우", "상하", "중심", "상승"],
        answer: "좌우",
        explain: "左(왼 좌) + 右(오른 우) = 左右(좌우)예요."
      },
      {
        sourceTag: "漢 글자 기억법",
        sourceBox: "左 안에는 工(장인 공), 右 안에는 口(입 구)가 들어 있어요.",
        question: "‘오른쪽’을 뜻하는 한자는?",
        options: ["右", "左", "上", "下"],
        answer: "右",
        explain: "오른손으로 밥 먹으니 口(입 구)가 있는 右가 오른쪽이에요!"
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“원의 정가운데 있는 점을 원의 (   )이라고 부른다.”",
        question: "빈칸에 알맞은 ‘中(가운데 중)’ 한자어는?",
        options: ["중심", "상하", "좌우", "상승"],
        answer: "중심",
        explain: "中心(중심)은 한가운데 자리를 뜻해요."
      },
      {
        sourceTag: "漢 반대말 짝",
        sourceBox: "上(위 상) ↔ ( ? )",
        question: "‘上’의 반대말 한자는?",
        options: ["下", "左", "右", "中"],
        answer: "下",
        explain: "위 상(上)의 반대말은 아래 하(下)예요."
      }
    ]
  },
  "han3-l1-8": {
    diagramCaption: "크다(大)·작다(小)·길다(長)와 흰색(白)·푸른색(青) 한자예요.",
    characters: [
      { char: "大", hun: "큰", eum: "대", radical: "大", radicalName: "큰 대", strokes: 3, story: "사람이 두 팔과 두 다리를 활짝 벌려 [[크게]] 보이는 모습이에요.", words: ["대소", "대형"] },
      { char: "小", hun: "작을", eum: "소", radical: "小", radicalName: "작을 소", strokes: 3, story: "알갱이를 아주 [[작게]] 나누어 놓은 3획 한자예요.", words: ["대소", "소형"] },
      { char: "長", hun: "길", eum: "장", radical: "長", radicalName: "길 장", strokes: 8, story: "어른의 [[긴]] 머리카락이 휘날리는 모습에서 ‘길다’는 뜻이 나왔어요.", words: ["장점", "장거리"] },
      { char: "白", hun: "흰", eum: "백", radical: "白", radicalName: "흰 백", strokes: 5, story: "해(日)가 떠올라 사방이 눈부시게 [[하얀 빛]]으로 밝아져요.", words: ["백색", "백지"] },
      { char: "青", hun: "푸를", eum: "청", radical: "青", radicalName: "푸를 청", strokes: 8, story: "파릇한 새싹과 맑은 우물 빛깔처럼 [[푸르다]]는 뜻이에요.", words: ["청소", "청소년"] }
    ],
    oxQuestions: [
      { statement: "‘大(큰 대)’와 ‘小(작을 소)’는 반대 뜻의 한자이다.", answer: "O", explain: "大小(대소)는 큰 것과 작은 것을 뜻해요." },
      { statement: "‘白色(백색)’은 하얀 색깔을 뜻한다.", answer: "O", explain: "흰 백(白) + 빛 색(色) = 백색이에요." },
      { statement: "‘長(길 장)’은 짧다는 뜻이다.", answer: "X", explain: "長은 길 장으로 ‘길다·오래다·뛰어나다’는 뜻이에요." },
      { statement: "‘青(푸를 청)’은 맑은 하늘과 새싹의 푸른빛을 뜻한다.", answer: "O", explain: "청소년(靑少年)·청명 등에 쓰이는 8획 한자예요." },
      { statement: "‘大’와 ‘小’는 모두 3획이다.", answer: "O", explain: "둘 다 아주 간단한 3획 기초 한자예요." },
      { statement: "‘長點(장점)’은 남보다 못한 단점을 뜻한다.", answer: "X", explain: "남보다 뛰어나고 좋은 점이 장점이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 반대말 찾기",
        sourceBox: "大(큰 대) ↔ ( ? )",
        question: "‘大’의 반대 뜻을 가진 한자는?",
        options: ["小", "長", "白", "青"],
        answer: "小",
        explain: "큰 대(大)의 반대말은 작을 소(小)예요."
      },
      {
        sourceTag: "漢 색깔 한자",
        sourceBox: "“하얀 눈과 구름처럼 깨끗한 색을 (   )이라고 한다.”",
        question: "빈칸에 들어갈 ‘白(흰 백)’ 한자어는?",
        options: ["백색", "대소", "장점", "청소"],
        answer: "백색",
        explain: "白色(백색)은 하얀 색이에요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“친구를 잘 도와주는 것은 유하의 멋진 (   )이다.”",
        question: "빈칸에 알맞은 ‘長(길 장)’ 한자어는?",
        options: ["장점", "대소", "백색", "청소년"],
        answer: "장점",
        explain: "좋은 점·뛰어난 점은 長點(장점)이에요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "어린이와 학생이 푸른 새싹처럼 씩씩하게 자라는 시기: 靑少年",
        question: "‘靑少年’의 읽기는?",
        options: ["청소년", "백소년", "대소년", "장소년"],
        answer: "청소년",
        explain: "青(푸를 청)이 들어가 ‘청소년’이라고 읽어요."
      }
    ]
  },
  "han3-l1-9": {
    diagramCaption: "봄(春)·여름(夏)·가을(秋)·겨울(冬) 사계절과 바람(風) 한자예요.",
    characters: [
      { char: "春", hun: "봄", eum: "춘", radical: "日", radicalName: "날 일", strokes: 9, story: "따뜻한 [[해]](日)의 기운을 받아 새싹이 쑥쑥 돋아나는 봄이에요.", words: ["춘절", "청춘"] },
      { char: "夏", hun: "여름", eum: "하", radical: "夂", radicalName: "뒤져올 치", strokes: 10, story: "햇볕이 쨍쨍하고 무더운 계절인 [[여름]]을 뜻해요.", words: ["하계", "하복"] },
      { char: "秋", hun: "가을", eum: "추", radical: "禾", radicalName: "벼 화", strokes: 9, story: "[[벼]](禾)가 불(火)빛처럼 노랗고 황금빛으로 익는 가을이에요!", words: ["추석", "추수"] },
      { char: "冬", hun: "겨울", eum: "동", radical: "冫", radicalName: "이수변", strokes: 5, story: "아래 두 점의 [[얼음]](冫)이 꽁꽁 어는 한 해의 끝 겨울이에요.", words: ["동계", "동면"] },
      { char: "風", hun: "바람", eum: "풍", radical: "風", radicalName: "바람 풍", strokes: 9, story: "시원하게 불어오는 [[바람]]을 본뜬 글자예요.", words: ["태풍", "바람"] }
    ],
    oxQuestions: [
      { statement: "‘春(봄 춘)’의 아래쪽에는 해를 뜻하는 日이 들어 있다.", answer: "O", explain: "따뜻한 봄 햇살(日) 아래 싹이 트는 모습이에요." },
      { statement: "‘秋(가을 추)’는 벼 화(禾)와 불 화(火)가 합쳐져 있다.", answer: "O", explain: "가을에 곡식이 불빛처럼 노랗게 익는다고 기억하면 좋아요!" },
      { statement: "‘冬(겨울 동)’은 가장 더운 여름을 뜻한다.", answer: "X", explain: "아래 얼음 두 점(冫)이 들어 있는 겨울(冬)이에요." },
      { statement: "‘秋夕(추석)’은 가을 보름달 명절이다.", answer: "O", explain: "가을 추(秋) + 저녁 석(夕) = 추석이에요." },
      { statement: "‘颱風(태풍)’의 風은 ‘바람 풍’이다.", answer: "O", explain: "매우 세게 부는 바람과 비가 태풍이에요." },
      { statement: "‘夏季(하계)’는 눈이 내리는 겨울 계절이다.", answer: "X", explain: "여름 하(夏) + 철 계(季)로 여름 계절을 뜻해요. 겨울은 동계(冬季)!" }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 사계절 순서",
        sourceBox: "春(봄) → 夏(여름) → ( ? ) → 冬(겨울)",
        question: "여름 다음 가을에 들어가는 한자는?",
        options: ["秋", "風", "冬", "春"],
        answer: "秋",
        explain: "벼(禾)가 불(火)빛처럼 익는 가을은 秋(가을 추)예요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“올여름 큰 (   )이 올라와 바람이 매우 세게 불었다.”",
        question: "빈칸에 들어갈 ‘風(바람 풍)’ 한자어는?",
        options: ["태풍", "추석", "춘절", "하계"],
        answer: "태풍",
        explain: "颱風(태풍)은 강한 바람(風)을 동반한 큰 비바람이에요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "추운 겨울철 올림픽은 ( 冬 )季 올림픽이라고 해요.",
        question: "‘冬季’의 읽기와 뜻은?",
        options: ["동계 — 겨울 계절", "하계 — 여름 계절", "추석 — 가을 명절", "춘절 — 봄 명절"],
        answer: "동계 — 겨울 계절",
        explain: "冬(겨울 동) + 季(철 계) = 동계예요."
      },
      {
        sourceTag: "漢 글자 구별",
        sourceBox: "春 · 夏 · 秋 · 冬",
        question: "‘벼(禾)’와 ‘불(火)’이 나란히 만나 만들어진 계절 한자는?",
        options: ["秋", "春", "夏", "冬"],
        answer: "秋",
        explain: "秋(가을 추)는 벼가 황금빛으로 익는 가을이에요."
      }
    ]
  },
  "han3-l1-10": {
    diagramCaption: "매일 가는 학교(學校)·선생님(先生)·교실(室)의 한자예요.",
    characters: [
      { char: "學", hun: "배울", eum: "학", radical: "子", radicalName: "아들 자", strokes: 16, story: "지붕 아래의 [[아이]](子)가 즐겁게 공부하고 배운다는 뜻이에요.", words: ["학교", "학생"] },
      { char: "校", hun: "학교", eum: "교", radical: "木", radicalName: "나무 목", strokes: 10, story: "예전에 [[나무]](木)를 짜서 지은 배움터에서 ‘학교’ 뜻이 나왔어요.", words: ["학교", "교문"] },
      { char: "先", hun: "먼저", eum: "선", radical: "儿", radicalName: "어진사람인발", strokes: 6, story: "발(儿)이 다른 사람보다 [[먼저]] 앞장서서 걸어가는 모습이에요.", words: ["선생", "선두"] },
      { char: "生", hun: "날", eum: "생", radical: "生", radicalName: "날 생", strokes: 5, story: "땅에서 파릇한 [[새싹]]이 돋아나듯 태어나고 자라는 뜻이에요.", words: ["학생", "선생"] },
      { char: "室", hun: "집", eum: "실", radical: "宀", radicalName: "갓머리", strokes: 9, story: "지붕(宀) 아래 따뜻하게 머무는 [[방과 교실]]을 뜻해요.", words: ["교실", "실내"] }
    ],
    oxQuestions: [
      { statement: "‘學校(학교)’는 배울 학(學)과 학교 교(校)가 만난 말이다.", answer: "O", explain: "매일 배우러 가는 우리 학교예요." },
      { statement: "‘先生(선생)’은 ‘먼저 태어난 사람’이라는 뜻이 담겨 있다.", answer: "O", explain: "먼저 선(先) + 날 생(生) = 선생이에요." },
      { statement: "‘室(집 실)’의 맨 위에는 물 수(水)가 있다.", answer: "X", explain: "지붕 모양의 갓머리(宀)가 위에 있어 방·집을 뜻해요." },
      { statement: "‘學生(학생)’은 학교에서 배우는 어린이와 학생이다.", answer: "O", explain: "배울 학(學) + 날 생(生) = 학생이에요." },
      { statement: "‘校(학교 교)’의 왼쪽에는 나무 목(木)이 들어 있다.", answer: "O", explain: "나무로 만든 집에서 공부하던 옛 모습에서 왔어요." },
      { statement: "‘室內(실내)’는 건물 밖의 운동장을 뜻한다.", answer: "X", explain: "집 실(室) + 안 내(內)로 건물이나 방의 안쪽이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 학교 한자",
        sourceBox: "學(배울 학) + ( ? ) = 學校",
        question: "빈칸에 들어갈 ‘학교 교’ 한자는?",
        options: ["校", "室", "先", "生"],
        answer: "校",
        explain: "나무 목(木)이 들어간 校(학교 교)예요."
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“비가 많이 와서 체육 수업을 (   ) 체육관에서 진행했다.”",
        question: "빈칸에 알맞은 ‘室(집 실)’ 한자어는?",
        options: ["실내", "학교", "학생", "선생"],
        answer: "실내",
        explain: "건물 안쪽 공간은 室內(실내)예요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "先(먼저 선) + 生(날 생) = ( ? )",
        question: "먼저 태어나 가르쳐 주시는 분을 뜻하는 말은?",
        options: ["선생", "학생", "교실", "실내"],
        answer: "선생",
        explain: "先生(선생)에 존칭을 붙여 ‘선생님’이라고 불러요."
      },
      {
        sourceTag: "漢 부수 찾기",
        sourceBox: "學 · 校 · 先 · 生 · 室",
        question: "지붕 모양(宀)이 맨 위에 있어 ‘방·교실’을 뜻하는 한자는?",
        options: ["室", "先", "生", "校"],
        answer: "室",
        explain: "室(집 실)은 교실·실내·보건실에 쓰이는 한자예요."
      }
    ]
  },
  "han3-l1-11": {
    diagramCaption: "한 해(年)·때(時)와 자랑스러운 우리나라 대한민국(韓國民) 한자예요.",
    characters: [
      { char: "年", hun: "해", eum: "년", radical: "干", radicalName: "방패 간", strokes: 6, story: "1년에 한 번 추수하는 [[벼 이삭]]을 본뜬 6획 한자예요.", words: ["학년", "일년"] },
      { char: "時", hun: "때", eum: "시", radical: "日", radicalName: "날 일", strokes: 10, story: "[[해]](日)의 움직임을 보고 때와 시각을 알았다는 뜻이에요.", words: ["시간", "시계"] },
      { char: "韓", hun: "나라", eum: "한", radical: "韋", radicalName: "다룸가죽 위", strokes: 17, story: "우리나라 [[대한민국]]을 가리키는 뜻깊은 한자예요.", words: ["한국", "한글"] },
      { char: "國", hun: "나라", eum: "국", radical: "囗", radicalName: "큰입구몸", strokes: 11, story: "네모난 [[성벽]](囗) 안에서 백성과 땅을 지키는 나라예요.", words: ["한국", "국민"] },
      { char: "民", hun: "백성", eum: "민", radical: "氏", radicalName: "각시 씨", strokes: 5, story: "함께 모여 나라를 이루는 모든 [[국민과 백성]]이에요.", words: ["국민", "시민"] }
    ],
    oxQuestions: [
      { statement: "‘時(때 시)’의 왼쪽에는 해를 뜻하는 日이 들어 있다.", answer: "O", explain: "옛날엔 해의 위치로 시간을 재었기 때문이에요." },
      { statement: "‘韓國(한국)’은 나라 한(韓)과 나라 국(國)이 만난 말이다.", answer: "O", explain: "우리나라 대한민국의 줄임말이에요." },
      { statement: "‘一年(일년)’은 한 달(30일)을 뜻한다.", answer: "X", explain: "一(한 일) + 年(해 년)은 열두 달, 365일의 한 해예요." },
      { statement: "‘學年(학년)’의 年은 ‘해 년’이다.", answer: "O", explain: "찬하는 초등학교 3학년(三學年)이에요!" },
      { statement: "‘國民(국민)’은 나라에 속한 모든 사람을 뜻한다.", answer: "O", explain: "나라 국(國) + 백성 민(民) = 국민이에요." },
      { statement: "‘時’는 총 4획으로 쓰는 한자이다.", answer: "X", explain: "時(때 시)는 日(4획) + 寺(6획) = 총 10획이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“시계 바늘을 보며 약속 (   )에 늦지 않게 출발했다.”",
        question: "빈칸에 들어갈 ‘時(때 시)’ 한자어는?",
        options: ["시간", "학년", "한국", "국민"],
        answer: "시간",
        explain: "時間(시간)은 시각과 시각 사이를 뜻해요."
      },
      {
        sourceTag: "漢 우리나라 한자",
        sourceBox: "( ? )國 = 우리나라 대한민국",
        question: "빈칸에 들어갈 ‘나라 한’ 한자는?",
        options: ["韓", "年", "時", "民"],
        answer: "韓",
        explain: "韓(나라 한) + 國(나라 국) = 韓國(한국)이에요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "學(배울 학) + 年(해 년) = ( ? )",
        question: "초등학교 3학년, 5학년처럼 해의 단계를 뜻하는 말은?",
        options: ["학년", "시간", "일년", "국민"],
        answer: "학년",
        explain: "學年(학년)은 학교에서 배우는 해의 단계예요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“태극기는 우리나라 모든 (   )이 사랑하는 국기이다.”",
        question: "빈칸에 알맞은 ‘國 + 民’ 낱말은?",
        options: ["국민", "시간", "학년", "일년"],
        answer: "국민",
        explain: "國民(국민)은 나라에 속한 모든 사람이에요."
      }
    ]
  },
  "han3-l1-12": {
    diagramCaption: "마음(心)·힘(力)·임금(王)·여자(女)·남자(男) 기초 한자로 완주해요!",
    characters: [
      { char: "心", hun: "마음", eum: "심", radical: "心", radicalName: "마음 심", strokes: 4, story: "가슴속에서 두근두근 뛰는 [[심장과 마음]]을 닮았어요.", words: ["심장", "중심"] },
      { char: "力", hun: "힘", eum: "력", radical: "力", radicalName: "힘 력", strokes: 2, story: "팔에 [[힘]]을 꽉 준 튼튼한 근육과 쟁기 모양이에요.", words: ["체력", "노력"] },
      { char: "王", hun: "임금", eum: "왕", radical: "王", radicalName: "구슬옥변", strokes: 4, story: "하늘·사람·땅(가로 3줄)을 세로로 모두 잇는 [[임금님]]이에요.", words: ["왕자", "여왕"] },
      { char: "女", hun: "계집", eum: "녀", radical: "女", radicalName: "계집 녀", strokes: 3, story: "두 손을 단정히 모으고 앉은 [[여성]]의 모습이에요.", words: ["남녀", "자녀"] },
      { char: "男", hun: "사내", eum: "남", radical: "田", radicalName: "밭 전", strokes: 7, story: "[[밭]](田) 아래 [[힘]](力)을 합쳐 밭에서 힘껏 일하는 남자예요!", words: ["남녀", "남자"] }
    ],
    oxQuestions: [
      { statement: "‘男(사내 남)’은 밭 전(田)과 힘 력(力)이 합쳐진 글자이다.", answer: "O", explain: "田(밭 전) 아래 力(힘 력)을 쓰면 男(사내 남)이 돼요!" },
      { statement: "‘心(마음 심)’은 가슴속 심장 모양을 본뜬 4획 한자이다.", answer: "O", explain: "심장·중심·마음에 쓰이는 따뜻한 4획 한자예요." },
      { statement: "‘男女(남녀)’는 남자와 여자를 함께 부르는 말이다.", answer: "O", explain: "사내 남(男) + 계집 녀(女) = 남녀예요." },
      { statement: "‘力(힘 력)’은 8획이 넘는 복잡한 한자이다.", answer: "X", explain: "力(힘 력)은 딱 2획의 아주 간단한 한자예요." },
      { statement: "‘王子(왕자)’는 임금님의 아들을 뜻한다.", answer: "O", explain: "임금 왕(王) + 아들 자(子) = 왕자예요." },
      { statement: "‘努力(노력)’은 아무것도 하지 않고 쉬는 일이다.", answer: "X", explain: "목표를 향해 힘(力)을 다해 애쓰는 일이 노력이에요." }
    ],
    sourceQuestions: [
      {
        sourceTag: "漢 한자 짜임",
        sourceBox: "田(밭 전) + 力(힘 력) = ( ? )",
        question: "밭에서 힘껏 일하는 사람을 뜻하는 한자는?",
        options: ["男", "女", "王", "心"],
        answer: "男",
        explain: "田 아래에 力을 쓰면 男(사내 남)이 돼요!"
      },
      {
        sourceTag: "漢 한자어 문맥",
        sourceBox: "“매일 줄넘기를 열심히 해서 튼튼한 (   )을 길렀다.”",
        question: "빈칸에 알맞은 ‘力(힘 력)’ 한자어는?",
        options: ["체력", "왕자", "남녀", "심장"],
        answer: "체력",
        explain: "몸(體)의 힘(力)은 體力(체력)이에요."
      },
      {
        sourceTag: "漢 한자 풀이",
        sourceBox: "王(임금 왕) + 子(아들 자) = ( ? )",
        question: "‘왕자(王子)’의 뜻은?",
        options: ["임금님의 아들", "튼튼한 몸의 힘", "남자와 여자", "뛰는 심장"],
        answer: "임금님의 아들",
        explain: "王(임금 왕) + 子(아들 자) = 왕자예요."
      },
      {
        sourceTag: "漢 문장 이해",
        sourceBox: "“가슴속에서 쿵쾅쿵쾅 뛰며 온몸으로 피를 보내는 기관은 (   )이다.”",
        question: "빈칸에 들어갈 ‘心(마음 심)’ 한자어는?",
        options: ["심장", "노력", "체력", "남녀"],
        answer: "심장",
        explain: "心臟(심장)은 마음 심(心)이 맨 앞에 오는 말이에요."
      }
    ]
  },
  ...HANJA_LV2_STUDY_PACKS
};

export function getHanjaStudyPack(lessonId) {
  return HANJA_STUDY_PACKS[lessonId] || null;
}
