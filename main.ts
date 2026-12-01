// Star Catcher entry for the make.fun bounty "The agent builds a game from one prompt"
// (Node 22, standard library only, no network): it copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. That is all the
// program has to do. The entry is the post itself: a short video on X shows an AI
// coding agent building the tiny browser game in game.html from one prompt, ending
// with make.fun's referral end card and the referral code, and POST.json names the
// post. Nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

try {
  const post = readFileSync(source, 'utf8');
  const parsed = JSON.parse(post) as { url?: unknown };
  if (typeof parsed.url !== 'string' || parsed.url.length === 0) {
    throw new Error('POST.json holds no url string');
  }
  writeFileSync(target, post);
  console.log(`POST.json copied to ${target} (post: ${parsed.url})`);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
