# Nommage dans le code

Les noms des fonctions, variables et types suivent les **conventions du repo**, quelle que soit la façon dont une demande, une spec ou une maquette formulent les choses.

Cette rule porte sur les noms écrits **dans le code** : fonctions, variables, types. Le nommage des **fichiers** (PascalCase pour un composant, camelCase ailleurs) est dans `files.md`.

## La règle

- Une demande dit *ce que le code doit faire*, elle ne dicte pas *comment nommer* ce qui le fait. Si une demande écrit `formulaireIncomplet(champs)`, ce n'est pas un ordre de nommage, c'est une description de comportement. On nomme selon nos conventions.
- **Booléens** : forme interrogative, en anglais, préfixe `is` / `has` / `should` (`isFormValid`, `hasUnsavedChanges`). Jamais une tournure verbale française (`formulaireIncomplet`, `utilisateurExistePour`).
- **Le reste du code est en anglais** aussi : `filterProjects`, `normalizeEmail`, `isSendDisabled`, `toggleSection`.

## La seule exception : le vocabulaire d'une librairie

Un nom qui vient d'une **API externe** ou d'une **librairie** se reprend **tel quel**. Ce n'est pas notre invention, c'est du vocabulaire partagé que personne ne renomme unilatéralement.

- ✓ Reprendre les options des librairies telles qu'elles sont documentées (`dangerouslySetInnerHTML`, `scroll-margin-top`, `prefers-reduced-motion`).
- ✗ Reprendre un nom inventé dans une demande ou un commentaire de maquette.

Le test : **ce nom vient-il d'une API ou d'une librairie ?** Si oui, on le reprend à l'identique. Si non, c'est à nous de le nommer selon nos conventions.

## Le contenu reste en français

Le **code** est en anglais, mais le **contenu affiché** est en français : libellés, titres, placeholders, messages d'erreur, textes des projets. Ces chaînes vivent dans `data/` et ne se traduisent pas.
