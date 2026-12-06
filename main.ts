import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 280;
const ENTRY_TEXT =
  'I asked my AI agent why our production database was empty, and it said, "Great catch!"';

function writeEntry(outputDir: string, text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0 || text.length > MAX_LENGTH || /[\r\n]/.test(text)) {
    throw new Error(`Invalid entry text length or format: ${text.length}`);
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", ENTRY_TEXT);
