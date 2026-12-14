# 5학년 영어 숙제 노트 (Level 1 · Level 2 + 이미지 트레이닝)

초등학교 5학년 **기본(Level 1)** 과 **심화(Level 2 · A1~A2)** 핵심 12단원(총 144개 단어·표현)을 **장면 일러스트(이미지 트레이닝)**, **원어민 발음 듣기(TTS)**, **플래시카드·단원 퀴즈·종합 시험**으로 학습하고, **Firebase Realtime Database**를 통해 가족 기기 간 숙제 체크표와 점수를 실시간으로 공유할 수 있는 정적 웹앱입니다.

- 바로 학습하기: https://rullulu.github.io/yuhachana/

## 수록 과정 (총 12단원 · 144개 카드)

### Level 1 · 기본 (5학년 1학기 교과 핵심 · 6단원 72개)
1. **Lesson 1 — Where Are You From?** (출신과 인사)
2. **Lesson 2 — What Do You Do on Weekends?** (주말과 일과)
3. **Lesson 3 — May I Sit Here?** (허락과 부탁)
4. **Lesson 4 — Whose Umbrella Is This?** (물건의 주인)
5. **Lesson 5 — I'd Like Fried Rice** (음식 주문과 권하기)
6. **Lesson 6 — What Did You Do Yesterday?** (어제 한 일·과거)

### Level 2 · 심화 (확장 표현 A1~A2 · 6단원 72개)
1. **Lesson 1 — Where Is the Library?** (장소 묻고 길 안내하기)
2. **Lesson 2 — What Time Does It Start?** (시간·빈도와 하루 일과)
3. **Lesson 3 — What's Wrong with You?** (아픈 증상과 조언하기)
4. **Lesson 4 — I'm Looking for a Backpack** (가게에서 물건 고르고 계산하기)
5. **Lesson 5 — What's Your Favorite Subject?** (좋아하는 과목과 이유 말하기)
6. **Lesson 6 — What Are You Going to Do?** (주말·방학 미래 계획 말하기)

## 주요 기능

- **레벨 전환기 (Level 1 · Level 2)**: 상단 전환 막대에서 과정별 완료 단원 수(`0 / 6 단원`)를 한눈에 확인하고, 체크·퀴즈·종합 시험 기록이 레벨별로 독립 유지·동기화됩니다.
- **이미지 트레이닝 모드**: 모든 144개 항목에 맞춘 자체 벡터 일러스트([`visuals.js`](./visuals.js))를 제공합니다. `이미지 트레이닝` 모드에서는 앞면 영어를 숨기고 장면 그림과 한국어 상황 힌트만 먼저 본 뒤 영어로 떠올리고 카드를 뒤집어 정답을 확인합니다.
- **실시간 숙제 확인 체크 & 기기 간 공유**: 단원 배너의 `숙제 확인 체크` 버튼이나 `숙제 확인` 탭의 6단원 체크표에서 완료 체크를 켜면 **Firebase Realtime Database**([`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md))를 통해 아이 기기와 부모님 기기 모두에 체크표시(`✓`), 퀴즈 맞힌 개수(`/eng5_s1/quizResults`), 외운 카드·퀴즈 도장이 새로고침 없이 실시간 동기화됩니다.
- **발음·목록 듣기**: 각 항목의 장면 썸네일과 함께 Web Speech API 기반 영어 발음 듣기(천천히 0.75x / 보통 1.0x), 단원 전체 이어 듣기, 2번씩 따라 읽기 모드를 제공합니다.
- **숙제 확인 퀴즈 (장면 문제 포함)**: 각 단원에서 6문제(영→한, 한→영, 그림→영)를 풀면 풀이 중 맞힌 개수와 최종·최고 점수·응시 횟수가 실시간으로 저장·공유되며, 5문제 이상 맞히면 퀴즈 도장과 단원 숙제 완료 체크가 자동으로 표시됩니다.
- **1~6단원 종합 시험 (레벨별 독립 · 비밀번호 보호)**: 각 레벨의 6단원 숙제 확인 체크를 모두 완료하면 해당 레벨 종합 시험(`final-exam` / `final-exam-lv2`) 잠금이 풀리며, 부모님 비밀번호(`1234`)를 입력해 총 18문제(단원별 3문제 · 듣기·뜻·그림·표현) 종합 시험을 보고 점수를 실시간 동기화할 수 있습니다.
