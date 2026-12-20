# Conventions de fichiers

Comment on organise les fichiers dans le projet, valable **partout**.

## Un fichier = une unité

- **Un composant par fichier.** Jamais deux composants exportés depuis le même fichier. Un composant = un fichier à son nom, export par défaut.
- **Un SVG par fichier.** Chaque illustration ou asset SVG vit dans son propre fichier `.svg`. Jamais plusieurs SVG entassés dans un même fichier.
- Exception unique : un sous-composant purement privé, jamais réutilisé et trivial, peut rester dans le fichier de son parent, mais dès qu'il a un nom propre ou qu'il pourrait être importé ailleurs, il sort dans son fichier.

## Nommage des fichiers

**Un fichier qui exporte un composant React est en PascalCase**, au nom exact du composant : `Navbar.tsx`, `PageHeading.tsx`, `VideoDemo.tsx`. Le fichier et le composant portent le même nom, toujours.

**Le composant d'écran prend le suffixe `Page`** : `components/pages/Parcours/ParcoursPage.tsx`, et non `Parcours/Parcours.tsx`. Le dossier, lui, ne le prend pas : il garde le nom de l'écran seul. Les morceaux propres à cet écran n'en portent pas non plus, ils suivent la règle PascalCase ordinaire (`ExperienceList.tsx`).

**Pourquoi :** un dossier d'écran contient la page et tous ses morceaux. Sans le suffixe, `Parcours/Parcours.tsx` et `Parcours/ExperienceList.tsx` se ressemblent, et il faut ouvrir les fichiers pour savoir lequel la route monte. Le suffixe répond depuis la liste des noms.

**Tout le reste est en camelCase**, sans point ni tiret : `filter.ts`, `validation.ts`, `projects.ts`. Vaut pour `logic/`, `data/` et `types/`.

**Les fichiers imposés par Next.js gardent leur nom réservé** : `page.tsx`, `layout.tsx`, `route.ts`, `not-found.tsx`, `globals.css`. Ce sont des conventions du framework, pas des exceptions à discuter.

## Modules groupés par domaine

**Un module = un domaine.** Dès qu'un fichier regroupe plusieurs domaines indépendants (qui ne partagent ni état ni type propre), il s'éclate, un fichier par domaine. Le critère n'est pas la longueur du fichier mais le nombre de domaines qu'il empile : un fichier long mais mono-domaine reste d'un bloc.

Cas particulier de la logique métier : dans `src/logic/`, on descend à **deux niveaux de dossier**. Chaque unité de logique a son **dossier-fichier** (nommé comme elle, contenant `<nom>.ts` et son `<nom>.test.ts`), et ces dossiers-fichiers sont ensuite **regroupés par domaine**. On n'a jamais de `.ts` posé à plat, ni à la racine de `logic/`, ni directement dans un dossier de domaine.

- **Un dossier-fichier par unité, prod et test dedans.** `projects/filter/filter.ts` + `projects/filter/filter.test.ts` dans le même dossier `filter/`. Jamais `projects/filter.ts` à plat.
- **Ces dossiers-fichiers se regroupent par domaine.** Un dossier de domaine (`projects/`, `contact/`) contient des dossiers-fichiers, jamais des `.ts` directs : `projects/filter/filter.ts`, `contact/validation/validation.ts`.
- **Un fichier isolé sans domaine garde quand même son dossier-fichier**, à la racine de `logic/` (`<nom>/<nom>.ts` + `<nom>/<nom>.test.ts`), jamais un `.ts` nu. Dès qu'un deuxième fichier du même domaine apparaît, leurs dossiers-fichiers passent ensemble sous un dossier de domaine.
- **Pas de préfixe de domaine ni de répétition dans le nom.** Le dossier de domaine porte déjà le domaine : `projects/filter/filter.ts`, jamais `projects/projectsFilter/...`.
- **Pas de barrel `index.ts`.** Les imports pointent le fichier précis, nom répété : `@/logic/projects/filter/filter`, jamais un `index` qui ré-exporte le dossier.

**Pourquoi :** un dossier plat de vingt modules oblige à lire chaque nom pour retrouver ce qui va ensemble ; le préfixe dans le nom fait à la main le travail qu'un dossier fait mieux. Le regroupement par domaine se voit à l'œil et rend un domaine déplaçable d'un bloc.

## Fichiers de test

- **Colocalisés : le test vit à côté de ce qu'il teste.** `filter.ts` → `filter.test.ts` dans le même dossier.
- **Convention de nommage : `<nom>.test.ts` / `<nom>.test.tsx`**, le défaut de Vitest.
- **Pourquoi :** le test suit le fichier quand on le déplace, la couverture se voit à l'œil (un fichier sans `.test` à côté est un trou visible), et `logic/` reste homogène, que de la logique pure et ses tests purs.
