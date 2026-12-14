// The site's languages. English is served at the root, every other locale under /<locale>/.
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Text in every locale; the type makes a missing translation a type error. */
/** A value written as read-only all the way down, as a copy object declared `as const` is. */
type Frozen<T> = T extends string | number | boolean | null | undefined
  ? T
  : T extends readonly (infer U)[]
    ? readonly Frozen<U>[]
    : { readonly [K in keyof T]: Frozen<T[K]> };

/**
 * A value in every locale. Copy is declared `as const satisfies Localized<...>`, so that each text
 * keeps its words and the design system's components can check their rules on them.
 */
export type Localized<T> = Readonly<Record<Locale, Frozen<T>>>;

export const localeNames: Localized<string> = { en: "English", fr: "Français" };
/** BCP 47 tags for <html lang>, hreflang and og:locale. */
export const localeTags: Localized<{ lang: string; og: string }> = {
  en: { lang: "en", og: "en_GB" },
  fr: { lang: "fr", og: "fr_FR" },
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}
