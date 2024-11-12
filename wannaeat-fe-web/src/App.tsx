import Router from "../src/routers/Router.tsx";
import Header from "./layouts/Header/Header.tsx";
import { createGlobalStyle } from "styled-components";
import theme from "@/styles/theme.ts";
import { Provider } from "react-redux";
import store from "./stores/store.ts";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { requestPermission } from "./utils/firebase-messaging-sw.ts";
import { useEffect } from "react";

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

  

  ::selection {
  background-color: ${theme.color.primary}; 
  color: white;
}

  width: 100%;
  height: 100%;
`;

const App = () => {
  useEffect(() => {
    // 알림 권한 요청
    requestPermission();

    // 서비스 워커 등록
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register(`${import.meta.env.BASE_URL}/firebase-messaging-sw.js`)
        .then((registration) => {
          console.log("Firebase Service Worker 등록 완료:", registration);
        })
        .catch((error) => {
          console.error("Firebase Service Worker 등록 실패:", error);
        });
    }
  }, []);

  return (
    <>
      <Provider store={store}>
        <DndProvider backend={HTML5Backend}>
          <GlobalStyle />
          <Header />
          <Router />
        </DndProvider>
      </Provider>
    </>
  );
};

export default App;
