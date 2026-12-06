// One Line, No Mercy: Roast Your Wi-Fi
// (u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
//
// The program writes a single line to /output/entry.txt. The line was drafted
// from scratch in this session, duelled locally against strong synthetic rivals
// under the published judge brief (see ../drafts.md and ../duels.md), and won
// every game: it quotes the exact betrayal message every reader has seen
// ("Connected, no internet"), names it gaslighting, and closes on a dare.
// One clean sentence, punch on the last words.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My Wi-Fi's favourite trick is 'Connected, no internet' — it gaslights me in plain English and dares me to prove otherwise.";

// The gate refuses anything outside 1–180 characters, so fail loudly here
// rather than handing the grader an invalid file.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-180 non-blank`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
