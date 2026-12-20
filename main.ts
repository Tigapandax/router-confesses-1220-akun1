// thinking: One sentence, first thing the router says when it finally confesses.
// thinking: Give it a specific, long-held grudge: hidden behind a fish tank, mocked by its network name.
// thinking: Deadpan delivery, well under the 280 limit, no setup needed.
// thinking_revised: 'still expect loyalty' turns a technical failure into a years-old personal betrayal.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I cut out at the climax because you hid me behind the fish tank, renamed me 'FBI Surveillance Van,' and still expect loyalty.";
const limit = 280;

if (entry.length > limit) throw new Error(`entry too long: ${entry.length}/${limit}`);
if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
console.log(`chars: ${entry.length}/${limit}`);
