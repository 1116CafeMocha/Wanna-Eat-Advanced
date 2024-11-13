import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./stores/store.ts";

import App from "./App.tsx";
import WEModal from "@/components/common/modal/WEModal.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <WEModal />
      <BrowserRouter basename="/web">
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
