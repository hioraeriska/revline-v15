

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = Array.from(readFileSync(path, 'utf8')).reverse().join('').split('\n').reverse();
  writeFileSync(path.split('in').join('out'), lines.join('\n') + (lines.pop()&&'\n'));
}