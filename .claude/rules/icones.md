# Icônes : toujours `lucide-react`

Toute icône affichée dans l'interface vient du paquet `lucide-react`, sans exception.

## Interdit

- Écrire un `<svg>` à la main dans un composant, même court, même « juste pour un chevron ».
- Utiliser un emoji ou un caractère pictographique comme icône (✅, ❌, ⚠️, →, ★…), que ce soit dans du JSX, un libellé de bouton ou le texte d'un message.
- Ajouter une autre bibliothèque d'icônes (`react-icons`, `heroicons`, `@tabler/icons`, Font Awesome, une police d'icônes…).
- Importer un fichier `.svg` comme composant ou comme image pour servir d'icône.

## À faire

Importer l'icône depuis `lucide-react` et la styler avec les classes Tailwind du projet :

```tsx
import { ArrowUpIcon } from 'lucide-react'

<ArrowUpIcon className="size-5" />
```

Si l'icône voulue n'existe pas dans Lucide, ne pas la dessiner à la main : le dire et demander quoi faire (choisir l'icône Lucide la plus proche, ou décider ensemble d'une exception).

## Cas particulier : les SVG des maquettes exportées

Les maquettes du dossier `maquettes/` contiennent des `<svg>` écrits à la main, parce que l'outil de maquette n'avait pas accès au paquet. **Ils sont à remplacer à l'intégration**, pas à recopier :

- la flèche du bouton de retour en haut devient `ArrowUpIcon` ;
- le triangle de lecture du lecteur vidéo devient `PlayIcon`.

Ils ont été tracés sur la grille exacte de Lucide, 24 par 24 et trait de 2 : le remplacement ne change rien au rendu.

## Pourquoi

Une seule source d'icônes garde un rendu homogène (même grille, même épaisseur de trait, même façon de dimensionner avec `size-*`), évite de multiplier les dépendances qui font le même travail, et rend une icône remplaçable en changeant un import. Un emoji, lui, s'affiche différemment selon le système d'exploitation et ne se colore pas.

## Périmètre logo

Cette rule vise les **icônes** d'interface. Un logo ou une illustration n'est pas une icône : ces cas se discutent au moment où ils se présentent.
