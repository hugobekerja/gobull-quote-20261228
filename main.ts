// Entry for the make.fun bounty "Quote the GoBull.ai Waitlist Post, Win on Engagement"
// (u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe), Node 22, standard library only.
// The entry itself is a post on X: a picture about GoBull.ai's waitlist event (made with an
// image tool in the recorded build session), posted natively on X from the public account
// @galihgtgg as a quote of the sponsor's post, with the text the rules ask for (@GoBull_AI,
// one of the account's make.fun play codes, and a pointer to gobull.ai).
// This program only copies POST.json from the repository root to /output/POST.json, where the
// gate reads the post's address. Nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const raw = readFileSync(source, 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`POST.json is not valid JSON: ${(err as Error).message}`);
  }
  const url = (parsed as { url?: unknown } | null)?.url;
  if (typeof url !== 'string' || url.length === 0) {
    throw new Error('POST.json has no "url" string field');
  }
  let checked: URL;
  try {
    checked = new URL(url);
  } catch {
    throw new Error(`POST.json "url" is not a valid URL: ${url}`);
  }
  if (checked.protocol !== 'http:' && checked.protocol !== 'https:') {
    throw new Error(`POST.json "url" must use http or https: ${url}`);
  }
  copyFileSync(source, target);
  console.log(`Copied ${url} to ${target}`);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
