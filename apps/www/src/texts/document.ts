// Reads a founding text from its Markdown file into sections, articles, paragraphs and lists, for
// the page that shows it. The files use a small subset of Markdown:
//
//   # Title                              the text's own title, not shown (the page has its own)
//   Version …                            the version line, not shown (the page shows the version)
//   ## Titre I : Principes               a section; "Titre I" or "Title I" becomes its kicker
//   ## Défense (article 22)              a section; the parenthesis becomes its kicker
//   ### Article 5 : catégories …         an article, whose paragraphs follow
//   **Article 5. Un outil.** Text        an article whose first paragraph starts on the same line
//   - item                               a list item
//
// Anything else is a paragraph. Text before the first section is the introduction.

export type Block =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "article"; n: number; title: string; blocks: Block[] };

export interface Section {
  id: string;
  kicker?: string;
  title: string;
  blocks: Block[];
}

export interface TextDocument {
  intro: Block[];
  sections: Section[];
}

const TITLE_PART = /^(Titre|Title) ([IVXLC]+)\s?: (.+)$/;
const REFERENCE = /^(.+) \(((?:articles?) [^)]+)\)$/;
const ARTICLE_HEADING = /^Article (\d+)\s?: (.+)$/;
const ARTICLE_LEAD = /^\*\*Article (\d+)\. (.+?)\.\*\* (.+)$/;

/** Capitalizes the first letter, as a heading is written in sentence case. */
function sentenceCase(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}

function slug(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function section(heading: string): Section {
  const part = TITLE_PART.exec(heading);
  if (part) return { id: `title-${part[2]!.toLowerCase()}`, kicker: `${part[1]!.toLowerCase()} ${part[2]}`, title: sentenceCase(part[3]!), blocks: [] };
  const reference = REFERENCE.exec(heading);
  if (reference) return { id: slug(reference[1]!), kicker: reference[2], title: sentenceCase(reference[1]!), blocks: [] };
  return { id: slug(heading), title: sentenceCase(heading), blocks: [] };
}

export function parseText(markdown: string): TextDocument {
  const doc: TextDocument = { intro: [], sections: [] };
  let blocks = doc.intro;
  let article: Extract<Block, { kind: "article" }> | undefined;
  const target = () => article?.blocks ?? blocks;

  for (const chunk of markdown.split(/\n{2,}/)) {
    const text = chunk.trim();
    if (!text || text.startsWith("# ") || text.startsWith("Version ")) continue;
    if (text.startsWith("## ")) {
      const s = section(text.slice(3));
      doc.sections.push(s);
      blocks = s.blocks;
      article = undefined;
      continue;
    }
    const heading = text.startsWith("### ") ? ARTICLE_HEADING.exec(text.slice(4)) : null;
    if (heading) {
      article = { kind: "article", n: Number(heading[1]), title: sentenceCase(heading[2]!), blocks: [] };
      blocks.push(article);
      continue;
    }
    const lead = ARTICLE_LEAD.exec(text);
    if (lead) {
      article = { kind: "article", n: Number(lead[1]), title: lead[2]!, blocks: [{ kind: "paragraph", text: lead[3]! }] };
      blocks.push(article);
      continue;
    }
    if (text.startsWith("- ")) {
      target().push({ kind: "list", items: text.split("\n").map((line) => line.replace(/^- /, "")) });
      continue;
    }
    if (text.startsWith("#")) throw new Error(`Unexpected heading in a founding text: ${text}`);
    target().push({ kind: "paragraph", text: text.replace(/\n/g, " ") });
  }
  return doc;
}
