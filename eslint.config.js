import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Literal[value=/\\b(?:bg|text|border|ring|fill|stroke|shadow)-\\[(?:#|rgb|rgba|hsl|oklch)/]",
          message:
            "Запрещены произвольные цвета Tailwind. Используйте семантические токены mit3 (surface-*, text-*, accent-*, status-*).",
        },
        {
          selector: "Literal[value=/\\bz-\\[\\d+\\]/]",
          message:
            "Запрещен произвольный z-index. Используйте токены шкалы (--z-sticky, --z-navigation, --z-floating, --z-sheet-content, --z-popover, --z-command, --z-toast).",
        },
        {
          selector: "CallExpression[callee.name='useMediaQuery']",
          message:
            "Запрещен useMediaQuery для каркасной разметки (риск Hydration Mismatch). Используйте CSS-брейкпоинты Tailwind.",
        },
      ],
    },
  },
];

export default eslintConfig;
