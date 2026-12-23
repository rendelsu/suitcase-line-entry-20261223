// One line from a suitcase after the trip: sat on to close over
// seven unworn outfits, then left unopened by the door all week
// until it stopped being luggage and became hallway furniture.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "You sat on me to zip in seven outfits you never wore, then left me unopened by the door all week: hallway furniture with a handle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
