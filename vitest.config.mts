import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  test: {
    environment: "jsdom",
    include: ["**/*.spec.ts", "**/*.spec.tsx"],
    setupFiles: ["./test/setup.tsx"],
    coverage: {
      provider: "v8",
      include: [
        "lib/money.ts",
        "components/shared/typography.tsx",
        "components/products/product-status-badge.tsx",
        "components/products/product-form.tsx",
        "components/shared/buy-button.tsx",
        "components/products/file-uploader.tsx",
      ],
      // Baseline from the scoped V8 report: lines 85.45%, functions 60.60%,
      // branches 64.63%, statements 82.35%. Keep a modest regression margin.
      thresholds: { lines: 80, functions: 55, branches: 60, statements: 78 },
    },
  },
});
