// firebaseCloudMessaging.ts
import {
  getMessaging,
  getToken,
  deleteToken,
  Messaging,
} from "firebase/messaging";
import { initializeApp, FirebaseApp } from "firebase/app";

// Firebase 설정 및 초기화
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string,
  storageBucket: import.meta.env.VITE_APP_FIREBASE_STORAGE_BUCKET as string,
  messagingSenderId: import.meta.env
    .VITE_FIREBASE_MESSAGING_SENDER_ID as string,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string,
};

const app: FirebaseApp = initializeApp(firebaseConfig);
const messaging: Messaging = getMessaging(app);

// 알림 권한 요청 함수
export function requestPermission(): void {
  console.log("알림 권한 요청 중...");
  if (Notification) {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        console.log("알림 권한 허용됨");
      } else {
        console.log("알림 권한이 거부되었습니다.");
      }
    });
  }
}

// FCM 토큰 발급 함수
export async function getFcmToken(): Promise<string | undefined> {
  try {
    // 기존 토큰 삭제 (기존 토큰이 있다면)
    await deleteToken(messaging).catch((error) => {
      console.warn("기존 토큰 삭제 실패:", error);
    });

    // 새로운 토큰 발급
    const newToken = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY as string,
    });

    if (newToken) {
      console.log("새로운 FCM 토큰 발급 완료:", newToken);
      return newToken;
    } else {
      console.warn("새 토큰을 발급할 수 없습니다.");
    }
  } catch (error) {
    console.error("FCM 토큰 발급 실패:", error);
  }
}
