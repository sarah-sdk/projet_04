/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import istanbul from "vite-plugin-istanbul";

export default defineConfig(({ mode }) => {
  const apiTarget =
    mode === "test" ? "http://127.0.0.1:8081" : "http://127.0.0.1:8080";
  return {
    plugins: [
      react(),
      tailwindcss(),
      istanbul({
        include: ["src/**/*"],
        exclude: [
          "node_modules",
          "src/**/*.test.ts",
          "src/**/*.test.tsx",
          "src/**/*.spec.ts",
          "src/**/*.spec.tsx",
          "src/**/__tests__/**",
        ],
        extension: [".js", ".ts", ".tsx"],
        requireEnv: true,
      }),
    ],
    server: {
      port: 3000,
      proxy: {
        "/api": {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./src/setupTest.ts",
      coverage: {
        include: ["src/**/*.{ts,tsx}"],
        exclude: [
          "src/**/*.test.{ts,tsx}",
          "src/**/*.spec.{ts,tsx}",
          "src/**/*.d.ts",
        ],
        thresholds: {
          statements: 80,
          branches: 80,
          functions: 80,
          lines: 80,
        },
      },
    },
  };
});
