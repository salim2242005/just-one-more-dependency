import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I swear it's the last one: a 9-line helper to check if a number is even — its 214 transitive dependencies have already moved in and changed the locks.";

// One line, under the 200-character gate; the joke is the transitive family.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
