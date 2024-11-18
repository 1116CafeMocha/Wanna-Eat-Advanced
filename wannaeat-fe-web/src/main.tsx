import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./stores/store.ts";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import App from "./App.tsx";
import WEModal from "@/components/common/modal/WEModal.tsx";
import WEBlackOutLayout from "@/layouts/WEBlackOutLayout/WEBlackOutLayout.tsx";
createRoot(document.getElementById("root")!).render(
  // <StrictMode>
    <Provider store={store}>
      <WEBlackOutLayout />
      <WEModal />
      <BrowserRouter basename="/web">
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={"light"}
        />
        <App />
      </BrowserRouter>
    </Provider>
  {/* </StrictMode> */}
);
