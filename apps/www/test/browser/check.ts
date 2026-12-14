// The browser check of the site, which `bun run ready` runs after the build: the rules of the
// design system that only a drawn page shows. It serves `dist/` on a local port, opens every page
// in Chromium at each width the design system names, in the light and the dark theme, and runs the
// design system's measures on it. It prints every problem it finds, and fails when it finds one.
//
// It runs the Chromium or Google Chrome installed on the computer, found on the PATH, or the one
// `WIC_CHROMIUM` names.
//
//   bun test/browser/check.ts    # in apps/www, after `bun run build`

import { existsSync, readdirSync, statSync } from "node:fs";
import { delimiter, join, relative } from "node:path";
import { installMeasures, THEMES, WIDTHS } from "@workers-intelligence-commons/checks";
import { chromium } from "playwright-core";

const dist = join(import.meta.dir, "../../dist");

/** The names Chromium and Google Chrome install under. */
const BROWSERS = ["chromium", "chromium-browser", "google-chrome-stable", "google-chrome"];

function findBrowser(): string {
  if (process.env.WIC_CHROMIUM) return process.env.WIC_CHROMIUM;
  for (const folder of (process.env.PATH ?? "").split(delimiter))
    for (const name of BROWSERS) if (existsSync(join(folder, name))) return join(folder, name);
  throw new Error(`No Chromium found: install Chromium or Google Chrome, or set WIC_CHROMIUM to its program.`);
}

/** Every page of the build, as the path a visitor opens. */
function pages(folder = dist): string[] {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return name.startsWith("_") ? [] : pages(path);
    if (name === "index.html") return [`/${relative(dist, folder)}/`.replace("//", "/")];
    return name === "404.html" ? ["/404.html"] : [];
  });
}

const server = Bun.serve({
  port: 0,
  hostname: "127.0.0.1",
  fetch(request) {
    const path = decodeURIComponent(new URL(request.url).pathname);
    const file = Bun.file(join(dist, path.endsWith("/") ? `${path}index.html` : path));
    return file.size > 0 ? new Response(file) : new Response("not found", { status: 404 });
  },
});

const browser = await chromium.launch({ executablePath: findBrowser() });
const problems: string[] = [];
try {
  for (const width of WIDTHS)
    for (const theme of THEMES) {
      const context = await browser.newContext({ viewport: { width, height: width < 768 ? 740 : 900 }, colorScheme: theme });
      const page = await context.newPage();
      for (const path of pages()) {
        await page.goto(`http://127.0.0.1:${server.port}${path}`, { waitUntil: "load" });
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(`(${installMeasures.toString()})({ page: true })`);
        for (const problem of await page.evaluate(() => globalThis.wicMeasures.all())) problems.push(`${path} at ${width}px, ${theme}: ${problem}`);
      }
      await context.close();
    }
} finally {
  await browser.close();
  server.stop();
}

for (const problem of problems) console.log(problem);
if (problems.length > 0) {
  console.log(`\n${problems.length} problems against the design system's rules.`);
  process.exit(1);
}
console.log(`Every page keeps the design system's rules at ${WIDTHS.join(", ")}px, in both themes.`);
