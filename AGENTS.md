# Working on wic-www

Read `README.md` for the layout. These rules apply to every change.

## Text

- Every visible string goes in `apps/www/src/copy/`, in both English and French. Never write text in a page or component.
- French text is inclusive: a neutral word when one exists (la présidence), otherwise the point médian (adhérent·es, électeur·ices, représentant·es).
- Follow the content rules of the design system's README: say what is true including what is missing, no hype, no exclamation marks, no emoji, sentence case, lowercase italic kickers.
- A copy file declares its object `as const satisfies Localized<...>`, so that each text keeps its words and the design system's components check their rules on it. A type error such as `Property '"ButtonLink: one to four words"' is missing` names the rule a text breaks.
- A published version of a founding text in `apps/www/public/texts/` never changes, since records of meetings cite it by its SHA-256. A new text from Notion is a new version, added as the comment at the top of `apps/www/src/data/texts.ts` says.
- Facts used on several pages (addresses, repositories, licenses) live in `apps/www/src/data/site.ts` only.
- A person is listed in `apps/www/src/data/contributors.ts`, and a donor named in the in-kind register, only after they agreed to it.
- Do not publish names of members or founders, or a personal address.

## Pages

- A new page is a file in `apps/www/src/pages/[locale]/` using `localePaths`, the `Base` layout and a copy file; add it to the navigation in `copy/ui.ts` when it belongs there.
- A page has one `h1`: the design system's `Slogan` or `PageTitle`, with its words in the `text` attribute.
- Do not add client-side JavaScript unless a feature cannot work without it.

## Dependencies

- Every dependency must pass `bun run licenses`; the accepted licenses are listed in `scripts/check-licenses.ts`.
- Run `bun run ready` before committing. It ends by opening every page in Chromium at each width and theme the design system names and measuring its rules there.

## Deploying

- `bun run deploy` deploys both Workers with the Cloudflare account wrangler is logged in to.
- `apps/www/public/og.png` and `apps/www/public/favicon.svg` are copies of the design system's brand images: run `bun scripts/brand.ts` in `apps/www` after updating the design system.
