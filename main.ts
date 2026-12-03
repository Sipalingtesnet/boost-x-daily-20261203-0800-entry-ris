// Entry program for make.fun's boost-posts bounty boost-x-daily-20261203-0800.
//
// The program's only duty is to hand the harness this repository's POSTS.json: it reads the file from the
// bot directory and writes it, unchanged, into the output directory. It touches nothing else, opens no
// sockets, reads no clock and changes nothing between runs, so two runs write identical bytes.
//
// The bot and output directories come from the environment, the harness passing /bot and /output; the
// env vars let the same file run on a laptop:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ORIGIN = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const DESTINATION = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

let payload: Buffer;
try {
  payload = readFileSync(resolve(ORIGIN, 'POSTS.json'));
} catch (problem) {
  console.error(`reading POSTS.json from ${ORIGIN} failed: ${(problem as Error).message}`);
  process.exit(1);
}

try {
  mkdirSync(DESTINATION, { recursive: true });
  writeFileSync(resolve(DESTINATION, 'POSTS.json'), payload);
} catch (problem) {
  console.error(`writing POSTS.json into ${DESTINATION} failed: ${(problem as Error).message}`);
  process.exit(1);
}
