import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR || scriptDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");

const source = join(botDir, "BOUNTY.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!parsed || !Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must list at least one bounty");
}
for (const entry of parsed.bounties) {
  if (typeof entry !== "string" || !entry.startsWith("https://make.fun/bounty/")) {
    throw new Error(`invalid bounty entry: ${String(entry)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "BOUNTY.json");
copyFileSync(source, target);
chmodSync(target, 0o644);
console.log(`Get entry names ${parsed.bounties.length} bounty: ${parsed.bounties.join(", ")}`);
