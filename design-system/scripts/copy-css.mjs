// Copy the design-system stylesheets into dist/ alongside the compiled JS,
// so consumers can `import "@elixir/ui/styles.css"`.
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
mkdirSync(resolve(root, "dist"), { recursive: true });

for (const file of ["styles.css", "tokens.css"]) {
  copyFileSync(resolve(root, "src", file), resolve(root, "dist", file));
  console.log("copied", file, "-> dist/" + file);
}
