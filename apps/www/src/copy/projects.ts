import type { Localized } from "../i18n/locales.ts";
import { site } from "../data/site.ts";

export interface Project {
  id: string;
  mark?: "wpt" | "wica";
  name: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
  repository: string;
  link: string;
}

export const projects = {
  en: {
    title: "Projects",
    description:
      "The first projects of Workers' Intelligence Commons: WPT, an open language model trained only on clearly licensed text; Wica, the applications; and the WIC design system.",
    lead: "The association works on artificial intelligence in general, whatever its form. These three repositories are its first projects, not its final shape. All are public, all under the same copyleft, and each says plainly what works and what does not yet.",
    stats: {
      label: "The projects in figures",
      items: [
        { value: "3", label: "public repositories" },
        { value: "1", label: "copyleft, the same for all three" },
        { value: "0", label: "model published yet" },
      ],
    },
    items: [
      {
        id: "wpt",
        mark: "wpt",
        name: "WPT: Workers' Pre-trained Transformer",
        paragraphs: [
          "WPT is an open language model, trained from scratch only on content whose license is clear. Its repository holds everything needed to build a WPT model from nothing: the depot that keeps the texts and the human decisions on them, the code that builds a corpus, trains, evaluates and runs the model, and the recipes of the models.",
          "Every decision to admit or refuse a text carries the name of the person who made it. Every model folder carries a notice and the credits of every text it learned from. An owner's wish that their work not be used for training is honoured, and an admitted erasure request removes a passage from every later corpus.",
        ],
        facts: [
          { label: "license", value: site.codeLicense },
          { label: "status", value: "no checkpoint published yet" },
        ],
        repository: site.repositories.wpt,
        link: "Open the WPT repository",
      },
      {
        id: "wica",
        mark: "wica",
        name: "Wica: the applications",
        paragraphs: [
          "Wica is the monorepo of the association's applications. Small packages hold the shared logic, and the applications sit on top. The first one is a chat, which runs a model with its tools on the association's harness.",
          "No application depends on a mandatory outside service, so every one of them can be hosted by anyone.",
        ],
        facts: [
          { label: "license", value: site.codeLicense },
          { label: "status", value: "in development" },
        ],
        repository: site.repositories.wica,
        link: "Open the Wica repository",
      },
      {
        id: "design-system",
        name: "The design system",
        paragraphs: [
          "Cut paper from the years of jazz and of May 1968: three inks on poster paper, letters cut with scissors, liner notes in a book face. The design system holds the colours, the type, the logos and the React components that every site and application of the association uses, this one included.",
        ],
        facts: [
          { label: "license", value: `${site.codeLicense}, fonts under OFL-1.1` },
          { label: "status", value: "used by this site and by Wica" },
        ],
        repository: site.repositories.designSystem,
        link: "Open the design system",
      },
    ],
  },
  fr: {
    title: "Projets",
    description:
      "Les premiers projets de Workers' Intelligence Commons : WPT, un modèle de langage ouvert entraîné seulement sur des textes aux licences claires ; Wica, les applications ; et le design system de WIC.",
    lead: "L'association travaille sur l'intelligence artificielle en général, quelle que soit sa forme. Ces trois dépôts sont ses premiers projets, pas sa forme finale. Tous sont publics, tous sous le même copyleft, et chacun dit franchement ce qui marche et ce qui ne marche pas encore.",
    stats: {
      label: "Les projets en chiffres",
      items: [
        { value: "3", label: "dépôts publics" },
        { value: "1", label: "copyleft, le même pour les trois" },
        { value: "0", label: "modèle publié pour l'instant" },
      ],
    },
    items: [
      {
        id: "wpt",
        mark: "wpt",
        name: "WPT : Workers' Pre-trained Transformer",
        paragraphs: [
          "WPT est un modèle de langage ouvert, entraîné de zéro uniquement sur des contenus dont la licence est claire. Son dépôt contient tout ce qu'il faut pour construire un modèle WPT à partir de rien : le dépôt de textes qui garde les textes et les décisions humaines prises sur eux, le code qui construit un corpus, entraîne, évalue et fait tourner le modèle, et les recettes des modèles.",
          "Chaque décision d'admettre ou de refuser un texte porte le nom de la personne qui l'a prise. Chaque dossier de modèle contient une notice et les crédits de tous les textes dont il a appris. Le souhait d'un·e auteur·ice que son œuvre ne serve pas à l'entraînement est respecté, et une demande d'effacement admise retire le passage de tous les corpus suivants.",
        ],
        facts: [
          { label: "licence", value: site.codeLicense },
          { label: "état", value: "aucun checkpoint publié pour l'instant" },
        ],
        repository: site.repositories.wpt,
        link: "Ouvrir le dépôt WPT",
      },
      {
        id: "wica",
        mark: "wica",
        name: "Wica : les applications",
        paragraphs: [
          "Wica est le monorepo des applications de l'association. De petits paquets portent la logique partagée, et les applications se posent par-dessus. La première est un chat, qui fait tourner un modèle avec ses outils sur le harness de l'association.",
          "Aucune application ne dépend d'un service extérieur obligatoire : n'importe qui peut toutes les héberger.",
        ],
        facts: [
          { label: "licence", value: site.codeLicense },
          { label: "état", value: "en développement" },
        ],
        repository: site.repositories.wica,
        link: "Ouvrir le dépôt Wica",
      },
      {
        id: "design-system",
        name: "Le design system",
        paragraphs: [
          "Du papier découpé des années jazz et de Mai 68 : trois encres sur papier d'affiche, des lettres coupées aux ciseaux, des notes de pochette dans une police de livre. Le design system rassemble les couleurs, la typographie, les logos et les composants React qu'utilisent tous les sites et toutes les applications de l'association, celui-ci compris.",
        ],
        facts: [
          { label: "licence", value: `${site.codeLicense}, polices sous OFL-1.1` },
          { label: "état", value: "utilisé par ce site et par Wica" },
        ],
        repository: site.repositories.designSystem,
        link: "Ouvrir le design system",
      },
    ],
  },
} as const satisfies Localized<{ title: string; description: string; lead: string; stats: { label: string; items: { value: string; label: string }[] }; items: Project[] }>;
