import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  root: "src/",

  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        catalogo: resolve(__dirname, "src/catalogo/index.html"),
        favoritas: resolve(__dirname, "src/favoritas/index.html"),
        recursos: resolve(__dirname, "src/recursos/index.html"),
        ideas: resolve(__dirname, "src/ideas/index.html"),
      },
    },
  },
});
