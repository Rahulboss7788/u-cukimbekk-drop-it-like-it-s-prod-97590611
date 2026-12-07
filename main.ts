// Drop It Like It's Prod — entry for the "Drop It Like It's Prod" bounty.
// The whole point: one line, exactly as the bounty asks, written to a file.

// The incident report, word for word. Don't touch the wording — the
// checker compares this line exactly, so any edit breaks the entry.
const incidentLine =
  "I dropped the production database: 11,847,203 rows gone, zero backups, and Dave from on-call is already typing 'I told you so' in the incident channel.";

// A bounty entry has to be a single line of a sensible length, so refuse
// to write anything that isn't. Both rules live in one guard so the
// caller only has a single validation step to remember.
function validateEntryLine(line: string): void {
  const tooLong = line.length < 1 || line.length > 280;
  const multiLine = line.includes("\n") || line.includes("\r");
  if (tooLong) {
    throw new Error(`entry line must be 1-280 chars, got ${line.length}`);
  }
  if (multiLine) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validateEntryLine(incidentLine);
  const fs = require("fs");
  fs.mkdirSync("/output", { recursive: true });
  // No trailing newline: the file is the line and nothing else.
  fs.writeFileSync("/output/entry.txt", incidentLine, "utf8");
}

main();
