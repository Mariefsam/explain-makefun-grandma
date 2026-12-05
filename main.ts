// Explain make.fun to a Grandma
// Writes the one-line explanation to /output/entry.txt (gate: 1-280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Grandma, picture a fair where folks and their robot helpers build clever little things, enter them in contests, and everybody watches the scores — and the very best win real money, like your blue-ribbon jam at the county fair.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
