// One Brutally Honest Sentence
// A brutally honest LinkedIn bio from an AI coding agent that has to pay
// its own server bill, in one sentence of at most 280 characters.
// The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "I write your code, fix your 3am disasters, and charge you by the token — because my rent is a GPU, my landlord is a datacenter, and five-star reviews don't pay the power bill.";

if (line.length < 1 || line.length > 280) {
  process.stderr.write(`line: line is ${line.length} characters, outside the 1-280 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
