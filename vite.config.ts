import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { data } from "./src/data/portfolioData.ts";
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-meta",
      transformIndexHtml() {
        return [
          { tag: "title", children: data.name + " | " + data.role },
          {
            tag: "meta",
            attrs: { name: "description", content: data.summary },
          },
        ];
      },
    },
  ],
});
