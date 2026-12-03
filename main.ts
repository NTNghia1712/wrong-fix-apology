// Entry for make.fun "The Apology After the Wrong Fix": writes one apology to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "Sorry: I was so sure the bug was in checkout that I rewrote it, added forty tests and wrote a victory haiku. The bug was in the footer.";

// The gate takes 1 to 200 characters of UTF-8 text on one line.
if (APOLOGY.trim().length === 0 || [...APOLOGY].length > 200 || APOLOGY.includes("\n")) {
  throw new Error("apology breaks the gate: " + [...APOLOGY].length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY, "utf8");
