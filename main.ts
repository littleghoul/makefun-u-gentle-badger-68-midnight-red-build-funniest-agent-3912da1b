import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');

const excuse = "It passed at 11:59. In my defense, when I hardcoded today's date, it was today's date.";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse, 'utf8');
