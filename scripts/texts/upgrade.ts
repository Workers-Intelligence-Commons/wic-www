// Completes the OpenTimestamps proofs of the founding texts once Bitcoin has confirmed them:
// `bun run text:upgrade`. A proof that Bitcoin has not confirmed yet stays as it is.

import { readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { ots, textSlugs, textsDir } from "./common.ts";

let pending = 0;
for (const text of textSlugs) {
  for (const name of readdirSync(join(textsDir, text)).filter((file) => file.endsWith(".ots")).sort()) {
    const proof = `${text}/${name}`;
    const info = ots(["info", proof]);
    if (info.output.includes("BitcoinBlockHeaderAttestation")) continue;
    const upgrade = ots(["upgrade", proof]);
    rmSync(join(textsDir, `${proof}.bak`), { force: true });
    if (upgrade.ok) {
      console.log(`${proof}: completed.`);
    } else {
      pending++;
      console.log(`${proof}: Bitcoin has not confirmed it yet.`);
    }
  }
}
console.log(
  pending === 0
    ? 'Every proof is complete. If one changed, run "bun run ready", commit and deploy.'
    : `${pending} proof(s) still waiting; run this again later.`,
);
