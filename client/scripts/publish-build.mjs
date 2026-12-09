import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const bundle = ".build/bundle";
const destination = "dist";

function entries(directory) {
  return readdirSync(directory, { recursive: true, withFileTypes: true }).map((entry) => [
    relative(directory, join(entry.parentPath, entry.name)),
    entry,
  ]);
}

const files = new Map();
for (const directory of ["public", bundle]) {
  for (const [path, entry] of directory === "public" && !existsSync(directory)
    ? []
    : entries(directory)) {
    if (!entry.isDirectory()) files.set(path, join(directory, path));
  }
}
files.set("404.html", join(bundle, "index.html"));

const directories = new Set();
for (const path of files.keys()) {
  for (let parent = dirname(path); parent !== "."; parent = dirname(parent)) {
    directories.add(parent);
  }
}

const current = new Map(existsSync(destination) ? entries(destination) : []);
for (const [path, entry] of [...current].reverse()) {
  const keep = entry.isDirectory() ? directories.has(path) : entry.isFile() && files.has(path);
  if (!keep) {
    rmSync(join(destination, path), { recursive: entry.isDirectory() });
    current.delete(path);
    console.log(`Removed ${join(destination, path)}`);
  }
}

for (const [path, source] of files) {
  const output = join(destination, path);
  if (current.has(path) && readFileSync(source).equals(readFileSync(output))) continue;
  mkdirSync(dirname(output), { recursive: true });
  copyFileSync(source, output);
  console.log(`Updated ${output}`);
}
