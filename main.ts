// Funniest Time Machine Warning Label
//
// The competition grades one text: a single-line warning label for a time
// machine, at most 120 characters. This program writes exactly that text, as
// UTF-8, with no trailing newline, so the artifact's bytes equal its
// characters and the fewer-bytes tie-break is not spent on punctuation.
//
// Why this line: the hazard is the duplicate self, but it is never named. The
// label borrows the flat, procedural register of a child-safety notice ("do
// not leave X alone with Y") and spends it on your own past self, so the turn
// arrives in the last three words: the danger is not a paradox, it is that the
// duplicate is twelve and unsupervised. Every word does work; there is no
// qualifier, no explanation, and no "time machine" named twice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "WARNING: Do not leave your past self alone with the machine. He is twelve.";

const MAX_CHARS = 120;

function main(): void {
  const text = LINE;

  // Gate mirror: 1..120 characters, UTF-8, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`label is ${text.length} characters, outside 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("label is only white space");
  }
  // ASCII in, so bytes and characters agree; assert it rather than assume.
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    throw new Error("label is not ASCII; bytes and characters differ");
  }
  // The label must stay on one line: a newline would split the notice.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("label is not a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, { encoding: "utf8" });
}

main();
