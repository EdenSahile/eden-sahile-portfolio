---
name: write-ui
description: Intégrer les maquettes HTML du dossier maquettes/ en composants React dans le projet. Utiliser quand l'utilisateur demande d'implémenter, intégrer ou convertir les maquettes. Trigger sur "implémente la maquette", "intègre les maquettes", "write-ui", "convertis en code", "intègre le design".
---

## Entrée

- Les **4 pages du dossier `maquettes/`** à la racine du repo : `index.html`, `projets.html`, `projet-detail.html`, `parcours.html`, plus `maquettes/images/`.
- **`maquettes/LISEZMOI.md`**, qui dit comment les lire et ce qu'elles ne montrent pas.
- **`docs/MISE-EN-ROUTE.md`, section 1**, qui décrit page par page les comportements que le HTML statique ne peut pas porter.

## Sortie

- Des **composants** dans la stack du projet.
- Les **fichiers de données** et les **images**, assemblés avec les composants.
- Un rendu **fidèle à la maquette** et **responsive**.

---

## Étape 1 : Lire les maquettes

Il n'y a rien à extraire ni à télécharger : les maquettes sont sur disque, en HTML autonome, générées depuis le canvas avec leurs données réelles déjà dépliées. Les **15 expériences** et les **7 formations** de `maquettes/parcours.html` y sont écrites en dur.

**Ces comptes sont des sommes de contrôle.** Si l'intégration produit 13 expériences au lieu de 15, c'est un écart à signaler, pas à combler. Chaque compte cité dans ce skill est adossé à son fichier source pour que la comparaison reste possible.

1. Lire `maquettes/LISEZMOI.md` en premier.
2. Lire les 4 fichiers HTML.
3. Lire la section 1 de `docs/MISE-EN-ROUTE.md`. **Elle fait foi pour tout ce qui bouge** : recherche, filtres, accordéons, navigation de sections, envoi du formulaire. Le HTML est figé dans son état par défaut et ne les montre pas.

**Le HTML fait foi pour l'apparence, le runbook fait foi pour le comportement.** Aucune des 2 sources ne se devine depuis l'autre.

## Étape 2 : Analyser les maquettes

Avant d'écrire le moindre code, analyser le HTML et extraire :

1. **Design tokens** : lister toutes les couleurs, polices, tailles, rayons et espacements. Les confronter à ceux déjà déclarés dans `src/app/globals.css`. **Une valeur qui y figure déjà se réutilise, elle ne se redéclare pas.**
2. **Patterns répétés** : repérer les blocs qui reviennent (l'en-tête, le pied de page, le bouton de retour en haut, les pastilles de tag, les lignes d'accordéon). Chaque pattern présent sur 2 pages ou plus est un composant de `components/ui/`.
3. **Données** : extraire tous les textes, valeurs et chemins d'images en dur. Les regrouper dans `src/data/`.
4. **Incohérences** : repérer une valeur écrite en dur qui a déjà un token. La normaliser vers le token.

## Étape 3 : Planifier, proposer, faire trancher

### Planifier

Lister les composants à créer, en séparant le réutilisable du spécifique. **Tout vit sous `src/components/`, avec exactement 2 sous-dossiers, pas un de plus** (cf. `architecture-frontend.md`) :

- **`components/ui/`** : les génériques réutilisés par 2 écrans ou plus.
- **`components/pages/<Page>/`** : la page et tous ses morceaux spécifiques.

Rien à la racine de `src/`, pas de 3ᵉ dossier. Un en-tête ou un pied de page partagé par les 4 pages va dans `ui/` ; un bloc propre à un seul écran reste dans son dossier de page.

**Extraire tout composant réutilisable, systématiquement.** Dès qu'un élément apparaît 2 fois ou plus, l'extraire, paramétré par props. Garde-fou inverse : un bloc utilisé une seule fois et non générique reste local à sa page, pas de sur-découpage.

Lister aussi les fichiers de données, les routes de `src/app/`, et la route API du formulaire.

### Proposer : format du plan OBLIGATOIRE

Présenter la structure comme un **véritable arbre de dossiers** (bloc de code, style `tree`), **jamais** comme une liste à puces en vrac. On doit lire le plan comme un `ls -R` : la hiérarchie réelle des fichiers qui vont être créés, chacun suivi d'un commentaire court de son rôle.

Règles de l'arbre :

- Racine = `src/`, le dossier réel.
- Un nœud par fichier réellement créé, avec son extension exacte.
- Chaque fichier annoté en fin de ligne : rôle, et si utile pourquoi réutilisable ou spécifique.
- Marquer les fichiers existants modifiés ou remplacés (ex. `layout.tsx  ← remplacé`).
- Préciser pour chaque composant s'il est serveur ou client, et pourquoi (cf. `architecture-frontend.md`).

Après l'arbre, présenter **les design tokens relevés** qui manquent à `globals.css`, s'il y en a.

### Faire trancher

Le plan se termine par **les points d'arbitrage**, numérotés : chaque choix que la maquette ne tranche pas (nom d'un composant, emplacement d'un fichier, réutilisable ou spécifique), avec l'option recommandée et pourquoi.

Puis **s'arrêter**, dans tous les cas : présenter le plan et **attendre la validation explicite** avant l'étape 4. Ne jamais commencer à implémenter sur un arbitrage non tranché.

## Étape 4 : Implémenter

1. **Design tokens** : vérifier que `globals.css` couvre tout ce qu'a relevé l'étape 2, et le compléter si besoin. **Avant d'écrire le moindre composant.**
2. **Images** : copier `maquettes/images/` vers `public/images/`, et passer les chemins en absolu (`/images/...`). `flowdiff-apercu-large.png` et `flowdiff-tableau-de-bord.png` sont le même fichier : n'en garder qu'un.
3. **Données** : créer les fichiers de `src/data/`, un par projet, et y référencer les images.
4. **Composants** : construire **d'abord les réutilisables** de `ui/`, **puis les spécifiques** qui les composent. L'ordre de dépendance impose bas vers haut. Si un réutilisable émerge en cours de route, l'extraire à ce moment-là.
5. **Comportements** : brancher ce que décrit la section 1 du runbook. Poser `'use client'` **uniquement** sur les composants qui en ont besoin, et le plus bas possible dans l'arbre.
6. **Assemblage** : composer les pages dans `src/app/`.

## Étape 5 : Vérifier

1. Lancer le serveur de développement.
2. **Comparer visuellement chaque page à sa maquette. C'est au modèle de le faire, pas à l'utilisatrice.** Ouvrir `maquettes/<page>.html` et la page rendue côte à côte. Si aucun outil de navigateur n'est disponible, le dire.
3. **Passe responsive**, à 360, 768 et 1280 px : mise en page qui casse, texte qui déborde, images mal dimensionnées, cibles tactiles sous 44 px.
4. **Passe accessibilité** : `aria-label` sur les boutons d'icône, `alt` sur les images, `type` sur les boutons, navigation au clavier, focus visible.
5. **Audit console** : corriger toutes les erreurs et tous les avertissements.
6. **Vérifier les comportements** de la section 1 du runbook, un par un.
7. **Vérifier qu'aucune adresse email n'a fui** : `grep -rhoE '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}' .next/static/ | sort -u` ne doit renvoyer que le placeholder `camille.dupont@exemple.fr` du champ email, et rien d'autre.

   **Ne pas chercher « edensahile »** : le slug du profil LinkedIn est affiché volontairement sur l'accueil et entre donc dans le bundle par `src/data/home.ts`. Ce contrôle-là crierait au loup à chaque passage. C'est une **adresse email** qu'on traque, pas un nom.

## Règles pendant la conversion

- **Ne jamais recopier le HTML brut tel quel** dans un composant. Toujours passer par l'analyse de l'étape 2.
- **Ne jamais arrondir une valeur.** `padding: 26px` ne devient pas `p-6`. Token s'il existe, valeur arbitraire sinon (`p-[26px]`). Un écart de 2 pixels répété partout donne un rendu qui ressemble à la maquette sans l'être.
- **Reprendre la mise en page, ne pas la réécrire.** Le HTML est déjà sémantique et responsive, en flexbox qui se replie toute seule.
- **3 textes sont écrits à la main et se reprennent au mot près**, sans reformulation ni correction de style : le sous-titre de l'accueil (`maquettes/index.html`), les 3 paragraphes d'introduction du parcours et les 15 descriptions de poste (`maquettes/parcours.html`).
- **Les `<svg>` des maquettes sont à remplacer par leur icône Lucide**, pas à recopier (cf. `icones.md`).
- **Zéro valeur de couleur en dur** si un token existe (cf. `ui.md`).
- **`files.md`** — un composant par fichier, le fichier en PascalCase au nom exact du composant, export par défaut. Le composant d'écran prend le suffixe `Page` (`ParcoursPage.tsx`), son dossier non (`pages/Parcours/`).
- **`imports.md`** — alias `@/` pour tout import interne, y compris vers un voisin du même dossier. Ni `./` ni `../` nulle part dans `src/`.
- **`code-naming.md`** — le code est en anglais (`filterProjects`, `toggleSection`), les booléens en forme interrogative (`isFormValid`, `hasUnsavedChanges`). Les textes affichés restent en français et vivent dans `data/`.
- **`button.md`** — ne pas écrire `cursor-pointer` dans un `className` : la règle globale de `globals.css` couvre déjà tout `<button>` et tout `role="button"`. Un `onClick` posé sur une `<div>` doit d'abord redevenir un vrai `<button>`.
- **`commentaires.md`** — ne pas commenter ce que le JSX dit déjà. Un commentaire ne se justifie que pour un pourquoi non évident, et tient en une ligne.
- **N'implémenter que les comportements décrits.** Ne jamais inventer d'animation que la maquette ne montre pas : pas d'apparition au défilement, pas de parallaxe, pas de compteur animé.
- **Si l'intention n'est pas déductible** (ce qui doit s'étirer ou rester fixe, un espacement volontaire ou accidentel) : **s'arrêter et demander**, ne pas combler par une devinette.
