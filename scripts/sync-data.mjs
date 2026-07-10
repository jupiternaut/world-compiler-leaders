import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "data/leaders.json");
const target = resolve(root, "docs/leaders.js");
const leaders = JSON.parse(await readFile(source, "utf8"));

await writeFile(
  target,
  `// Generated from data/leaders.json. Do not edit directly.\nwindow.LEADERS = ${JSON.stringify(leaders, null, 2)};\n`,
  "utf8",
);

console.log(`Synced ${leaders.length} profiles to docs/leaders.js`);
