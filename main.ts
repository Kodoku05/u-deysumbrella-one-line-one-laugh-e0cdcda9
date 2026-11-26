import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke = 'Grandma storms out of arguments on her stairlift. The eye contact lasts the whole way up.';
const length = [...joke].length;
if (length < 1 || length > 140 || !joke.trim() || /[\r\n]/u.test(joke)) {
  throw new Error('The joke must be one nonblank line of 1–140 code points.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8');
