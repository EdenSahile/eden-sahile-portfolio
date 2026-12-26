# Portfolio Eden Sahilé : mise en route pour Claude Code

Document de travail, à poser dans `docs/` du dépôt. Claude Code doit le lire au démarrage.

**Ce qui attend Eden est dans `docs/CE-QUI-ATTEND-EDEN.md`** : l'ordre de priorité et le brief
détaillé des 4 captures. Ce fichier-là est la seule source sur le sujet, à lire aussi au
démarrage.

Dernière mise à jour : 25 décembre 2026. Il décrit la maquette **telle qu'elle est aujourd'hui**,
après les ajouts du 18 et du 20 décembre (formulaire de contact, accordéons, navigation de
sections, bouton de retour en haut) et l'adaptation mobile du 24 décembre.

---

## 0. Ce qui est décidé

| Sujet | Décision |
|---|---|
| Stack | Next.js (App Router) + TypeScript + Tailwind |
| Contenu | fichiers dans le dépôt, un fichier par projet. Pas de base, pas de back office |
| Hébergement | Vercel, déploiement continu depuis GitHub |
| Images | `public/images/`, versionnées dans le dépôt |
| Vidéos | YouTube non répertorié, lecteur chargé au clic (`VideoDemo.tsx` fourni) |
| Formulaire | route API Next.js, adresse en variable d'environnement serveur |
| Service d'envoi | **Brevo**, appelé par son API REST, sans SDK. Clé API distincte de celle de Maison Buna, pour pouvoir en révoquer une sans casser l'autre |
| Thème | **mode sombre uniquement**. Un mode clair a été construit puis abandonné (voir §6) |
| Design | fond `#121211`, texte `#F2F2EE`, accent citron `#CFF245`, filets `#2A2A27` |
| Typographie | Instrument Serif (titres) + Instrument Sans (reste) |
| Pages | Accueil, Projets, Détail d'un projet, Parcours. Contact est une ancre sur l'accueil |
| Tests | la fonction de filtre et la validation du formulaire. Rien d'autre |
| Branches | travail sur branche, PR vers `main`, pas de commit direct |

**Règle de style à ne pas perdre** : aucune carte, aucune ombre portée, aucun arrondi sur les
images. Les séparations se font au filet d'un pixel. **Sous 768 px, les filets des listes de
`/parcours` passent en `--color-rule-strong`** : c'est le contraste qui monte, jamais
l'épaisseur. C'est cette contrainte qui évite l'effet « site généré », bien plus que la palette.

---

## 1. Les quatre pages, comportement par comportement

Cette section est le contrat. Si une de ces lignes n'est pas vraie dans le site intégré,
l'intégration n'est pas finie.

**Sur la liste des projets et les valeurs du filtre, c'est cette section qui fait foi, plus
la maquette.** Les 2 ont divergé volontairement : `maquettes/projets.html` montre 6 projets
dont un « Starter kit Claude Code » retiré depuis parce qu'il n'est pas finalisé, et des
puces de filtre issues d'un vocabulaire de tags abandonné. La maquette garde la main sur
**l'apparence**, elle ne l'a plus sur **ce contenu-là**. Un écart entre les 2 sur ces 2 points
précis n'est pas une dérive d'intégration, c'est la mise à jour attendue.

**Les 7 projets en ligne**, dans l'ordre d'affichage : StoryPilot AI, FlowDiff, Maison Buna,
Agent service client, Automatisation QA, Kommit et Crazy Burger. Cet ordre est celui de
`PROJECT_LIST` : il pilote l'accueil, `/projets` et la navigation « projet suivant ».

**Les puces de filtre se déduisent des projets réellement présents**, et non de
`PROJECT_TAGS`, qui ne donne plus que l'ordre d'affichage. Sans ça, un tag qu'aucun projet ne
porte afficherait un bouton qui ne renvoie rien.

### Commun aux quatre pages

- **En-tête** : pastille citron avec un « E », nom « Eden Sahilé », navigation
  Projets / Parcours / Contact, puis une pastille citron « Me contacter ». Identique partout,
  l'élément de la page courante en citron, les autres en `#B5B5AC`.
  **Une exception, l'accueil** : à partir de 1024 px et hors mouvement réduit, la barre y est
  collante. Au fil du scroll, un filet citron se trace dessous et « AI Product Builder »
  apparaît à droite du nom, pendant que le hero s'efface. Partout ailleurs, elle défile avec
  la page.
  **Sous 768 px**, elle fait 105 px : le nom, puis Projets, Parcours et Contact dessous, en
  cibles de 44 px. Le bouton « Me contacter » y est masqué, faute de place : le lien Contact mène
  au même endroit. **Critère : « Eden Sahilé » tient sur une seule ligne** dès 360 px, à vérifier
  aussi dans Safari iOS, qui ne rend pas les polices comme Chromium.
- **Contact** pointe vers `/#contact`, l'ancre du formulaire sur l'accueil, depuis n'importe
  quelle page.
- **Bouton de retour en haut** : carré de 48 px, arrondi 10 px, fixé en bas à droite à 28 px
  des bords, 16 px sous 768 px, fond citron, flèche sombre. Il flotte au-dessus du contenu, le
  chevauchement est voulu. En React, utiliser
  `ArrowUpIcon` de `lucide-react`, **pas** le SVG dessiné à la main dans la maquette (règle
  `icones.md`).
- **Appel au contact** : « Disponible pour un CDI. » en serif, et le bouton « Me contacter »
  plein citron juste après, sous un filet d'un pixel. **Le bouton reste à gauche** : poussé à
  droite, il passait sous le bouton de retour en haut. Il ferme `/projets`, chaque fiche projet, avant la
  navigation entre projets, et Parcours, où « Voir mes projets » s'y ajoute. C'est
  `components/ui/ContactCall.tsx`. **Ne pas le retirer des pages projets** : la barre n'y est pas
  collante, un recruteur qui finit de lire n'aurait plus aucun accès au contact à l'écran. Sur
  ces pages, il n'est pas dans les maquettes : c'est un ajout du 24/12/2026.
- **Pied de page** : il n'est **pas commun aux 4 pages**, contrairement à ce que ce document
  affirmait. Les maquettes en montrent **2 différents, sur 2 pages seulement** :
  - `parcours.html` : l'appel au contact ci-dessus, avec ses 2 boutons ;
  - `projet-detail.html` : une navigation entre projets, « Tous les projets » à gauche et
    « Projet suivant, <nom> » à droite.
  - `index.html` et `projets.html` n'ont **aucun** pied de page.
  Ce sont donc 2 composants distincts, chacun dans son dossier d'écran : `CareerFooter` et
  `ProjectNav`. Seul l'appel au contact affiché par `CareerFooter` vient de `ui/`. Un relecteur
  qui trouve un pied de page absent de l'accueil ne signale pas une dérive : c'est la maquette.

### Accueil

1. **Bandeau de chiffres** : 4 blocs autour du titre, 2 à gauche, 2 à droite.
   50+ / 06 / 07 / 04, dans cet ordre, chiffre en Instrument Serif 46 px, légende en 11 px capitales
   espacées, couleur `#85857C`. Dans le HTML, ils viennent **après** les boutons, pour qu'un
   lecteur d'écran annonce le titre d'abord. Ils n'encadrent le titre qu'à partir de 1024 px ;
   en dessous, ils s'affichent sous les boutons, sur 2 colonnes.
2. **Titre** : « Je transforme un besoin flou *en produit IA qui tourne*. » La partie en
   italique **et le point final** sont en citron.
3. **Sous-titre** : « AI Product Builder et Product Owner. Plus d'allers-retours entre la
   personne qui définit et celle qui construit. » Texte écrit à la main par Eden, à reprendre
   au mot près.
4. **Deux appels à l'action** : « Voir mes projets » plein citron, « Mon parcours » en contour.
5. **Bande de trois vignettes** cliquables vers le détail du projet, image en 4/3, recadrage
   `object-position: left top`, filet `#2A2A27` qui passe au citron au survol. La bande est
   volontairement rognée à 270 px de haut. Sous 1024 px, les vignettes s'empilent en pleine
   largeur : en 3 colonnes, elles seraient illisibles.
6. **Travaux récents** : 2 projets, chacun avec titre serif 32 px, description, les 2 liens
   « Voir la démo » et « En savoir plus », et les tags alignés à droite. **Seul le premier porte
   son image**, en 1175 × 600 pleine largeur : le second est rendu en version compacte, son
   visuel restant visible dans la bande de vignettes. Un filet d'un pixel sépare les 2.
7. **Formulaire de contact**, ancre `#contact`. Voir §2.

**Tailles sous 768 px** : titre 48 px, « Parlons de votre produit » 36 px, chiffres 36 px, projet
mis en avant 28 px. Les autres textes ne changent pas.

**Les titres des 3 autres pages passent à 40 px sous 768 px** (`--text-title`) : `/projets` (62 px au-dessus),
`/parcours` (72 px) et une fiche projet (66 px). Une seule valeur pour les 3 : l'écart qui les
sépare au-dessus de 768 px ne se perçoit pas, on ne voit jamais 2 de ces pages en même temps.
48 px reste au seul héros de l'accueil, qui doit dominer. Le choix de 40 px est contraint par
« Automatisation », le mot le plus large du site, qui mesure **6,535 px de large par px de
taille de police** : à 44 px il fait défiler un écran de 320 px.

Le titre d'une fiche porte en plus **`hyphens-auto`**, qui le coupe avec un trait d'union au
lieu de le laisser sortir de l'écran. C'est le seul des 3 dont le texte est une donnée qui peut
s'allonger, et `lang="fr"` sur le `<html>` est ce dont la coupure a besoin. Aucun titre actuel
n'est coupé à 360 ni à 375 px : la seule coupure va de 320 à 341 px, sur « Automatisation QA »
(mesuré dans Chrome, de 320 à 1280 px).

**Rythme vertical sous 768 px**, sur l'accueil et Parcours : 88 px entre 2 sections
(`--spacing-section`), et toujours plus d'espace autour d'un filet qu'à l'intérieur du bloc
qu'il sépare. Sinon l'œil découpe le bloc au lieu de voir la séparation.

### Projets (liste)

- **Recherche par techno ou par sujet**, champ contrôlé, sans tenir compte de la casse ni des
  accents. Elle porte sur le nom, les 2 accroches, les tags, la stack et le résumé du rôle, jamais
  sur les longs textes, qui citent des mots pour dire leur absence. Elle compare des débuts de
  mots : « ci » ne trouve pas « spécialité ». Toute ponctuation sépare 2 mots, comme
  l'espace, sauf le trait d'union, qui disparaît : « no-code » se lit « nocode ». Les mots cherchés
  doivent tous être dans le projet. Les fautes de frappe ne sont pas tolérées.
- **Les écritures à confondre sont dans une liste explicite**, `EQUIVALENCES`, dans
  `src/logic/projects/filter/filter.ts` : « reactjs » = « react », « nodejs » = « node js ». Elle
  s'applique au texte cherché **et** aux fiches : une fiche qui écrit « React.js » et une autre
  « React » se trouvent donc toutes les 2, quelle que soit la saisie.
  - **Chaque ligne porte sa raison en commentaire et a son propre test.** Sinon, quelqu'un
    supprimera « typescript js » en croyant nettoyer.
  - **Une écriture qui manque s'ajoute à la liste, jamais par une règle qui devine.** Le
    25/12/2026, 3 règles de ce genre ont été retirées : chaque correction créait de nouveaux
    défauts. « ETL » trouvait 2 projets à cause de « et l… ».
  - **« JS » est un critère comme un autre** : « RAG, JS » ne trouve rien, aucun projet n'a les 2.
- **La stack s'affiche sur chaque ligne**, sous les tags : elle est cherchable, donc visible.
- **Filtre par tag**, sélection unique, valeurs : Tous, puis **les seuls tags portés par un
  projet présent**, dans l'ordre de déclaration de `src/data/tags.ts` : Produit IA, Agent IA,
  RAG, Automatisation, Full stack, B2B, Mission client, Code manuel. `PROJECT_TAGS` donne
  l'ordre, pas la liste. Le tag actif est en aplat citron, les autres en contour. **Hauteur
  minimale 44 px** sur chaque puce. Aucun projet n'est sans tag, et **une puce qui ne renvoie
  rien est un défaut** : c'est la raison même pour laquelle les puces se déduisent des projets.
  Avec les 7 projets en ligne, les 8 puces s'affichent, et aucune ne manque.
- La recherche et le tag **se combinent**.
- **État vide, 2 cas.** Rien ne correspond nulle part : « Voir tous les projets » vide la recherche
  et le tag. Seul le tag bloque : le message donne le nombre de projets trouvés sans lui, et
  « Retirer le filtre » garde la recherche.
- **Aucune image sur cette page, pour aucun projet**, tant que les 7 n'en ont pas une. Remplir
  3 lignes sur 7 donnerait une page qui a l'air cassée. Les cadres vides de la maquette, qui
  portaient « Capture FlowDiff », ont été supprimés le 24/12/2026 : ils n'affichaient rien.
  **Quand les 7 projets ont un `cardImage`** : le rendre obligatoire dans `src/types/project.ts`,
  pour qu'un projet sans image ne compile plus, puis l'afficher dans `ProjectRow.tsx` avec
  `next/image`, en 16/10 et 200 px de large comme dans la maquette, en pleine largeur sous
  768 px.
- Chaque ligne porte **« En savoir plus », toujours**, précédé des liens propres au projet
  (`links`), de 0 à 3. Un projet sans lien n'affiche que « En savoir plus » : il n'y a pas
  2 emplacements fixes.

### Détail d'un projet

Titre, tags, deux boutons, puis une liste de méta-données, une image en bandeau, et les
sections : Le problème, Mon rôle, Décisions produit (quatre entrées numérotées), Le résultat.
Un encart Stack sur le côté. En bas, une galerie pour les captures **autres** que celle du
bandeau (`images-projet.md`) et les vidéos : elle n'apparaît que si la fiche en a. Les captures
sont en 4/3 sur 2 colonnes, empilées sous 768 px ; seule sur sa ligne, une capture la prend en
entier, en 16/9.

**Sous 768 px, le tableau Type / Statut / Période / Mon rôle empile l'étiquette au-dessus de la
valeur, et garde une marge à droite** pour que le bouton de retour en haut ne couvre pas les
valeurs longues. Elle se calcule à partir de la taille du
bouton, de sa distance au bord et de la gouttière : 48 + 16 - 40 = 24 px.

### Parcours

C'est la page la plus riche, ~6200 px de haut.

1. **Introduction** : titre « Mon parcours » en serif 72 px, 40 px sous 768 px, trois paragraphes écrits à la main
   par Eden (à reprendre au mot près), et son portrait en cercle de 260 px à droite, centré sous le texte en dessous de 856 px, la largeur à partir de laquelle les 2 tiennent côte à côte.
   Le bloc de texte occupe toute la largeur disponible jusqu'à la photo, **sans `max-width`**.
2. **Navigation de sections collante** : trois puces, Expérience / Compétences / Formation,
   dans une barre qui reste en haut pendant tout le défilement. Elles pointent vers des ancres.
   La puce de la section courante passe en citron. La marge d'ancre et le seuil de la puce se
   dérivent tous 2 de la hauteur réelle de la barre, mesurée par `SectionNav.tsx`.
   **Limite acceptée, à ne pas signaler en revue** : sur une fenêtre de plus de 1 440 px de haut
   environ, accordéons repliés, un clic sur Compétences allume Formation. La page bute en bas
   avant que le titre atteigne la barre, et aucun réglage de seuil n'y change rien.
3. **Trois séparateurs de section** : un filet citron continu de 2 px sur toute la largeur,
   puis le nom de la section en Instrument Serif 34 px. Les filets internes aux listes font
   1 px en `#2A2A27` : deux épaisseurs, deux niveaux de hiérarchie.
4. **Expérience** : 15 postes, **tous repliés** au chargement, à toutes les largeurs. Chaque ligne se
   déplie au clic, avec un `+` ou un `−` à droite. Deux boutons en haut, « Tout déplier » et
   « Tout replier », qui agissent sur les 15 sans exception.
   Chaque ligne : période en citron et entreprise à gauche sur 220 px, intitulé en 25 px et
   contrat / lieu à droite. Le détail s'ouvre sous la ligne, aligné sur la colonne de droite.
5. **Compétences** : quatre lignes, Produit / IA / Automatisation / Tech.
6. **Formation** : 7 formations, **toutes fermées** au chargement, même mécanique de `+`.
   Le titre affiche la formation, l'école passe en seconde ligne sous la période.

---

## 2. Le formulaire de contact

Absent de la version précédente de ce document. C'est la seule partie du site qui a besoin
d'un serveur.

**Champs** : Prénom, Nom, Email, Objet, Message. Chacun avec un libellé en 12 px capitales
espacées et un placeholder. Pas de bordure, seulement un filet sous le champ.
**Bouton** « Envoyer » plein citron. **Confirmation** affichée sous le formulaire, sur un
aplat citron avec texte sombre.

**Architecture attendue**

```
src/app/api/contact/route.ts      la route POST, côté serveur uniquement
src/logic/contact/validation/     validation pure, testée
.env.example                      le gabarit, commité, sans aucune valeur
.env.local                        les vraies valeurs, jamais commité
```

**Les 3 variables, aux noms exacts.** Aucune n'est préfixée `NEXT_PUBLIC_` : ce préfixe les
ferait entrer dans le bundle envoyé au navigateur.

| Variable | Ce qu'elle porte |
|---|---|
| `BREVO_API_KEY` | la clé API Brevo, onglet SMTP & API |
| `CONTACT_EMAIL` | l'adresse qui reçoit les messages |
| `CONTACT_SENDER_EMAIL` | l'expéditeur, qui doit être **vérifié dans Brevo**, sans quoi Brevo refuse l'envoi |

**Trois règles non négociables**

1. L'adresse de destination du formulaire ne doit **jamais** apparaître dans le code client,
   ni dans une variable préfixée `NEXT_PUBLIC_`. Elle vit dans une variable serveur lue
   uniquement par la route API. La maquette n'affiche d'ailleurs aucune adresse en clair,
   volontairement : un lien LinkedIn la remplace, pour ne pas se faire moissonner.
2. La validation se fait **des deux côtés**. La fonction pure dans `logic/` sert au client
   et à la route.
3. Prévoir une protection anti-robot. Un champ piège masqué suffit pour commencer ;
   un service comme Turnstile si le spam arrive.

**Service d'envoi : Brevo**, déjà utilisé sur Maison Buna, donc avec un expéditeur vérifié.
Appelé par un `POST` JSON sur `https://api.brevo.com/v3/smtp/email`, avec la clé dans
l'en-tête `api-key`. **Pas de SDK** : l'appel tient en un `fetch`, et le projet a peu de
dépendances.

**Quand une variable manque**, la route ne plante pas : elle écrit dans le journal du serveur
le nom des variables absentes, jamais leur valeur, et répond `503` avec « L'envoi est
momentanément indisponible. Réessaie plus tard. ». Le serveur de développement continue de
tourner. C'est l'état normal tant que la clé n'est pas posée sur Vercel.

---

## 3. La configuration Claude Code : le relevé des décisions

**Tout est adapté, en place et vérifié.** Les fichiers réécrits ont été copiés dans
`.claude/`, et le dossier `docs/claude-a-remplacer/` qui les portait n'existe plus.

Cette section n'est pas une liste de travaux : c'est le relevé des décisions, pour qu'on
sache pourquoi chaque fichier est dans l'état où il est.

### Réécrit pour ce projet

| Fichier | Ce qui a changé |
|---|---|
| `rules/architecture-frontend.md` | refait pour l'App Router : `src/app/`, routes API, plus de `lib/api/` ni de contrat partagé. Section ajoutée sur les composants serveur et clients |
| `rules/ui.md` | refait à l'envers : interdit les bibliothèques de composants au lieu d'imposer shadcn. Ajoute les contraintes visuelles qui font l'identité, et la règle de ne jamais arrondir une valeur |
| `rules/button.md` | la règle du curseur vient de `globals.css`, plus du flag `--pointer` de shadcn |
| `rules/code-naming.md` | section sur le contrat d'API retirée. Ajout : le code est en anglais, le contenu affiché reste en français |
| `rules/files.md` | exception kebab-case de shadcn retirée, exception `e2e/` retirée, noms réservés de Next.js ajoutés |
| `rules/icones.md` | référence à `components.json` retirée. **Ajout important** : les `<svg>` des maquettes sont à remplacer par leur icône Lucide, pas à recopier |
| `rules/imports.md` | le câblage de l'alias passe de trois réglages Vite à un seul, `paths` dans `tsconfig.json` |
| `rules/perimetre-frontend.md` | paragraphe backend retiré. **Ajout** : `.env.local` ne se recopie jamais ailleurs |
| `rules/tests.md` | sections Backend et End-to-end retirées. **Ajout** : le périmètre réel, deux fonctions et sept tests |
| `skills/write-ui/SKILL.md` | étape 1 remplacée : lit `maquettes/` au lieu d'appeler Figma. Toute la section MCP retirée. Étapes 2 à 5 conservées. **Complété** : les rules `files.md`, `imports.md`, `code-naming.md`, `button.md` et `commentaires.md` y sont citées, et chaque compte de la maquette (4 pages, 15 expériences, 7 formations) est adossé à son fichier source pour servir de somme de contrôle |
| `skills/setup-cd/SKILL.md` | **réécrit**, pas adapté : ses deux plus grosses sections étaient le piège des variables `VITE_` et l'auth cross-origin avec un backend Render. Vercel détecte Next.js tout seul, ce qui reste tient en cinq étapes |
| `skills/open-pr/SKILL.md` | `dev` devient `main`, référence à Vite retirée, paragraphe e2e retiré |
| `skills/merge-pr/SKILL.md` | **toute la moitié Notion retirée** : identifiant de base, extraction du token de branche, passage en `TO TEST`. Le garde-fou de merge est conservé, c'est ce qui valait la peine |
| `skills/review-code/SKILL.md` | `dev` devient `main`, Notion et e2e retirés. **Ajout** : quatre zones à surveiller propres à ce projet, dont la fuite de l'adresse de contact côté client |
| `skills/setup-ci/SKILL.md` | **le verdict précédent de ce document était faux.** Il annonçait « vérifié ligne à ligne, rien à y toucher », alors que 3 traces Kommit subsistaient : l'entrée « ticket Notion », l'exemple `CI kommit-backend`, et une question sur les niveaux de test proposant intégration et e2e. Corrigé : ce projet n'a que de l'unitaire Vitest sur `src/logic/`, écrit en dur. La règle Postgres / `DATABASE_URL` / migration est retirée, et les occurrences de branche sont passées à `main`. La question « vers quelle branche vont tes PR ? » disparaît aussi : la §0 et `open-pr` la fixent déjà, la poser créait un risque de divergence |
| `agents/code-reviewer.md` | **absent des tableaux précédents, et jamais adapté.** Il comparait face à `dev`, une branche qui n'existait pas : `/review-code` aurait planté au premier usage. Corrigé : comparaison face à `main`, exemples de défauts refaits sur ce projet, résumé de `ui.md` inversé (il prescrivait shadcn, la rule l'interdit), les 12 rules citées au lieu de 6, et 8 points de vigilance propres à ce site remplaçant ceux qui visaient un backend et Better Auth |
| `settings.json` | **c'est celui d'Eden, inchangé.** Il manquait au dossier copié : sans lui, aucun hook ne se déclenche |

### À garder tel quel, sans y toucher

| Fichier | Pourquoi |
|---|---|
| `rules/commentaires.md` | ne dépend d'aucune stack |
| `rules/pnpm.md` | idem |
| `rules/tests-arrange-act-assert.md` | idem |
| `hooks/lint.sh` | **vérifié**. Fonctionne à une condition : accepter ESLint quand `create-next-app` le propose, sinon `pnpm lint` n'existe pas |
| `hooks/fix-ci.sh` | surveille la CI et ouvre une session de correction. Indépendant de la stack |
| `hooks/protect-tests.sh` | **ne pas le retirer** : il protège les tests pendant la session lancée par `fix-ci.sh`, qui l'active en posant `IS_FIX_CI_SESSION`. Les deux vont ensemble |

### À ne pas reprendre

| Fichier | Pourquoi |
|---|---|
| `rules/figma-design-to-code.md` | il n'y a pas de Figma ici. La source est le HTML de `maquettes/` |
| `skills/write-tests`, `write-code` | ce projet a **sept tests et deux fonctions**. `write-tests` orchestre trois sous-agents dont deux n'auraient rien à faire. La discipline test-first est conservée, elle, dans les étapes 5 et 6 ci-dessous |
| `skills/run-ticket`, `start-ticket` | ils déroulent un workflow de ticket Notion. Il n'y a pas de tickets ici |
| agents `test-planner`, `unit-test-writer`, `smoke-test-writer`, `e2e-test-writer` | même raison. **Le risque n'est pas la lenteur mais l'invention** : un planificateur de tests à qui on donne deux fonctions en trouvera dix à tester, et chacune sera à maintenir |
| agents `mockup-code-fetcher`, `mockup-flow-describer` | ils n'existent que pour aller chercher du Figma |

### Un piège à connaître

**Ne pas renommer `perimetre-frontend.md`.** Une version antérieure de ce document conseillait
de le renommer en `perimetre.md`. C'est faux : `open-pr` le cite nommément dans ses règles,
et le renommer casserait la référence.

---

## 4. Le dossier `maquettes/`

Quatre pages en HTML autonome, générées depuis le canvas, avec leurs images et un
`LISEZMOI.md`. **Il n'y a rien à exporter.**

| Fichier | Page | Hauteur à 1280 px |
|---|---|---|
| `index.html` | Accueil | 2645 px |
| `projets.html` | Projets | 1691 px |
| `projet-detail.html` | Détail d'un projet | 3713 px |
| `parcours.html` | Mon parcours | 6418 px |

Les pages s'ouvrent au double-clic, sans serveur. Les quinze expériences et les sept
formations sont écrites en dur dans `parcours.html`.

**Les images** sont dans `maquettes/images/`, en chemins relatifs pour que les pages
s'affichent telles quelles. Dans le projet, elles vont dans `public/images/` et les chemins
passent en absolu. `flowdiff-apercu-large.png` et `flowdiff-tableau-de-bord.png` sont le
même fichier, un seul suffit.

**Ce que le HTML statique ne montre pas** : les pages sont figées dans leur état par défaut.
Formulaire inerte, filtres inertes, accordéons dans leur position initiale, puces de
navigation qui ne s'allument pas. La section 1 décrit chacun de ces comportements.

**Le HTML fait foi pour l'apparence, la section 1 fait foi pour le comportement.** Aucune des
deux sources ne se devine depuis l'autre.

---

## 5. L'ordre des commandes dans Claude Code

**La logique passe avant l'interface, et la CI avant le plus gros changement.** Les étapes 5
et 6 ne dépendent pas des maquettes : les faire d'abord permet à la CI d'exister au moment
où `/write-ui` arrive, au lieu de la poser après coup sur du travail déjà livré.

### Rythme des branches

Le §0 impose de travailler sur branche, avec PR vers `main`. Cela ne veut pas dire une PR
par étape, ce qui serait ingérable. Quatre branches suffisent :

| Branche | Étapes |
|---|---|
| `chore/socle` | 1 à 4 : projet, configuration, thème, modèle de contenu |
| `feat/logique` | 5 à 7 : filtre, formulaire, CI |
| `feat/interface` | 8 à 10 : intégration, vidéo, finitions |
| `chore/deploiement` | 11 à 12 : déploiement, revue, contrôle final |

### Étape 1 : Créer le projet

```
Crée un projet Next.js avec l'App Router, TypeScript et Tailwind, dans le dossier courant.
Pas de shadcn, pas de bibliothèque de composants.
Initialise git et fais un premier commit.
```

Répondre **oui** à ESLint (sinon pas de `pnpm lint`, et le hook `lint.sh` échoue), **oui** au
dossier `src/` (toute l'architecture en dépend) et **oui** à l'alias `@/*`.

Puis à la main : créer le dépôt sur GitHub et le pousser.

### Étape 2 : Poser la configuration

**Fait.** `.claude/` est en place : 12 rules, 6 skills, l'agent `code-reviewer`, les 3 hooks
et le `settings.json` sans lequel aucun hook ne se déclenche. Le dossier
`docs/claude-a-remplacer/` qui portait les fichiers réécrits n'existe plus, il n'y a donc
plus rien à copier.

Reste à vérifier une seule fois que les 3 hooks sont exécutables (`ls -l .claude/hooks/`
doit montrer `x`).

La section 3 dit ce qui a changé dans chaque fichier, et pourquoi.

### Étape 3 : Le thème et les polices

**Fait.** `src/app/globals.css` porte le thème, en remplacement de celui que
`create-next-app` avait généré, et les polices sont câblées. La commande qui a servi, pour
mémoire :

```
Configure next/font pour Instrument Serif et Instrument Sans.
Instrument Serif doit charger normal ET italique : le titre de l'accueil utilise une
italique, qui serait sinon synthétisée par le navigateur.
Ne charge pas les polices par un lien Google Fonts.

Attention au conflit de variables : next/font pose sa variable sur <html> via une classe,
et Tailwind pose les tokens @theme sur :root, qui est le même élément. Même spécificité,
donc l'ordre des feuilles de style tranche, et il n'est pas garanti. Passe par un nom
intermédiaire (--font-instrument-serif) que --font-display consomme ensuite.

Mets aussi lang="fr" et le titre réel de la page.
```

**Règle de token** : une valeur qui revient trois fois ou plus est un token. Un cas unique
reste en valeur arbitraire (`text-[70px]`). Ne pas créer un token par valeur.

### Étape 4 : Le modèle de contenu

```
Crée le type Project dans src/types, et un fichier par projet dans src/data/projects/.
Un projet porte : slug, titre, accroche, type, statut, période, problème, rôle,
décisions produit (liste), résultat, stack (liste), tags (liste), url de démo,
url de dépôt, image de couverture, médias.
Crée les 6 fichiers avec le contenu que je te donnerai, un par un.
```

### Étape 5 : La logique de filtre, avec ses tests

```
Écris d'abord les tests, dans src/logic/projects/filter/filter.test.ts, en Vitest,
selon .claude/rules/tests-arrange-act-assert.md. Ils doivent couvrir :
1. une recherche vide et le tag "Tous" renvoient tous les projets
2. la recherche filtre sur le nom, sans tenir compte de la casse
3. un tag ne renvoie que les projets qui le portent
4. recherche et tag se combinent
Puis écris filter.ts jusqu'à les faire passer au vert.
```

C'est ici que Vitest entre dans le projet, et donc que le script `pnpm test` apparaît.

### Étape 6 : Le formulaire de contact

```
Lis la section 2 de docs/MISE-EN-ROUTE.md.
Écris d'abord src/logic/contact/validation/validation.test.ts : champs obligatoires,
format d'email, longueur minimale du message. Puis validation.ts.
Crée ensuite la route src/app/api/contact/route.ts, qui valide à nouveau côté serveur
et envoie le message à l'adresse lue dans la variable d'environnement CONTACT_EMAIL.
L'adresse ne doit jamais atteindre le bundle client.
Ajoute un champ piège masqué contre les robots.
```

### Étape 7 : La CI

```
/setup-ci
```

**Placée ici et pas plus tard** : les trois scripts existent enfin (`lint`, `build`, `test`),
et tout ce qui suit, à commencer par l'intégration des maquettes, sera couvert au lieu de
partir sans filet.

### Étape 8 : Intégrer les pages

Les maquettes sont déjà dans `maquettes/` : quatre pages en HTML autonome, avec leurs images
et un `LISEZMOI.md`. Rien à exporter.

```
/write-ui
```

Le skill lit les maquettes et la section 1 de ce document, analyse, puis **présente un arbre
de fichiers et s'arrête pour validation** avant d'écrire la moindre ligne. C'est cet arrêt
qui compte : ne pas le sauter.

#### Les 2 vérifications à faire une fois le formulaire intégré

Elles ne peuvent pas être faites à l'étape 6, parce que le composant n'existe pas encore.
Elles ne sont donc pas des redites : **c'est ici, et seulement ici, qu'elles ont un sens.**

**1. Relancer la preuve de non-fuite, après `pnpm build`.** Tant qu'aucun composant client
n'importe la validation, la preuve passée à l'étape 6 est triviale. C'est à l'étape 8, quand
le formulaire importe `validation.ts`, qu'un mauvais import peut entraîner la clé ou
l'adresse dans le bundle. Les 4 recherches doivent toutes revenir vides :

```
grep -rl BREVO_API_KEY .next/static/
grep -rl CONTACT_EMAIL .next/static/
grep -rl CONTACT_SENDER_EMAIL .next/static/
grep -rli edensahile .next/static/
```

Au moindre résultat, la cause est presque toujours la même : un `process.env` lu depuis un
composant au lieu de la route, ou un module serveur importé par erreur dans un fichier
`'use client'`.

**2. Vérifier que le composant importe la MÊME fonction que la route, pas une copie.** Les 2
imports doivent pointer le même fichier :

```
grep -rn "logic/contact/validation" src/
```

On attend exactement 2 résultats hors tests : `src/app/api/contact/route.ts` et le composant
du formulaire. **Une fonction de validation réécrite dans le composant est un défaut
bloquant** : les 2 copies divergeront, et le visiteur verra un formulaire accepté côté
client puis refusé côté serveur, sans comprendre pourquoi.

### Étape 9 : Le lecteur vidéo

Poser `VideoDemo.tsx` dans `src/components/ui/`, puis :

```
Branche VideoDemo sur la page de détail d'un projet, pour les projets qui ont une vidéo.
Utilise next/image avec la prop fill : le parent est déjà en position relative.
```

### Étape 10 : Les finitions que la maquette ne peut pas faire

```
1. Sur la page Parcours, passe en citron la puce de la section visible dans la barre
   collante, avec un seuil dérivé de la hauteur mesurée de cette barre.
2. Vérifie qu'aucun SVG écrit à la main ne subsiste : tous doivent venir de lucide-react.
3. Pour les ancres, utilise scroll-margin-top en CSS. La maquette utilise une ancre
   décalée par position relative, qui était un contournement du canvas et n'a pas lieu
   d'être ici.
4. Ajoute scroll-behavior: smooth, sous garde prefers-reduced-motion.
```

### Étape 11 : Déploiement, revue, PR

```
/setup-cd
```

**Brancher le verrou de publication sur la commande de build de Vercel**, et pas ailleurs :

```
Build Command :  pnpm check:publication && pnpm build
```

`scripts/checkPublication.mjs` refuse la publication tant qu'un marqueur `[À RÉDIGER]`
subsiste dans `src/`, ou qu'une image référencée dans `src/data/projects/` est absente de
`public/`. Il sort en 1, ce qui interrompt le build Vercel : **le site ne part pas en ligne.**

Ce verrou ne va **ni dans `pnpm build`**, lancé en local à longueur de journée, **ni dans la
CI des PR** : toutes les PR seraient rouges tant que les 7 fiches ne sont pas écrites, et
`merge-pr` refuse une CI rouge. Ce n'est pas un contrôle de qualité du code, c'est un verrou
de publication, et il n'a de sens qu'au moment de publier.

**La vérification du déploiement est revenue dans `merge-pr`**, le 22/12/2026, une fois le
projet Vercel créé. Elle en avait été retirée parce qu'avant cette étape-ci, elle annonçait
un déploiement qui n'avait pas lieu. Elle y est maintenant à l'étape 6, conditionnée à
l'existence du déploiement et non comme une affirmation systématique : le skill lit l'état
réel et distingue 4 cas, en ligne, refusé par le verrou, en échec pour autre chose, et
toujours en cours après 3 minutes. Tant que les fiches ne sont pas écrites, c'est le cas
« refusé par le verrou » qui sort à chaque merge, et c'est l'état normal.

Son premier passage réel, le même jour, a montré que lire l'état juste après le merge ne
donne jamais de réponse : Vercel démarre le build après le merge, et 9 secondes plus tard
il était en `● Building`. Le skill attend donc avec `vercel inspect --wait`, dont le délai
par défaut est de 3 minutes, et pas avec une boucle de sondage écrite à la main. Mesures du
jour : 4 builds de production, 18, 21, 22 et 25 secondes.

```
/review-code
```
Corriger les constats bloquants, puis `/open-pr`, et après CI verte `/merge-pr`.

### Étape 12 : Le contrôle final

L'étape 5 de `write-ui` a déjà fait la comparaison visuelle, la passe responsive et la passe
accessibilité. Ce contrôle-ci est la relecture de fin, sur le site assemblé et déployé :

```
Lance le site en local et vérifie, avec Playwright :
1. le rendu des quatre pages à 360, 768 et 1280 px, en comparant chacune à son fichier
   de maquettes/, et signale tout écart de mise en page
2. les comportements de la section 1 de docs/MISE-EN-ROUTE.md, un par un :
   recherche, filtres, accordéons, navigation de sections, envoi du formulaire,
   et le nom sur une seule ligne dans la barre à 360 px
3. la console, en corrigeant toutes les erreurs et tous les avertissements
4. qu'aucune adresse email en clair n'apparaît dans le bundle client
```

**Les 2 vérifications de contenu ne se font plus à la main ici.** Elles vivaient dans cette
étape, c'était une erreur d'ordre : l'étape 11 déploie, donc le site serait parti en ligne
avec ses marqueurs et le contrôle serait arrivé après coup. Elles sont désormais dans
`scripts/checkPublication.mjs`, branché sur la commande de build de Vercel à l'étape 11.

Le lancer quand même une fois ici, pour lire son état :

```
pnpm check:publication
```

**Une dernière ligne à cocher, sur le site en ligne cette fois :**

```
Ouvrir https://eden-sahile.vercel.app dans une fenêtre de navigation privée, sans
être connectée à Vercel, et vérifier que la page s'affiche sans demander de connexion.
```

Le réglage Deployment Protection du projet vaut `all_except_custom_domains`, et cette
portée laisse public l'alias court `projet.vercel.app` tout en protégeant les URL générées
et les previews. C'est le comportement constaté sur `storypilot-ai` et `mimir`, qui portent
le même réglage et répondent `200` sur leur alias. Pour `eden-sahile`, **c'est une déduction
et pas encore un constat** : aucun build de production n'ayant abouti jusqu'ici, personne
n'a pu ouvrir l'adresse. La navigation privée est ce qui transforme la déduction en constat,
et c'est le premier build de production réussi qui la rend possible.

---

## 6. Les pièges déjà rencontrés, et mesurés

Ces points ont coûté du temps pendant la conception de la maquette. Ils sont là pour qu'ils
n'en coûtent pas une deuxième fois.

**Le citron ne fonctionne que sur fond sombre.** `#CFF245` donne 14,7:1 sur `#121211`, mais
**1,2:1 sur un fond clair**. Si un mode clair revient un jour, l'accent doit être dédoublé :
citron pour les aplats sombres, olive `#5A6B12` pour tout texte sur fond clair. C'est pour
cette raison que le mode clair a été abandonné : il transformait l'identité du site.

**Le gris secondaire est à son minimum.** `#85857C` donne 5,0:1 sur le fond. La valeur
précédente, `#6E6E66`, tombait à 3,9:1 et a dû être remplacée. Ne pas l'assombrir.

**Un contraste d'aplat et un contraste de texte ne sont pas le même seuil.** Un aplat doit
atteindre 3:1 pour se détacher, un texte 4,5:1. Une couleur peut passer le premier et échouer
au second.

**Une barre collante de hauteur variable casse les ancres.** Quand les puces passaient à la
ligne, la barre grandissait de 162 à 538 px selon la largeur, et le titre visé atterrissait
derrière elle. Si une barre collante revient, sa hauteur doit être constante, ou le décalage
d'ancre doit se dériver de sa hauteur mesurée, comme sur Parcours (règle `seuils-derives.md`).

**Les cibles tactiles sont à 44 px minimum**, y compris les puces de filtre.

**Aucun arrondi sur les images.** La règle est déjà dans `globals.css`.

**next/font et les tokens Tailwind se disputent la même variable.** next/font pose la sienne
sur `<html>` via une classe, Tailwind pose les tokens `@theme` sur `:root`, qui est le même
élément. Spécificité identique, donc c'est l'ordre des feuilles de style qui tranche, et il
n'est pas garanti. Si `globals.css` gagne, `--font-display` vaut une chaîne littérale qui
n'est chargée nulle part et le site retombe sur Georgia **sans le moindre message**. Toujours
passer par un nom intermédiaire.

---

### Un test muet n'est pas une réponse

**Avant de conclure qu'une chose est absente, prouver que le test sait la trouver.** Un `grep`
qui rend zéro doit d'abord être essayé sur une chaîne dont on sait qu'elle est présente. Tant
que ce contrôle n'a pas été fait, « rien trouvé » et « le test ne cherche pas au bon endroit »
sont indiscernables.

C'est arrivé **4 fois** sur ce projet, et chaque fois un test muet a été pris pour une réponse :

| Le test | Ce qu'il semblait dire | Ce qu'il disait vraiment |
| --- | --- | --- |
| `$?` lu derrière un tube | le script sort en 0 | le code lu était celui de `head`, pas celui de la commande |
| `prettier --check` sur un `.md` | le fichier est conforme | `*.md` est dans `.prettierignore`, il n'a pas été lu |
| `prettier --list-different` | rien à reformater | même angle mort, la sortie est vide dans les 2 cas |
| `grep` d'une phrase jamais lue | le texte n'est pas dans la maquette | la phrase cherchée n'existait nulle part, elle avait été supposée |

Les 2 parades, à appliquer avant de conclure :

- **Un témoin positif.** Chercher d'abord quelque chose dont la présence est certaine. Si le
  témoin ne ressort pas, c'est l'outil qui est en cause, pas le contenu.
- **La commande qui ne laisse pas de doute.** `prettier --file-info <fichier>` répond
  explicitement `"ignored": true` ou `false`, là où `--check` et `--list-different` restent
  muets dans les 2 cas. Pour un code de sortie, écrire la sortie dans un fichier avant de lire
  `$?`, jamais derrière un tube.

### Quand chaque correction en produit 2 autres, changer d'outil

**Une heuristique est une règle qui devine.** Elle s'applique à des cas que personne n'a listés, donc
la corriger pour un cas change aussi les autres. **Une liste ne fait que ce qui y est écrit** : quand
il manque un cas, c'est un trou, et le combler ne change rien ailleurs.

Constaté le 25/12/2026 sur la recherche de `/projets`, pour 7 projets :

| | Ce que la revue a trouvé ensuite |
| --- | --- |
| 3 heuristiques sur « js » et les mots collés | « ETL » trouvait 2 projets à cause de « et l… », et « DJ » affichait les 7 |
| Liste d'équivalences | « ViteJS » et « Agents IA » manquaient. 4 lignes ajoutées avec « PO », et seules les saisies visées ont changé |

**Ce qui a permis d'en sortir** : une règle d'arrêt écrite avant le tour suivant. « Si cette PR
produit encore un tour de défauts, on remplace. » Sans elle, la correction suivante paraît toujours
plus rapide que le remplacement.

**Quand choisir la liste** : les cas se comptent, et chacun peut porter sa raison et son test.

### « Expected, waiting for status to be reported » : faire démarrer, jamais contourner

Le check `ci` est **requis**. Quand GitHub l'affiche en « Expected — Waiting for status to be
reported », il attend un résultat que personne ne lui enverra, et le merge est bloqué pour de
bon. Ce n'est pas une lenteur : c'est qu'**aucune exécution du workflow n'a démarré**.

2 causes distinctes se sont produites sur ce projet :

1. **Une branche sans le fichier de workflow.** `.github/workflows/` n'existait pas encore sur
   la branche, donc rien ne pouvait se déclencher.
2. **Un conflit de fusion.** GitHub ne sait pas calculer la fusion d'une PR en conflit, donc il
   ne construit pas la révision de test et les workflows `pull_request` ne partent pas.

**Dans les 2 cas, la réponse est de faire démarrer l'exécution, jamais de contourner le
contrôle requis.** Ne pas retirer `ci` des checks requis, ne pas forcer le merge, ne pas
pousser un commit vide en espérant que ça passe.

**Le diagnostic tient en une commande**, et c'est par elle qu'il faut commencer :

```
gh pr view <n> --json mergeable,mergeStateStatus
```

`CONFLICTING` et `DIRTY` désignent la cause 2. Le 22/12/2026, la page de statut de GitHub a
été consultée et la facturation soupçonnée avant cette commande, alors qu'elle donnait la
réponse en une ligne. Le dépôt étant public, ses minutes Actions sont d'ailleurs illimitées :
l'hypothèse du quota ne pouvait pas tenir.

**Vercel rend la panne trompeuse** : il construit le commit de la branche, pas la fusion, donc
ses checks passent au vert pendant que `ci` reste muet. Des checks verts sur une PR bloquée ne
disent donc rien de l'état de la CI.

## 7. Ce que je dois encore fournir

Les fichiers de `src/data/projects/` sont en place, mais 3 éléments ne peuvent venir que
d'Eden. Ils sont listés ici pour qu'aucun ne se perde entre 2 sessions. Les textes manquants,
eux, ne sont pas dans cette liste : ils portent le marqueur `[À RÉDIGER]`, et
`pnpm check:publication` les compte tout seul.

| À fournir | Où ça se pose | Sans ça |
|---|---|---|
| L'**identifiant YouTube** de la démo de l'agent de service client, et son **image d'affiche** | `agentServiceClient.ts`, champ `detail.media` | la fiche n'a pas de bloc vidéo. `detail.media` reste un tableau **vide**, volontairement : un identifiant marqué `[À RÉDIGER]` afficherait une iframe en erreur au milieu de la fiche, et l'affiche n'existe pas non plus |
| Un **portrait en plus grande définition** que le 400 × 400 actuel | `career.ts`, champ `portrait` | affiché à 260 px, le fichier de 400 px ne couvre pas un écran Retina, qui en demande 520. Le flou se verra sur la page Parcours |
| Les **images de carte** d'Agent service client, Automatisation QA, Kommit et Crazy Burger, **briefées une par une dans `CE-QUI-ATTEND-EDEN.md`** | champ `cardImage` des 4 fichiers | ces 4 fiches n'ont pas de bandeau. La page Projets n'affiche aucune image tant que les 7 ne sont pas là : la marche à suivre est en §1. **Les prendre à 2 470 px de large au moins**, ce que demande une fiche projet en Retina |

---

## 8. Ce qui reste à ajuster dans la configuration

Distinct de la §7 : celle-ci se vide à mesure qu'Eden fournit des fichiers, celle-là porte des
corrections à faire dans `.claude/`. Aucune n'est urgente, aucune ne doit se perdre.

### Quand cette liste se vide : une branche `chore/dette`

**Après les 7 fiches, avant le lancement.** Une seule branche `chore/dette` les purge d'un
bloc, et cette section revient à vide.

Sans ce rendez-vous, la liste s'allonge et ne se vide jamais : chaque point est trop petit
pour mériter sa branche sur le moment, et le lancement arrive avant qu'aucun n'ait été
traité. Le moment est choisi là parce que les fiches réécrivent le contenu, pas la
configuration : ces 2 chantiers ne se gênent donc pas, et faire la dette avant les fiches
n'avancerait pas la mise en ligne.

### L'arbitrage d'un `AccordionRow` partagé n'a été tenu qu'à moitié

**Ce n'est pas un confort de relecture, c'est une intention annoncée puis perdue.** Au plan de
l'étape 8, le point d'arbitrage 3 posait un `AccordionRow` unique « pour que la panne soit au
même endroit pour les 2 » listes, et cet arbitrage a été validé.

Il ne l'est qu'à moitié dans le code livré. `AccordionRow.tsx` porte bien le rendu de la
ligne, le marqueur, `aria-expanded`, `aria-controls` et le `hidden="until-found"`. Mais **la
mécanique d'ouverture, elle, est recopiée à l'identique** dans
`src/components/pages/Career/ExperienceList.tsx` (lignes 16-23) et
`src/components/pages/Career/TrainingList.tsx` (lignes 11-18) : même `Set` d'identifiants,
même fonction `toggle`, même façon d'ajouter ou de retirer une clé.

Conséquence concrète : une correction sur l'ouverture doit être faite **2 fois**, et rien ne
signale l'oubli de la seconde. C'est exactement ce que l'arbitrage voulait éviter.

**À faire** : sortir l'état d'ouverture dans un hook partagé du dossier `Career/`, que les 2
listes appellent, en laissant à chacune ce qui lui est propre, les boutons « Tout déplier » et
« Tout replier » n'existant que pour les expériences.

### La grille de gravité de `code-reviewer.md` sous-estime l'accessibilité

Constaté sur la revue de `chore/socle` : l'agent a classé **« `VideoDemo` perd le focus
clavier au passage à l'iframe » en 💡**, au même niveau qu'un triangle de lecture trop petit
d'un pixel. Or `ui.md` exige que **le focus reste visible**, et un visiteur au clavier qui
lance la vidéo se retrouvait renvoyé en haut du document sans savoir où il était. Le défaut a
dû être reclassé à la main en ⚠️ pour être corrigé.

La cause est dans la grille elle-même : ses 3 niveaux se lisent « ce que coûte le fait de ne
pas corriger », et ce coût est évalué en gêne de lecture du code, pas en gêne d'usage du
site. Une régression d'accessibilité tombe donc mécaniquement en bas du classement.

**À ajuster** : écrire dans la section « Gravité » qu'un manquement d'accessibilité
(focus perdu ou invisible, nom accessible absent, cible sous 44 px, transition hors
`prefers-reduced-motion`) **n'est jamais 💡**. Il vaut au minimum ⚠️, et ⛔ quand il rend une
fonction inutilisable au clavier ou au lecteur d'écran.

### « Secrets : rien trouvé » peut dire plus que ce qui a été vérifié

Le 24/12/2026, pendant la revue de la PR 33, le hook `~/.claude/hooks/block-env-read.sh` a bloqué la recherche de `process.env` dans le code. Il refuse toute commande Bash qui contient le texte `.env`, même quand elle n'ouvre aucun fichier `.env`. Le relecteur a donc cherché les 3 variables dont il connaissait le nom. **Une variable au nom inconnu n'aurait pas été vue**, alors que le verdict annonçait « rien trouvé ». Il a signalé la limite de lui-même, en fin de rapport, mais rien ne l'y oblige.

Contrôle refait le jour même sans dépendre des noms : `src/` lit 3 variables, toutes dans `src/app/api/contact/route.ts`.

**La règle à écrire dans `code-reviewer.md`** : une recherche bloquée ou partielle s'énonce **sur la ligne du résultat**, pas en fin de rapport. « Secrets : 3 noms connus vérifiés, les autres non », et jamais « rien trouvé ».

**Pour que la recherche soit complète**, 2 voies :

- **Conseillée** : donner au relecteur la commande `grep -rnw env src`. Elle trouve toute lecture par `process.env`, quel que soit le nom de la variable, et le hook la laisse passer, parce qu'elle cherche le mot `env` sans le point.
- Assouplir le hook pour qu'il laisse passer `process.env`. À éviter tant que la 1re voie suffit : il protège tous les projets, et chaque exception l'affaiblit.

Aucune des 2 ne voit une clé écrite en dur dans le code : c'est l'objet de la règle suivante.

### Le relecteur doit chercher les clés écrites en dur, par motifs

**À écrire dans `code-reviewer.md` en même temps que la règle précédente.** Le dépôt est public : une clé écrite en dur est lisible par tout le monde dès le push, et le reste dans l'historique une fois la ligne supprimée. C'est le risque le plus sérieux des 2, et chercher les lectures de variables ne le couvre pas.

La recherche se fait **par motifs, jamais par noms de variables**, avec 2 familles :

- **les préfixes des fournisseurs** : `xkeysib-` et `xsmtpsib-` (Brevo), `sk-`, `ghp_`, `github_pat_`, `AKIA`, `AIza`, `BEGIN … PRIVATE KEY` ;
- **les affectations suspectes** : un nom qui contient `key`, `token`, `secret` ou `password`, suivi d'une chaîne d'au moins 16 caractères entre guillemets.

Elle couvre tous les fichiers suivis (`git grep`), pas seulement `src/`, et l'historique (`git log --all -G`). 3 consignes :

- **afficher le fichier et le commit, jamais la valeur trouvée** : un rapport de revue se copie et se partage ;
- **une clé trouvée est ⛔, et se révoque chez le fournisseur** : supprimer la ligne ne suffit pas ;
- **énoncer la limite sur la ligne du résultat** : une clé sans préfixe connu ni nom évocateur passe au travers.

Passé une 1re fois à la main le 24/12/2026, sur les fichiers suivis et les 122 commits : aucune correspondance. Côté GitHub, la détection de secrets et le blocage au push sont actifs sur le dépôt. Ils ne remplacent pas la revue. L'option « Generic patterns », désactivée sur le dépôt, n'y changerait pas grand-chose : elle ajoute 10 formats, des clés privées, des en-têtes d'authentification et des URL de connexion à une base, pas une clé d'API quelconque.

### Le hook qui protège les `.env` évite les accidents, il n'est pas une serrure

`~/.claude/hooks/block-env-read.sh` refuse une commande Bash quand elle contient le texte `.env`. Il compare du texte, il ne sait pas quels fichiers la commande ouvre. **Écrire `[.]env` au lieu de `.env` suffit à passer** : c'est arrivé le 24/12/2026, pour lister des noms de fichiers, sans rien ouvrir.

- **Ce qu'il fait** : empêcher Claude d'ouvrir un `.env` par inadvertance.
- **Ce qu'il ne fait pas** : empêcher une lecture volontaire, ni celle d'un script qui ouvre le fichier lui-même.

Ne pas compter sur lui pour protéger une clé. Ce qui protège, c'est qu'aucune clé ne soit commitée, et qu'une clé exposée soit révoquée.

### Deux conventions d'apostrophe cohabitent dans `src/`

Relevé le 22/12/2026, en ne comptant que le contenu réel et pas le texte de remplissage
encore marqué `[À RÉDIGER]` :

| Emplacement | Droites `'` | Courbes `’` |
| --- | --- | --- |
| `src/data/`, hors `projects/` | **104** | 3 |
| `src/data/projects/` | 1 | **20** |

**Les maquettes écrivent droit** : 102 droites contre 3 courbes sur les 4 fichiers de
`maquettes/`, aucune entité `&rsquo;` qui en cacherait, et `projet-detail.html` compte
16 droites et aucune courbe.

**Et les textes des fiches en viennent.** En normalisant les apostrophes avant de comparer,
9 des 11 chaînes de 40 caractères ou plus de `flowdiff.ts` se retrouvent mot pour mot dans
`maquettes/projet-detail.html`. Les 20 courbes de `src/data/projects/` ne sont donc pas une
convention des fiches : c'est un **artefact de recopie**, le même que le `\u2019` de
`src/data/career.ts` corrigé au commit `467d669`.

**La justification n'est ni la recherche, ni l'homogénéité : c'est la fidélité à la source.**
L'argument de la recherche a été testé et réfuté le 22/12/2026, Chrome normalise les
apostrophes avant de comparer et les 4 combinaisons se trouvent. Ce qui tranche est la règle
déjà posée au point 3 de la section 2 : les textes écrits par Eden **se reprennent au mot
près**. Une apostrophe changée à la recopie est un écart à cette règle, pas un choix de style.

**À faire, à la toute fin, une fois les 7 fiches rédigées** : ramener les 20 courbes de
`src/data/projects/` sur la droite `'`. Le reste de `src/data/` est déjà conforme, `career.ts`
compris. Le faire plus tôt serait du travail jeté, puisque 6 des 7 fiches vont être réécrites.

**D'ici là, écrire les nouvelles fiches en apostrophes droites**, pour ne pas creuser l'écart.

**Ce n'est pas une reformulation, c'est de la typographie.** Aucun mot des textes ne change,
seul le caractère de l'apostrophe. La règle du mot à mot n'est donc pas enfreinte par cette
passe, elle en est au contraire la raison.

**Le piège, pour la passe elle-même** : chercher une phrase avec sa courbe dans un fichier qui
l'écrit droite ne renvoie rien, et fait conclure à tort que le texte n'y est pas. Constaté le
22/12/2026 : `grep -c "J’ai mené le cadrage" maquettes/projet-detail.html` rend 0, la même
recherche avec une droite rend 1. **Normaliser les apostrophes avant toute comparaison.**

### `ButtonLink` et `InlineLink` dupliquent leur règle de lien

Les 2 composants portent **les mêmes 7 lignes**, mot pour mot, depuis que les liens vers un
fichier ont été traités comme externes :

```tsx
const isFile = /\.[a-z0-9]+$/i.test(href)
const isInternalRoute = href.startsWith('/') && !isFile
const isExternal = href.startsWith('http') || isFile
```

Une correction future devra être faite 2 fois, ou les 2 composants divergeront sans que rien
ne le signale.

**La limite connue de cette règle** : un slug contenant un point, par exemple
`/projets/flowdiff.v2`, serait classé comme un fichier et ouvert dans un nouvel onglet. Aucun
des 7 projets n'est dans ce cas, donc rien ne casse aujourd'hui. Mais c'est exactement ce
qu'un test attraperait, et il n'y en a pas.

**Pourquoi ce n'est pas extrait tout de suite** : sortir la règle dans `src/logic/` appelle un
test, et `tests.md` limite explicitement le périmètre de test à 2 unités, le filtre de projets
et la validation du formulaire. Extraire sans test déplacerait le problème, extraire avec test
élargirait un périmètre posé volontairement. L'arbitrage se tranche sur la branche
`chore/dette`, pas au détour d'une PR de contenu.

### 8 puces de filtre : toutes ne sont pas de bons sélecteurs

Les tags servent à **2 choses à la fois**, et rien ne distingue les 2 usages aujourd'hui :

- dans le filtre de la page Projets, ce sont des **sélecteurs**, qui doivent partager un
  ensemble de projets pour valoir un clic ;
- sur les cartes, ce sont des **étiquettes**, qui qualifient un projet pour celui qui le lit.

`Mission client`, ajouté le 22/12/2026 pour Maison Buna, illustre l'écart : **faible comme
sélecteur**, puisqu'il ne filtre qu'un seul projet, **fort comme étiquette**, puisqu'il dit
d'un coup d'œil que ce projet a été livré à une cliente. Le même mot est donc un bon tag et
un mauvais bouton.

**À revoir** : est-ce que 8 puces servent encore la page Projets, ou faut-il séparer les 2
vocabulaires, des valeurs affichées sur les cartes et un sous-ensemble plus court proposé au
filtre ? Le jour où un 9e tag arrive, la question se posera plus durement.

### Un `.git/ORIG_HEAD.lock` résiduel bloque le `git pull` après un merge

**7 occurrences le 22/12/2026**, à chaque merge ou presque. `gh pr merge` réussit côté GitHub, puis sa mise à jour locale échoue sur un verrou vide laissé par un git précédent, et le `git pull` qui suit refuse de partir. Le dépôt reste alors en retard sur `origin/main` sans que rien ne le signale, sinon le message de git.

**L'hypothèse GitLens est écartée, par mesure et non par raisonnement.** Elle était la mienne, fondée sur la seule présence de processus `gk` de l'extension pendant les merges. Deux constats l'invalident :

- ces processus sont des utilitaires de configuration MCP et de hooks, **ce ne sont pas des commandes `git`** et ils n'écrivent pas `.git/ORIG_HEAD` ;
- le merge du 24/12/2026 s'est fait **avec GitLens actif** et n'a laissé aucun verrou, à aucune des 4 étapes.

**Le meilleur candidat restant**, et il n'est pas établi : les 7 merges en échec passaient leurs sorties par un tube (`gh pr merge … | tail`), celui qui a réussi les redirigeait vers des fichiers. Un seul essai propre ne fait pas une cause, et le mécanisme reste inexpliqué.

**À faire** : observer les 3 prochains merges, sorties redirigées vers des fichiers, et noter si le verrou revient. S'il revient, le tube est hors de cause et il faut chercher ailleurs. `merge-pr` porte déjà la consigne de redirection et la marche à suivre quand le verrou est là.

### Les bords des vignettes se lissent entre 1024 et 1280 px de fenêtre

L'écart de 23 px entre colonnes ne donne un nombre entier de pixels **que lorsque `max-w-[1200px]` s'applique**, soit au-delà de 1280 px de fenêtre : en dessous, la grille redevient fluide jusqu'à 1024 px, où les vignettes s'empilent. La colonne tombe sur des valeurs comme 319,66 px, et le navigateur étale les bords verticaux sur 2 pixels, inégalement d'une vignette à l'autre.

```
fenêtre 1512 → colonne 358     bords nets
fenêtre 1280 → colonne 358     bords nets
fenêtre 1100 → colonne 319,66  bords lissés
```

Aucune valeur d'écart ne corrige ça : une largeur fluide divisée par 3 tombe rarement sur un entier. Un vrai correctif voudrait dire renoncer à la grille fluide sous 1280 px. Constaté le 22/12/2026, l'inspecteur ouvert rétrécissant la fenêtre sous ce seuil.

### Le parcours clavier de l'accueil n'est vérifié ni dans Firefox, ni avec VoiceOver

Quand un bouton du hero est effacé par le scroll, l'atteindre au clavier le fait réapparaître. Le code s'appuie sur `:focus-visible`, dont le déclenchement varie selon le navigateur, et sur le fait que le navigateur ramène l'élément focalisé sous la barre collante. Vérifié dans Chrome le 24/12/2026.

**À faire** :

- **Firefox** : scroller l'accueil au-delà du hero, revenir en arrière avec Maj+Tab, et vérifier que les 2 boutons réapparaissent et que le contour des vignettes n'est pas coupé par la barre.
- **VoiceOver** : refaire ce parcours en déplaçant le curseur VoiceOver au lieu de Tab. Il peut poser le focus lui-même, sans déclencher `:focus-visible` : les boutons resteraient alors invisibles.

### La recherche de `/projets` n'a été entendue par aucun lecteur d'écran

Le compteur et les messages sans résultat portent `role="status"`, qui demande au lecteur d'écran de les annoncer quand ils changent. Après « Retirer le filtre » ou « Voir tous les projets », le focus va sur la liste, car le bouton cliqué disparaît. Vérifié le 24/12/2026 dans Chrome, au clavier simulé : les zones changent bien de texte et le focus arrive au bon endroit. **Aucun lecteur d'écran n'a entendu ces annonces.**

**À faire** :

- **VoiceOver** : taper « kubernetes », vérifier que le compteur et le message sont lus, et qu'ils ne se répètent pas à chaque lettre au point de gêner la saisie.
- **VoiceOver** : activer « Retirer le filtre », et noter ce qui est lu quand le focus arrive sur la liste, qui ne porte pas de nom.
- **Firefox** : refaire les 2 parcours au clavier.

### L'état vide de `/projets` s'affiche pendant la frappe

**Reporté le 25/12/2026, pas impossible.** Une équivalence ne s'applique qu'au mot complet. En tapant « fullstack », la recherche ne trouve rien de « fulls » à « fullstac », puis retrouve ses 2 projets. Même effet sur « nextj », « nodej » et « shadcnu ». L'écran vide apparaît, et un lecteur d'écran peut annoncer « 0 sur 7 » alors que le visiteur n'a pas fini d'écrire.

**À faire** : attendre un court instant sans frappe avant d'afficher et d'annoncer le résultat. C'est un choix d'affichage, dans `ProjectFilters.tsx` : la recherche elle-même ne change pas. Il réglerait aussi « react.j », qui affiche 3 projets au lieu de 4 le temps d'une lettre.

### Le bouton de retour en haut recouvre la fin des pages

**3 cas le 24/12/2026**, tous dus au même bouton fixe, qui passe par-dessus ce qui se trouve en bas à droite :

- le tableau Type / Statut / Période / Mon rôle des fiches : une marge lui est réservée sous 768 px, il reste recouvert de 768 à 1 271 px ;
- l'appel au contact de Parcours et de `/projets` : ses boutons sont passés à gauche. Il reste un contact de 5 à 21 px sur le bord d'un bouton, sans toucher son texte, vers 430 et 720-730 px sur Parcours, et vers 530-540 px sur `/projets` ;
- « Projet suivant », en bas des fiches : recouvert à 320 px, puis de 480 à 1 240 px environ. **Accepté pour l'instant**, il est secondaire.

Les 2 premiers ont été corrigés un par un, et le prochain élément posé en bas à droite aura le même défaut.

**À faire** : un bouton collant jusqu'au pied de page, qui se range au-dessus du contenu final au lieu de passer dessus. Une fois en place, retirer la marge réservée dans `ProjectMeta.tsx` si elle ne sert plus, et revoir la ligne de `ui.md` qui présente le chevauchement comme voulu.

### À traiter dans la PR des fiches projet

Vide. Le débordement horizontal de `/projets/automatisation-qa` et de `/projets/storypilot` a
été corrigé le 24/12/2026, en étendant l'échelle typographique mobile aux titres de page.
