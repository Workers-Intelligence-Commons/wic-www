import type { Localized } from "../i18n/locales.ts";

export interface Block {
  heading: string;
  paragraphs: string[];
}

export const governance = {
  en: {
    title: "Governance",
    description:
      "How Workers' Intelligence Commons will be governed: a French non-profit association under a constitution, with supporters, electors and representatives, a monthly public plan and no profit for anyone.",
    lead: "Workers' Intelligence Commons will be a non-profit association under French law (loi 1901). Its bylaws and its constitution exist as drafts. This page sums up the bylaws with their article numbers, and both texts can be read in full.",
    bylawsLink: "Read the full bylaws",
    constitutionLink: "Read the full constitution",
    statusTitle: "draft",
    status:
      "Drafts. The association is not founded yet, and nothing here has been reviewed by a lawyer. The texts may change before they are signed.",
    blocks: [
      {
        heading: "A constitution",
        paragraphs: [
          "The association is governed by a constitution that sets the principles it acts within. The constitution prevails over every decision of the association, whether it comes from the president, the representatives or the electors (article 11). It explains its reasons, so that whoever interprets it can judge cases nobody foresaw. Charters are texts that each apply it to one field, and the first is the charter of intelligences. The constitution, however, takes its legal force from the bylaws, which are written to respect it. So if an article of the bylaws contradicts the constitution, the contradiction is a defect to fix by amending the bylaws, and the bylaws apply until then.",
          "It starts from equality: all human beings are free and equal in dignity and in rights. Its mission is that artificial intelligence belongs to everyone and serves to abolish exploitation, domination and oppression. It also holds that what the association publishes is open under a strong copyleft, that no profit goes to investors or to the people who run it, that the budget, the donations and the support in kind are public, and that whatever its intelligences learn from is traced, a doubtful source being refused.",
        ],
      },
      {
        heading: "Supporters, electors, representatives",
        paragraphs: [
          "The association has three kinds of members: supporters, electors and representatives. Every representative is an elector, and every elector is a supporter. Supporters back the association with a donation, even a symbolic one, or with help the president recognises, but have no vote. Their membership lasts one year, and each new donation or help extends it by a year. Electors are supporters who want to be represented without taking part in everyday decisions. Representatives decide for the association, within the constitution. Nobody needs a given nationality or residence to become a member (article 5).",
          "A supporter becomes an elector on request after three months of membership. The request is accepted as a matter of course, unless the college of representatives refuses it for fraud, such as a fake or duplicate account, by a simple majority and with a published reason. Any elector of at least three months can stand as a candidate to become a representative. Employees are electors from the day they are hired, without that wait, and can also stand as candidates at once if they wish (article 6).",
        ],
      },
      {
        heading: "Revocable delegation",
        paragraphs: [
          "The association works by revocable delegation: each elector entrusts their voice to one person and can take it back at any moment. Representatives are chosen by the electors who support them, and since no one votes against a candidate, a majority cannot keep a minority from being represented. Each elector supports one candidate at a time, themselves included. A support ends after one year unless the elector confirms it. A candidate becomes a representative once supported by at least 5 % of the electors and by at least three electors, and loses the seat at the end of the month in which they fall below that threshold, unless they reach it again before then (article 6).",
          "The two founders are the first representatives, and from one year after the founding their seats depend on support like everyone else's. But as long as there are fewer than three representatives, none of them loses their seat for falling below the threshold. In every case, founders included from the founding, a representative can be removed for a violation of the constitution (articles 5 to 7).",
        ],
      },
      {
        heading: "Two groups vote",
        paragraphs: [
          "Two groups vote: the college of representatives, which gathers the representatives and takes the association's decisions, and the electorate, which gathers all the electors, representatives included. The electorate votes only on an appeal against an expulsion, on the removal of a representative or of the president for a violation of the constitution, on renewing the presidency every three years and electing a new president when it is vacant, and on dissolution. In both groups, nobody votes on a decision that concerns them personally or puts them in a conflict of interest (articles 5 and 9).",
          "Each group has its own rules for counting a majority, and the rest of this page uses their names. In the college, a simple majority is more than half of the votes cast, a qualified majority is two thirds of its members, and a reinforced majority is three quarters of its members. In the electorate, majorities count the votes cast: a simple majority is more than half of them and a qualified majority two thirds, and a vote is valid only if at least a quarter of the electors take part. Otherwise a second vote follows within the month, without that condition (article 9).",
          "Every meeting and every vote can be held entirely remotely, on the association's platforms or on a tool the college adopts by a simple majority, and the association's acts can be signed electronically (article 10).",
        ],
      },
      {
        heading: "Removing a representative, expelling a member",
        paragraphs: [
          "The electors who support a representative can remove them at any time by withdrawing their support, and the seat is lost at the end of the month once support falls below the threshold. The electorate as a whole can also remove a representative, but only for a demonstrated violation of the constitution. The vote takes place if at least a third of the electors or of the representatives ask for it, and removal takes a qualified majority of the electorate, after the grievances have been given to the person in writing and they have been heard (article 7). Without that condition, a majority could remove the representatives of a minority.",
          "A member can be expelled only for fraud or for a serious, demonstrated violation of the constitution. The representatives first give the grievances to the person in writing and hear them, then decide by a qualified majority of the college. The person can appeal to the electorate within a month, which can overturn the expulsion by a simple majority, and the expulsion then waits for that vote to take effect (article 8).",
        ],
      },
      {
        heading: "A president who runs the association, put to a vote every three years",
        paragraphs: [
          "The president runs the association day to day, which means representing it, signing its contracts, ordering its expenses and hiring its staff, within the constitution and the approved plan. No amount limits their decisions: the control comes from the monthly plan and the constitution. The first president is designated at the founding meeting (article 15).",
          "The president's term lasts three years and can be renewed with no limit. At the end of each term, the electorate votes on its renewal by a simple majority, and the presidency becomes vacant if it is not renewed. Once the presidency is vacant, including through resignation, death or lasting incapacity, the electorate has three months to elect a new president by a simple majority, and the treasurer acts as president until then (article 15).",
          "The treasurer keeps the accounts and presents them to the annual assembly. If the treasurer's post becomes vacant, the president appoints a new treasurer, and the college can oppose the appointment within the month (article 17).",
          "The president can be removed only for a demonstrated violation of the constitution, by a qualified majority of the college or of the electorate, and the same vote always elects their successor. In the college, every representative must first be present. If they are not, the qualified majority is counted among those present from the second call if at least a majority is there, and at the third call in any case. In the electorate, the vote follows the procedure for removing a representative, and the successor is elected by a simple majority (article 16).",
        ],
      },
      {
        heading: "A monthly plan checked against the constitution",
        paragraphs: [
          "Each month the president publishes what they intend to do and the budget for it, and the representatives vote on a single question: does this respect the constitution? Each representative can vote yes, no or blank, abstain or not vote, and only the no votes decide. If at least a third of the college's members vote no, the plan is suspended and discussed, and if at least two thirds vote no, it is cancelled. Otherwise the plan is approved (article 13).",
          "A third of the electors can also put a topic to the representatives' vote at the next monthly plan. Between two plans, the president can take an urgent decision at once, publishes it with its reason within forty-eight hours, and submits it for ratification at the next session. A cancellation does not undo a contract already made in good faith with a third party, and a refused ratification leaves a contract already made valid (articles 13 and 14).",
        ],
      },
      {
        heading: "No profit, capped salaries",
        paragraphs: [
          "No member and no officer receives a share of the profits or a claim on the assets. Surpluses go to the mission instead. No funding gives a vote or a share of the surpluses, and the association neither creates nor holds a subsidiary or a stake in a for-profit company (articles 18 and 19).",
          "Pay is possible for real work, in proportion to that work. It is never more than five times the gross annual French minimum wage (SMIC) for full time, the highest pay in the association is never more than three times the lowest for equal working time, and no pay is indexed on revenue or surpluses. The pay of each officer is approved by a qualified majority of the college, without the person concerned voting, and its amount is published in the annual report. As long as the association is under the French regime of non-profit management, officers' pay also stays within the limits the law sets for that regime. The college can decide to leave that regime by a reinforced majority, and the association then no longer issues tax receipts (articles 20 and 21).",
          "Each year the college approves the accounts by a simple majority at an annual assembly, which the electors can attend to ask their questions. The financial year runs from 1 May to 30 April (article 1). Each year the association also publishes a report on its accounts, its donations, its decisions, the known limits of its intelligences and its serious errors (article 12).",
        ],
      },
      {
        heading: "Published models, support without power",
        paragraphs: [
          "The models the association trains are published with their weights, their code and the provenance of their data, by the day it starts serving them or three months after the end of their training, whichever comes first. An exception needs published reasons, a time limit and a reinforced majority of the college (article 23).",
          "No support gives a seat, a vote, a veto, or exclusive or early access to the models. Support that comes with conditions is accepted only if the college approves those conditions by a qualified majority, and the conditions are published (article 22).",
        ],
      },
      {
        heading: "Changing the rules, dissolving the association",
        paragraphs: [
          "The college holds its first meeting after the founding meeting, and adopts the first version of the constitution there, by a reinforced majority. The constitution and the bylaws change only by a reinforced majority of the college, and the charters by a qualified majority of the college. No change to the bylaws can allow profits to be distributed or assets to be given to members, raise the cap on pay or the pay gap, or weaken the rules of non-profit management, independence and openness: it can only make them stricter. The association can only become a limited-profit organisation that keeps those rules (articles 11 and 24, and article 8 of the constitution).",
          "Dissolving the association takes two votes: a qualified majority of the college, then a simple majority of the electorate. After a dissolution, the association's net assets go to one or more non-profits with a close purpose, never to a member (article 25).",
        ],
      },
    ],
  },
  fr: {
    title: "Gouvernance",
    description:
      "Comment Workers' Intelligence Commons sera gouvernée : une association loi 1901 sous une constitution, avec adhérent·es, électeur·ices et représentant·es, un plan mensuel public et aucun bénéfice pour personne.",
    lead: "Workers' Intelligence Commons sera une association loi 1901, à but non lucratif. Ses statuts et sa constitution existent à l'état de brouillon. Cette page résume les statuts en renvoyant à leurs articles, et les deux textes peuvent se lire en entier.",
    bylawsLink: "Lire les statuts complets",
    constitutionLink: "Lire la constitution complète",
    statusTitle: "brouillon",
    status:
      "Brouillons. L'association n'est pas encore fondée, et rien ici n'a été relu par un·e juriste. Les textes peuvent changer avant d'être signés.",
    blocks: [
      {
        heading: "Une constitution",
        paragraphs: [
          "L'association est régie par une constitution qui fixe les principes dans lesquels elle agit. La constitution l'emporte sur toute décision de l'association, qu'elle vienne de la présidence, des représentant·es ou des électeur·ices (article 11). Elle donne ses raisons, pour que celles et ceux qui l'interprètent puissent juger les cas que personne n'avait prévus. Les chartes sont des textes qui l'appliquent chacun à un domaine, et la première est la charte des intelligences. La constitution tient pourtant sa force juridique des statuts, qui sont écrits pour la respecter. Si un article des statuts la contredit, la contradiction est donc un défaut à corriger en modifiant les statuts, et les statuts s'appliquent d'ici là.",
          "Elle part de l'égalité : tous les êtres humains sont libres et égaux en dignité et en droits. Sa mission est que l'intelligence artificielle appartienne à tout le monde et serve à abolir l'exploitation, la domination et l'oppression. Elle pose aussi que ce que l'association publie est ouvert sous un copyleft fort, qu'aucun bénéfice ne va à des investisseur·euses ni aux personnes qui la dirigent, que le budget, les dons et les soutiens en nature sont publics, et que ce dont ses intelligences apprennent est tracé, une source douteuse étant refusée.",
        ],
      },
      {
        heading: "Adhérent·es, électeur·ices, représentant·es",
        paragraphs: [
          "L'association compte trois catégories de membres : les adhérent·es, les électeur·ices et les représentant·es. Tout·e représentant·e est électeur·ice, et tout·e électeur·ice est adhérent·e. Les adhérent·es soutiennent l'association par un don, même symbolique, ou par une aide que la présidence reconnaît, mais n'ont pas le droit de vote. Leur adhésion dure un an, et chaque nouveau don ou nouvelle aide la prolonge d'un an. Les électeur·ices sont des adhérent·es qui veulent être représenté·es sans prendre part aux décisions courantes. Les représentant·es décident pour l'association, dans le cadre de la constitution. Aucune nationalité ni résidence n'est exigée pour devenir membre (article 5).",
          "Un·e adhérent·e devient électeur·ice sur simple demande après trois mois d'adhésion. La demande est acceptée d'office, sauf si le collège des représentant·es la refuse pour fraude, comme un faux compte ou un doublon, à la majorité simple et avec une raison publiée. Tout·e électeur·ice depuis au moins trois mois peut se porter candidat·e pour devenir représentant·e. Les salarié·es sont électeur·ices dès leur embauche, sans ce délai, et peuvent aussi se porter candidat·es tout de suite si elles et ils le veulent (article 6).",
        ],
      },
      {
        heading: "Une délégation révocable",
        paragraphs: [
          "L'association fonctionne par délégation révocable : chaque électeur·ice confie sa voix à une personne et peut la reprendre à tout moment. Les représentant·es sont choisi·es par les électeur·ices qui les soutiennent, et comme personne ne vote contre une candidature, une majorité ne peut pas empêcher une minorité d'être représentée. Chaque électeur·ice soutient une seule candidature à la fois, la sienne comprise. Un soutien prend fin au bout d'un an, sauf si l'électeur·ice le confirme. Un·e candidat·e devient représentant·e dès qu'elle ou il réunit le soutien d'au moins 5 % des électeur·ices et d'au moins trois électeur·ices, et perd son siège à la fin du mois où elle ou il passe sous ce seuil, sauf si elle ou il l'atteint de nouveau avant (article 6).",
          "Les deux fondateur·ices sont les premier·es représentant·es, et un an après la fondation, leur siège dépend de leurs soutiens, comme celui des autres. Mais tant qu'il y a moins de trois représentant·es, aucun·e ne perd son siège pour être passé·e sous le seuil. Dans tous les cas, fondateur·ices compris·es dès la fondation, un·e représentant·e peut être destitué·e pour violation de la constitution (articles 5 à 7).",
        ],
      },
      {
        heading: "Deux groupes votent",
        paragraphs: [
          "Deux groupes votent : le collège des représentant·es, qui réunit les représentant·es et prend les décisions de l'association, et le corps électoral, qui réunit tou·tes les électeur·ices, représentant·es compris·es. Le corps électoral ne vote que sur l'appel d'une radiation, sur la destitution d'un·e représentant·e ou la révocation de la présidence pour violation de la constitution, sur le renouvellement de la présidence tous les trois ans et l'élection d'une nouvelle présidence quand elle est vacante, et sur la dissolution. Dans les deux groupes, personne ne vote sur une décision qui la concerne personnellement ou qui la place en conflit d'intérêts (articles 5 et 9).",
          "Chaque groupe a ses propres règles pour compter une majorité, et la suite de cette page emploie leurs noms. Dans le collège, la majorité simple est de plus de la moitié des votes exprimés, la majorité qualifiée de deux tiers de ses membres, et la majorité renforcée de trois quarts de ses membres. Dans le corps électoral, les majorités se comptent sur les votes exprimés : la majorité simple est de plus de la moitié et la majorité qualifiée de deux tiers, et un vote n'est valable que si au moins un quart des électeur·ices y prend part. Sinon, un second vote a lieu dans le mois, sans cette condition (article 9).",
          "Toutes les réunions et tous les votes peuvent se tenir entièrement à distance, sur les plateformes de l'association ou sur un outil que le collège adopte à la majorité simple, et les actes de l'association peuvent être signés électroniquement (article 10).",
        ],
      },
      {
        heading: "Destituer un·e représentant·e, radier un membre",
        paragraphs: [
          "Les électeur·ices qui soutiennent un·e représentant·e peuvent la ou le destituer à tout moment en retirant leur soutien, et le siège est perdu à la fin du mois dès que les soutiens passent sous le seuil. Le corps électoral peut aussi destituer un·e représentant·e, mais seulement pour une violation démontrée de la constitution. Le vote a lieu si au moins un tiers des électeur·ices ou des représentant·es le demandent, et la destitution demande la majorité qualifiée du corps électoral, après avoir notifié les griefs par écrit à la personne et l'avoir entendue (article 7). Sans cette condition, une majorité pourrait destituer les représentant·es d'une minorité.",
          "Un membre ne peut être radié que pour fraude ou pour une violation grave et démontrée de la constitution. Les représentant·es notifient d'abord les griefs par écrit à la personne et l'entendent, puis décident à la majorité qualifiée du collège. La personne peut faire appel devant le corps électoral dans le mois, qui peut annuler la radiation à la majorité simple, et la radiation attend alors ce vote pour prendre effet (article 8).",
        ],
      },
      {
        heading: "Une présidence qui gère l'association, soumise au vote tous les trois ans",
        paragraphs: [
          "La présidence gère l'association au quotidien, c'est-à-dire qu'elle la représente, signe ses contrats, ordonne ses dépenses et recrute son personnel, dans le cadre de la constitution et du plan approuvé. Aucun seuil de montant ne limite ses décisions : le contrôle passe par le plan mensuel et la constitution. La première présidence est désignée lors de l'assemblée constitutive (article 15).",
          "Le mandat de la présidence dure trois ans et se renouvelle sans limite de nombre. À chaque terme, le corps électoral vote son renouvellement à la majorité simple, et la présidence devient vacante s'il ne la renouvelle pas. Une fois la présidence vacante, y compris par démission, décès ou incapacité durable, le corps électoral a trois mois pour élire à la majorité simple la personne qui la reprend, et la personne qui assure la trésorerie en assure l'intérim d'ici là (article 15).",
          "La trésorerie tient les comptes et les présente à l'assemblée annuelle. Si elle devient vacante, la présidence nomme la personne qui la reprend, et le collège peut s'opposer à cette nomination dans le mois (article 17).",
          "La présidence ne peut être révoquée que pour une violation démontrée de la constitution, à la majorité qualifiée du collège ou du corps électoral, et le même vote élit toujours la personne qui lui succède. Dans le collège, tou·tes les représentant·es doivent d'abord être présent·es. Si elles et ils ne le sont pas, la majorité qualifiée se compte parmi les présent·es à partir de la deuxième convocation si au moins la majorité est là, et à la troisième dans tous les cas. Dans le corps électoral, le vote suit la procédure de destitution d'un·e représentant·e, et la personne qui succède est élue à la majorité simple (article 16).",
        ],
      },
      {
        heading: "Un plan mensuel confronté à la constitution",
        paragraphs: [
          "Chaque mois, la présidence publie ce qu'elle compte faire et le budget correspondant, et les représentant·es votent sur une seule question : est-ce que cela respecte la constitution ? Chaque représentant·e peut voter oui, non ou blanc, s'abstenir ou ne pas voter, et seuls les votes non décident. Si au moins un tiers des membres du collège votent non, le plan est suspendu et discuté, et si au moins deux tiers votent non, il est annulé. Sinon, le plan est approuvé (article 13).",
          "Un tiers des électeur·ices peut aussi mettre un sujet au vote des représentant·es lors du plan mensuel suivant. Entre deux plans, une décision urgente peut être prise tout de suite par la présidence, qui la publie avec sa raison sous quarante-huit heures et la soumet à ratification à la session suivante. Une annulation ne remet pas en cause un contrat déjà conclu de bonne foi avec un tiers, et un refus de ratifier laisse valable un contrat déjà conclu (articles 13 et 14).",
        ],
      },
      {
        heading: "Aucun bénéfice, des rémunérations plafonnées",
        paragraphs: [
          "Aucun membre ni dirigeant·e ne reçoit une part des bénéfices ni un droit sur l'actif. Les excédents, eux, vont à la mission. Aucun financement ne donne de droit de vote ni de part des excédents, et l'association ne crée ni ne détient de filiale ni de participation dans une société à but lucratif (articles 18 et 19).",
          "Une rémunération est possible pour un travail réel, en proportion de ce travail. Elle ne dépasse jamais cinq fois le SMIC annuel brut à temps plein, la plus haute de l'association ne dépasse jamais trois fois la plus basse à temps de travail égal, et aucune n'est indexée sur les recettes ou les excédents. La rémunération de chaque dirigeant·e est votée à la majorité qualifiée du collège, sans que la personne concernée vote, et son montant est publié dans le rapport annuel. Tant que l'association relève du régime de la gestion désintéressée, les rémunérations des dirigeant·es respectent en plus les limites que la loi fixe à ce régime. Le collège peut décider d'en sortir à la majorité renforcée, et l'association ne délivre alors plus de reçus fiscaux (articles 20 et 21).",
          "Chaque année, le collège approuve les comptes à la majorité simple lors d'une assemblée annuelle, où les électeur·ices peuvent venir poser leurs questions. L'exercice va du 1er mai au 30 avril (article 1). Chaque année, l'association publie aussi un rapport sur ses comptes, ses dons, ses décisions, les limites connues de ses intelligences et ses erreurs graves (article 12).",
        ],
      },
      {
        heading: "Des modèles publiés, des soutiens sans pouvoir",
        paragraphs: [
          "Les modèles que l'association entraîne sont publiés avec leurs poids, leur code et la provenance de leurs données, au plus tard le jour où elle commence à les servir ou trois mois après la fin de leur entraînement, selon la date qui arrive en premier. Une exception doit être motivée, publiée, limitée dans le temps et votée à la majorité renforcée du collège (article 23).",
          "Aucun soutien ne donne de siège, de droit de vote, de veto ni d'accès exclusif ou anticipé aux modèles. Un soutien assorti de conditions n'est accepté que si le collège vote ces conditions à la majorité qualifiée, et ces conditions sont publiées (article 22).",
        ],
      },
      {
        heading: "Changer les règles, dissoudre l'association",
        paragraphs: [
          "Le collège tient sa première réunion après l'assemblée constitutive, et y adopte la première version de la constitution, à la majorité renforcée. La constitution et les statuts ne changent qu'à la majorité renforcée du collège, et les chartes à la majorité qualifiée du collège. Aucune modification des statuts ne peut permettre de distribuer des bénéfices ou d'attribuer l'actif à des membres, ni relever le plafond ou l'écart des rémunérations, ni affaiblir les règles de gestion désintéressée, d'indépendance et d'ouverture : elle peut seulement les rendre plus strictes. L'association ne peut se transformer qu'en une structure à lucrativité limitée qui reprend ces règles (articles 11 et 24, et article 8 de la constitution).",
          "Dissoudre l'association demande deux votes : la majorité qualifiée du collège, puis la majorité simple du corps électoral. Après une dissolution, l'actif net de l'association va à une ou plusieurs structures non lucratives à l'objet proche, jamais à un membre (article 25).",
        ],
      },
    ],
  },
} as const satisfies Localized<{ title: string; description: string; lead: string; bylawsLink: string; constitutionLink: string; statusTitle: string; status: string; blocks: Block[] }>;
