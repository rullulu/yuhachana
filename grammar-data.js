import { YUHA_EXTRA_GRAMMAR } from "./yuha-extra-courses.js?v=40";
import { CHANA_EXTRA_GRAMMAR } from "./chana-extra-courses.js?v=40";
import { YUHA_SOCIAL_QUIZ_PACKS } from "./yuha-social-data.js?v=29";
import { YUHA_SCIENCE_QUIZ_PACKS } from "./yuha-science-data.js?v=29";

// Approachable fill-in-the-blank basic grammar quizzes (5 questions per unit)

export const GRAMMAR_BY_LESSON = {
  // ================= LEVEL 1 =================
  "lesson-1": {
    pointTitle: "be동사 짝꿍 (am / are / is)",
    oneLineTip: "I 뒤에는 am, you 뒤에는 are, he·she·it 뒤에는 is를 써요!",
    questions: [
      {
        sentence: "Where ___ you from?",
        ko: "너는 어느 나라에서 왔니?",
        options: ["are", "is", "am"],
        answer: "are",
        fullSentence: "Where are you from?",
        explain: "주어가 you일 때는 항상 짝꿍 be동사 are를 써요."
      },
      {
        sentence: "I ___ from Korea.",
        ko: "나는 한국에서 왔어요.",
        options: ["am", "are", "is"],
        answer: "am",
        fullSentence: "I am from Korea.",
        explain: "주어가 I(나)일 때는 am을 써요. 줄여서 I'm이라고도 해요."
      },
      {
        sentence: "She ___ my best friend.",
        ko: "그녀는 내 가장 친한 친구예요.",
        options: ["is", "are", "am"],
        answer: "is",
        fullSentence: "She is my best friend.",
        explain: "he, she, it이나 한 사람(이름) 뒤에는 is를 써요."
      },
      {
        sentence: "Nice to ___ you!",
        ko: "만나서 반가워요!",
        options: ["meet", "meets", "meeting"],
        answer: "meet",
        fullSentence: "Nice to meet you!",
        explain: "to 뒤에는 꾸미지 않은 동사 원래 모습(meet)을 써요."
      },
      {
        sentence: "How ___ you spell your name?",
        ko: "네 이름 철자를 어떻게 쓰니?",
        options: ["do", "are", "is"],
        answer: "do",
        fullSentence: "How do you spell your name?",
        explain: "spell(철자를 말하다) 같은 일반동사를 물어볼 때는 do를 써요."
      }
    ]
  },
  "lesson-2": {
    pointTitle: "평소 습관 말하기 (일반동사와 빈도)",
    oneLineTip: "주말·평소에 하는 일은 동사 원형을 쓰고, 앞에는 usually를 넣어요!",
    questions: [
      {
        sentence: "What ___ you do on weekends?",
        ko: "주말에 주로 무엇을 하나요?",
        options: ["do", "does", "are"],
        answer: "do",
        fullSentence: "What do you do on weekends?",
        explain: "you에게 무엇을 하는지 물을 때는 do를 써요."
      },
      {
        sentence: "I usually ___ soccer with my friends.",
        ko: "나는 주로 친구들과 축구를 해요.",
        options: ["play", "plays", "playing"],
        answer: "play",
        fullSentence: "I usually play soccer with my friends.",
        explain: "주어가 I일 때는 동사 원래 모양(play)을 그대로 써요."
      },
      {
        sentence: "I ___ a taekwondo class on Saturdays.",
        ko: "나는 토요일마다 태권도 수업을 들어요.",
        options: ["take", "takes", "am"],
        answer: "take",
        fullSentence: "I take a taekwondo class on Saturdays.",
        explain: "수업을 '듣다'는 영어로 take a class라고 해요."
      },
      {
        sentence: "He ___ his bike in the park.",
        ko: "그는 공원에서 자전거를 타요.",
        options: ["rides", "ride", "riding"],
        answer: "rides",
        fullSentence: "He rides his bike in the park.",
        explain: "주어가 he/she(혼자)일 때는 현재형 동사 뒤에 -s를 붙여요!"
      },
      {
        sentence: "We go to the library ___ Sundays.",
        ko: "우리는 일요일마다 도서관에 가요.",
        options: ["on", "in", "at"],
        answer: "on",
        fullSentence: "We go to the library on Sundays.",
        explain: "요일이나 주말(weekends) 앞에는 전치사 on을 써요."
      }
    ]
  },
  "lesson-3": {
    pointTitle: "허락 구하고 부탁하기 (May I / Can you)",
    oneLineTip: "May I ~?(제가 ~해도 될까요?)와 Can you ~?(~해 줄래요?) 뒤에는 동사 원래 모양!",
    questions: [
      {
        sentence: "___ I sit here?",
        ko: "여기에 앉아도 될까요?",
        options: ["May", "Am", "Do"],
        answer: "May",
        fullSentence: "May I sit here?",
        explain: "정중하게 허락을 구할 때는 'May I + 동사원형?'으로 물어요."
      },
      {
        sentence: "Can you ___ me, please?",
        ko: "저를 좀 도와주실 수 있나요?",
        options: ["help", "helps", "helping"],
        answer: "help",
        fullSentence: "Can you help me, please?",
        explain: "Can 뒤에는 언제나 꾸미지 않은 동사 원래 모습(help)이 와요."
      },
      {
        sentence: "Sorry, you ___.",
        ko: "미안하지만 안 돼요.",
        options: ["can't", "don't", "aren't"],
        answer: "can't",
        fullSentence: "Sorry, you can't.",
        explain: "May I ~?에 정중히 거절할 때는 'Sorry, you can't.'라고 답해요."
      },
      {
        sentence: "May I ___ your pencil?",
        ko: "네 연필을 잠깐 빌려도 될까?",
        options: ["borrow", "borrows", "borrowed"],
        answer: "borrow",
        fullSentence: "May I borrow your pencil?",
        explain: "May I 뒤에도 역시 동사원형(borrow)을 써요."
      },
      {
        sentence: "Please ___ quiet in the museum.",
        ko: "박물관에서는 조용히 해 주세요.",
        options: ["be", "are", "is"],
        answer: "be",
        fullSentence: "Please be quiet in the museum.",
        explain: "quiet(조용한)은 형용사라서 명령문에서는 앞에 be를 붙여 'be quiet'라고 해요."
      }
    ]
  },
  "lesson-4": {
    pointTitle: "누구의 물건인지 말하기 (Whose / mine / 's)",
    oneLineTip: "Whose(누구의)로 묻고, '내 것'은 mine, '지나의 것'은 이름 뒤에 's를 붙여요!",
    questions: [
      {
        sentence: "___ umbrella is this?",
        ko: "이것은 누구의 우산인가요?",
        options: ["Whose", "Who", "What"],
        answer: "Whose",
        fullSentence: "Whose umbrella is this?",
        explain: "'누구의 ~'를 물을 때는 Who가 아니라 Whose를 써요."
      },
      {
        sentence: "It's ___. Thank you!",
        ko: "그것은 제 것이에요. 고마워요!",
        options: ["mine", "my", "me"],
        answer: "mine",
        fullSentence: "It's mine. Thank you!",
        explain: "뒤에 명사 없이 혼자 쓰이는 '나의 것'은 mine이에요."
      },
      {
        sentence: "This blue cap is ___.",
        ko: "이 파란 모자는 지나의 것이에요.",
        options: ["Jina's", "Jina", "Jina is"],
        answer: "Jina's",
        fullSentence: "This blue cap is Jina's.",
        explain: "사람 이름 뒤에 's를 붙이면 '~의 것'이라는 뜻이 돼요."
      },
      {
        sentence: "Is this ___ water bottle?",
        ko: "이것은 너의 물병이니?",
        options: ["your", "yours", "you"],
        answer: "your",
        fullSentence: "Is this your water bottle?",
        explain: "뒤에 water bottle(명사)이 오면 '너의'라는 뜻의 your를 써요."
      },
      {
        sentence: "Where are my ___?",
        ko: "내 장갑이 어디 있지?",
        options: ["gloves", "glove", "a glove"],
        answer: "gloves",
        fullSentence: "Where are my gloves?",
        explain: "장갑(gloves)이나 안경(glasses)은 짝을 이루므로 복수형(-s)과 are를 써요."
      }
    ]
  },
  "lesson-5": {
    pointTitle: "음식 주문과 권하기 (would like / some)",
    oneLineTip: "'~을 먹고 싶어요'는 I'd like ~, 권할 때는 Try some ~ 또는 Help yourself!",
    questions: [
      {
        sentence: "What ___ you like for lunch?",
        ko: "점심으로 무엇을 드시겠어요?",
        options: ["would", "are", "does"],
        answer: "would",
        fullSentence: "What would you like for lunch?",
        explain: "정중하게 주문이나 원하는 것을 물을 때 'What would you like?'를 써요."
      },
      {
        sentence: "I'd ___ fried rice, please.",
        ko: "볶음밥을 먹고 싶어요.",
        options: ["like", "likes", "liking"],
        answer: "like",
        fullSentence: "I'd like fried rice, please.",
        explain: "I'd는 I would의 줄임말이라서 뒤에 동사원형 like가 와요."
      },
      {
        sentence: "___ some bulgogi. It's delicious!",
        ko: "불고기를 좀 드셔 보세요. 정말 맛있어요!",
        options: ["Try", "Tries", "Trying"],
        answer: "Try",
        fullSentence: "Try some bulgogi. It's delicious!",
        explain: "음식을 권하는 명령문은 동사 원래 모양(Try)으로 시작해요."
      },
      {
        sentence: "Help ___, everyone!",
        ko: "여러분, 편히 많이 드세요!",
        options: ["yourself", "you", "your"],
        answer: "yourself",
        fullSentence: "Help yourself, everyone!",
        explain: "'마음껏 드세요'는 영어로 관용적으로 Help yourself라고 해요."
      },
      {
        sentence: "This soup ___ very spicy.",
        ko: "이 수프는 정말 매워요.",
        options: ["is", "are", "am"],
        answer: "is",
        fullSentence: "This soup is very spicy.",
        explain: "수프(soup)처럼 셀 수 없는 음식 하나를 말할 때는 is를 써요."
      }
    ]
  },
  "lesson-6": {
    pointTitle: "어제 한 일 말하기 (과거형 did / -ed / 불규칙)",
    oneLineTip: "과거 질문은 Did you ~?(뒤에는 동사원형!), 대답은 went·saw·ate·cleaned처럼 과거형을 써요.",
    questions: [
      {
        sentence: "What ___ you do yesterday?",
        ko: "어제 무엇을 했나요?",
        options: ["did", "do", "are"],
        answer: "did",
        fullSentence: "What did you do yesterday?",
        explain: "yesterday(어제)처럼 지난 일을 물을 때는 do 대신 did를 써요."
      },
      {
        sentence: "I ___ to the park with my dog.",
        ko: "나는 강아지와 함께 공원에 갔어요.",
        options: ["went", "go", "goes"],
        answer: "went",
        fullSentence: "I went to the park with my dog.",
        explain: "go의 과거형은 불규칙하게 went로 바뀌어요."
      },
      {
        sentence: "Did you ___ a good time?",
        ko: "즐거운 시간을 보냈나요?",
        options: ["have", "had", "has"],
        answer: "have",
        fullSentence: "Did you have a good time?",
        explain: "앞에 이미 Did가 과거를 나타내므로 뒤에는 동사원형 have가 와요!"
      },
      {
        sentence: "She ___ a cute panda at the zoo.",
        ko: "그녀는 동물원에서 귀여운 판다를 보았어요.",
        options: ["saw", "see", "sees"],
        answer: "saw",
        fullSentence: "She saw a cute panda at the zoo.",
        explain: "see(보다)의 과거형은 saw예요."
      },
      {
        sentence: "He ___ English for an hour yesterday.",
        ko: "그는 어제 한 시간 동안 영어를 공부했어요.",
        options: ["studied", "study", "studyed"],
        answer: "studied",
        fullSentence: "He studied English for an hour yesterday.",
        explain: "자음 + y로 끝나는 study는 y를 i로 바꾸고 -ed를 붙여 studied가 돼요."
      }
    ]
  },

  // ================= LEVEL 2 =================
  "lv2-lesson-1": {
    pointTitle: "길 안내와 위치 표현 (across from / between / next to)",
    oneLineTip: "방향은 Go straight / Turn right, 위치는 next to(옆), across from(맞은편), between A and B(사이)!",
    questions: [
      {
        sentence: "Excuse me, ___ is the science museum?",
        ko: "실례지만 과학 박물관은 어디에 있나요?",
        options: ["where", "when", "who"],
        answer: "where",
        fullSentence: "Excuse me, where is the science museum?",
        explain: "장소나 위치를 물을 때는 where를 써요."
      },
      {
        sentence: "Go straight two blocks and ___ left.",
        ko: "두 블록 직진해서 왼쪽으로 도세요.",
        options: ["turn", "turns", "turning"],
        answer: "turn",
        fullSentence: "Go straight two blocks and turn left.",
        explain: "길 안내 명령문에서는 and 뒤에도 동사원형(turn)을 써요."
      },
      {
        sentence: "The bakery is ___ the post office.",
        ko: "그 빵집은 우체국 바로 옆에 있어요.",
        options: ["next to", "between", "straight"],
        answer: "next to",
        fullSentence: "The bakery is next to the post office.",
        explain: "한 건물 바로 옆을 말할 때는 next to를 써요."
      },
      {
        sentence: "The bank is between the school ___ the cafe.",
        ko: "은행은 학교와 카페 사이에 있어요.",
        options: ["and", "to", "from"],
        answer: "and",
        fullSentence: "The bank is between the school and the cafe.",
        explain: "between A and B(A와 B 사이에)는 항상 and와 짝을 이뤄요."
      },
      {
        sentence: "How long does it ___ on foot?",
        ko: "걸어서 얼마나 걸리나요?",
        options: ["take", "takes", "took"],
        answer: "take",
        fullSentence: "How long does it take on foot?",
        explain: "앞에 does가 있으므로 뒤에는 동사원형 take를 써요."
      }
    ]
  },
  "lv2-lesson-2": {
    pointTitle: "시간과 횟수 말하기 (What time does / starts / always)",
    oneLineTip: "3인칭 단수(It / Music class) 뒤 현재동사에는 -s! 빈도부사(always/sometimes)는 일반동사 앞에 둬요.",
    questions: [
      {
        sentence: "What time ___ music class start?",
        ko: "음악 수업은 몇 시에 시작하나요?",
        options: ["does", "do", "is"],
        answer: "does",
        fullSentence: "What time does music class start?",
        explain: "music class(그것)가 주어일 때 일반동사 질문은 does를 써요."
      },
      {
        sentence: "It ___ at nine thirty in the morning.",
        ko: "오전 9시 30분에 시작해요.",
        options: ["starts", "start", "starting"],
        answer: "starts",
        fullSentence: "It starts at nine thirty in the morning.",
        explain: "주어가 It(3인칭 단수)이므로 동사 start 뒤에 -s를 붙여요."
      },
      {
        sentence: "How ___ do you read books?",
        ko: "책을 얼마나 자주 읽나요?",
        options: ["often", "many", "long"],
        answer: "often",
        fullSentence: "How often do you read books?",
        explain: "얼마나 자주 하는지 횟수·빈도를 물을 때는 How often을 써요."
      },
      {
        sentence: "I practice the piano three ___ a week.",
        ko: "나는 일주일에 세 번 피아노를 연습해요.",
        options: ["times", "time", "twice"],
        answer: "times",
        fullSentence: "I practice the piano three times a week.",
        explain: "세 번 이상은 숫자 뒤에 times를 붙여요. (1번 once, 2번 twice)"
      },
      {
        sentence: "I ___ brush my teeth after lunch.",
        ko: "나는 점심 식사 후에 항상 이를 닦아요.",
        options: ["always", "every", "two"],
        answer: "always",
        fullSentence: "I always brush my teeth after lunch.",
        explain: "always(항상), usually(주로), sometimes(가끔)는 일반동사 앞에 놓여요."
      }
    ]
  },
  "lv2-lesson-3": {
    pointTitle: "증상 말하고 조언하기 (should / Don't)",
    oneLineTip: "'~하는 게 좋겠다'는 should + 동사원형, '~하지 마세요'는 Don't + 동사원형!",
    questions: [
      {
        sentence: "What's ___ with you?",
        ko: "어디가 안 좋니?",
        options: ["wrong", "matter", "bad"],
        answer: "wrong",
        fullSentence: "What's wrong with you?",
        explain: "'무슨 일이니 / 어디가 아프니?'는 What's wrong with you?라고 물어요."
      },
      {
        sentence: "I ___ a sore throat and a fever.",
        ko: "목이 아프고 열이 나요.",
        options: ["have", "am", "do"],
        answer: "have",
        fullSentence: "I have a sore throat and a fever.",
        explain: "열이나 두통 같은 증상이 있을 때는 'I have a ~'를 써요."
      },
      {
        sentence: "You should ___ some rest.",
        ko: "좀 쉬어야 해요.",
        options: ["get", "gets", "getting"],
        answer: "get",
        fullSentence: "You should get some rest.",
        explain: "조동사 should 뒤에는 언제나 동사 원래 모양(get)이 와요."
      },
      {
        sentence: "___ drink cold water tonight.",
        ko: "오늘 밤에는 찬물을 마시지 마세요.",
        options: ["Don't", "Doesn't", "Not"],
        answer: "Don't",
        fullSentence: "Don't drink cold water tonight.",
        explain: "'~하지 마세요'라는 부정 명령문은 Don't로 시작해요."
      },
      {
        sentence: "___ this medicine twice a day.",
        ko: "이 약을 하루 두 번 복용하세요.",
        options: ["Take", "Eat", "Drink"],
        answer: "Take",
        fullSentence: "Take this medicine twice a day.",
        explain: "영어에서 약을 먹을 때는 eat 대신 take(Take medicine)를 써요."
      }
    ]
  },
  "lv2-lesson-4": {
    pointTitle: "가격 묻고 비교하기 (How much / -er than)",
    oneLineTip: "가격은 How much is ~?, '더 ~한' 비교급은 형용사 뒤에 -er + than을 붙여요!",
    questions: [
      {
        sentence: "I'm looking ___ a lighter backpack.",
        ko: "더 가벼운 배낭을 찾고 있어요.",
        options: ["for", "at", "to"],
        answer: "for",
        fullSentence: "I'm looking for a lighter backpack.",
        explain: "look for는 '~을 찾다'라는 뜻의 짝꿍 표현이에요."
      },
      {
        sentence: "How ___ is this blue cap?",
        ko: "이 파란 모자는 얼마인가요?",
        options: ["much", "many", "long"],
        answer: "much",
        fullSentence: "How much is this blue cap?",
        explain: "가격을 물을 때는 항상 How much를 써요."
      },
      {
        sentence: "That one is cheaper ___ this one.",
        ko: "저것이 이것보다 더 싸요.",
        options: ["than", "then", "that"],
        answer: "than",
        fullSentence: "That one is cheaper than this one.",
        explain: "비교급(cheaper) 뒤에는 '~보다'라는 뜻의 than이 와요."
      },
      {
        sentence: "That watch is ___ expensive for me.",
        ko: "저 시계는 나에게 너무 비싸요.",
        options: ["too", "much", "than"],
        answer: "too",
        fullSentence: "That watch is too expensive for me.",
        explain: "형용사 앞에서 '너무 ~한'을 강조할 때는 too를 써요."
      },
      {
        sentence: "May I try ___ this medium jacket?",
        ko: "이 M 사이즈 재킷을 입어 봐도 될까요?",
        options: ["on", "in", "at"],
        answer: "on",
        fullSentence: "May I try on this medium jacket?",
        explain: "옷이나 신발을 '입어 보다'는 try on이라고 해요."
      }
    ]
  },
  "lv2-lesson-5": {
    pointTitle: "이유와 잘하는 것 말하기 (because of / good at -ing)",
    oneLineTip: "because of 뒤에는 명사, be good at / be interested in 뒤에는 동사-ing가 와요!",
    questions: [
      {
        sentence: "What's your ___ subject at school?",
        ko: "학교에서 가장 좋아하는 과목이 뭐예요?",
        options: ["favorite", "good", "best"],
        answer: "favorite",
        fullSentence: "What's your favorite subject at school?",
        explain: "'가장 좋아하는 ~'을 물을 때는 favorite을 써요."
      },
      {
        sentence: "I like science best because ___ experiments.",
        ko: "실험 때문에 과학을 가장 좋아해요.",
        options: ["of", "for", "to"],
        answer: "of",
        fullSentence: "I like science best because of experiments.",
        explain: "뒤에 문장이 아니라 명사(experiments)가 올 때는 because of를 써요."
      },
      {
        sentence: "Are you good at ___ math puzzles?",
        ko: "수학 퍼즐 푸는 것을 잘하나요?",
        options: ["solving", "solve", "solves"],
        answer: "solving",
        fullSentence: "Are you good at solving math puzzles?",
        explain: "전치사 at 뒤에는 동사에 -ing를 붙인 모습(solving)이 와요."
      },
      {
        sentence: "I'm interested ___ coding robots.",
        ko: "나는 로봇 코딩에 관심이 있어요.",
        options: ["in", "on", "at"],
        answer: "in",
        fullSentence: "I'm interested in coding robots.",
        explain: "'~에 관심이 있다'는 be interested in이 한 세트예요."
      },
      {
        sentence: "Look ___ new words in a dictionary.",
        ko: "새 단어는 사전에서 찾아보세요.",
        options: ["up", "on", "for"],
        answer: "up",
        fullSentence: "Look up new words in a dictionary.",
        explain: "사전이나 자료에서 단어를 찾아보는 것은 look up이라고 해요."
      }
    ]
  },
  "lv2-lesson-6": {
    pointTitle: "미래 계획 말하기 (be going to / will)",
    oneLineTip: "앞으로 할 계획은 'be going to + 동사원형' 또는 'will + 동사원형'으로 말해요!",
    questions: [
      {
        sentence: "What are you ___ to do this vacation?",
        ko: "이번 방학에 무엇을 할 계획인가요?",
        options: ["going", "go", "goes"],
        answer: "going",
        fullSentence: "What are you going to do this vacation?",
        explain: "예정된 계획을 물을 때는 'are you going to + 동사원형?'을 써요."
      },
      {
        sentence: "I'm going to ___ Busan with my family.",
        ko: "가족과 함께 부산에 갈 계획이에요.",
        options: ["visit", "visits", "visiting"],
        answer: "visit",
        fullSentence: "I'm going to visit Busan with my family.",
        explain: "be going to 뒤에는 동사 원래 모양(visit)을 써요."
      },
      {
        sentence: "I'll ___ lots of photos there.",
        ko: "거기서 사진을 많이 찍을 거예요.",
        options: ["take", "takes", "took"],
        answer: "take",
        fullSentence: "I'll take lots of photos there.",
        explain: "I'll(I will) 뒤에는 언제나 동사원형(take)이 와요."
      },
      {
        sentence: "___ you join the camping trip next week?",
        ko: "다음 주 캠핑 여행에 함께 갈래요?",
        options: ["Will", "Did", "Are"],
        answer: "Will",
        fullSentence: "Will you join the camping trip next week?",
        explain: "앞으로 함께할 의향을 묻고 초대할 때는 'Will you + 동사원형?'을 써요."
      },
      {
        sentence: "We will have a field trip ___.",
        ko: "내일 현장 학습을 갈 거예요.",
        options: ["tomorrow", "yesterday", "last week"],
        answer: "tomorrow",
        fullSentence: "We will have a field trip tomorrow.",
        explain: "미래를 나타내는 will과는 tomorrow(내일)가 어울려요."
      }
    ]
  }
};

export const CHANA_GRAMMAR_BY_LESSON = {
  // ================= 3학년 LEVEL 1 =================
  "lesson-1": {
    pointTitle: "인사하고 자기소개하기 (I'm / Nice to meet you)",
    oneLineTip: "'나는 ~야'는 I'm ~, 처음 만났을 때는 Nice to meet you!라고 말해요.",
    questions: [
      {
        sentence: "Hello, ___ Chanha.",
        ko: "안녕, 나는 찬하야.",
        options: ["I'm", "you", "he"],
        answer: "I'm",
        fullSentence: "Hello, I'm Chanha.",
        explain: "자기 이름을 소개할 때는 I am의 줄임말인 I'm을 써요."
      },
      {
        sentence: "Nice to ___ you!",
        ko: "만나서 반가워!",
        options: ["meet", "meets", "hello"],
        answer: "meet",
        fullSentence: "Nice to meet you!",
        explain: "'만나서 반가워'는 Nice to meet you!라고 해요."
      },
      {
        sentence: "___ you, Mom!",
        ko: "고마워요, 엄마!",
        options: ["Thank", "Please", "Bye"],
        answer: "Thank",
        fullSentence: "Thank you, Mom!",
        explain: "고마움을 전할 때는 Thank you라고 말해요."
      },
      {
        sentence: "Goodbye, ___ you tomorrow!",
        ko: "안녕, 내일 또 만나!",
        options: ["see", "meet", "look"],
        answer: "see",
        fullSentence: "Goodbye, see you tomorrow!",
        explain: "헤어질 때 '또 만나'는 see you라고 해요."
      },
      {
        sentence: "My ___ is Chanha.",
        ko: "내 이름은 찬하예요.",
        options: ["name", "friend", "grade"],
        answer: "name",
        fullSentence: "My name is Chanha.",
        explain: "'내 이름'은 My name이에요."
      }
    ]
  },
  "lesson-2": {
    pointTitle: "이것·저것 묻고 답하기 (What's this / a · an)",
    oneLineTip: "물건 하나 앞에는 a를 쓰지만, a·e·i·o·u 모음 소리로 시작하는 말(eraser, apple) 앞에는 an을 써요!",
    questions: [
      {
        sentence: "___ this?",
        ko: "이것은 무엇인가요?",
        options: ["What's", "Who's", "How's"],
        answer: "What's",
        fullSentence: "What's this?",
        explain: "무엇인지 물을 때는 What is의 줄임말 What's를 써요."
      },
      {
        sentence: "It's ___ pencil.",
        ko: "그것은 연필이에요.",
        options: ["a", "an", "two"],
        answer: "a",
        fullSentence: "It's a pencil.",
        explain: "pencil은 자음 소리로 시작하므로 앞에 a를 써요."
      },
      {
        sentence: "It's ___ eraser.",
        ko: "그것은 지우개예요.",
        options: ["an", "a", "is"],
        answer: "an",
        fullSentence: "It's an eraser.",
        explain: "eraser처럼 모음 소리로 시작하는 단어 하나 앞에는 an을 써요!"
      },
      {
        sentence: "What's ___ over there?",
        ko: "저기 있는 저것은 무엇인가요?",
        options: ["that", "this", "it"],
        answer: "that",
        fullSentence: "What's that over there?",
        explain: "멀리 있는 것을 가리킬 때는 this 대신 that을 써요."
      },
      {
        sentence: "It's ___ book.",
        ko: "그것은 책이에요.",
        options: ["a", "an", "are"],
        answer: "a",
        fullSentence: "It's a book.",
        explain: "책 한 권은 a book이라고 말해요."
      }
    ]
  },
  "lesson-3": {
    pointTitle: "정중하게 부탁·지시하기 (동사 + please)",
    oneLineTip: "부탁할 때는 동사 원래 모양으로 시작하고, 뒤에 please를 붙이면 더 공손해져요!",
    questions: [
      {
        sentence: "___ up, please.",
        ko: "일어나 주세요.",
        options: ["Stand", "Sit", "Open"],
        answer: "Stand",
        fullSentence: "Stand up, please.",
        explain: "'일어나다'는 Stand up이에요."
      },
      {
        sentence: "Sit ___, please.",
        ko: "앉아 주세요.",
        options: ["down", "up", "in"],
        answer: "down",
        fullSentence: "Sit down, please.",
        explain: "'자리에 앉다'는 Sit down이라고 해요."
      },
      {
        sentence: "___ the door, please.",
        ko: "문을 열어 주세요.",
        options: ["Open", "Opens", "Opening"],
        answer: "Open",
        fullSentence: "Open the door, please.",
        explain: "부탁·명령문은 항상 동사 원래 모양(Open)으로 시작해요."
      },
      {
        sentence: "Close ___ book, please.",
        ko: "책을 덮어 주세요.",
        options: ["your", "you", "yours"],
        answer: "your",
        fullSentence: "Close your book, please.",
        explain: "명사(book) 앞에서 '너의'를 뜻할 때는 your를 써요."
      },
      {
        sentence: "Open the window, ___.",
        ko: "창문을 열어 주세요.",
        options: ["please", "thank", "yes"],
        answer: "please",
        fullSentence: "Open the window, please.",
        explain: "문장 끝에 please를 붙이면 정중한 부탁이 돼요."
      }
    ]
  },
  "lesson-4": {
    pointTitle: "좋아하는 것 묻고 답하기 (Do you like ~?)",
    oneLineTip: "Do you like ~? 로 묻고, 좋아하면 Yes, I do. / 아니면 No, I don't.로 답해요!",
    questions: [
      {
        sentence: "___ you like apples?",
        ko: "사과를 좋아하나요?",
        options: ["Do", "Are", "Is"],
        answer: "Do",
        fullSentence: "Do you like apples?",
        explain: "like(좋아하다) 같은 일반동사로 물을 때는 Do로 시작해요."
      },
      {
        sentence: "Yes, I ___.",
        ko: "네, 좋아해요.",
        options: ["do", "am", "like"],
        answer: "do",
        fullSentence: "Yes, I do.",
        explain: "Do you ~? 질문에는 Yes, I do.로 대답해요."
      },
      {
        sentence: "No, I ___.",
        ko: "아니요, 좋아하지 않아요.",
        options: ["don't", "not", "isn't"],
        answer: "don't",
        fullSentence: "No, I don't.",
        explain: "아니라고 답할 때는 do not의 줄임말 don't를 써요."
      },
      {
        sentence: "I ___ bananas.",
        ko: "나는 바나나를 좋아해요.",
        options: ["like", "likes", "liking"],
        answer: "like",
        fullSentence: "I like bananas.",
        explain: "주어가 I일 때는 like를 원래 모양 그대로 써요."
      },
      {
        sentence: "Do you like ___?",
        ko: "오렌지를 좋아하나요?",
        options: ["oranges", "a orange", "orange is"],
        answer: "oranges",
        fullSentence: "Do you like oranges?",
        explain: "좋아하는 과일이나 음식을 말할 때는 보통 복수형(-s)을 써요."
      }
    ]
  },
  "lesson-5": {
    pointTitle: "개수 세어 말하기 (How many + 복수명사)",
    oneLineTip: "개수를 물을 때는 'How many + 여러 개(-s)?'로 묻고, 2개 이상이면 단어 뒤에 -s를 붙여요!",
    questions: [
      {
        sentence: "How ___ dogs?",
        ko: "강아지가 몇 마리인가요?",
        options: ["many", "much", "old"],
        answer: "many",
        fullSentence: "How many dogs?",
        explain: "셀 수 있는 것의 개수를 물을 때는 How many를 써요."
      },
      {
        sentence: "Three ___.",
        ko: "강아지 세 마리예요.",
        options: ["dogs", "dog", "a dog"],
        answer: "dogs",
        fullSentence: "Three dogs.",
        explain: "2개 이상(three)일 때는 단어 끝에 -s를 붙여 복수형으로 써요."
      },
      {
        sentence: "___ count together.",
        ko: "함께 세어 보자.",
        options: ["Let's", "Let", "We're"],
        answer: "Let's",
        fullSentence: "Let's count together.",
        explain: "'함께 ~하자'라고 제안할 때는 'Let's + 동사원형'을 써요."
      },
      {
        sentence: "___ you are.",
        ko: "여기 있어요.",
        options: ["Here", "There", "Where"],
        answer: "Here",
        fullSentence: "Here you are.",
        explain: "물건을 건네줄 때 쓰는 표현은 Here you are.예요."
      },
      {
        sentence: "I have ___ cats.",
        ko: "나는 고양이 다섯 마리가 있어요.",
        options: ["five", "one", "a"],
        answer: "five",
        fullSentence: "I have five cats.",
        explain: "뒤에 cats(-s)가 있으므로 2 이상의 숫자(five)가 어울려요."
      }
    ]
  },
  "lesson-6": {
    pointTitle: "색깔과 크기 말하기 (What color / a + 색깔 + 물건)",
    oneLineTip: "'빨간 공'처럼 색깔·크기 말은 물건 이름 앞에 놓여요: a red ball!",
    questions: [
      {
        sentence: "What ___ is it?",
        ko: "그것은 무슨 색인가요?",
        options: ["color", "name", "time"],
        answer: "color",
        fullSentence: "What color is it?",
        explain: "색깔을 물을 때는 What color is it?이라고 해요."
      },
      {
        sentence: "It's ___.",
        ko: "그것은 파란색이에요.",
        options: ["blue", "a blue", "blues"],
        answer: "blue",
        fullSentence: "It's blue.",
        explain: "색깔만 말할 때는 앞에 a를 붙이지 않고 It's blue.라고 해요."
      },
      {
        sentence: "It's a ___ ball.",
        ko: "그것은 빨간 공이에요.",
        options: ["red", "ball red", "reds"],
        answer: "red",
        fullSentence: "It's a red ball.",
        explain: "색깔을 나타내는 말(red)은 꾸며 주는 명사(ball) 앞에 써요."
      },
      {
        sentence: "It's ___.",
        ko: "그것은 커요.",
        options: ["big", "a big", "bigs"],
        answer: "big",
        fullSentence: "It's big.",
        explain: "크기나 모양을 말할 때도 'It's + 형용사'로 말해요."
      },
      {
        sentence: "Is it a ___ cap?",
        ko: "그것은 노란 모자인가요?",
        options: ["yellow", "cap", "many"],
        answer: "yellow",
        fullSentence: "Is it a yellow cap?",
        explain: "a와 cap 사이에 색깔 말(yellow)을 넣어요."
      }
    ]
  },

  // ================= 3학년 LEVEL 2 =================
  "l2-lesson-1": {
    pointTitle: "시간 묻고 일과 말하기 (What time is it / at + 시각)",
    oneLineTip: "시간은 What time is it?으로 묻고, 몇 시에 무엇을 할 때는 숫자 앞에 at을 써요!",
    questions: [
      {
        sentence: "What ___ is it now?",
        ko: "지금 몇 시인가요?",
        options: ["time", "color", "day"],
        answer: "time",
        fullSentence: "What time is it now?",
        explain: "시각을 물을 때는 What time is it?을 써요."
      },
      {
        sentence: "It's ___ thirty.",
        ko: "7시 30분이에요.",
        options: ["seven", "at seven", "seventh"],
        answer: "seven",
        fullSentence: "It's seven thirty.",
        explain: "지금 시각을 말할 때는 It's 뒤에 바로 숫자를 말해요."
      },
      {
        sentence: "It's time ___ school.",
        ko: "학교 갈 시간이에요.",
        options: ["for", "to", "at"],
        answer: "for",
        fullSentence: "It's time for school.",
        explain: "'~할 시간이다'는 'It's time for + 명사'로 표현해요."
      },
      {
        sentence: "I wake up ___ seven.",
        ko: "나는 7시에 일어나요.",
        options: ["at", "on", "in"],
        answer: "at",
        fullSentence: "I wake up at seven.",
        explain: "정확한 시각(7시) 앞에는 전치사 at을 써요."
      },
      {
        sentence: "I go to ___ at nine.",
        ko: "나는 9시에 자러 가요.",
        options: ["bed", "sleep", "beds"],
        answer: "bed",
        fullSentence: "I go to bed at nine.",
        explain: "'자러 가다 / 잠자리에 들다'는 go to bed예요."
      }
    ]
  },
  "l2-lesson-2": {
    pointTitle: "날씨 묻고 제안하기 (How's the weather / Let's)",
    oneLineTip: "날씨는 How's the weather?로 묻고, 대답은 'It's + 날씨 말(sunny, rainy)'로 해요!",
    questions: [
      {
        sentence: "___ the weather today?",
        ko: "오늘 날씨가 어떤가요?",
        options: ["How's", "What's", "Where's"],
        answer: "How's",
        fullSentence: "How's the weather today?",
        explain: "날씨를 물을 때는 How's the weather?라고 해요."
      },
      {
        sentence: "It's ___ and warm.",
        ko: "맑고 따뜻해요.",
        options: ["sunny", "sun", "suns"],
        answer: "sunny",
        fullSentence: "It's sunny and warm.",
        explain: "'화창한/맑은'은 sun에 -ny를 붙인 sunny예요."
      },
      {
        sentence: "Put ___ your coat.",
        ko: "코트를 입으세요.",
        options: ["on", "in", "at"],
        answer: "on",
        fullSentence: "Put on your coat.",
        explain: "옷이나 모자를 '입다/쓰다'는 put on이라고 해요."
      },
      {
        sentence: "Let's ___ outside.",
        ko: "밖에 나가서 놀자.",
        options: ["play", "plays", "playing"],
        answer: "play",
        fullSentence: "Let's play outside.",
        explain: "Let's 뒤에는 동사 원래 모양(play)이 와요."
      },
      {
        sentence: "It's ___ today. Take an umbrella.",
        ko: "오늘 비가 와요. 우산을 챙기세요.",
        options: ["rainy", "rain", "snow"],
        answer: "rainy",
        fullSentence: "It's rainy today. Take an umbrella.",
        explain: "It's 뒤에는 '비 오는'을 뜻하는 rainy를 써요."
      }
    ]
  },
  "l2-lesson-3": {
    pointTitle: "지금 하고 있는 일 말하기 (be동사 + 동사-ing)",
    oneLineTip: "'지금 ~하고 있는 중'은 am / are / is 뒤에 동사-ing를 붙여요!",
    questions: [
      {
        sentence: "What ___ you doing?",
        ko: "지금 무엇을 하고 있나요?",
        options: ["are", "is", "do"],
        answer: "are",
        fullSentence: "What are you doing?",
        explain: "you와 짝꿍인 be동사는 are예요."
      },
      {
        sentence: "I'm ___ a book.",
        ko: "나는 책을 읽고 있어요.",
        options: ["reading", "read", "reads"],
        answer: "reading",
        fullSentence: "I'm reading a book.",
        explain: "'지금 읽는 중'이므로 am 뒤에 -ing를 붙인 reading을 써요."
      },
      {
        sentence: "She ___ drawing a picture.",
        ko: "그녀는 그림을 그리고 있어요.",
        options: ["is", "are", "am"],
        answer: "is",
        fullSentence: "She is drawing a picture.",
        explain: "주어가 She일 때는 짝꿍 be동사 is를 써요."
      },
      {
        sentence: "We ___ studying English.",
        ko: "우리는 영어를 공부하고 있어요.",
        options: ["are", "is", "am"],
        answer: "are",
        fullSentence: "We are studying English.",
        explain: "여러 명인 We(우리) 뒤에는 are를 써요."
      },
      {
        sentence: "He is ___ to music.",
        ko: "그는 음악을 듣고 있어요.",
        options: ["listening", "listen", "listens"],
        answer: "listening",
        fullSentence: "He is listening to music.",
        explain: "is 뒤에 동사-ing(listening)가 와서 '듣는 중'이 돼요."
      }
    ]
  },
  "l2-lesson-4": {
    pointTitle: "장소와 층수 말하기 (Where is / next to / on the ~ floor)",
    oneLineTip: "위치는 Where is ~?로 묻고, 건물 층수를 말할 때는 'on the + 서수(second) + floor'를 써요!",
    questions: [
      {
        sentence: "___ is the library?",
        ko: "도서관은 어디에 있나요?",
        options: ["Where", "What", "Who"],
        answer: "Where",
        fullSentence: "Where is the library?",
        explain: "장소나 위치를 물을 때는 Where를 써요."
      },
      {
        sentence: "It's ___ to the gym.",
        ko: "그것은 체육관 바로 옆에 있어요.",
        options: ["next", "near", "in"],
        answer: "next",
        fullSentence: "It's next to the gym.",
        explain: "'~의 바로 옆에'는 next to예요."
      },
      {
        sentence: "Go straight and ___ left.",
        ko: "직진해서 왼쪽으로 도세요.",
        options: ["turn", "turns", "turning"],
        answer: "turn",
        fullSentence: "Go straight and turn left.",
        explain: "방향을 안내할 때는 동사원형(turn)으로 말해요."
      },
      {
        sentence: "It's ___ the second floor.",
        ko: "그것은 2층에 있어요.",
        options: ["on", "in", "at"],
        answer: "on",
        fullSentence: "It's on the second floor.",
        explain: "건물의 몇 층에 있다고 할 때는 전치사 on을 써요."
      },
      {
        sentence: "The art room is on the ___ floor.",
        ko: "미술실은 1층에 있어요.",
        options: ["first", "one", "two"],
        answer: "first",
        fullSentence: "The art room is on the first floor.",
        explain: "1층은 one이 아니라 first(첫 번째)를 써서 first floor라고 해요."
      }
    ]
  },
  "l2-lesson-5": {
    pointTitle: "할 수 있는 것 묻고 답하기 (Can / can't)",
    oneLineTip: "Can I / Can you / I can / I can't 뒤에는 언제나 동사 원래 모양이 와요!",
    questions: [
      {
        sentence: "___ you swim well?",
        ko: "수영을 잘할 수 있나요?",
        options: ["Can", "Do", "Are"],
        answer: "Can",
        fullSentence: "Can you swim well?",
        explain: "'~할 수 있나요?'라고 능력을 물을 때는 Can으로 시작해요."
      },
      {
        sentence: "Yes, I ___ swim fast.",
        ko: "네, 빠르게 수영할 수 있어요.",
        options: ["can", "can't", "am"],
        answer: "can",
        fullSentence: "Yes, I can swim fast.",
        explain: "할 수 있다는 뜻은 can이에요."
      },
      {
        sentence: "Can I ___ your pencil?",
        ko: "네 연필을 빌릴 수 있을까?",
        options: ["borrow", "borrows", "borrowed"],
        answer: "borrow",
        fullSentence: "Can I borrow your pencil?",
        explain: "Can 뒤에는 동사 원래 모양(borrow)이 와요."
      },
      {
        sentence: "Sorry, I ___ skate yet.",
        ko: "미안하지만 아직 스케이트를 못 타요.",
        options: ["can't", "can", "don't"],
        answer: "can't",
        fullSentence: "Sorry, I can't skate yet.",
        explain: "'할 수 없다'는 cannot의 줄임말 can't예요."
      },
      {
        sentence: "He can ___ the piano.",
        ko: "그는 피아노를 칠 수 있어요.",
        options: ["play", "plays", "playing"],
        answer: "play",
        fullSentence: "He can play the piano.",
        explain: "주어가 He여도 앞에 can이 있으면 뒤에는 동사원형(play)을 써요!"
      }
    ]
  },
  "l2-lesson-6": {
    pointTitle: "기분 묻고 이유 말하기 (How do you feel / Why · Because)",
    oneLineTip: "기분은 How do you feel?, 이유는 Why ~?로 묻고 Because ~로 대답해요!",
    questions: [
      {
        sentence: "How do you ___ today?",
        ko: "오늘 기분이 어때요?",
        options: ["feel", "feels", "feeling"],
        answer: "feel",
        fullSentence: "How do you feel today?",
        explain: "do가 앞에 있으므로 뒤에는 동사원형 feel이 와요."
      },
      {
        sentence: "I'm ___ and happy.",
        ko: "나는 신나고 행복해요.",
        options: ["excited", "exciting", "excite"],
        answer: "excited",
        fullSentence: "I'm excited and happy.",
        explain: "사람의 기분이 '신난'일 때는 excited라고 해요."
      },
      {
        sentence: "___ are you so tired?",
        ko: "왜 그렇게 피곤하니?",
        options: ["Why", "What", "Where"],
        answer: "Why",
        fullSentence: "Why are you so tired?",
        explain: "이유를 물을 때는 Why(왜)로 시작해요."
      },
      {
        sentence: "___ I ran a lot.",
        ko: "많이 달렸기 때문이에요.",
        options: ["Because", "Why", "So"],
        answer: "Because",
        fullSentence: "Because I ran a lot.",
        explain: "Why로 물은 질문에 이유를 답할 때는 Because로 시작해요."
      },
      {
        sentence: "Are you ___? Drink some water.",
        ko: "목마르니? 물을 좀 마셔.",
        options: ["thirsty", "hungry", "sleepy"],
        answer: "thirsty",
        fullSentence: "Are you thirsty? Drink some water.",
        explain: "물을 마시라고 권하는 걸 보니 '목마른(thirsty)' 상태예요."
      }
    ]
  }
};

export function getGrammarPack(studentId, lessonId) {
  const wrapExtra = (entry) => {
    if (entry && typeof entry === "object" && Array.isArray(entry.questions) && entry.questions.length > 0) {
      return entry;
    }
    return Array.isArray(entry) && entry.length > 0
      ? {
          pointTitle: "핵심 문법 빈칸 연습",
          oneLineTip: "문장의 흐름과 핵심 단어를 떠올리며 빈칸을 채워 보세요!",
          questions: entry
        }
      : null;
  };

  if (studentId === "yuha_social") {
    return YUHA_SOCIAL_QUIZ_PACKS[lessonId] || null;
  }
  if (studentId === "yuha_science") {
    return YUHA_SCIENCE_QUIZ_PACKS[lessonId] || null;
  }
  if (studentId === "chana") {
    return CHANA_GRAMMAR_BY_LESSON[lessonId] || wrapExtra(CHANA_EXTRA_GRAMMAR[lessonId]);
  }
  return GRAMMAR_BY_LESSON[lessonId] || wrapExtra(YUHA_EXTRA_GRAMMAR[lessonId]);
}
