# Ce qui attend Eden

Liste de référence de ce qui dépend du travail d'Eden, et non de Claude. Remplace l'issue 35,
fermée le 25/12/2026 : le dépôt est la seule source, pour qu'il n'y ait plus 2 endroits à tenir
à jour. Les notes de session (`handoffs/`) restent locales et jetables, elles ne portent pas
cette liste.

Ce dépôt est public : ne rien écrire ici de privé (export n8n, adresses, noms d'employeur).

---

## Ordre de priorité, décidé le 25/12/2026

Ce qui change ce qu'un recruteur voit passe d'abord, et les 2 premiers points dépendent du travail d'Eden :

1. **Les captures de carte** : rien ne s'affiche sur `/projets` tant qu'elles ne sont pas déposées. Crazy Burger est faite le 27/12/2026, il en reste 3.
2. **Les textes de la fiche Agent service client**, avec la liste du Drive qui les débloque.
3. **Les correspondances partielles de la recherche (option B)** : reportée. C'est le moins utile de ce qui reste, une recherche sur 7 projets. À ne reprendre qu'une fois les 2 points ci-dessus faits.

## Ce qui est en attente

- [ ] **Liste du contenu du Drive** : les documents réels que l'agent n8n consulte. Débloque le texte de la fiche Agent service client.
- [ ] **3 fichiers à déposer.** Ils débloquent l'affichage des images sur `/projets` et la carte de la fiche Agent service client. Le détail de chacun est dans la section « Brief des captures » ci-dessous.
  - `public/images/agent-service-client-conversation.png`, pour la carte
  - `public/images/automatisation-qa-scenario.png`
  - `public/images/kommit-accueil.png`
- [x] **`public/images/crazy-burger-menu.png`, déposée le 27/12/2026** en 2576 x 1435 px, et posée en `cardImage` sur la fiche Crazy Burger.
- [x] **Carrousel de l'agent et sa galerie, déposés le 26/12/2026** : `public/agent-service-client-carrousel.pdf`, plus `agent-service-client-reponses.png` et `agent-service-client-statuts.png`, exportées du PDF et affichées dans la galerie de la fiche.
- [ ] **Automatisation QA** : choisir entre un schéma redessiné et une capture, et dire si la page 6 de `automatisation-qa-carrousel.pdf` reste en ligne.
- [ ] **Export à jour du workflow n8n**, gardé hors du dépôt. Débloque la vérification de la stack de l'agent.
- [x] **n8n Cloud ou auto-hébergé** : auto-hébergé, avec Docker. Répondu le 24/12/2026.
- [ ] **Valider les textes de la fiche Agent service client** : statut, résultat et 5e décision produit, proposés par Claude. À faire après la liste du Drive.
- [ ] **Les projets sans lien de démo**, à traiter avec les captures. 4 projets sur 7 ont un lien
  « Voir la démo » : FlowDiff, StoryPilot, Maison Buna et Crazy Burger. Les 3 autres n'en ont pas.
  - **Kommit** et **Agent service client** : `links: []`, aucun lien du tout.
  - **Automatisation QA** : un seul lien, « Voir le schéma », qui pointe le PDF du carrousel.
  - À décider pour chacun : un lien de démo, un lien de dépôt, ou rien et on l'assume.
- [ ] **Les 2 tests n8n**, dans cet ordre :
  1. **Prix modifié** : changer un prix dans le Drive, attendre 2 minutes, puis demander ce prix dans une nouvelle conversation. Noter le prix donné, et si l'ancien figure encore dans les passages renvoyés par la base.
  2. **Redémarrage** : redémarrer n8n sans toucher au Drive, puis reposer une question dont la réponse n'est que dans le Drive. Noter si le bloc de recherche renvoie des passages. Ce test peut vider la base : il faudra ensuite modifier chaque document pour la remplir.


## Brief des captures

Les captures de **carte** sont en **PNG de 2560 x 1440 px**, soit le rapport 16/9 : c'est le format
du bandeau en haut d'une fiche et de la vignette de l'accueil, qui recadrent tout le reste.

Les 2 images de **galerie** de la fiche Agent service client sont des **pages exportées du
carrousel**, donc en portrait. Elles gardent le format de leur fichier, sans recadrage, et
s'affichent à 700 px de large au-delà de 768 px : mesuré le 26/12/2026, c'est la largeur à
partir de laquelle la bande de log se lit.

Les captures brutes du canvas n8n sont abandonnées : les schémas du carrousel sont redessinés et
légendés, donc plus lisibles.

Toutes se déposent dans `public/images/` sous le nom exact indiqué.

**Ce que chaque image doit montrer**

| Fichier | Contenu attendu |
|---|---|
| ~~`agent-service-client-carrousel.pdf`~~ | **Déposé le 26/12/2026**, à la racine de `public/`. Il sert de lien « Voir le carrousel » sur la fiche, qui n'a ni démo ni dépôt publiables. |
| `agent-service-client-conversation.png` | **Carte, donc 2560 x 1440 px.** Une conversation avec l'agent. Un canvas n8n réduit en vignette devient un amas d'icônes gris ; une conversation reste lisible, et elle montre ce que l'agent répond, ce qu'aucune capture de workflow ne fait. |
| ~~`agent-service-client-reponses.png`~~ | **Déposée le 26/12/2026**, exportée de la page 4 du PDF en 1400 x 1750 px. Elle compare la réponse normale et la réponse en cas d'échec, avec le log n8n en dessous. |
| ~~`agent-service-client-statuts.png`~~ | **Déposée le 26/12/2026**, exportée de la page 10 du PDF en 1400 x 1750 px. Elle schématise le sous-workflow et se termine sur les 4 statuts renvoyés à l'agent. |
| `automatisation-qa-scenario.png` | Au choix d'Eden : la capture du scénario Make, ou un schéma qu'elle redessine. Si c'est un schéma : 260 px de marge à droite, et des textes d'au moins 100 px de haut pour rester lisibles une fois l'image réduite. |
| `kommit-accueil.png` | **Carte, donc 2560 x 1440 px.** La page d'accueil du produit, fenêtre redimensionnée en 16/9 pour que le contenu remplisse le cadre. **Remplace `kommit-pr-ci.png`, décidé le 27/12/2026** : l'ancienne entrée demandait les contrôles verts de la CI, donc la chaîne d'agents, configurée par le formateur d'Eden et qu'elle ne revendique pas. La page du produit est plus honnête et plus lisible pour un recruteur. |
| ~~`crazy-burger-menu.png`~~ | **Déposée le 27/12/2026** en 2576 x 1435 px, le menu en mode connecté. Les 2 états demandés à l'origine, panier rempli ou panel admin, sont abandonnés : à la taille d'une vignette l'état du panier est invisible, et le menu représente bien l'application. |

**Confidentialité, à vérifier sur chaque image avant de la déposer**

Ces images seront publiques, et le dépôt l'est aussi : une fois commitées, elles restent dans l'historique Git même supprimées ensuite.

- Aucun nom d'employeur, ni logo, ni nom de client.
- Aucune adresse email, aucun nom de personne.
- Aucune URL d'instance n8n, aucune clé, aucun jeton, aucun identifiant de connexion.
- Attention aux éléments périphériques de l'écran : onglets du navigateur, barre de favoris, notifications, nom de session, barre latérale d'un outil interne.
- Cas particulier d'`automatisation-qa-scenario.png` : Make est un outil interne d'un poste précédent, c'est la raison du choix à trancher entre capture et schéma redessiné. Même question pour la page 6 de `automatisation-qa-carrousel.pdf`, déjà en ligne, où seuls des noms de colonnes génériques sont visibles.

**Ce que Claude fera ensuite, une fois les images restantes déposées** (PR séparée, §1 de `docs/MISE-EN-ROUTE.md`) : ajouter `cardImage` aux 4 projets puis le rendre obligatoire dans `src/types/project.ts`, afficher l'image dans `ProjectRow.tsx` en 16/10 sur 200 px de large et pleine largeur sous 768 px, écrire une description propre à chaque image, et mettre à jour les §1 et §7 de la doc.

---

## Contenu à vérifier

4 points de contenu qui dépendent de ce qu'Eden sait et que le dépôt ne dit pas. Ajoutés le
26/12/2026, avec la PR 40.

- [ ] **Maison Buna, règles de tarification.** Est-ce que le générateur de devis applique de
  vraies règles, paliers de quantité, remises, frais de port ? Si oui, **les écrire dans la fiche
  avant** de poser le tag « Règles métier ». Le tag n'est pas posé en attendant : les données de
  `src/data/projects/maisonBuna.ts` ne documentent aujourd'hui aucune règle, ses 4 décisions
  produit portent sur la séparation des dépôts, le déploiement manuel, le maintien en éveil de
  l'hébergement et la génération du PDF.
- [ ] **StoryPilot, ce que la fiche dit de l'ancien employeur.** Elle porte aujourd'hui « Utilisé
  dans mon poste de Product Owner », sans nommer l'entreprise. À trancher.
- [ ] **Tous les projets, passe sur les tags.** La règle à appliquer : **un tag doit être justifié
  par le texte de sa propre fiche.** C'est ce raisonnement qui a fait écarter « Règles métier » sur
  Maison Buna, alors que FlowDiff le porte, son accroche citant les remises croisées, la TVA du
  livre et l'éligibilité à la commande.
- [ ] **Décisions produit : passer les 7 fiches de chaînes à objets titre + texte.** Aujourd'hui
  `decisions` est un tableau de chaînes, et `ProductDecisions.tsx` les rend toutes à l'identique,
  numéro et filet compris. Un intitulé court par décision les rendrait lisibles d'un coup d'œil.
  Écarté de la PR de la fiche Agent service client parce qu'il faut réécrire une trentaine
  d'entrées sur les 7 fiches.
- [ ] **StoryPilot, page projet : l'enquête sur l'index Pinecone désynchronisé.** Index construit
  par un découpeur supprimé depuis, 21 vecteurs au lieu de 52, et 2 calibrations de seuil
  invalidées par cet écart. C'est la meilleure histoire technique du portfolio, et elle n'existe
  nulle part côté public.

---

## Apostrophes des fiches, PR séparée et plus tard

5 fiches de `src/data/projects/` écrivent l'apostrophe droite, 104 au total : 25 dans
`agentServiceClient.ts`, 23 dans `crazyBurger.ts`, 23 dans `kommit.ts`, 20 dans
`automatisationQa.ts`, 13 dans `maisonBuna.ts`. `flowdiff.ts` et `storypilot.ts` sont en courbe.

**Priorité : après les captures manquantes de `/projets`**, qui passent bien avant.

3 conditions, décidées par Eden le 26/12/2026.

1. **On convertit les 5 fichiers vers la courbe**, on ne ramène pas les 2 autres vers la droite.
   La courbe est la forme correcte en typographie française. La droite est majoritaire parce que
   personne ne l'a reprise, ce n'est pas une convention choisie.
2. **La recherche de `/projets` normalise déjà les apostrophes, la conversion ne la cassera pas.**
   Vérifié le 26 décembre 2026 par un test jetable sur `getWords` : un projet dont le texte porte
   l'apostrophe courbe est bien trouvé par une recherche tapée avec l'apostrophe droite. La raison
   est le `.replace(/[^\p{L}\p{N}]+/gu, ' ')` de `src/logic/projects/filter/filter.ts:107`, qui
   remplace par une espace tout ce qui n'est ni lettre ni chiffre, dans la saisie comme dans le
   texte des fiches. **À revérifier si cette ligne change.**
3. **Cette PR ne touche que la forme des apostrophes.** Aucun autre changement de texte dans les
   fiches.

---

## Dette connue, laissée telle quelle

Points repérés et volontairement non corrigés. Ne pas les « réparer » au passage : chacun a été
tranché par Eden.

- **Avertissement Next.js sur `/images/flowdiff-tableau-de-bord.png`.** En développement, la
  console signale que cette image est la plus grande affichée au chargement (LCP) et suggère
  `loading="eager"`. Décision d'Eden le 26/12/2026 : on ne la corrige pas, son Lighthouse mobile
  est à 100 et l'avertissement ne coûte rien de mesurable. Il n'apparaît qu'en développement.

---

## Chantier à part, pas dans la PR des captures

- [ ] **`pnpm typecheck` n'existe pas.** `.claude/rules/pnpm.md:8` le donne en exemple de script à
  lancer, mais le `package.json` n'a que `dev`, `build`, `start`, `lint`, `check:publication`,
  `format`, `format:check` et `test`. Relevé le 27/12/2026 en passant les contrôles de la PR de la
  capture Crazy Burger. 2 issues possibles : ajouter le script (`tsc --noEmit`), ou retirer
  l'exemple de la règle. À trancher dans sa propre PR.
