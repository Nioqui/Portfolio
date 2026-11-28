import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  // Relative base: the build works under any GitHub Pages path (/<repo>/) without hardcoding the repo name.
  base: "./",
  plugins: [react(), tailwindcss()],
});
