// Checks every published version of the founding texts, or one: `bun run text:verify [text] [id]`.
//
// For each version it downloads the French file and its proof from the site, then checks that the
// file's SHA-256 is the one in the registry, that the proof timestamps that same SHA-256, and that the
// Bitcoin block the proof names holds it, reading the block from a public explorer.
// `--local` checks the files of this repository instead of the site.

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fail, isTextSlug, sha256Hex, textSlugs, textVersions, textsDir, type TextSlug } from "./common.ts";
import { site } from "../../apps/www/src/data/site.ts";

const args = process.argv.slice(2);
const local = args.includes("--local");
const [text, id] = args.filter((arg) => arg !== "--local");
if (text !== undefined && !isTextSlug(text)) fail(`Usage: bun run text:verify [${textSlugs.join("|")}] [version] [--local]`);

const targets = (text ? [text] : textSlugs).flatMap((slug: TextSlug) =>
  textVersions[slug].filter((version) => !id || version.id === id).map((version) => ({ text: slug, ...version })),
);
if (targets.length === 0) fail(`No version ${id} of ${text}.`);

async function bytesOf(path: string): Promise<Uint8Array> {
  if (local) return readFileSync(join(textsDir, path.replace(/^\/texts\//, "")));
  const response = await fetch(`${site.url}${path}?nocache=${Date.now()}`);
  if (!response.ok) fail(`${site.url}${path}: ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

const work = mkdtempSync(join(tmpdir(), "wic-verify-"));
let failures = 0;
try {
  for (const target of targets) {
    const label = `${target.text} ${target.id}`;
    const path = `/texts/${target.text}/${target.id}.fr.md`;
    const file = await bytesOf(path);
    const proof = await bytesOf(`${path}.ots`);
    const digest = sha256Hex(file);
    if (digest !== target.sha256) {
      failures++;
      console.log(`${label}: FAILED, the file's SHA-256 is ${digest}, the registry says ${target.sha256}.`);
      continue;
    }
    const proofPath = join(work, `${target.text}-${target.id}.ots`);
    writeFileSync(proofPath, proof);
    const check = Bun.spawnSync(
      ["uvx", "--from", "opentimestamps-client", "python", "-I", join(import.meta.dir, "ots-block.py"), proofPath],
      { stdout: "pipe", stderr: "pipe" },
    );
    const result = check.stdout.toString().trim();
    const [proofDigest, status, height, time] = result.split(" ");
    if (check.exitCode !== 0 || proofDigest !== digest) {
      failures++;
      console.log(`${label}: FAILED, ${proofDigest === digest ? check.stderr.toString().trim() : "the proof timestamps another file"}.`);
    } else if (status === "pending") {
      console.log(`${label}: SHA-256 matches; the proof is waiting for Bitcoin (run "bun run text:upgrade").`);
    } else if (status === "ok") {
      console.log(`${label}: SHA-256 matches; Bitcoin block ${height} holds it since ${new Date(Number(time) * 1000).toISOString()}.`);
    } else {
      failures++;
      console.log(`${label}: FAILED, Bitcoin block ${height} does not hold what the proof says.`);
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
console.log(local ? "Checked the files of this repository." : `Checked the files published on ${site.url}.`);
process.exit(failures === 0 ? 0 : 1);
