import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/meadow-menu-pro-demo/",
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        shop: resolve(__dirname, "shop.html")
      }
    }
  }
});
