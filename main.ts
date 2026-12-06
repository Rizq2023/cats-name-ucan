import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const LINE =
  "I named my orange cat Ucan because 'kucing' means 'cat' in Indonesian and the 4 letters U-C-A-N hide inside kUCANg — and every cat on my street is scared of the cat hiding in the name.";

function main(): void {
  const text = LINE.trim();
  if (text.length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.length > 280) {
    throw new Error(`entry line is ${text.length} characters, over the 280 gate`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`Wrote ${text.length} characters to /output/entry.txt`);
}

main();
