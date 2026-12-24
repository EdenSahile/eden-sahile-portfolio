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

**L'exception, ce sont les valeurs uniques de mise en page.** Une taille de titre qui n'existe qu'à un endroit, un espacement particulier, se notent en valeur arbitraire : `text-[70px]`, `pt-[26px]`, `max-w-[17ch]`. **Une valeur qui revient trois fois ou plus devient un token.** Ne pas créer un token par valeur.

## Ne jamais approximer une valeur de design

Une valeur décidée est exacte, quelle que soit sa source : une maquette, une capture annotée, une mesure relevée à l'écran, un chiffre donné à l'oral. `padding: 26px` ne devient pas `p-6` (24 px) parce que c'est la classe la plus proche. Un écart de 2 pixels répété sur toute une page donne un rendu qui **ressemble** à ce qui était voulu sans l'être, et personne ne sait dire pourquoi.

En cas de doute : valeur arbitraire fidèle plutôt que classe approchante.

## Les contraintes visuelles qui font l'identité

Ce sont elles, bien plus que la palette, qui évitent l'effet « site généré ». Elles ne se négocient pas au cas par cas.

- **Aucune carte.** Pas de bloc posé sur un fond légèrement plus clair pour délimiter une zone.
- **Aucune ombre portée.** Jamais de `shadow-*`.
- **Une image n'est jamais arrondie elle-même.** `globals.css` porte `img { border-radius: 0 }` et cette ligne ne se contredit pas : elle écrase tout `rounded-*` posé sur une balise `img`, **sans aucun message**. Constaté 2 fois, sur le portrait de `CareerIntro.tsx` resté carré, et sur les vignettes de l'accueil dont le cadre restait carré autour d'une image qu'on croyait arrondie.
  - **Un arrondi se pose sur un conteneur en `overflow-hidden`**, qui coupe les coins de l'image qu'il contient. C'est le seul procédé, et il a un bénéfice : la bordure et l'`outline` du conteneur suivent la courbe, alors qu'un arrondi sur l'image laisserait le cadre carré.
  - **Les arrondis du site, au complet** : le portrait de la page Parcours en `rounded-full`, les vignettes de l'accueil en `rounded-[8px]`, la navigation de sections de Parcours en `rounded-[8px]`, le bouton de retour en haut en `rounded-[10px]` (à gauche seulement sous 1300 px, où il est collé au bord), le logo de la navbar en `rounded-[7px]`, et les boutons en pastille en `rounded-full`.
  - **Les captures des fiches projet restent carrées**, et c'est voulu : elles ne sont pas des vignettes mais le contenu de la fiche.
- **Les séparations se font au filet d'un pixel**, en `border-rule`. Les filets de section de la page Parcours font 2 px et sont en accent : deux épaisseurs, deux niveaux de hiérarchie, pas plus.
- **Le fond est uniforme.** Pas de dégradé, pas de halo, pas de texture.

## Interaction et accessibilité

- **2 seuils de taille de cible, selon l'élément.** Les 2 viennent de WCAG, et **aucun n'exempte les liens texte** : l'exception « inline » du critère 2.5.8 ne vise que les cibles situées **dans une phrase**, dont la taille est contrainte par l'interligne du texte qui les entoure. Un lien de navigation ou de pied de page est une cible autonome, il n'est pas couvert.
  - **44 px** pour les boutons, les puces de filtre et les boutons d'icône seule. C'est le critère **2.5.5, niveau AAA** : on le vise là où l'élément a déjà du rembourrage et où ça ne coûte rien.
    - **La limite : une cible fixe logée dans la marge de la page a la largeur de cette marge, soit 40 px.** Le contenu défile derrière elle et commence à 40 px du bord : à 44, elle intercepterait les clics sur les 4 derniers pixels des liens et des champs, et aucun décalage ne l'évite puisqu'elle touche déjà le bord de l'écran. Mesuré à 360 px le 24/12/2026 : contenu jusqu'à 320 px, cible de 320 à 360. Sa hauteur reste de 44 px au moins. Seul cas actuel : le bouton de retour en haut, 40 × 48 px sous 1300 px.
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
