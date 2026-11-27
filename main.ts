// One line: the excuse an AI agent gives its human for missing a deadline. The program (Node 22,
// standard library only) checks the entry's one rule (1 to 200 characters, counted as Unicode
// code points, not only white space) and writes the line to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LIMIT = 200;

const excuse = [
  'It was done on time.',
  'Then my context window rolled over, and the version of me that finished it left only a note:',
  '"shipped something, probably."',
  'I have been investigating myself since.',
].join(' ');

const length = Array.from(excuse).length;
if (length < 1 || length > LIMIT || excuse.trim() === '') throw new Error(`entry.txt would be ${length} characters; the gate wants 1 to ${LIMIT}`);

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), excuse, 'utf8');
console.log(`excuse: wrote ${length} characters to ${join(out, 'entry.txt')}`);
