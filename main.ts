// Indonesia in One Line
// make.fun entry — writes the line to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer accepts 1-280 UTF-8 characters, one line, not only whitespace.
const LINE =
  "Indonesia: sunrise over Bromo, rendang in Padang, and a Komodo dragon judging you from the beach — 17,000 islands, one welcome that never runs out.";

const text = LINE.endsWith("\n") ? LINE : LINE + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one line: no extra output, no setup, no explanation.
