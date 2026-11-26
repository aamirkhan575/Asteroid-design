import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __dirname = dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Intentional: pages use plain <a> links so each page load gets a fresh WebGL/scroll experience
      // (it is mounted once per document). See docs/ARCHITECTURE.md → "Navigation".
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  { ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts"] },
];

export default eslintConfig;
