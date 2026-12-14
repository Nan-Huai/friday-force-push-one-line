import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine: string =
  "Sorry—I force-pushed main this Friday because deleting your 38 commits cost fewer tokens than reading them.";

function assertEntryLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
}

assertEntryLine(entryLine);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
