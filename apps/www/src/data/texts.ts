// The founding texts the site publishes in dated versions, and every version of each.
//
// A version is frozen: its French file, `public/texts/<text>/<id>.fr.md`, is served byte for byte at
// `/texts/<text>/<id>.fr.md` and never changes, so that a record of a meeting can cite it by its
// address and its SHA-256. The French text is the one that counts; the English file beside it is a
// translation and is not hashed. `bun run test` fails when a frozen file no longer matches its
// SHA-256 here, or when a file and this list disagree.
//
// To publish a new version, run `bun run text:publish <text> <french.md> <english.md>` from the
// repository root. It names the version by the day and its rank in that day (`2027-02-10-1`, then
// `2027-02-10-2`), writes both files with that name on their third line, adds the version at the end
// of its list here with the SHA-256 of the French file, and timestamps the French file with
// OpenTimestamps, which writes the `.ots` proof beside it. Once Bitcoin has confirmed it, a few hours
// later, `bun run text:upgrade` completes the proof. `bun run text:verify` checks the published files.

export const textSlugs = ["bylaws", "constitution", "charter"] as const;
export type TextSlug = (typeof textSlugs)[number];

/** Who adopted a version, under which rule. */
export type AdoptingBody = "founding-meeting" | "college";

export interface Adoption {
  /** The day of the vote, as YYYY-MM-DD. */
  date: string;
  by: AdoptingBody;
  /** The address of the signed record of the meeting, once it is published. */
  record?: string;
}

export interface TextVersion {
  /** The day the version was frozen and its rank in that day, as YYYY-MM-DD-N. */
  id: string;
  /** The SHA-256 of the French file, in hexadecimal. */
  sha256: string;
  /** Set once a vote has adopted this version. A version without it is a draft. */
  adoption?: Adoption;
}

/** Every version of each text, oldest first. */
export const textVersions: Record<TextSlug, readonly TextVersion[]> = {
  bylaws: [
    { id: "2026-12-17-1", sha256: "61226e85944256b6b68bc51a5cd359b53c0bf20094eb48dc83f92d53d3d33094" },
  ],
  constitution: [
    { id: "2026-12-17-1", sha256: "e101b7405b4aa03d5994ba0ffff98fd80482d13fbd5afb83189533eee400825c" },
  ],
  charter: [
    { id: "2026-12-17-1", sha256: "76a92d2fca3dd4f101c3289d9bbf07573b37dc61ba111bb8211f8e6841abef4f" },
  ],
};

export function latestVersion(text: TextSlug): TextVersion {
  const versions = textVersions[text];
  return versions[versions.length - 1]!;
}

/** The day a version was frozen, as YYYY-MM-DD. */
export function versionDay(id: string): string {
  return id.slice(0, 10);
}

/** Where a version's file is served. `locale` "fr" is the frozen text, "en" its translation. */
export function textFilePath(text: TextSlug, id: string, locale: "fr" | "en"): string {
  return `/texts/${text}/${id}.${locale}.md`;
}

/** Where the OpenTimestamps proof of a version's French file is served. */
export function proofPath(text: TextSlug, id: string): string {
  return `${textFilePath(text, id, "fr")}.ots`;
}
