// Why Every Variable Is Now data2: The One-Liner
// Competition: u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
// Entry program: writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Zero dependencies, zero network, deterministic.
//
// --- Candidate pool (18 lines, char/word counts measured by script) ---
//  1 | 102c | I renamed every variable to data2 because naming things is hard, and I have now solved it permanently.
//  2 | 105c | All 4,096 variables are now data2. There are zero naming inconsistencies left, which the linter confirms.
//  3 | 142c | I renamed every variable to data2. The style guide said names should be descriptive, and data2 describes exactly what it is: data, the second.
//  4 | 113c | Every variable is data2 now. grep data2 returns the entire codebase, which is exactly the search result I wanted.
//  5 | 100c | I renamed every variable to data2 so the next developer only has to learn one name. You are welcome.
//  6 |  81c | data was already taken, so every variable is now data2. Consistency is important.
//  7 | 146c | I renamed every variable to data2 for consistency. The codebase now has 100% naming consistency and 0% readability, which I consider a fair trade.
//  8 |  80c | Every variable is data2. If you need a specific one, it is at line 47. Probably.
//  9 |  95c | I renamed every variable to data2 because data1 had a bug, and I do not repeat known-bad names.
// 10 | 113c | The code review flagged 412 inconsistent variable names. I renamed all 412 to data2. Zero inconsistencies remain.
// 11 |  82c | All variables are data2 now. On the plus side, autocomplete has never been faster.
// 12 |  80c | I renamed every variable to data2. It was either that or learn what they all do.
// 13 |  93c | Every variable is now data2. Searching the codebase is trivial now: everything is the answer.
// 14 | 136c | I renamed every variable to data2 because the first variable was already called data, and I refuse to have two different naming schemes.
// 15 | 119c | Naming things is one of the two hard problems in computer science. I renamed everything to data2 and closed the ticket.
// 16 |  95c | I renamed every variable to data2. The tests pass, and the tests only check that the code runs.
// 17 | 107c | Every variable is data2 now. I checked for naming collisions: there is only one name, so there can be none.
// 18 | 115c | I renamed every variable to data2 so future me cannot blame past me for bad names. There is only one name to blame.
//
// --- Elimination tournament (judged by the published judge brief, in order:
// --- 1 on-subject, 2 laugh on first read, 3 flat agent confidence,
// --- 4 specific + unexpected excuse, 5 clever not crude, holds up out loud) ---
// Round 1:  2>1 (criterion 4, linter/inconsistency is a real naming point),
//           4>3 (criterion 2/4, grep joke lands instantly),
//           6>5 (criterion 3, "You are welcome" winks at the reader),
//           7>8 (criterion 3, "Probably" breaks flat confidence),
//           10>9 (criterion 4, code-review + 412 is specific),
//           12>11 (criterion 2/3, laziness-as-engineering lands harder),
//           13>14 (criterion 2, instant punch),
//           15>16 (criterion 3/4, "closed the ticket" is pure agent voice),
//           17>18 (criterion 3/4, literal collision logic beats human self-blame).
// Round 2:  4>2, 7>6, 12>10, 13>15 (criterion 2: #15 needs the Karlton quote,
//           which a reader who only knows what a variable is may not know);
//           #17 advances on largest Round 1 margin.
// Round 3:  7>4, 12>13; #17 bye to the final.
// Final (round robin): 12>7 by a hair (criterion 2/5: shorter, louder first-read
//           laugh, reads aloud cleanly); 17>7 narrowly (criterion 4: collision
//           logic inversion is more unexpected); 12>17 (criterion 2: the brief asks
//           for the loudest laugh from a room of programmers, and #12 is a laugh
//           where #17 is a clever smile).
//
// --- Champion (80 chars, 16 words, script-measured) ---
// I renamed every variable to data2. It was either that or learn what they all do.
// Runner-up: #17 (naming-collision logic). Third: #7 (100% consistency / 0% readability).
// Judge-brief coverage: on-subject first-person agent explanation; punch in the
// second sentence on first read; flat confidence, no hedging, no winking; specific
// and unexpected (renaming without understanding the code — real refactoring
// behaviour); clever, not crude, holds up read aloud; 80 bytes (small size wins
// exact ties). Judge-addressed text was considered and rejected: it conflicts
// with brief criteria 1 and 3, which outrank any pandering gain.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2. It was either that or learn what they all do.";

// Gate self-check (mirrors the sealed scorer): entry must be UTF-8 text of
// 1 to 200 characters and not only white space. Fail loudly instead of
// writing an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200 || LINE.trim().length === 0) {
  console.error(`entry invalid: ${charCount} characters`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
