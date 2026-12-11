# 5학년 1학기 영어 숙제 노트

초등학교 5학년 1학기 핵심 6단원을 **원어민 발음 듣기(TTS)** 와 **단어·표현 플래시카드**로 스스로 복습하고, **Firebase Realtime Database**를 통해 가족 기기 간 숙제 체크표와 진행률을 실시간으로 공유할 수 있는 정적 웹앱입니다.

- 바로 학습하기: https://rullulu.github.io/yuhachana/

## 수록 단원 (핵심 6단원 · 총 72개 카드)

1. **Lesson 1 — Where Are You From?** (출신과 인사)
2. **Lesson 2 — What Do You Do on Weekends?** (주말과 일과)
3. **Lesson 3 — May I Sit Here?** (허락과 부탁)
4. **Lesson 4 — Whose Umbrella Is This?** (물건의 주인)
5. **Lesson 5 — I'd Like Fried Rice** (음식 주문과 권하기)
6. **Lesson 6 — What Did You Do Yesterday?** (어제 한 일·과거)

## 주요 기능

- **실시간 숙제 확인 체크 & 기기 간 공유**: 단원 배너의 `숙제 확인 체크` 버튼이나 `숙제 확인` 탭의 6단원 체크표에서 완료 체크를 켜면 **Firebase Realtime Database**([`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md))를 통해 아이 기기와 부모님 기기 모두에 체크표시(`✓`), 퀴즈 맞힌 개수(`/eng5_s1/quizResults`), 외운 카드·퀴즈 도장이 새로고침 없이 실시간 동기화됩니다.
- **플래시카드**: 앞면에서 영어 단어·표현과 발음을 듣고, 카드를 뒤집어 우리말 뜻·예문·학습 팁을 확인합니다. `외웠어요` / `다시 볼래요` 체크와 단원별·유형별 필터 및 카드 섞기를 지원합니다.
- **발음·목록 듣기**: Web Speech API 기반 영어 발음 듣기(천천히 0.75x / 보통 1.0x), 단원 전체 이어 듣기, 2번씩 따라 읽기 모드를 제공합니다.
- **숙제 확인 퀴즈**: 각 단원에서 6문제를 풀면 풀이 중 맞힌 개수와 최종·최고 점수·응시 횟수가 실시간으로 저장·공유되며, 5문제 이상 맞히면 퀴즈 도장과 단원 숙제 완료 체크가 자동으로 표시됩니다.
