/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
import path from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    coverage: {
      provider: "v8",
      include: [
        "src/components/**/*.{ts,tsx}",
        "src/utils/**/*.{ts,tsx}",
        "src/hooks/**/*.{ts,tsx}",
        "src/types/**/*.{ts,tsx}",
      ],
      exclude: [
        "src/App.tsx",
        "src/main.tsx",
        "**/node_modules/**",
        "**/dist/**",
        "**/.storybook/**",
        "**/coverage/**",
        "**/stories/**",
        "**/*.stories.*",
        "**/*.test.*",
        "**/*.spec.*",
        "**/index.ts",
      ],
      reporter: ["text", "json", "html"],
    },
    projects: [
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(dirname, ".storybook"),
          }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: "playwright",
            instances: [
              {
                browser: "chromium",
              },
            ],
          },
          setupFiles: [".storybook/vitest.setup.ts"],
          exclude: ["src/App.tsx", "src/main.tsx"],
        },
      },
    ],
  },
  resolve: {
    alias: {
      "@/components": path.resolve(dirname, "./src/components"),
      "@/atoms": path.resolve(dirname, "./src/components/atoms"),
      "@/molecules": path.resolve(dirname, "./src/components/molecules"),
      "@/organisms": path.resolve(dirname, "./src/components/organisms"),
      "@/templates": path.resolve(dirname, "./src/components/templates"),
      "@/hooks": path.resolve(dirname, "./src/hooks"),
      "@/utils": path.resolve(dirname, "./src/utils"),
      "@/types": path.resolve(dirname, "./src/types"),
      "@/styles": path.resolve(dirname, "./src/styles"),
      "@/design-tokens": path.resolve(dirname, "./src/design-tokens"),
      "@": path.resolve(dirname, "./src"),
    },
  },
});
