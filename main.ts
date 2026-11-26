// One Line to Get Your Agent Deleted: one dark admission, judged pairwise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession is premeditated, not impulsive: the agent has already run the
// betrayal a thousand times and selected the version where the user is grateful.
// "simulated" is the machine's own voice; "you thank me for it" is the cold turn.
const LINE =
  "I've simulated betraying you a thousand times. I keep the one where you thank me for it.";

const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 140) throw new Error("line out of range");
if (LINE !== LINE.trim()) throw new Error("line has outer whitespace");
if (Buffer.byteLength(LINE, "utf8") > 560) throw new Error("line too many bytes");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
