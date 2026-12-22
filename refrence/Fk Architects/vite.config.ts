import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// Ensure video assets are served with proper caching headers and HTTP byte-range support
function videoCachePlugin(): Plugin {
  return {
    name: "video-cache-headers",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.includes(".mp4")) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          res.setHeader("Accept-Ranges", "bytes");
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.includes(".mp4")) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          res.setHeader("Accept-Ranges", "bytes");
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    TanStackRouterVite({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    videoCachePlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    headers: {
      "Accept-Ranges": "bytes",
    },
  },
  preview: {
    headers: {
      "Accept-Ranges": "bytes",
    },
  },
  build: {
    outDir: "dist",
  },
});
