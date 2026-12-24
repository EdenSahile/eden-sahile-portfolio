# Maquettes du portfolio

> **Ces maquettes sont un instantané de conception, elles ne sont plus tenues à jour.
> Le site en ligne fait foi.** Un écart entre une maquette et le site n'est donc pas un
> défaut d'intégration : c'est la maquette qui a vieilli.
>
> Pourquoi ça compte : la règle de survol des vignettes de `index.html` était du **code
> mort**, la couleur étant posée en style inline sur l'image, ce qui l'emporte sur la
> feuille de style. La maquette annonçait un effet qu'elle ne produisait pas, et le
> 22/12/2026 cet écart a fait chercher pendant une heure un défaut d'intégration qui
> n'existait pas.

Quatre pages en HTML autonome, générées depuis le canvas Claude Design le 20 décembre 2026.
Elles s'ouvrent dans un navigateur par un double-clic, sans serveur.

| Fichier | Page | Hauteur à 1280 px |
|---|---|---|
| `index.html` | Accueil | 2645 px |
| `projets.html` | Projets, la liste | 1691 px |
| `projet-detail.html` | Détail d'un projet | 3713 px |
| `parcours.html` | Mon parcours | 6418 px |

## Comment les lire

Le HTML est **sémantique et responsive** : `<header>`, `<section>`, `<nav>`, `<form>`, et des
mises en page en flexbox qui se replient toutes seules. **Ne pas réécrire la mise en page,
la reprendre.**

Les valeurs sont exactes et **ne doivent jamais être arrondies** vers la classe Tailwind la
plus proche. `padding: 26px` ne devient pas `p-6`. Utiliser les tokens de `globals.css`
quand ils existent, une valeur arbitraire sinon (`p-[26px]`, `text-[70px]`).

## Ce que le HTML statique ne montre pas

Ces pages sont figées dans leur **état par défaut**. Les comportements sont décrits
un par un dans `docs/MISE-EN-ROUTE.md`, section 1. En résumé :

- **Accueil** : le formulaire n'envoie rien, et le message de confirmation est absent de la
  page (il n'apparaît qu'après un envoi réussi).
- **Projets** : la recherche et les filtres par tag sont inertes. Toutes les lignes sont
  affichées, le tag actif est « Tous ».
- **Parcours** : les 3 premières expériences sont dépliées, les 12 autres repliées, les
  7 formations fermées. Les boutons `+`, « Tout déplier » et « Tout replier » ne font rien.
  Les trois puces de navigation ne s'allument pas selon la section visible : cela demande
  un `IntersectionObserver`, à ajouter à l'intégration.

## Les images

Elles sont dans `images/`, référencées en chemin **relatif** pour que les pages s'ouvrent
telles quelles. **Dans le projet Next.js, elles vont dans `public/images/`** et les chemins
deviennent absolus : `src="/images/flowdiff-tableau-de-bord.png"`.

`flowdiff-apercu-large.png` et `flowdiff-tableau-de-bord.png` sont le même fichier, utilisé
une fois en vignette et une fois en bandeau. Un seul suffit dans le projet.

Le portrait fait 400 × 400, ce qui est juste pour un affichage à 260 px. Si un fichier
d'origine plus grand existe, le préférer.

## Les SVG

Les `<svg>` de ces pages sont écrits à la main, parce que l'outil de maquette n'avait pas
accès à `lucide-react`. **Ils sont à remplacer, pas à recopier** : la flèche du bouton de
retour en haut devient `ArrowUpIcon`, le triangle de lecture devient `PlayIcon`. Ils ont été
tracés sur la grille exacte de Lucide, le remplacement ne change rien au rendu.

## Les liens entre pages

Les quatre pages sont reliées entre elles par leurs noms de fichier
(`index.html`, `projets.html`…), ce qui permet de naviguer dans la maquette. Dans le projet,
ces liens deviennent des routes Next : `/`, `/projets`, `/projets/<slug>`, `/parcours`.
Le lien « Contact » pointe vers `index.html#contact`, qui devient `/#contact`.
