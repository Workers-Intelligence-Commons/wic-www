// Reads the files of the founding texts from `public/texts/`, at build time and in tests.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { TextSlug } from "../data/texts.ts";

/** `public/texts`, from the folder of the www app, where both the build and the tests run. */
const folder = join(process.cwd(), "public/texts");

export function readTextFile(text: TextSlug, id: string, locale: "fr" | "en"): string {
  return readFileSync(join(folder, text, `${id}.${locale}.md`), "utf8");
}

export function sha256OfFile(text: TextSlug, id: string): string {
  return createHash("sha256").update(readFileSync(join(folder, text, `${id}.fr.md`))).digest("hex");
}
