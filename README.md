# 유하 · 찬하 영어 숙제 노트 (5학년 · 3학년 통합 앱)

유하(초등학교 5학년)와 찬하(초등학교 3학년)의 **기본(Level 1)** · **심화(Level 2)** 영어 학습을 하나의 웹앱에서 전환하며 학습하고, **각 학생의 별도 Firebase Realtime Database**에 실시간으로 동기화할 수 있는 정적 웹앱입니다.

- 메인 학습 주소: https://rullulu.github.io/yuhachana/
- 유하(5학년) 바로가기: https://rullulu.github.io/yuhachana/?student=yuha
- 찬하(3학년) 바로가기: https://rullulu.github.io/yuhachana/?student=chana

## 학생별 구성 및 Firebase 연동

| 학생 | 학년 | 수록 단원 / 카드 | Firebase Realtime Database | 네임스페이스 |
| --- | --- | --- | --- | --- |
| **유하** | 5학년 | Level 1 · Level 2 (12단원 · 144개) | `https://yuha-43590-default-rtdb.firebaseio.com/` | `/eng5_s1` |
| **찬하** | 3학년 | Level 1 · Level 2 (12단원 · 146개) | `https://chana-7ebf2-default-rtdb.firebaseio.com/` | `/chana_eng3_s1` |

- 상단 학생 전환 버튼(`유하 · 5학년` / `찬하 · 3학년`)이나 `?student=yuha`, `?student=chana` 링크로 학생을 전환하면 해당 학생의 단원, 발음기호, 문법 퀴즈, 숙제 체크표, 종합 시험 기록, 전용 Firebase DB가 즉시 연결됩니다.
- 기존 `eng5_s1` 및 `chana_eng3_s1` 스키마(`homework`, `homework_l2`, `exam`, `exam_l2`, `cards`, `quizResults`, `examHistory`)를 그대로 호환하여 기존 학습 기록이 유지됩니다.

## 주요 기능

- **레벨 전환기 (Level 1 · Level 2)**: 과정별 완료 단원 수(`0 / 6 단원`)를 한눈에 확인하고, 체크·퀴즈·문법·종합 시험 기록이 레벨별로 독립 유지·동기화됩니다.
- **이미지 트레이닝 & 발음기호**: 플래시카드와 단어 목록에서 장면 일러스트([`visuals.js`](./visuals.js)), 발음기호(IPA), Web Speech API 원어민 발음 듣기(0.75x / 1.0x, 이어 듣기, 2번씩 듣기)를 제공합니다.
- **문장 만들기 & 기초 문법**: 단원별 문장 블록 배열 연습과 빈칸 채우기 기초 문법 퀴즈([`grammar-data.js`](./grammar-data.js))를 제공합니다.
- **실시간 숙제 확인 체크 & 퀴즈**: 단원 숙제 체크표와 6문제 단원 퀴즈 결과를 **Firebase Realtime Database**([`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md))로 아이·부모님 화면에 실시간 동기화합니다.
- **1~6단원 종합 시험 & 시험 기록 탭**: 각 레벨 6단원 숙제 확인 완료 후 부모님 비밀번호(`1234`)로 종합 시험에 응시할 수 있으며, 완료된 시험 점수·단원별 결과·틀린 표현은 누구나 열람 가능한 `시험 기록` 탭에 누적 저장됩니다.
