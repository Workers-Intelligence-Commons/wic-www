// Fails when a change edits or removes a published file of the founding texts. Records of meetings
// cite a version by its address and the SHA-256 of its French file, so every file under
// apps/www/public/texts/ that exists in the base commit must still exist, byte for byte. A timestamp
// proof (.ots) is the one exception: `ots upgrade` completes it, so it may change, but it must still
// attest the same SHA-256. New files are free; the test of apps/www checks them against
// src/data/texts.ts, which also means a listed fingerprint cannot change while its file stays.
//
// The base commit is FROZEN_BASE when set (the CI sets it to the commit before the push, or the base
// of the pull request), otherwise origin/main.
//
//   bun scripts/check-frozen-texts.ts

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const FOLDER = "apps/www/public/texts";

/** The OpenTimestamps file header, then the version byte 0x01 and the SHA-256 operation 0x08. */
const OTS_HEADER = Buffer.from("004f70656e54696d657374616d7073000050726f6f6600bf89e2e884e8929401" + "08", "hex");

function git(args: string[]): Buffer {
  const run = Bun.spawnSync(["git", ...args], { cwd: ROOT });
  if (run.exitCode !== 0) throw new Error(`git ${args.join(" ")}: ${run.stderr.toString().trim()}`);
  return run.stdout;
}

/** The SHA-256 a proof attests, in hexadecimal, or null when the file is not such a proof. */
function attested(proof: Buffer): string | null {
  if (proof.length < OTS_HEADER.length + 32 || !proof.subarray(0, OTS_HEADER.length).equals(OTS_HEADER)) return null;
  return proof.subarray(OTS_HEADER.length, OTS_HEADER.length + 32).toString("hex");
}

const base = process.env.FROZEN_BASE || "origin/main";
if (/^0+$/.test(base) || Bun.spawnSync(["git", "cat-file", "-e", `${base}^{commit}`], { cwd: ROOT }).exitCode !== 0) {
  console.log(`No base commit ${base} to compare with: nothing was published before it.`);
  process.exit(0);
}

const published = git(["ls-tree", "-r", "--name-only", base, "--", FOLDER]).toString().split("\n").filter(Boolean);
const problems: string[] = [];
for (const path of published) {
  const file = join(ROOT, path);
  if (!existsSync(file)) {
    problems.push(`${path} was published in ${base} and is now gone.`);
    continue;
  }
  const before = git(["show", `${base}:${path}`]);
  const now = readFileSync(file);
  if (before.equals(now)) continue;
  if (path.endsWith(".ots")) {
    const attestedBefore = attested(before);
    if (attestedBefore !== null && attested(now) === attestedBefore) continue;
    problems.push(`${path} no longer attests the SHA-256 it attested in ${base}.`);
    continue;
  }
  problems.push(`${path} was published in ${base} and has changed. Publish a new version instead.`);
}

for (const problem of problems) console.log(problem);
if (problems.length > 0) process.exit(1);
console.log(`${published.length} published files of the founding texts still hold what was published in ${base}.`);
