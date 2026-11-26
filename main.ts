import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word, First Thought: the first word that comes to mind.
// "borborygmus" — the low rumbling growl of a hungry stomach:
// surprising, vivid, and funny to say out loud.
const word = "borborygmus";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
console.log(word);
console.log(`chars: ${[...word].length}`);
