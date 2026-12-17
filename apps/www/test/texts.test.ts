// The founding texts are frozen once published: each French file must still have the SHA-256 that
// `data/texts.ts` gives for it, so that a record citing a version and its fingerprint stays true.
import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { textSlugs, textVersions } from "../src/data/texts.ts";
import { parseText } from "../src/texts/document.ts";
import { readTextFile, sha256OfFile } from "../src/texts/files.ts";

const folder = join(import.meta.dir, "../public/texts");

describe.each(textSlugs)("%s", (text) => {
  const versions = textVersions[text];

  test("versions are named by day and rank, oldest first, each once", () => {
    for (const v of versions) expect(v.id).toMatch(/^\d{4}-\d{2}-\d{2}-[1-9]\d*$/);
    const ids = versions.map((v) => v.id);
    const sorted = [...ids].sort((a, b) => a.slice(0, 10).localeCompare(b.slice(0, 10)) || Number(a.slice(11)) - Number(b.slice(11)));
    expect(ids).toEqual(sorted);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test.each(versions.map((v) => v.id))("%s is unchanged since it was frozen", (id) => {
    const version = versions.find((v) => v.id === id)!;
    expect(sha256OfFile(text, id)).toBe(version.sha256);
  });

  test.each(versions.map((v) => v.id))("%s names itself, has a translation and a timestamp proof", (id) => {
    for (const locale of ["fr", "en"] as const) expect(readTextFile(text, id, locale).split("\n")[2]).toStartWith(`Version ${id},`);
    expect(existsSync(join(folder, text, `${id}.fr.md.ots`))).toBe(true);
  });

  test.each(versions.map((v) => v.id))("%s has the same sections and articles in both languages", (id) => {
    const shape = (locale: "fr" | "en") =>
      parseText(readTextFile(text, id, locale)).sections.map((s) => s.blocks.map((b) => (b.kind === "article" ? b.n : b.kind)));
    expect(shape("en")).toEqual(shape("fr"));
  });

  test("every file in its folder is a listed version", () => {
    const listed = new Set(versions.flatMap((v) => [`${v.id}.fr.md`, `${v.id}.en.md`, `${v.id}.fr.md.ots`]));
    for (const file of readdirSync(join(folder, text))) expect(listed.has(file)).toBe(true);
  });
});
