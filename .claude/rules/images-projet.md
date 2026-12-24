# Une capture ne s'affiche qu'une fois par fiche

Une fiche projet a 2 emplacements d'image, et ils ne servent pas à la même chose :

- **`cardImage`** : la capture principale, affichée en bandeau pleine largeur sous l'en-tête de
  la fiche. C'est aussi elle que l'accueil affiche, dans les vignettes et le projet mis en avant.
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

Les 3 fiches avec capture ont été créées avec le doublon, le 20/12/2026. Il a été corrigé le soir
même dans `flowdiff.ts` seulement, avec un commentaire qui expliquait quoi ne pas faire.
`maisonBuna.ts` et `storypilot.ts` l'ont gardé jusqu'au 24/12/2026, parce qu'**un commentaire ne
se lit que dans le fichier où il est écrit**. Il a été retiré de `flowdiff.ts`, le seul à le
porter, au profit de cette rule.

Rien dans le build ne signale la répétition : ni `pnpm build`, ni la CI, ni
`pnpm check:publication`. Seule une relecture de la fiche en entier la voit.
