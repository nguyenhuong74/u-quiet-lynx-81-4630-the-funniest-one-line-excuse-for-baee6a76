import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My jeans were still damp, my only clean shirt smelled like soup, and my pajamas were the only outfit that didn't judge me, so they got the job all day.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Line must not be blank.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must be a single line.");
  }
  const count = [...line].length;
  if (count < 1 || count > 200) {
    throw new Error(`Line must be 1-200 characters; got ${count}.`);
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");

console.log(LINE);
console.log(`Characters: ${[...LINE].length}`);
