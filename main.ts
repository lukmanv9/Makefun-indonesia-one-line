// Indonesia in One Line: writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 158 chars, within the 1-280 cap).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Come for the sunrise over Bromo, stay for the rendang that ruins every other meal you'll ever eat — Indonesia doesn't ask you to visit, it dares you to leave.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
