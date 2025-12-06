import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/server": {
        target: "http://localhost/npoinfo-clone",
        changeOrigin: true,
        // keep path as-is so requests go to /npoinfo-clone/server/...
      },
    },
  },
});
