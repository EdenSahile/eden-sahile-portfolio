# Un seuil qui dépend d'un élément mesurable se dérive de cet élément

Quand une valeur dépend de la taille d'un autre élément (hauteur d'une barre collante, largeur d'une marge), elle se **calcule à partir de lui**. Elle ne se recopie pas en dur.

- ✗ `const STICKY_OFFSET = 120`, parce que la navigation faisait cette hauteur le jour où on l'a mesurée
- ✓ lire la hauteur de la navigation avec `getBoundingClientRect()` ou un `ResizeObserver`
- ✓ quand la hauteur est fixée par le CSS : un seul token, dont l'élément tire sa taille et dont les autres tirent leur décalage, comme `--spacing-navbar`

**Une valeur recopiée par largeur d'écran reste une valeur recopiée** : `scroll-mt-[148px] md:scroll-mt-[96px]` devient faux dès que l'élément passe sur une ligne de plus.

## Pourquoi

Le 24/12/2026, 3 valeurs recopiées ont posé problème selon la largeur : les 89 px de la barre, la marge d'ancre de `/parcours`, et le seuil de 120 px de `SectionNav.tsx`. Rien ne signale l'écart quand l'élément change de taille : ni le build, ni les tests.
