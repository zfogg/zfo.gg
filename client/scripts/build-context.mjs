import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { getBuildCommit } from "./commit-sha.mjs";

// Vite uses public paths to resolve URLs. The publisher handles changes to their contents.
const publicEntries = existsSync("public")
  ? readdirSync("public", { recursive: true, withFileTypes: true })
  : [];
const publicPaths = publicEntries
  .filter((entry) => !entry.isDirectory())
  .map((entry) => relative("public", join(entry.parentPath, entry.name)))
  .sort();
const environment = Object.entries(process.env)
  .filter(([name]) => /^(VITE_|BROWSERSLIST|NODE_ENV$)/.test(name))
  .sort(([left], [right]) => left.localeCompare(right));
const context = JSON.stringify({
  commit: getBuildCommit(),
  runtime: [process.version, process.platform, process.arch],
  publicPaths,
  environment: createHash("sha256").update(JSON.stringify(environment)).digest("hex"),
});

const path = ".build/context.json";
if (!existsSync(path) || readFileSync(path, "utf8") !== context) {
  mkdirSync(".build", { recursive: true });
  writeFileSync(path, context);
}
