import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dad said 'never pay for a plumber,' so I flooded the kitchen, the hallway, and eventually the downstairs neighbor's birthday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
