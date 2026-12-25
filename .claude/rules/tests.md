# Tests

Comment on écrit les tests dans ce projet. Impératifs, valables **partout**.

## Le périmètre de ce projet

Ce site est un portfolio dont le contenu vit dans des fichiers. Il n'a ni base de données, ni authentification, ni appel réseau sortant côté client. **Deux choses méritent un test, et deux seulement :**

1. **Le filtre de la liste de projets** : `src/logic/projects/filter/`. Recherche par techno ou par sujet, filtre par tag, et leur combinaison.
2. **La validation du formulaire de contact** : `src/logic/contact/validation/`. Champs obligatoires, format d'email, longueur minimale du message.

Tout le reste du site est de l'affichage de contenu statique. **Ne pas inventer d'autres tests pour atteindre une couverture.**

## Logique métier → `logic/` + Vitest

- La logique métier vit dans `src/logic/`, en fonctions pures. **Aucun fichier de `logic/` n'importe React.**
- On la teste avec **Vitest**, sans rendu. C'est le test par défaut, et sur ce projet le seul.
- Avant de rendre un composant pour le tester, se demander : **puis-je sortir cette logique dans une fonction sans rendu ?** Si oui, on extrait, on teste en Vitest, et il ne reste rien à tester au niveau composant.
- La validation du formulaire est le cas d'école : la même fonction pure sert au composant pour le retour immédiat et à la route API avant l'envoi. Un seul test couvre les deux usages.

## Test de composant (RTL) → l'exception, pas le défaut

On ne rend un composant pour le tester que si le comportement est **inséparable du rendu** : focus piégé, `resize`, glisser-déposer. Pas de forme « fonction pure » possible.

Les accordéons de la page Parcours n'en relèvent pas : ouvrir et fermer une ligne est un état local trivial, dont la panne serait visible au premier coup d'œil.

Assertions **par rôle et par texte** (`getByRole`, `getByText`), jamais par structure (classe CSS, état interne, nom de composant).

## Ne pas tester

- **Ce qu'une librairie garantit déjà** : les primitives Zod (`.email()`, `.min()`), le comportement de `next/image`, le routage de Next.js. Les tester, c'est tester la librairie.
- **Le rendu statique** (« tel texte s'affiche ») et les constantes.
- **Le contenu des projets.** Ce sont des données, pas du code. **Exception** : les 2 tests de `filter.test.ts` qui parcourent les vrais projets, pour vérifier que chaque techno est trouvable et qu'aucune n'est écrite avec et sans « js » (`stack-projets.md`). Ils s'adaptent aux données et ne citent aucun projet.

## Emplacement des fichiers

Tests colocalisés à côté du fichier testé. Détail : `files.md`.
