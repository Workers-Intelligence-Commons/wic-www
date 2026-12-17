// What the founding-text commands share: where the files live, and how to run OpenTimestamps.

import { join } from "node:path";
import { textSlugs, textVersions, type TextSlug } from "../../apps/www/src/data/texts.ts";

export const root = join(import.meta.dir, "../..");
export const textsDir = join(root, "apps/www/public/texts");
export const registryPath = join(root, "apps/www/src/data/texts.ts");
export { textSlugs, textVersions, type TextSlug };

export function isTextSlug(value: string | undefined): value is TextSlug {
  return (textSlugs as readonly string[]).includes(value ?? "");
}

export function frenchFile(text: TextSlug, id: string): string {
  return join(textsDir, text, `${id}.fr.md`);
}

export function sha256Hex(bytes: Uint8Array): string {
  return new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
}

/** Runs the OpenTimestamps client through uvx, which fetches it on first use. */
export function ots(args: string[], cwd = textsDir) {
  const run = Bun.spawnSync(["uvx", "--from", "opentimestamps-client", "ots", ...args], {
    cwd,
    stdout: "pipe",
    stderr: "pipe",
  });
  return { ok: run.exitCode === 0, output: `${run.stdout.toString()}${run.stderr.toString()}`.trim() };
}

export function fail(message: string): never {
  console.error(message);
  process.exit(1);
}
