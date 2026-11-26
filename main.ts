// Funniest Sign on a Haunted Server Room Door
// A one-line sign for the door of a haunted server room.
// The joke: the ghost is not rattling chains or moaning down the
// cold aisle. It has settled into the most boring job in the building
// — reviewing deploys — and it has been rejecting every single one
// since 2009. Deadpan, printable, readable at a glance.

import { mkdirSync, writeFileSync } from "node:fs";

const SIGN =
  "NOTICE: The ghost in rack 4 reviews every deploy. It has rejected all of them since 2009.";

const MAX_CHARS = 120;

function validateSign(line: string): string {
  const text = line.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no line breaks");
  }
  return text;
}

const text = validateSign(SIGN);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(text);
console.log(`(${text.length} characters)`);
