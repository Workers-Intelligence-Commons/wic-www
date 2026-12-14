// The site's brand images are copies of the design system's: when those change, the kept copies
// must be made again with `bun scripts/brand.ts`.
import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { BRAND_IMAGES } from "../scripts/brand.ts";

for (const [name, source] of Object.entries(BRAND_IMAGES)) {
  test(`the site's ${name} is the design system's current brand image`, () => {
    const kept = readFileSync(new URL(`../public/${name}`, import.meta.url));
    expect(kept.equals(readFileSync(source))).toBe(true);
  });
}
