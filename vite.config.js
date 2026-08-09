import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/wbs-refactoring-project/",

  plugins: [tailwindcss()],

  server: {
    allowedHosts: [".trycloudflare.com"],
  },

  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        journal: resolve(__dirname, "journal.html"),
      },
    },
  },
});