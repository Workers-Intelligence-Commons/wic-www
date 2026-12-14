// Puts the site's brand images into `public/`: the link preview of WIC, in the light theme, and the
// tab icon of WIC, which follows the system's light or dark scheme. They are copies of the design
// system's brand images, kept in the repository: run `bun scripts/brand.ts` in apps/www after the
// design system's images change, and a test says when the kept copies no longer match them.
import { copyFileSync } from "node:fs";

const EXPORTS = new URL("../../../vendor/wic-design-system/packages/brand/exports/", import.meta.url);
const PUBLIC = new URL("../public/", import.meta.url);

/** Each brand image of the site, with the design system's image it is a copy of. */
export const BRAND_IMAGES = {
  "og.png": new URL("link-preview/wic-light-1200x630.png", EXPORTS),
  "favicon.svg": new URL("app-icon/wic.svg", EXPORTS),
} as const;

if (import.meta.main) {
  for (const [name, source] of Object.entries(BRAND_IMAGES)) copyFileSync(source, new URL(name, PUBLIC));
}
