import type { Localized } from "../i18n/locales.ts";

export interface Block {
  heading: string;
  paragraphs: string[];
}

export const governance: Localized<{ title: string; description: string; lead: string; constitutionLink: string; statusTitle: string; status: string; blocks: Block[] }> = {
  en: {
    title: "Governance",
    description:
      "How Workers' Intelligence Commons will be governed: a French non-profit association under a constitution, with supporters, electors and representatives, a monthly public plan and no profit for anyone.",
    lead: "Workers' Intelligence Commons will be a non-profit association under French law (loi 1901). Its bylaws and its constitution are written as drafts. This page sums them up, and the constitution can be read in full.",
    constitutionLink: "Read the full constitution",
    statusTitle: "draft",
    status:
      "Drafts. The association is not founded yet, and nothing here has been reviewed by a lawyer. The texts may change before they are signed.",
    blocks: [
      {
        heading: "A constitution",
        paragraphs: [
          "The association is governed by a constitution that sets the principles it acts within. The constitution prevails over every decision of the association, whether it comes from the president, the representatives or the electors. It explains its reasons, so that whoever interprets it can judge cases nobody foresaw. Charters are texts that each apply it to one field, and the first is the charter of intelligences. The constitution, however, takes its legal force from the bylaws, which are written to respect it. So if an article of the bylaws contradicts the constitution, the contradiction is a defect to fix by amending the bylaws, and the bylaws apply until then.",
          "It starts from equality: all human beings are free and equal in dignity and in rights. Its mission is that artificial intelligence belongs to everyone and serves to abolish exploitation, domination and oppression. It also holds that what the association publishes is open under a strong copyleft, that no profit goes to investors or to the people who run it, that the budget, the donations and the support in kind are public, and that whatever its intelligences learn from is traced, a doubtful source being refused.",
        ],
      },
      {
        heading: "Supporters, electors, representatives",
        paragraphs: [
          "The association has three kinds of members: supporters, electors and representatives. Every representative is an elector, and every elector is a supporter. Supporters back the association with a donation, even a symbolic one, or with their help, but have no vote. Their membership lasts one year, and each new donation or help extends it by a year. Electors are supporters who want to be represented without taking part in everyday decisions. Representatives decide for the association, within the constitution.",
          "A supporter becomes an elector on request after three months of membership. The request is accepted as a matter of course, unless the representatives refuse it for fraud, such as a fake or duplicate account, with a published reason. Employees are electors from the day they are hired, without that wait, and can also stand as candidates at once if they wish.",
        ],
      },
      {
        heading: "Revocable delegation",
        paragraphs: [
          "The association works by revocable delegation: each elector entrusts their voice to one person and can take it back at any moment. Representatives are chosen by the electors who support them, and since no one votes against a candidate, a majority cannot keep a minority from being represented. Each elector supports one candidate at a time, themselves included. A support ends after one year unless the elector confirms it. A candidate becomes a representative once supported by at least 5 % of the electors and by at least three people, and loses the seat at the end of the month in which they fall below that threshold.",
          "The two founders are the first representatives, and from one year after the founding their seats depend on support like everyone else's. But as long as there are fewer than three representatives, none of them loses their seat for falling below the threshold.",
        ],
      },
      {
        heading: "Two groups vote",
        paragraphs: [
          "Two groups vote: the college of representatives, which gathers the representatives and takes the association's decisions, and the electorate, which gathers all the electors, representatives included. The electorate votes only on an appeal against an expulsion, on the removal of a representative or of the president for a violation of the constitution, on confirming the president every three years and electing a new one when the presidency is vacant, and on dissolution. In both groups, nobody votes on a decision that concerns them personally.",
          "Each group has its own rules for counting a majority, and the rest of this page uses their names. In the college, a simple majority is more than half of the votes cast, a qualified majority is two thirds of its members, and a reinforced majority is three quarters of its members. In the electorate, majorities count the votes cast: a simple majority is more than half of them and a qualified majority two thirds, and a vote is valid only if at least a quarter of the electors take part. Otherwise a second vote follows within the month, without that condition.",
        ],
      },
      {
        heading: "Removing a representative, expelling a member",
        paragraphs: [
          "The electors who support a representative can remove them at any time by withdrawing their support, and the seat is lost at the end of the month once support falls below the threshold. The electorate as a whole can also remove a representative, but only for a demonstrated violation of the constitution, by a qualified majority of the electorate, after hearing them. Without that condition, a majority could remove the representatives of a minority.",
          "A member can be expelled only for fraud or for a serious, demonstrated violation of the constitution. The representatives hear the person first and decide by a qualified majority of the college, and the person can appeal to the electorate within a month.",
        ],
      },
      {
        heading: "A president who runs the association, confirmed every three years",
        paragraphs: [
          "The president runs the association day to day, which means representing it, signing its contracts, ordering its expenses and hiring its staff, within the constitution and the approved plan. The first president is designated at the founding meeting.",
          "The president's term has no fixed end, but every three years the electorate confirms the president by a simple majority of the electorate, and the presidency becomes vacant if it does not. Once the presidency is vacant, the electorate has three months to elect a new president, and the treasurer acts as president until then.",
          "The president can be removed only for a demonstrated violation of the constitution, by a qualified majority of the college or of the electorate. The same vote then elects their successor.",
        ],
      },
      {
        heading: "A monthly plan checked against the constitution",
        paragraphs: [
          "Each month the president publishes what they intend to do and the budget for it, and the representatives vote on a single question: does this respect the constitution? Each representative can vote yes, no or blank, abstain or not vote, and only the no votes decide. If at least a third of the college's members vote no, the plan is suspended and discussed, and if at least two thirds vote no, it is cancelled. Otherwise the plan is approved.",
          "A third of the electors can also put a topic to the representatives' vote at the next monthly plan.",
        ],
      },
      {
        heading: "No profit, capped salaries",
        paragraphs: [
          "No member and no officer receives a share of the profits or a claim on the assets. Surpluses go to the mission instead.",
          "Salaries are possible for real work, within the limits French law sets for non-profit management, and the highest salary in the association is never more than three times the lowest. Each salary is approved by a qualified majority of the college, without the person concerned voting, and its amount is published.",
          "Each year the college approves the accounts by a simple majority at an annual assembly, which the electors can attend to ask their questions.",
        ],
      },
      {
        heading: "Changing the rules, dissolving the association",
        paragraphs: [
          "The college holds its first meeting after the founding meeting, and adopts the first version of the constitution there, by a reinforced majority. The constitution and the bylaws change only by a reinforced majority of the college, and the charters by a qualified majority of the college. Even with those majorities, no change can allow profits to be distributed.",
          "Dissolving the association takes two votes: a qualified majority of the college, then a simple majority of the electorate. After a dissolution, the association's assets go to another non-profit with a close purpose, never to a member.",
        ],
      },
    ],
  },
  fr: {
    title: "Gouvernance",
    description:
      "Comment Workers' Intelligence Commons sera gouvernée : une association loi 1901 sous une constitution, avec adhérent·es, électeur·ices et représentant·es, un plan mensuel public et aucun bénéfice pour personne.",
    lead: "Workers' Intelligence Commons sera une association à but non lucratif de loi 1901. Ses statuts et sa constitution existent à l'état de brouillon. Cette page les résume, et la constitution se lit en entier.",
    constitutionLink: "Lire la constitution complète",
    statusTitle: "brouillon",
    status:
      "Brouillons. L'association n'est pas encore fondée, et rien ici n'a été relu par un·e juriste. Les textes peuvent changer avant d'être signés.",
    blocks: [
      {
        heading: "Une constitution",
        paragraphs: [
          "L'association est régie par une constitution qui fixe les principes dans lesquels elle agit. La constitution l'emporte sur toute décision de l'association, qu'elle vienne de la présidence, des représentant·es ou des électeur·ices. Elle donne ses raisons, pour que celles et ceux qui l'interprètent puissent juger les cas que personne n'avait prévus. Les chartes sont des textes qui l'appliquent chacun à un domaine, et la première est la charte des intelligences. La constitution tient pourtant sa force juridique des statuts, qui sont écrits pour la respecter. Si un article des statuts la contredit, la contradiction est donc un défaut à corriger en modifiant les statuts, et les statuts s'appliquent d'ici là.",
          "Elle part de l'égalité : tous les êtres humains sont libres et égaux en dignité et en droits. Sa mission est que l'intelligence artificielle appartienne à tout le monde et serve à abolir l'exploitation, la domination et l'oppression. Elle pose aussi que ce que l'association publie est ouvert sous un copyleft fort, qu'aucun bénéfice ne va à des investisseur·euses ni aux personnes qui la dirigent, que le budget, les dons et les soutiens en nature sont publics, et que ce dont ses intelligences apprennent est tracé, une source douteuse étant refusée.",
        ],
      },
      {
        heading: "Adhérent·es, électeur·ices, représentant·es",
        paragraphs: [
          "L'association compte trois catégories de membres : les adhérent·es, les électeur·ices et les représentant·es. Tout·e représentant·e est électeur·ice, et tout·e électeur·ice est adhérent·e. Les adhérent·es soutiennent l'association par un don, même symbolique, ou par leur aide, mais n'ont pas le droit de vote. Leur adhésion dure un an, et chaque nouveau don ou nouvelle aide la prolonge d'un an. Les électeur·ices sont des adhérent·es qui veulent être représenté·es sans prendre part aux décisions courantes. Les représentant·es décident pour l'association, dans le cadre de la constitution.",
          "Un·e adhérent·e devient électeur·ice sur simple demande après trois mois d'adhésion. La demande est acceptée d'office, sauf si les représentant·es la refusent pour fraude, comme un faux compte ou un doublon, avec une raison publiée. Les salarié·es sont électeur·ices dès leur embauche, sans ce délai, et peuvent aussi se porter candidat·es tout de suite si elles et ils le veulent.",
        ],
      },
      {
        heading: "Une délégation révocable",
        paragraphs: [
          "L'association fonctionne par délégation révocable : chaque électeur·ice confie sa voix à une personne et peut la reprendre à tout moment. Les représentant·es sont choisi·es par les électeur·ices qui les soutiennent, et comme personne ne vote contre une candidature, une majorité ne peut pas empêcher une minorité d'être représentée. Chaque électeur·ice soutient une seule candidature à la fois, la sienne comprise. Un soutien prend fin au bout d'un an, sauf si l'électeur·ice le confirme. Un·e candidat·e devient représentant·e dès qu'elle ou il réunit le soutien d'au moins 5 % des électeur·ices et d'au moins trois personnes, et perd son siège à la fin du mois où elle ou il passe sous ce seuil.",
          "Les deux fondateur·ices sont les premier·es représentant·es, et un an après la fondation, leur siège dépend de leurs soutiens, comme celui des autres. Mais tant qu'il y a moins de trois représentant·es, aucun·e ne perd son siège pour être passé·e sous le seuil.",
        ],
      },
      {
        heading: "Deux groupes votent",
        paragraphs: [
          "Deux groupes votent : le collège des représentant·es, qui réunit les représentant·es et prend les décisions de l'association, et le corps électoral, qui réunit tou·tes les électeur·ices, représentant·es compris·es. Le corps électoral ne vote que sur l'appel d'une radiation, sur la destitution d'un·e représentant·e ou de la présidence pour violation de la constitution, sur la confirmation de la présidence tous les trois ans et l'élection d'une nouvelle présidence quand elle est vacante, et sur la dissolution. Dans les deux groupes, personne ne vote sur une décision qui la concerne personnellement.",
          "Chaque groupe a ses propres règles pour compter une majorité, et la suite de cette page emploie leurs noms. Dans le collège, la majorité simple est de plus de la moitié des votes exprimés, la majorité qualifiée de deux tiers de ses membres, et la majorité renforcée de trois quarts de ses membres. Dans le corps électoral, les majorités se comptent sur les votes exprimés : la majorité simple est de plus de la moitié et la majorité qualifiée de deux tiers, et un vote n'est valable que si au moins un quart des électeur·ices y prend part. Sinon, un second vote a lieu dans le mois, sans cette condition.",
        ],
      },
      {
        heading: "Destituer un·e représentant·e, radier un membre",
        paragraphs: [
          "Les électeur·ices qui soutiennent un·e représentant·e peuvent la ou le destituer à tout moment en retirant leur soutien, et le siège est perdu à la fin du mois dès que les soutiens passent sous le seuil. Le corps électoral peut aussi destituer un·e représentant·e, mais seulement pour une violation démontrée de la constitution, à la majorité qualifiée du corps électoral, après l'avoir entendu·e. Sans cette condition, une majorité pourrait destituer les représentant·es d'une minorité.",
          "Un membre ne peut être radié que pour fraude ou pour une violation grave et démontrée de la constitution. Les représentant·es entendent d'abord la personne et décident à la majorité qualifiée du collège, et la personne peut faire appel devant le corps électoral dans le mois.",
        ],
      },
      {
        heading: "Une présidence qui gère l'association, confirmée tous les trois ans",
        paragraphs: [
          "La présidence gère l'association au quotidien, c'est-à-dire qu'elle la représente, signe ses contrats, ordonne ses dépenses et recrute son personnel, dans le cadre de la constitution et du plan approuvé. La première présidence est désignée lors de l'assemblée constitutive.",
          "Le mandat de la présidence n'a pas de terme fixe, mais le corps électoral la confirme tous les trois ans à la majorité simple, et elle devient vacante s'il ne le fait pas. Une fois la présidence vacante, le corps électoral a trois mois pour élire la personne qui la reprend, et la personne qui assure la trésorerie en assure l'intérim d'ici là.",
          "La présidence ne peut être destituée que pour une violation démontrée de la constitution, à la majorité qualifiée du collège ou du corps électoral. Le même vote élit alors la personne qui lui succède.",
        ],
      },
      {
        heading: "Un plan mensuel confronté à la constitution",
        paragraphs: [
          "Chaque mois, la présidence publie ce qu'elle compte faire et le budget correspondant, et les représentant·es votent sur une seule question : est-ce que cela respecte la constitution ? Chaque représentant·e peut voter oui, non ou blanc, s'abstenir ou ne pas voter, et seuls les votes non décident. Si au moins un tiers des membres du collège votent non, le plan est suspendu et discuté, et si au moins deux tiers votent non, il est annulé. Sinon, le plan est approuvé.",
          "Un tiers des électeur·ices peut aussi mettre un sujet au vote des représentant·es lors du plan mensuel suivant.",
        ],
      },
      {
        heading: "Aucun bénéfice, des rémunérations plafonnées",
        paragraphs: [
          "Aucun membre ni dirigeant·e ne reçoit une part des bénéfices ni un droit sur l'actif. Les excédents, eux, vont à la mission.",
          "Une rémunération est possible pour un travail réel, dans les limites que la loi fixe à une gestion désintéressée, et la plus haute de l'association ne dépasse jamais trois fois la plus basse. Chaque rémunération est votée à la majorité qualifiée du collège, sans que la personne concernée vote, et son montant est publié.",
          "Chaque année, le collège approuve les comptes à la majorité simple lors d'une assemblée annuelle, où les électeur·ices peuvent venir poser leurs questions.",
        ],
      },
      {
        heading: "Changer les règles, dissoudre l'association",
        paragraphs: [
          "Le collège tient sa première réunion après l'assemblée constitutive, et y adopte la première version de la constitution, à la majorité renforcée. La constitution et les statuts ne changent qu'à la majorité renforcée du collège, et les chartes à la majorité qualifiée du collège. Même à ces majorités, aucune modification ne peut permettre de distribuer des bénéfices.",
          "Dissoudre l'association demande deux votes : la majorité qualifiée du collège, puis la majorité simple du corps électoral. Après une dissolution, l'actif de l'association va à une autre structure non lucrative à l'objet proche, jamais à un membre.",
        ],
      },
    ],
  },
};
