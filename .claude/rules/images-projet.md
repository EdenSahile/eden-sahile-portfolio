# Une capture ne s'affiche qu'une fois par fiche

Une fiche projet a 2 emplacements d'image, et ils ne servent pas à la même chose :

- **`cardImage`** : la capture principale, affichée en bandeau pleine largeur sous l'en-tête de
  la fiche, et c'est aussi elle qui alimente la bande de vignettes de l'accueil.
- **`detail.media`** : la galerie du bas, « Images et démos », pour les captures **en plus** de
  la principale, et pour les vidéos.

**Le même fichier ne va jamais dans les 2.** Une image répétée s'affiche 2 fois sur la même
page, en bandeau en haut et dans la galerie en bas.

## Ce que ça donne en pratique

- Un projet avec 1 seule capture : elle va dans `cardImage`, et `detail.media` reste `[]`.
- Un projet avec plusieurs captures : la principale dans `cardImage`, **les autres** dans
  `detail.media`.
- Une vidéo va toujours dans `detail.media`, même quand c'est le seul média du projet.

## Pourquoi cette rule existe

Le 24/12/2026, `maisonBuna.ts` et `storypilot.ts` affichaient chacun leur capture 2 fois.
`flowdiff.ts` portait pourtant, juste au-dessus de son `media: []`, un commentaire qui disait
exactement quoi ne pas faire. Les 2 autres fiches ne l'ont pas suivi, parce qu'**un commentaire
ne se lit que dans le fichier où il est écrit**. Il a été retiré des 3 fichiers de données au
profit de cette rule, qui se lit avant de les ouvrir.

Rien dans le build ne signale la répétition : ni `pnpm build`, ni la CI, ni
`pnpm check:publication`. Seule une relecture de la fiche en entier la voit.
