// Publishes a new version of a founding text: `bun run text:publish <text> <french.md> <english.md>`.
//
// Each source file starts with its `# Title` line. The command names the version by today's date in
// Paris and its rank in that day, writes both files under public/texts with the version line as their
// third line, adds the version to the registry with the SHA-256 of the French file, and timestamps the
// French file with OpenTimestamps.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fail, frenchFile, isTextSlug, ots, registryPath, sha256Hex, textSlugs, textVersions, textsDir } from "./common.ts";

const [text, frenchSource, englishSource] = process.argv.slice(2);
if (!isTextSlug(text) || !frenchSource || !englishSource) {
  fail(`Usage: bun run text:publish <${textSlugs.join("|")}> <french.md> <english.md>`);
}

const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
const rank = textVersions[text].filter((version) => version.id.startsWith(`${today}-`)).length + 1;
const id = `${today}-${rank}`;

const [year, month, day] = today.split("-").map(Number) as [number, number, number];
const date = new Date(Date.UTC(year, month - 1, day));
const frenchMonthYear = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
const frenchDate = `${day === 1 ? "1er" : day} ${frenchMonthYear}`;
const englishDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(date);

const versionLines = {
  fr: `Version ${id}, du ${frenchDate}.`,
  en: `Version ${id}, of ${englishDate}. Translated from the French original, which is the text that counts.`,
};

/** The source text with the version line as its third line, replacing a version line already there. */
function withVersionLine(source: string, locale: "fr" | "en"): string {
  const content = readFileSync(source, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const lines = content.split("\n");
  if (!lines[0]?.startsWith("# ")) fail(`${source}: the first line must be the title, starting with "# ".`);
  let body = lines.slice(1);
  while (body[0]?.trim() === "") body = body.slice(1);
  if (body[0]?.startsWith("Version ")) body = body.slice(1);
  while (body[0]?.trim() === "") body = body.slice(1);
  if (body.length === 0) fail(`${source}: the text is empty after its title.`);
  const result = [lines[0], "", versionLines[locale], "", ...body].join("\n");
  return result.endsWith("\n") ? result : `${result}\n`;
}

const french = withVersionLine(frenchSource, "fr");
const english = withVersionLine(englishSource, "en");

const frenchTarget = frenchFile(text, id);
const englishTarget = join(textsDir, text, `${id}.en.md`);
if (existsSync(frenchTarget) || existsSync(englishTarget)) fail(`Version ${id} of ${text} already exists.`);

const sha256 = sha256Hex(new TextEncoder().encode(french));

const registry = readFileSync(registryPath, "utf8");
const listStart = registry.indexOf(`\n  ${text}: [\n`);
const listEnd = registry.indexOf("\n  ],", listStart);
if (listStart < 0 || listEnd < 0) fail(`Could not find the list of ${text} in ${registryPath}.`);
const entry = `\n    { id: "${id}", sha256: "${sha256}" },`;

writeFileSync(frenchTarget, french);
writeFileSync(englishTarget, english);
writeFileSync(registryPath, `${registry.slice(0, listEnd)}${entry}${registry.slice(listEnd)}`);

const stamp = ots(["stamp", `${text}/${id}.fr.md`]);
if (!stamp.ok) {
  fail(
    `Version ${id} of ${text} is written and registered, but OpenTimestamps failed:\n${stamp.output}\n` +
      `Run "uvx --from opentimestamps-client ots stamp ${text}/${id}.fr.md" in apps/www/public/texts once it works.`,
  );
}

console.log(`Published version ${id} of ${text}.
SHA-256 of the French file: ${sha256}
Proof: apps/www/public/texts/${text}/${id}.fr.md.ots, waiting for Bitcoin; run "bun run text:upgrade" in a few hours.
Next: check the two files, run "bun run ready", commit, then "bun run deploy".`);
