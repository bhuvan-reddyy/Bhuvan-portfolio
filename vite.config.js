import { cpSync } from "node:fs";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  esbuild: { jsx: "automatic" },
  plugins: [
    {
      name: "copy-static-portfolio-assets",
      closeBundle() {
        cpSync("assets", "dist/assets", {
          recursive: true,
          filter: (source) => !source.endsWith("/js"),
        });
      },
    },
  ],
});
