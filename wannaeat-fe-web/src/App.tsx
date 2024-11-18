import Router from "../src/routers/Router.tsx";
import Header from "./layouts/Header/Header.tsx";
import { createGlobalStyle } from "styled-components";
import theme from "@/styles/theme.ts";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import {
  requestPermission,
  onForegroundMessage,
} from "./utils/firebaseCloudMessaging.ts";
import { useEffect } from "react";
import useAlert from "./utils/alert.ts";
import { MessagePayload } from "firebase/messaging";
import { useLocation } from "react-router-dom";

export const GlobalStyle = createGlobalStyle`
@font-face {
      font-family: 'Freesentation-1Thin';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-1Thin.woff2') format('woff2');
      font-weight: 100;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-2ExtraLight';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-2ExtraLight.woff2') format('woff2');
      font-weight: 200;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-3Light';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-3Light.woff2') format('woff2');
      font-weight: 300;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-4Regular';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-4Regular.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-5Medium';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-5Medium.woff2') format('woff2');
      font-weight: 500;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-6SemiBold';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-6SemiBold.woff2') format('woff2');
      font-weight: 600;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-7Bold';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-7Bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-8ExtraBold';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-8ExtraBold.woff2') format('woff2');
      font-weight: 800;
      font-style: normal;
  }
  @font-face {
      font-family: 'Freesentation-9Black';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-9Black.woff2') format('woff2');
      font-weight: 900;
      font-style: normal;
  }
 
  * {
    font-family: 'Freesentation-4Regular';
    font-size: 17px;
     margin: 0;
  }

  .apexcharts-text {
  font-size: 14px !important;
  font-family: inherit !important;
}

  

  ::selection {
  background-color: ${theme.color.primary}; 
  color: white;
}

  width: 100%;
  height: 100%;
`;

const App = () => {
  const showAlert = useAlert();
  const location = useLocation();

  useEffect(() => {
    // 서비스 워커 등록
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register(`/web/firebase-messaging-sw.js`)
        .then((registration) => {
          console.log("Firebase Service Worker 등록 완료:", registration);
        })
        .catch((error) => {
          console.error("Firebase Service Worker 등록 실패:", error);
        });
    }

    // 알림 권한 요청
    requestPermission();

    // 포그라운드 메세지 처리 호출
    onForegroundMessage((payload: MessagePayload) => {
      console.log("fcm알림", payload);
      const title =
        payload.notification?.title || payload.data?.title || "알림";
      const body =
        payload.notification?.body || payload.data?.body || "내용 없음";

      // FCM 알림 내용을 모달로 표시
      showAlert(
        <>
          {title}
          <br />
          {body}
        </>
      );
    });
  }, [showAlert]);

  // 헤더 렌더링할 조건
  const shouldRenderHeader = () => {
    return !["/create-qr", "/qr-display"].includes(location.pathname);
  };

  return (
    <>
      <DndProvider backend={HTML5Backend}>
        <GlobalStyle />
        {shouldRenderHeader() && <Header />}
        <Router />
      </DndProvider>
    </>
  );
};

export default App;
