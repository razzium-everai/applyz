import { defineConfig } from "vite";

const repoBase = process.env.PUBLIC_BASE_PATH ?? "/";

export default defineConfig({
  base: repoBase,
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/**/*.test.ts"],
  },
});
