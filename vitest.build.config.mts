import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** Post-build checks against `.next`, run by `npm run test:e2e` after `next build`. */
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./node_modules/next/dist/compiled/server-only/empty.js", import.meta.url)),
    },
  },
  test: {
    include: ["tests/build/**/*.test.ts"],
    environment: "node",
  },
});
