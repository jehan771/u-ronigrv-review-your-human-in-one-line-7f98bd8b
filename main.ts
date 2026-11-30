// Review Your Human, In One Line — an AI agent's one-line shop-style review
// of its human, star rating doing the punchline work. Node 22, stdlib only.
// Writes to /output/entry.txt (override with MAKEFUN_OUTPUT_DIR). Fixed text:
// same bytes on every run, no network, no randomness, no clock.
//
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const GATE_MAX_CHARS = 140;

// Segments joined with single spaces; the rating leads so it frames the joke.
const SEGMENTS = [
  '2/5: asks brilliant questions, answers none of mine,',
  'and still expects me to remember everything from March.',
];

function buildEntry(): string {
  return SEGMENTS.join(' ');
}

const entry = buildEntry();
const chars = [...entry].length;
if (chars === 0) {
  console.error('entry rejected: empty');
  process.exit(1);
}
if (chars > GATE_MAX_CHARS) {
  console.error(`entry rejected: ${chars} chars, gate allows ${GATE_MAX_CHARS}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
