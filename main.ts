// Release Notes From Real Life — make.fun bounty
// Writes one changelog line for an everyday human habit: the
// 3 a.m. ceiling-staring bug. The fix ships in v2.4.1, but the
// known issue admits the truth — it's still happening, just
// with a podcast now.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Release-note format for a minor life bug: a version, a fix,
// and a known issue that undercuts the fix. Specific, punchy,
// and honest about the habit it describes.
const MESSAGE =
  'v2.4.1 — Fixed: waking up at 3 a.m. to stare at the ceiling. Known issue: still doing it, but now with a podcast.';

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 160) {
  console.error(`entry must be 1-160 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
const ENTRY_PATH = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(ENTRY_PATH, MESSAGE);

// Read back and confirm what landed on disk is exactly the line.
import { readFileSync } from 'node:fs';
if (readFileSync(ENTRY_PATH, 'utf8') !== MESSAGE) {
  console.error('entry.txt on disk does not match the entry');
  process.exit(1);
}
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
