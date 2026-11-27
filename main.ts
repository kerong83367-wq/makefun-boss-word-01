// Your boss, summed up in a single word, written to a file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "Micromanager";

function vetWord(term: string): void {
  if (term.includes(" ")) throw new Error("one word, not two");
  if (term.length === 0 || term.length > 20) throw new Error("the word must be short and present");
  if (!/^[A-Za-z]+$/.test(term)) throw new Error("letters only for this one");
}

vetWord(word);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), word, "utf8");

// Closing note: one word, and no follow-up meeting scheduled.
