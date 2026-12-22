# UI & styling

Comment on construit l'interface dans ce projet. Impératifs, valables **partout**.

## Tailwind direct, aucune bibliothèque de composants

- **Pas de shadcn/ui, pas de Radix, pas de Base UI, pas de Headless UI, pas de MUI.** Ce site compte un champ de recherche, un groupe de filtres, deux accordéons et un formulaire. Installer une bibliothèque de composants pour ça ajoute une dépendance, un système de thème concurrent du nôtre, et un rendu reconnaissable que la maquette cherche précisément à éviter.
- **Tout se construit en Tailwind direct**, sur du HTML sémantique : `<button>`, `<input>`, `<label>`, `<details>` quand il convient, `<nav>`, `<section>`.
- Un composant qui se répète dans 2 écrans ou plus sort dans `components/ui/` (cf. `architecture-frontend.md`). Ce n'est pas une bibliothèque, c'est notre propre composant.

## Les valeurs viennent des tokens, jamais du code

Les couleurs, les polices et l'échelle de tailles sont déclarées une seule fois, dans `src/app/globals.css`, via la directive `@theme` de Tailwind v4.

- ✓ `text-ink`, `bg-surface`, `border-rule`, `text-accent`, `font-display`
- ✗ `text-[#F2F2EE]`, `bg-[#121211]`, `border-[#2A2A27]`

**Une couleur écrite en dur dans un composant est un défaut**, même si elle est juste : le jour où l'accent change, elle ne suivra pas.

**L'exception, ce sont les valeurs uniques de mise en page.** Une taille de titre qui n'existe qu'à un endroit, un espacement particulier relevé sur la maquette, se notent en valeur arbitraire : `text-[70px]`, `pt-[26px]`, `max-w-[17ch]`. **Une valeur qui revient trois fois ou plus devient un token.** Ne pas créer un token par valeur.

## Ne jamais arrondir une valeur de la maquette

Les valeurs de la maquette sont exactes. `padding: 26px` ne devient pas `p-6` (24px) parce que c'est la classe la plus proche. Un écart de 2 pixels répété sur toute une page donne un rendu qui **ressemble** à la maquette sans l'être, et personne ne sait dire pourquoi.

En cas de doute : valeur arbitraire fidèle plutôt que classe approchante.

## Les contraintes visuelles qui font l'identité

Ce sont elles, bien plus que la palette, qui évitent l'effet « site généré ». Elles ne se négocient pas au cas par cas.

- **Aucune carte.** Pas de bloc posé sur un fond légèrement plus clair pour délimiter une zone.
- **Aucune ombre portée.** Jamais de `shadow-*`.
- **Aucun arrondi sur les images.** La règle est déjà posée dans `globals.css`, ne pas la contredire localement. Les arrondis du site se comptent : les boutons en pastille (`rounded-full`), le bouton de retour en haut (`rounded-[10px]`) et les vignettes de l'accueil (`rounded-[8px]`, posé sur le lien et non sur l'image).
  - **L'exception du portrait de la page Parcours passe par un conteneur, pas par une classe sur l'image.** La règle `img { border-radius: 0 }` de `globals.css` écrase tout `rounded-*` posé sur une balise `img`, sans aucun message. Pour arrondir une image, envelopper le `<Image>` dans un `<div className="overflow-hidden rounded-full">`. Constaté sur `CareerIntro.tsx` : le portrait est resté carré jusqu'à ce qu'on regarde la page.
- **Les séparations se font au filet d'un pixel**, en `border-rule`. Les filets de section de la page Parcours font 2 px et sont en accent : deux épaisseurs, deux niveaux de hiérarchie, pas plus.
- **Le fond est uniforme.** Pas de dégradé, pas de halo, pas de texture.

## Interaction et accessibilité

- **2 seuils de taille de cible, selon l'élément.** Les 2 viennent de WCAG, et **aucun n'exempte les liens texte** : l'exception « inline » du critère 2.5.8 ne vise que les cibles situées **dans une phrase**, dont la taille est contrainte par l'interligne du texte qui les entoure. Un lien de navigation ou de pied de page est une cible autonome, il n'est pas couvert.
  - **44 px** pour les boutons, les puces de filtre et les boutons d'icône seule. C'est le critère **2.5.5, niveau AAA** : on le vise là où l'élément a déjà du rembourrage et où ça ne coûte rien.
  - **24 px minimum** pour tout autre élément cliquable, **liens texte compris**. C'est le critère **2.5.8, niveau AA**, le plancher applicable à un site public.
- **Un bouton d'icône seule porte un `aria-label`** décrivant l'action, pas l'icône : « Remonter en haut de la page », pas « flèche ».
- **Le focus reste visible.** Ne jamais poser `outline: none` sans anneau de remplacement.
- **Toute transition passe sous `prefers-reduced-motion`.** Un visiteur qui a désactivé les animations ne doit en voir aucune.
- **Un élément interactif est un vrai élément interactif.** Un `onClick` sur une `<div>` n'est ni focusable au clavier, ni annoncé par un lecteur d'écran. Si c'est un bouton, c'est un `<button>`.

## Les icônes

Toutes les icônes viennent de `lucide-react`, sans exception. Voir `icones.md`.

**Les SVG écrits à la main dans les maquettes exportées sont à remplacer** par leur équivalent Lucide à l'intégration : la flèche du bouton de retour en haut devient `ArrowUpIcon`, le triangle du lecteur vidéo devient `PlayIcon`. Ils n'étaient là que parce que l'outil de maquette n'avait pas accès au paquet.

## Composants client

Le style ne justifie jamais un `'use client'`. Seule une interaction le justifie, et le plus bas possible dans l'arbre (cf. `architecture-frontend.md`).
