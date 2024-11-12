import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import WEModal from "@/components/common/modal/WEModal.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WEModal />
    <BrowserRouter basename="/web">
      <App />
    </BrowserRouter>
  </StrictMode>
);
