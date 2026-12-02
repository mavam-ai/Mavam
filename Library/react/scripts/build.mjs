import { build } from "esbuild";
import { mkdir, cp } from "node:fs/promises";
import { execFileSync } from "node:child_process";
await mkdir("dist/examples", { recursive: true });
execFileSync(
  process.execPath,
  ["node_modules/typescript/bin/tsc", "-p", "tsconfig.json"],
  { stdio: "inherit" },
);
await build({
  entryPoints: {
    index: "src/index.ts",
    "examples/recipes": "examples/recipes.tsx",
  },
  outdir: "dist",
  format: "esm",
  bundle: true,
  packages: "external",
  external: ["@mavam/design-system"],
  jsx: "automatic",
  banner: { js: '"use client";' },
});
execFileSync(
  process.execPath,
  [
    "node_modules/@tailwindcss/cli/dist/index.mjs",
    "-i",
    "src/styles/index.css",
    "-o",
    "dist/styles.css",
    "--minify",
  ],
  { stdio: "inherit" },
);
await cp("src/assets", "dist/assets", { recursive: true });
