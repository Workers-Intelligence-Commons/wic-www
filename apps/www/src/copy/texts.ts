// Text of the pages that publish the founding texts in dated versions: the bylaws, the
// constitution and the charter of intelligences. The founding texts themselves are files in
// `public/texts/`, listed in `data/texts.ts`.
import type { Localized } from "../i18n/locales.ts";

interface TextPageCopy {
  title: string;
  description: string;
  lead: string;
  /** What the draft still lacks, after the version line of the notice. */
  draft: string;
}

export const textPages = {
  en: {
    bylaws: {
      title: "Bylaws",
      description:
        "The bylaws of Workers' Intelligence Commons, the contract filed with the prefecture: members, votes and majorities, the presidency, money, independence, amendment and dissolution. In dated versions.",
      lead: "The bylaws are the association's legal contract under French law. They set who the members are, who votes, by which majority, and what can never change. The principles, though, are in the constitution, and the governance page sums up the bylaws.",
      draft:
        "This text is a draft, which the founding meeting will adopt or change. Nobody outside the association has reviewed it yet.",
    },
    constitution: {
      title: "Constitution",
      description:
        "The constitution of Workers' Intelligence Commons: the principles every decision of the association must respect, with their reasons. Equality, openness, money, limits, the association's intelligences, data and work. In dated versions.",
      lead: "Every decision of the association, by the president or by the representatives, must respect this text. It sets out principles and their reasons rather than cases, so that whoever reads it can judge what it did not foresee. The concrete cases are in the charter of intelligences, and the governance and the figures are in the bylaws.",
      draft:
        "This text is a draft. The college of representatives adopts its first version at its first meeting, and the text will keep evolving after that, as a constitution does.",
    },
    charter: {
      title: "Charter of intelligences",
      description:
        "The charter of intelligences of Workers' Intelligence Commons: how the principles of the constitution apply to concrete cases. Absolute lines, defence, honesty, fragility, decisions about people, data. In dated versions.",
      lead: "The constitution sets out principles. This charter says how they apply to concrete cases, for every artificial intelligence the association creates or serves.",
      draft:
        "This text is a draft, which the college of representatives adopts at its first meeting, just after the constitution. It will change more often than the constitution.",
    },
    contents: "on this page",
    article: "Article",
    translation: "Translated from the French original, which is the text that counts.",
    frenchVersion: "Version française",
    draftTitle: "draft",
    adoptedTitle: "adopted",
    versionOf: "Version {id} of {date}.",
    adoptedBy: {
      "founding-meeting": "Adopted on {date} by the founding meeting.",
      college: "Adopted on {date} by the college of representatives.",
    },
    record: "Read the meeting record",
    frozen: "This page shows one version and will not change.",
    latestIs: "The latest version is",
    versions: {
      heading: "Versions",
      kicker: "to cite this text",
      intro:
        "Each version keeps its own address and never changes. To cite this text in a record, give the address of the version and the SHA-256 fingerprint of its French file, because the fingerprint changes if a single character of the text changes. An OpenTimestamps proof shows that the file existed, as it is, on the day it was frozen.",
      verify:
        "To check a version, download its French file and its proof, then drop both on opentimestamps.org, which names the Bitcoin block that dates them. sha256sum on the file gives the fingerprint to compare with the one shown here. From the site's repository, bun run text:verify runs both checks.",
      draft: "draft",
      sha256: "SHA-256 of the French file",
      french: "French text",
      english: "English translation",
      proof: "timestamp proof",
    },
    governanceLink: "Return to governance",
    constitutionLink: "Read the constitution",
    charterLink: "Read the charter",
  },
  fr: {
    bylaws: {
      title: "Statuts",
      description:
        "Les statuts de Workers' Intelligence Commons, le contrat déposé en préfecture : membres, votes et majorités, présidence, argent, indépendance, modification et dissolution. En versions datées.",
      lead: "Les statuts sont le contrat légal de l'association, au sens de la loi de 1901. Ils fixent qui sont les membres, qui vote, à quelle majorité, et ce qui ne peut jamais changer. Les principes, eux, sont dans la constitution, et la page gouvernance résume les statuts.",
      draft:
        "Ce texte est un brouillon, que l'assemblée constitutive adoptera ou changera. Personne en dehors de l'association ne l'a encore relu.",
    },
    constitution: {
      title: "Constitution",
      description:
        "La constitution de Workers' Intelligence Commons : les principes que toute décision de l'association doit respecter, avec leurs raisons. Égalité, ouverture, argent, limites, intelligences de l'association, données et travail. En versions datées.",
      lead: "Toute décision de l'association, de la présidence comme des représentant·es, doit respecter ce texte. Il pose des principes et leurs raisons plutôt que des cas, pour que celles et ceux qui le lisent puissent juger ce qu'il n'a pas prévu. Les cas concrets sont dans la charte des intelligences, et la gouvernance et les chiffres dans les statuts.",
      draft:
        "Ce texte est un brouillon. Le collège des représentant·es adopte sa première version à sa première réunion, et le texte continuera d'évoluer ensuite, comme toute constitution.",
    },
    charter: {
      title: "Charte des intelligences",
      description:
        "La charte des intelligences de Workers' Intelligence Commons : comment les principes de la constitution s'appliquent aux cas concrets. Lignes absolues, défense, honnêteté, fragilité, décisions sur des personnes, données. En versions datées.",
      lead: "La constitution pose des principes. Cette charte dit comment ils s'appliquent aux cas concrets, pour toutes les intelligences artificielles que l'association crée ou sert.",
      draft:
        "Ce texte est un brouillon, que le collège des représentant·es adopte à sa première réunion, juste après la constitution. Il changera plus souvent que la constitution.",
    },
    contents: "sur cette page",
    article: "Article",
    translation: "",
    frenchVersion: "",
    draftTitle: "brouillon",
    adoptedTitle: "adopté",
    versionOf: "Version {id} du {date}.",
    adoptedBy: {
      "founding-meeting": "Adoptée le {date} par l'assemblée constitutive.",
      college: "Adoptée le {date} par le collège des représentant·es.",
    },
    record: "Lire le compte rendu",
    frozen: "Cette page montre une seule version et ne changera plus.",
    latestIs: "La dernière version est la",
    versions: {
      heading: "Versions",
      kicker: "pour citer ce texte",
      intro:
        "Chaque version garde sa propre adresse et ne change plus. Pour citer ce texte dans un procès-verbal ou un compte rendu, on donne l'adresse de la version et l'empreinte SHA-256 de son fichier en français, car l'empreinte change si un seul caractère du texte change. Une preuve OpenTimestamps montre que le fichier existait, tel quel, le jour où il a été figé.",
      verify:
        "Pour vérifier une version, on télécharge son fichier en français et sa preuve, puis on les dépose tous les deux sur opentimestamps.org, qui donne le bloc Bitcoin qui les date. sha256sum sur le fichier donne l'empreinte à comparer à celle affichée ici. Depuis le dépôt du site, bun run text:verify fait les deux vérifications.",
      draft: "brouillon",
      sha256: "SHA-256 du fichier en français",
      french: "texte en français",
      english: "traduction anglaise",
      proof: "preuve d'horodatage",
    },
    governanceLink: "Revenir à la gouvernance",
    constitutionLink: "Lire la constitution",
    charterLink: "Lire la charte",
  },
} as const satisfies Localized<{
  bylaws: TextPageCopy;
  constitution: TextPageCopy;
  charter: TextPageCopy;
  contents: string;
  article: string;
  /** The note above a translated text; empty in French, the original. */
  translation: string;
  frenchVersion: string;
  draftTitle: string;
  adoptedTitle: string;
  /** `{id}` and `{date}` are replaced. */
  versionOf: string;
  adoptedBy: { "founding-meeting": string; college: string };
  record: string;
  frozen: string;
  latestIs: string;
  versions: {
    heading: string;
    kicker: string;
    intro: string;
    verify: string;
    draft: string;
    sha256: string;
    french: string;
    english: string;
    proof: string;
  };
  governanceLink: string;
  constitutionLink: string;
  charterLink: string;
}>;
