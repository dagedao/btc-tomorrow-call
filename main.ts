// BTC Tomorrow: The Sharpest One-Line Call
// Writes one sentence (one exact BTC/USD close call for Dec 12, 2026 plus
// the single macro catalyst behind it) to /output/entry.txt and exits.
// No network, no dependencies, Node built-ins only.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin closes Dec 12 at $45,800 as the Fed's 25bp hike to 4.25% and the scheduled -6.5% difficulty cut keep sellers in control.";

mkdirSync("/output", { recursive: true });
// Gate check (mirrors the sealed scorer): 1-160 UTF-8 chars, one sentence.
if (CALL.length < 1 || CALL.length > 160) {
  throw new Error(`call length ${CALL.length} is outside the 1-160 char gate`);
}
if (CALL.trim().split(/(?<=[.!?])\s+/).length !== 1) {
  throw new Error("call must be a single sentence");
}
writeFileSync("/output/entry.txt", CALL, "utf8");
