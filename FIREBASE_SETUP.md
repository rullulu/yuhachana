# Firebase Realtime Database 실시간 공유 설정 가이드

한 번만 연결해 두면 **아이 기기에서 누른 숙제 체크, 퀴즈 맞힌 개수(풀이 중·최근·최고·응시 횟수), 외운 카드·퀴즈 도장**이 새로고침 없이도 **부모님 폰 화면에 실시간으로 바로 표시**됩니다. (무료 Spark 요금제로 충분합니다.)

---

## 1단계. Realtime Database 만들기
1. [Firebase 콘솔](https://console.firebase.google.com)에서 **프로젝트 만들기**(또는 기존 프로젝트 선택)를 누릅니다.
2. 왼쪽 메뉴에서 **빌드 → Realtime Database → 데이터베이스 만들기**를 클릭합니다.
3. 위치는 한국과 가까운 **싱가포르 (`asia-southeast1`)**를 추천합니다.
4. 보안 규칙 선택 단계에서 **테스트 모드에서 시작**을 선택하고 **사용 설정**을 누릅니다.

## 2단계. 규칙(Rules) 게시하기 (만료 방지)
> 테스트 모드는 30일 뒤에 자동으로 만료되므로 아래 규칙으로 바꿔 두어야 계속 동작합니다.
1. Realtime Database 화면 상단의 **규칙(Rules)** 탭을 엽니다.
2. 저장소의 [`firebase/database.rules.json`](./firebase/database.rules.json) 파일 내용을 그대로 복사해 붙여넣은 뒤 **게시**를 누릅니다. (퀴즈 맞힌 개수 `/eng5_s1/quizResults` 동기화 허용 규칙 포함)

## 3단계. Database URL 연결하기 (2가지 중 선택)
**데이터(Data)** 탭 상단에 보이는 Database URL(예: `https://my-app-default-rtdb.asia-southeast1.firebasedatabase.app`)을 복사합니다.

### 방법 A. 모든 기기에 자동 연결 (추천)
- 저장소의 [`sync-config.js`](./sync-config.js) 파일에서 `DEFAULT_FIREBASE_DB_URL`에 복사한 URL을 넣고 커밋·푸시합니다.
- 이후 아이 기기나 부모님 폰 어느 쪽에서 `https://rullulu.github.io/yuhachana/`를 열어도 별도 설정 없이 곧바로 실시간 공유됩니다.

### 방법 B. 앱 화면에서 연결하고 가족에게 링크 보내기
1. 웹앱 상단의 **Firebase 연결** 버튼을 눌러 Database URL을 붙여넣고 **연결 테스트 및 저장**을 누릅니다.
2. **다른 기기 연결 링크 복사** 버튼을 눌러 아이·부모님 카톡으로 보내고, 링크를 한 번 열면 모든 기기에 자동 연결됩니다.
