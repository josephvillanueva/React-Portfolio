import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Absolute base, because pages such as /products/bayad load assets from the root.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
});
