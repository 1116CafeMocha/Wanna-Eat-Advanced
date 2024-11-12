importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js");
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging.js"
);

// Firebase 초기화
firebase.initializeApp({
  apiKey: "AIzaSyBlxWZiZYDHaTRHQye36aHBzrOuZpIelOA",
  authDomain: "wannaeat-a10b7.firebaseapp.com",
  projectId: "wannaeat-a10b7",
  storageBucket: "wannaeat-a10b7.appspot.com",
  messagingSenderId: "314474666494",
  appId: "1:314474666494:web:5138ce01214c8e6f7248af",
  measurementId: "G-LHQGGESC97",
});

const messaging = firebase.messaging();

// 모든 상태에서 푸시 알림을 수신하여 표시
self.addEventListener("push", function (e) {
  console.log(
    "================================================================="
  );
  console.dir(e);
  if (!e.data) return;

  const payload = e.data.json();
  const notificationTitle =
    payload.notification?.title || payload.data?.title || "제목 없음";
  const notificationOptions = {
    body: payload.notification?.body || payload.data?.body || "내용 없음",
    icon:
      payload.notification?.image ||
      payload.data?.icon ||
      `${self.location.origin}/assets/icons/header/logo.svg`,
    tag: payload.notification?.tag || payload.data?.tag || "default-tag",
  };

  // 푸시 알림 표시
  self.registration.showNotification(notificationTitle, notificationOptions);
});

// 알림 클릭 시 특정 URL 열기
self.addEventListener("notificationclick", function (event) {
  console.log("Notification clicked");
  const url = "/"; // 기본 URL 설정
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === url && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});
