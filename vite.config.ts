import { defineConfig } from "vite";
import type { Plugin } from "vite";
import express from "express";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { metaImagesPlugin } from "./vite-plugin-meta-images";
import contactHandler from "./api/contact";

if (process.env.NODE_ENV !== "production") {
  const localEnv = loadEnv(
    "development",
    path.resolve(import.meta.dirname, "client"),
    "VITE_"
  );
  for (const [key, value] of Object.entries(localEnv)) {
    if (!process.env[key]) process.env[key] = value;
  }
}

function localContactApiPlugin(): Plugin {
  return {
    name: "local-contact-api",
    configureServer(server) {
      const parseJson = express.json({ limit: "8kb" });
      server.middlewares.use("/api/contact", (request, response, next) => {
        parseJson(
          request as Parameters<typeof parseJson>[0],
          response as Parameters<typeof parseJson>[1],
          (error) => {
            if (error) return next(error);
            const responseAdapter = {
              status(code: number) {
                response.statusCode = code;
                return responseAdapter;
              },
              json(body: unknown) {
                response.setHeader("Content-Type", "application/json");
                response.end(JSON.stringify(body));
              },
              setHeader(name: string, value: string | string[]) {
                response.setHeader(name, value);
              },
            };

            void contactHandler(
              request as Parameters<typeof contactHandler>[0],
              responseAdapter as Parameters<typeof contactHandler>[1]
            ).catch(next);
          }
        );
      });
    },
  };
}

function offlinePrecachePlugin(): Plugin {
  return {
    name: "offline-app-worker",
    apply: "build",
    generateBundle(_options, bundle) {
      const builtAssets = Object.keys(bundle)
        .filter(
          (fileName) =>
            fileName === "index.html" || /\.(js|css)$/.test(fileName)
        )
        .map((fileName) => `/${fileName}`);
      const precacheUrls = [
        "/",
        ...builtAssets,
        "/manifest.webmanifest",
        "/pwa-icon-192.png",
        "/pwa-icon-512.png",
      ];
      const buildId = builtAssets
        .map((fileName) => fileName.split("/").pop())
        .join("-");

      this.emitFile({
        type: "asset",
        fileName: "sw.js",
        source: `const CACHE_NAME = ${JSON.stringify(`jambo-agri-${buildId}`)};
const PRECACHE_URLS = ${JSON.stringify(precacheUrls)};

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(PRECACHE_URLS);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              cacheName.startsWith("jambo-agri-") &&
              cacheName !== CACHE_NAME
          )
          .map((cacheName) => caches.delete(cacheName))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/")
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
            return response;
          }
          if (response.status === 404) {
            return (
              (await caches.match(request)) ||
              (await caches.match("/")) ||
              response
            );
          }
          return response;
        } catch {
          return (
            (await caches.match(request)) ||
            (await caches.match("/")) ||
            Response.error()
          );
        }
      })()
    );
    return;
  }

  if (/\\.(js|css|webmanifest)$/.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;

        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      })()
    );
  }
});`,
      });
    },
  };
}

export default defineConfig({
  plugins: [
    localContactApiPlugin(),
    react(),
    runtimeErrorOverlay(),
    tailwindcss(),
    metaImagesPlugin(),
    offlinePrecachePlugin(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  css: {
    postcss: {
      plugins: [],
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
  outDir: process.env.VERCEL
    ? path.resolve(import.meta.dirname, "public")
    : path.resolve(import.meta.dirname, "dist/public"),
  emptyOutDir: true,
},
  server: {
    host: "127.0.0.1",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
