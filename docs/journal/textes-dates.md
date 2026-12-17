# Journal : textes fondateurs à jour et datés sur le site

Commencé le 17 décembre 2026. Écrit par Claude (Claude Code, Opus 5.5), session du 17 décembre 2026.

## La demande

Inaya, le 17 décembre 2026 : les statuts, la charte et la constitution ont été mis à jour dans Notion ; les reprendre sur le site. Et faire un système où ces textes sont marqués avec des dates, pour qu'un procès-verbal ou une réunion puisse s'y référer et qu'ils « fassent effet ». (Dicté : « constitutions » lu comme « la constitution », « procès-verbals » comme « procès-verbaux ».)

## Ce que j'ai observé (17 décembre 2026)

Notion (lu par le connecteur Notion) :

- Page « Textes fondateurs » (https://app.notion.com/p/42a5621246e281f4a6b5f096ee257bdf, modifiée le 17/12 à 11 h 43) : Notion fait foi, le site reflète ; on modifie Notion d'abord puis la copie du site. Le site publie la constitution en entier, la charte en entier, et un résumé des statuts écrit à la main (page governance), « la copie qui risque le plus de s'écarter ».
- Statuts (https://app.notion.com/p/4155621246e2819c87e4f4e4eca30271, modifiés le 17/12 à 11 h 15, marqués « Travail en cours, 15/12 ») : 25 articles en 8 titres. Nouveautés par rapport au résumé du site, repérées à la lecture : exercice du 1er mai au 30 avril (article 1), objet détaillé et utilité sociale ESS (article 2), siège fixé par la présidence (article 3), réunions, votes et signatures à distance (article 10), constitution à l'article 11, plan mensuel article 13, présidence article 15 (mandat de trois ans renouvelable par vote), trésorerie article 17, sortie de la gestion désintéressée article 21, modification article 24, dissolution article 25.
- Constitution (https://app.notion.com/p/4155621246e2812f8c21df065edbf660, modifiée le 15/12, « cinquième version du brouillon ») : 31 articles. Diffère du site au moins sur l'article 10 (la loi : lecture de bonne foi, cesser l'activité ou la poursuivre dans un autre pays), l'article 15 (réserves d'au moins six mois de dépenses), l'article 22 (« légitime défense, dans les limites que la loi lui reconnaît » au lieu de « la violence face à la violence ») et l'article 31 (renvoie à l'article 11 des statuts au lieu du 9). Comparaison complète encore à faire.
- Charte des intelligences (https://app.notion.com/p/4205621246e2810294d6efb64c0c8a0c, modifiée le 2/12, « Travail en cours, 22/11 ») : pas encore comparée mot à mot au site ; le site a été mis à jour le 14/12, donc probablement identique.
- Compte rendu de la première réunion du collège (https://app.notion.com/p/42a5621246e2810f9a57eff9acdf4a13) : la constitution puis la charte sont adoptées « dans leur version du [date], publiée à l'adresse [lien de la version adoptée] ». Le plan actuel : « Chaque texte est adopté dans une version datée, dupliquée au préalable en page "version adoptée du [date]" que plus personne ne modifie. » Encore à réunir : ces pages et leurs liens.
- Démarche « Association WIC 15 : mettre à jour le site » (https://app.notion.com/p/4375621246e281098025c3e3c5ce7eda, À faire) : reprendre le résumé des statuts avec les nouveaux numéros d'articles, la constitution et la charte ; plus tard, retirer « pas de dons ouverts » et « statuts en attente de relecture » et ajouter le lien de la collecte.
- Page « Site de Workers' Intelligence Commons » : un seul bandeau « brouillon » par texte.

Site (dépôt wic-www) :

- `apps/www/src/copy/constitution-text.ts` : la constitution en entier, en anglais et en français ; `copy/charter.ts` : la charte ; `copy/governance.ts` : le résumé des statuts en blocs. Pages `pages/[locale]/constitution.astro`, `charter.astro`, `governance.astro`. Aucune date de version n'apparaît sur ces pages, seulement un bandeau « brouillon ».
- Dernières modifications de ces fichiers : 14 décembre 2026 (commits 2346b07 et bd51ce3).
- Textes du site exportés en texte brut pour comparer : /tmp/claude-1000/s/755853098497/scratchpad/site-constitution.txt, site-charter.txt, site-governance.txt (temporaires).

## Mots du domaine

- Version consolidée : le texte complet tel qu'il est après toutes les modifications.
- Version en vigueur au [date], date d'entrée en vigueur : ce qu'utilise Légifrance pour qu'on cite un texte tel qu'il était un jour donné.
- Adresse permanente (permalien) : une adresse qui montre toujours le même contenu.

## Ce que je propose (pas encore validé)

Chaque version d'un texte reçoit une date et une adresse permanente qui ne change plus, par exemple /fr/constitution/2026-12-15. La page /fr/constitution montre la dernière version, avec sa date et la liste des versions (date, état : brouillon ou adoptée le … par …, lien vers le compte rendu). Un procès-verbal cite « la constitution dans sa version du 15 décembre 2026, publiée à l'adresse … ». Cela remplacerait ou doublerait les pages Notion « version adoptée du [date] » prévues.

Question en attente : ce modèle, et si les statuts sont publiés en entier sur le site.

## Réponse d'Inaya sur l'endroit des versions figées (17 décembre 2026)

Choix : sur le site, avec en plus « un moyen de confirmer légalement, entre guillemets, que ça a bien été fait, pour la non-répudiation ».

Ce que j'en tire (mes connaissances, non vérifiées en ligne à ce stade) :

- La non-répudiation a deux morceaux : prouver que tel texte existait tel jour sans avoir changé depuis (empreinte et horodatage), et prouver que le collège l'a adopté (le PV ou compte rendu signé ; l'article 10 des statuts permet la signature électronique).
- Lien entre les deux : le PV cite l'adresse datée ET l'empreinte SHA-256 du texte adopté. La signature du PV couvre alors l'empreinte, donc le texte exact.
- Horodatage gratuit : OpenTimestamps (ancré dans la chaîne Bitcoin, vérifiable par tout le monde, sans compte). Non qualifié au sens d'eIDAS : un juge peut l'admettre comme preuve, mais sans présomption.
- Horodatage qualifié eIDAS (article 41 du règlement 910/2014) : présomption d'exactitude de la date et d'intégrité, mais payant, chez un prestataire qualifié.
- Copie tierce datée du dépôt : Software Heritage archive les dépôts publics avec leur date.

Question suivante posée à Inaya : quel niveau de preuve.

## Choix du niveau de preuve (17 décembre 2026)

Inaya choisit le niveau gratuit : empreinte SHA-256 de chaque version affichée sur le site et citée dans le PV, horodatage OpenTimestamps (preuve .ots dans le dépôt), archive datée du dépôt chez Software Heritage. Pas d'horodatage qualifié eIDAS payant.

Faits vérifiés : le dépôt GitHub Workers-Intelligence-Commons/wic-www est public. `ots` n'est pas installé ; `uv`/`uvx` le sont (~/environment.md, section « Languages and build tools » : Python sans pip, `uv tool install`). Les routes du site sont `localePaths`/`pathFor` dans `apps/www/src/i18n/routes.ts` ; les actualités sont déjà des fichiers Markdown dans `src/content/news/`, précédent pour stocker des textes en Markdown.

## Proposition de « fini » et effets de bord envoyée pour le go (17 décembre 2026)

Décisions que je prends (à signaler) :

- Chaque version est un fichier Markdown du texte français, `apps/www/src/content/texts/<texte>/<date>.fr.md`, avec sa traduction anglaise à côté. L'empreinte porte sur le fichier français, servi tel quel à `/fr/<texte>/<date>.md`, pour que n'importe qui puisse la recalculer.
- La date d'une version est le jour où elle est figée sur le site : les trois premières versions datent du 17 décembre 2026.
- Un registre des versions (date, empreinte, état : brouillon ou adoptée le … par …, lien du compte rendu) ; `bun run ready` recalcule les empreintes et échoue si un fichier figé a changé.
- Les statuts sont publiés en entier (versions datées), en plus du résumé de la page governance, puisque le PV doit pouvoir les citer. Traduction anglaise des 25 articles, comme l'exige la règle du dépôt.

Checks de « fini », effets de bord et lieu d'arrivée (commit sur main, push GitHub, déploiement) : voir le message envoyé à Inaya, recopié ci-dessous en substance.

- Résolu : texte français identique à Notion (diff normalisé à zéro, hors bandeau Notion et section « À compléter » des statuts) ; adresses datées et page « dernière version + liste » ; empreinte affichée = sha256sum du fichier téléchargé sur le site en ligne ; preuve .ots par version (vérification complète seulement après confirmation Bitcoin, quelques heures) ; visite Software Heritage postérieure au commit ; chaque numéro d'article du résumé governance pointe le bon article ; traduction anglaise marquée comme traduction.
- Bien fait : `bun run ready` passe, règles du copy (inclusif, pas d'exclamation, casse), pas de JavaScript client, licences.
- Pas de triche : aucun texte modifié pour faire passer le diff, aucun check sauté, empreintes calculées sur le fichier servi.
- Effets de bord : statuts publiés en entier pour la première fois (brouillon, sans noms) ; commit public sur GitHub ; empreintes envoyées aux calendriers publics OpenTimestamps ; demande d'archivage Software Heritage ; client opentimestamps téléchargé dans le cache uv ; proposition de modifier dans Notion le brouillon de compte rendu et la page Textes fondateurs pour citer adresse + empreinte au lieu des pages « version adoptée » ; ce journal commité.

En attente : le go d'Inaya.

## Go d'Inaya (17 décembre 2026)

Go sur le plan, effets de bord compris (Notion inclus). Ajout d'Inaya : un suffixe « -1, -2 » après la date. Décision : le numéro est toujours présent, la première version du jour est `-1` (`2026-12-17-1`), pour qu'une adresse ne soit jamais ambiguë.

## Travail (17 décembre 2026)

- Textes français figés écrits depuis Notion : `apps/www/public/texts/{constitution,charter,bylaws}/2026-12-17-1.fr.md`. Ils commencent par un titre et la ligne « Version 2026-12-17-1, du 17 décembre 2026. », pour que l'empreinte couvre aussi l'identité de la version. Exclus du texte figé, parce que ce sont des notes de travail et non le texte : les bandeaux Notion (« Cette page fait foi », « Travail en cours… », la mention d'inspiration Anthropic/Kergoat de la constitution), et la section « À compléter avant la signature » des statuts.
- Décision : les fichiers figés sont dans `public/`, donc servis octet pour octet à `/texts/<texte>/<version>.fr.md` ; une adresse indépendante de la langue de l'interface.
- Charte : le texte du site est déjà identique à Notion (comparaison ligne à ligne, seuls les intertitres différaient à cause du filtre).
- Constitution : la comparaison complète avec le site montre 5 articles changés dans Notion : 10, 14 (nom déposé comme marque), 15, 22, 31.
- Traductions anglaises : constitution et charte reprises de l'anglais du site, les articles 10, 14, 15, 22 et 31 retraduits ; statuts traduits en entier, avec le vocabulaire anglais déjà utilisé sur la page governance (supporters, electors, representatives, college of representatives, electorate, presidency, founding meeting, simple/qualified/reinforced majority). `public/texts/*/2026-12-17-1.en.md`.
- Vérification indépendante par un agent (comparaison octet par octet avec `cmp`, texte Notion extrait du journal de session et non retapé) : les trois fichiers français sont identiques à Notion, une fois les exclusions prévues appliquées. Ni Notion ni les fichiers ne contiennent d'espace insécable ni d'apostrophe courbe. Copies de travail : /tmp/claude-1000/s/755853098497/scratchpad/notion-check/.
- Empreintes SHA-256 (fichiers français) : statuts 61226e85…3094, constitution e101b740…825c, charte 76a92d2f…f4ef. Registre : `apps/www/src/data/texts.ts`.
- Code : `src/texts/document.ts` (lit le Markdown des textes en sections, articles, paragraphes, listes), `src/texts/files.ts` (lit les fichiers, calcule l'empreinte), `src/copy/texts.ts` (textes des pages, anglais et français).
- Pages : `src/components/FoundingText.astro` (une version d'un texte, son état, sa table, la liste des versions avec empreinte, fichiers et preuve), `src/pages/[locale]/{constitution,charter,bylaws}.astro` (dernière version), `src/pages/[locale]/[text]/[version].astro` (version figée, noindex). Anciens fichiers de copie supprimés : `copy/constitution.ts`, `copy/constitution-text.ts`, `copy/charter.ts`. Statuts ajoutés au menu Gouvernance (`copy/ui.ts`).
- Test : `apps/www/test/texts.test.ts` (empreinte inchangée, nom de version dans le fichier, traduction et preuve présentes, mêmes articles dans les deux langues, aucun fichier hors registre).
- OpenTimestamps : client 0.8.0 lancé par `uvx --from opentimestamps-client ots`. `ots stamp` fait sur les trois fichiers français à 14 h 24 ; envoyés aux calendriers a.pool.opentimestamps.org, b.pool.opentimestamps.org, a.pool.eternitywall.com, ots.btc.catallaxy.com. Preuves en attente d'ancrage Bitcoin ; il faudra lancer `ots upgrade` sur les `.ots` dans quelques heures puis recommiter.
- Résumé des statuts (`copy/governance.ts`, anglais et français) : numéros d'articles ajoutés à chaque paragraphe ; mandat de la présidence corrigé (trois ans renouvelables par vote, au lieu de « pas de terme fixe, confirmée ») ; ajoutés : aucune condition de nationalité (art. 5), réunions et signatures à distance (art. 10), trésorerie (art. 17), exercice du 1er mai au 30 avril (art. 1), rapport annuel (art. 12), nouveau bloc « Des modèles publiés, des soutiens sans pouvoir » (art. 22 et 23). Bouton « Lire les statuts complets » sur la page governance.
- Pages de versions retirées du plan du site (`astro.config.mjs`), puisqu'elles sont en noindex.
- `bun run ready` passé une première fois (21 tests, mesures à 360/768/1280/1920 px dans les deux thèmes, licences). Captures regardées : un espace manquait dans l'encadré (« 2026.Ce texte »), corrigé.
- README (une phrase sur `public/texts/`) et AGENTS.md (règle : une version publiée ne change jamais) mis à jour.
- Deux agents en cours : vérification des faits et numéros d'articles du résumé et fidélité des traductions ; seconde passe d'écriture (inaya-writing-style) sur `copy/texts.ts` et les phrases nouvelles du résumé.
- Vérification des faits (agent) : aucun chiffre, majorité, durée ou votant faux dans le résumé ; anglais et français concordent ; traduction des statuts et des articles 10, 14, 15, 22, 31 de la constitution fidèle. Imprécisions corrigées : « siège » et « soutien » attribués à tort à l'article 18 (retirés, couverts par le bloc article 22) ; « participation » ajoutée à « filiale » (art. 19) ; « de bonne foi avec un tiers » ne vaut que pour l'annulation (art. 13), un refus de ratifier laisse le contrat valable (art. 14) ; la décision urgente est « soumise à ratification », pas ratifiée d'office ; « (article 7) » déplacé avant la phrase qui donne la raison du site ; dissolution : « actif net », « une ou plusieurs structures » ; titre « soumise au vote tous les trois ans » au lieu de « renouvelée », qui laissait croire à un renouvellement automatique. Non appliqué (points mineurs) : citer le préambule de la constitution dans le premier bloc.
- Seconde passe d'écriture (agent, skill inaya-writing-style) : 26 retouches dans `copy/texts.ts` et les phrases nouvelles de `copy/governance.ts`, sans changer de fait. Entre autres : trésorerie dans son propre paragraphe, « Revenir à la gouvernance » / « Return to governance », phrase de vérification coupée en deux, « selon la date qui arrive en premier » pour les deux délais de publication des modèles.
- `bun run ready` repassé après ces corrections : 0 erreur, 21 tests, mesures sans problème, licences acceptées.
- Commit f49594a « Publish the founding texts in dated versions that records can cite », approuvé par Inaya, poussé sur main. Déployé (wic-www version baf09b52…).
- Vérification sur le site en ligne : pour les trois textes, l'empreinte affichée sur /fr/<texte>/ est identique au sha256sum du fichier téléchargé à /texts/<texte>/2026-12-17-1.fr.md. Pages /fr/bylaws/, /en/bylaws/, pages de version et /fr/governance/ en 200.
- Défaut trouvé en ligne : les .md étaient servis sans charset (accents à risque dans un navigateur) et les .ots comme « modèle de tableur OpenDocument » (même extension). Corrigé dans `apps/www/public/_headers` (`/texts/*.md` en text/markdown; charset=utf-8, `/texts/*.ots` en application/octet-stream à télécharger), redéployé, vérifié par curl en contournant le cache (la première réponse venait du cache Cloudflare).
- `ots verify` sur les preuves téléchargées du site : « Pending confirmation in Bitcoin blockchain » pour les trois, attendu quelques heures après l'envoi. À faire plus tard : `uvx --from opentimestamps-client ots upgrade apps/www/public/texts/*/*.ots`, commit, déploiement. Les preuves en attente restent valables : `ots upgrade` les complète.
- Software Heritage : demande d'archivage de https://github.com/Workers-Intelligence-Commons/wic-www acceptée (n° 2772867, 13 h 31 UTC), visite en attente.
- Notion, modifié avec l'accord donné au go : « Compte rendu de la première réunion du collège » (le plan des pages « version adoptée du [date] » remplacé par l'adresse datée du site et l'empreinte ; les deux décisions citent numéro de version, adresse et empreinte ; « encore à réunir » mis à jour) ; « Textes fondateurs » (paragraphe sur les versions datées, lien vers les statuts en entier). Notion avait transformé une adresse à compléter en lien cassé : remplacée par du code.
- Non modifié dans Notion, à proposer à Inaya : le procès-verbal de l'assemblée constitutive pourrait citer la version et l'empreinte des statuts adoptés ; la page des statuts dit encore « le site en publie un résumé » ; la démarche « Association WIC 15 : mettre à jour le site » est encore « À faire » ; la page « Site de Workers' Intelligence Commons » ne liste pas la page Statuts.
- Commit e2334f3 « Serve the founding texts' files with the right types », approuvé, poussé. Software Heritage : visite réussie à 13 h 31 min 51 s UTC, après le push de f49594a, donc l'archive contient les textes et leurs preuves.
- Reste ouvert : `ots upgrade` des trois preuves une fois Bitcoin confirmé (quelques heures), puis commit et déploiement ; cette entrée du journal attend ce commit.

## Suite demandée par Inaya (17 décembre 2026, vers 13 h 35 UTC)

Demande : mettre à jour dans Notion ce qui restait (page du site, etc.), faire `ots upgrade`, dire tout de suite si quelque chose demande des informations à remplir. Question : peut-on vérifier en CI qu'un contenu publié n'a pas été modifié ?

- `ots upgrade` à 13 h 36 UTC : « Timestamp not complete », toujours en attente de Bitcoin. Relance en arrière-plan toutes les 10 minutes, au plus 6 heures (journal de la relance : /tmp/claude-1000/s/755853098497/scratchpad/ots-upgrade.log).
- Notion mis à jour : « Site de Workers' Intelligence Commons » (page Statuts dans la liste, décision sur les versions datées), « Statuts… : brouillon » (le site publie des copies en versions datées et un résumé), « Procès-verbal de l'assemblée constitutive » (première résolution : version, adresse et empreinte des statuts adoptés ; « encore à réunir » : l'exemplaire signé doit être exactement cette version), démarche « Association WIC 15 » (note : première partie faite le 17/12 ; statut passé de « À faire » à « En attente », la seconde partie attend la publication de l'association). Rien ne demande d'information à Inaya maintenant : les crochets ajoutés se remplissent depuis la section Versions du site le jour de la signature.
- Fait observé : la CI (`.github/workflows/ci.yml`) lance `bun run ready` à chaque push sur main et à chaque pull request, donc le test des empreintes y tourne déjà. Deux trous : un commit qui change à la fois un fichier figé et son empreinte dans `data/texts.ts` passe ; le déploiement se fait depuis la machine locale (`bun run deploy`), donc le site en ligne peut servir autre chose que le dépôt.
- Proposition faite à Inaya (en attente de réponse) : (1) en CI, comparer avec la version précédente de main : sous `public/texts/`, un fichier publié ne peut qu'être ajouté, jamais modifié ni supprimé, traduction comprise ; une preuve `.ots` peut seulement être complétée, et doit toujours attester la même empreinte ; (2) une tâche planifiée chaque jour qui télécharge les fichiers du site en ligne et vérifie leurs empreintes.
- Réponse d'Inaya : « Seulement la CI » (pas de tâche planifiée sur le site en ligne).
- Fait : `scripts/check-frozen-texts.ts`, lancé par `bun run frozen` et par `bun run ready`. Il compare `apps/www/public/texts/` avec un commit de base (FROZEN_BASE, sinon origin/main) : un fichier publié ne peut être ni modifié ni supprimé ; une preuve `.ots` peut changer seulement si elle atteste la même empreinte (lue dans son en-tête : 31 octets d'en-tête, version 0x01, opération SHA-256 0x08, puis les 32 octets de l'empreinte, vérifié sur la preuve des statuts). CI : `fetch-depth: 0` et FROZEN_BASE = base de la pull request ou commit d'avant le push.
- Essais du contrôle (base HEAD) : aucun changement → passe ; texte français modifié → échoue ; traduction supprimée → échoue ; preuve allongée avec la même empreinte → passe ; preuve d'un autre fichier → échoue ; base absente (premier push d'une branche) → passe avec un message ; base origin/main → passe. Fichiers remis en état après chaque essai. `bun run ready` passe avec ce contrôle.
- Ce que le contrôle ne couvre pas, choisi par Inaya : un déploiement local de fichiers différents du dépôt.
- Commit fe61acf « Refuse any change to a published version of the founding texts », approuvé, poussé. CI (run 50068846566) réussie : le contrôle a comparé avec e2334f3, 9 fichiers publiés intacts.
- Inaya a approuvé d'avance le message du commit des preuves complétées (« Complete the timestamp proofs of the founding texts ») : à la fin de la relance `ots upgrade`, commit des `.ots` et de cette entrée du journal, push, déploiement, puis `ots verify` sur les fichiers du site en ligne.

## Proofs completed (Claude, main session)

- The background `ots upgrade` loop exited 0: "Success! Timestamp complete" for the three French files.
- `ots info`: each proof now holds `BitcoinBlockHeaderAttestation(980552)`; the pending calendar attestations stay in the file.
- `ots verify` needs a local Bitcoin node, which this machine does not have. Instead, a script (opentimestamps library) computed each proof's commitment and compared it with the merkle root of block 980552 from blockstream.info: OK for all three. Block time: 17 December 2026, 13:49:10 UTC. File digests in the proofs match `src/data/texts.ts`.
- `bun run frozen`: 9 published files still hold what was published in origin/main.
- The `.ots.bak` files that `ots upgrade` leaves were deleted.
- Next: `bun run ready`, commit with the pre-approved message, push, CI, deploy, check the live proofs.

## Proofs published (Claude, main session)

- Commit 2ec5ec8 "Complete the timestamp proofs of the founding texts", message read back: no added lines. Pushed.
- CI run 50086499905: success; the frozen check accepted the completed proofs against fe61acf.
- `bun run deploy`: wic-www version ad23b0c0-0f6c-4833-af30-a2abd4b5d1ac.
- Live check: the first download right after deploying still served the old proofs; one minute later the three live `.ots` files were byte-identical to the repository, and each matched the merkle root of Bitcoin block 980552.
- Scratchpad files removed. No background job left. This entry is not committed.

## Version and fingerprints written into Notion (Claude, main session)

- Request: "Tu peux les mettre dans mon notion du coup, la version et le chat 256" (read "chat 256" as SHA-256).
- Procès-verbal de l'assemblée constitutive (https://app.notion.com/p/42a5621246e281f0a945f61f0b818378): first resolution now cites version 2026-12-17-1, `workers-intelligence-commons.org/fr/bylaws/2026-12-17-1/` and SHA-256 61226e85…3094 in full. "Encore à réunir": the signed copy must be exactly 2026-12-17-1; if the bylaws change, publish a new version and update the resolution.
- Compte rendu de la première réunion du collège (https://app.notion.com/p/42a5621246e2810f9a57eff9acdf4a13): first decision cites constitution 2026-12-17-1 with e101b740…825c, second decision cites charter 2026-12-17-1 with 76a92d2f…ef4f, both in full. "Encore à réunir" rewritten the same way.
- Both pages read back after editing: values match `src/data/texts.ts`. Other brackets (heure, date, lieu, votes, signature) untouched.

## Commands to publish, complete and verify versions (Claude, main session)

- User question: easy scripts to add a new version, "sign" it (the word is horodater, timestamp) and verify it, for us or for anyone. Answer given: none existed; timestamp is not a signature, the signature stays the record's.
- User choice: both publish and verify, without reading Notion: the command takes a path to a Markdown file the user prepares by hand.
- Built in `scripts/texts/`: `publish.ts` (`bun run text:publish <text> <french.md> <english.md>`: id from today in Paris and rank, version line written as line 3 (replacing one already there), files written, registry entry appended, `ots stamp`), `upgrade.ts` (`bun run text:upgrade`: upgrades proofs without a Bitcoin attestation, removes `.bak`), `verify.ts` + `ots-block.py` (`bun run text:verify [text] [id] [--local]`: SHA-256 against registry, proof digest, Bitcoin block merkle root from blockstream.info). `common.ts` shared.
- English file required by publish, because the site and tests need both languages.
- Registry `src/data/texts.ts` reformatted to one version per line; header comment now names the commands. README sentence added. Site copy `versions.verify` (en and fr) now points to opentimestamps.org and to `bun run text:verify`.
- Checks: verify on the live site, 3 OK (block 980552); --local OK; modified file → FAILED and exit 1; another text's proof → FAILED; publish of a test charter → 2026-12-17-2 then -3, line 3 right in both languages, site tests 24 pass; first line not a title → refused; upgrade on all-complete → "Every proof is complete"; on the test proofs → "still waiting"; verify on a pending proof → "waiting for Bitcoin". Test versions removed, registry restored. The two test digests were sent to the public OpenTimestamps calendars by `ots stamp`.
- `bun run ready`: 0 errors, 21 pass, frozen check passes, licenses accepted.
- Next: commit message to approve.
