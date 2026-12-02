// Build the local preview using a consumer's installed package.
import { createRequire } from "node:module";
import { readFileSync, mkdirSync, cpSync, copyFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const source = fileURLToPath(new URL("../preview/", import.meta.url));
const consumer = resolve(process.argv[2] || ".");
const destination = resolve(process.argv[3] || "../react-preview");
const fromConsumer = createRequire(join(consumer, "package.json"));
const dist = dirname(fromConsumer.resolve("@mavam/design-system/styles.css"));
const examples = resolve(dist, "../examples");
const catalog = JSON.parse(readFileSync(join(examples, "catalog.json"), "utf8"));
const sources = Object.fromEntries(Object.keys(catalog).map(id =>
  [id, readFileSync(join(examples, id + ".tsx"), "utf8")]
));
mkdirSync(destination, { recursive: true });
await build({
  stdin: {
    contents: readFileSync(join(source, "main.tsx"), "utf8").replace(
      'import catalog from "../examples/catalog.json";',
      'const catalog = ' + JSON.stringify(catalog) + ';'
    ),
    loader: "tsx", resolveDir: consumer, sourcefile: "main.tsx"
  },
  jsx: "automatic", bundle: true, minify: true,
  define: { "process.env.NODE_ENV": '"production"', sources: JSON.stringify(sources) },
  outfile: join(destination, "preview.js")
});
cpSync(join(dist, "assets"), join(destination, "assets"), { recursive: true });
copyFileSync(join(dist, "styles.css"), join(destination, "styles.css"));
copyFileSync(join(source, "index.html"), join(destination, "index.html"));
copyFileSync(join(source, "catalog.css"), join(destination, "catalog.css"));
