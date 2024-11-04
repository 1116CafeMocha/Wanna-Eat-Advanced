import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/web/", // 기본 경로를 /web/으로 설정
  plugins: [react()],
});
