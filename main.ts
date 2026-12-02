import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const lines = [
  "MIDNIGHT EMBER TOAST: 1 thick slice white bread, 1 tbsp salted butter, 1 tbsp honey, 1/2 tsp cinnamon, a pinch of chilli flakes. One pan, 5 minutes.",
  "1 Melt butter in a small pan on medium heat till foamy and nutty, 1 min.",
  "2 Fry bread 2 min a side till deep golden, crisp at the edges.",
  "3 Last 30 seconds, drizzle in honey; tilt the pan so it bubbles into a sticky amber glaze.",
  "4 Plate it, dust with cinnamon, scatter chilli flakes.",
  "Eat warm in the dark kitchen: buttery crunch, molten honey, cinnamon warmth, then a slow chilli ember at the back of your throat. Sweet heat, made for 2 a.m.",
];
const entry = lines.join("\n");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
