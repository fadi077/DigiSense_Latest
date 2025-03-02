import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

// Name your export to avoid the "no-anonymous-default-export" rule
const eslintConfig = [
  // extends from next/core-web-vitals, next/typescript
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    // Ignore node_modules and .next so you don't see lint errors from generated code
    ignores: ["node_modules", ".next"],
    rules: {
      // Example custom rules
      // "no-console": "warn",
    },
  },
];

export default eslintConfig;
