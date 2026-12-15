// 학생별 Firebase Realtime Database 기본 URL
// 유하(5학년)와 찬하(3학년)가 각자 별도 Firebase DB를 사용하므로
// 모든 기기에서 별도 설정 없이 곧바로 실시간 숙제 체크와 학습 진행률이 공유됩니다.
export const DEFAULT_FIREBASE_DB_URLS = {
  yuha: "https://yuha-43590-default-rtdb.firebaseio.com",
  chana: "https://chana-7ebf2-default-rtdb.firebaseio.com"
};

export const DEFAULT_FIREBASE_DB_URL = DEFAULT_FIREBASE_DB_URLS.yuha;
