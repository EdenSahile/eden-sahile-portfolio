# Regarder ce que la branche livre, avant d'ouvrir la PR

Avant d'ouvrir une Pull Request, lister ce que la branche apporte réellement à `main` :

```
git log main..HEAD --oneline
```

Puis vérifier que **chaque commit de cette liste appartient à la tâche en cours**.

Si la branche transporte autre chose, cet autre chose **se dit dans le corps de la PR**,
explicitement, avant de demander le merge. Jamais en silence, jamais en se disant que
l'utilisatrice le verra dans l'onglet des fichiers.

## Ce que la règle demande, et ce qu'elle ne demande pas

Elle ne demande pas de **se souvenir** d'où la branche a été créée. Une mémoire ne se vérifie
pas, et la cause d'un commit en trop importe peu : point de départ erroné, `cherry-pick` mal
visé, merge ramené sans y penser. Elle demande de **regarder ce qu'on livre**, ce qui marche
quelle que soit la cause.

C'est une lecture d'une ligne de commande, faite une fois par PR.

## Pourquoi

Le 26/12/2026, la branche `feat/fiche-agent-service-client` a été créée depuis
`docs/apostrophes-a-venir` au lieu de `main`. Elle a donc emporté le commit de la PR 41, que
l'utilisatrice n'avait pas encore décidé de merger. Le corps de la PR 42 n'en disait rien :
en autorisant ce merge, elle a fait entrer dans `main` un contenu qu'elle n'avait pas validé
pour cette livraison, et GitHub a marqué la PR 41 mergée toute seule.

Le contenu transporté était cette fois une note qu'elle voulait de toute façon. C'est un coup
de chance, pas un bon résultat : le même enchaînement avec du travail écarté le mettrait en
production sans qu'elle le voie.

Rien ne signale cet écart : ni le build, ni la CI, ni les tests. La CI de la PR 42 était verte.

## Le cas normal

La plupart du temps, `git log main..HEAD --oneline` rend exactement les commits qu'on vient
d'écrire, et il n'y a rien à ajouter au corps de la PR. La règle coûte alors une commande.
