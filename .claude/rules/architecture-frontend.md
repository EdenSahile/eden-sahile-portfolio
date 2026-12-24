# Architecture : frontend

Le découpage est **par couche technique**, pas par écran. Cette structure est figée : ne pas en inventer une autre, ne pas ajouter de dossier de premier niveau sous `src/` sans accord explicite de l'utilisateur.

```
src/
├── app/              # le routage Next.js. Un dossier par route.
│   ├── layout.tsx    # l'enveloppe commune : providers, polices, <html> et <body>.
│   ├── page.tsx      # l'accueil.
│   ├── globals.css   # les tokens du thème et les règles globales.
│   └── api/          # les routes serveur, une par dossier.
├── components/       # l'affichage. Deux sous-dossiers, pas un de plus.
│   ├── ui/           # les composants génériques, réutilisés par 2+ écrans.
│   └── pages/        # un dossier par écran, avec ses morceaux spécifiques.
├── logic/            # la logique métier. Ne connaît ni React, ni le DOM, ni le réseau.
├── data/             # le contenu statique : textes des écrans et contenu des projets.
├── types/            # les types partagés.
└── assets/           # les images utilisées au runtime.
```

## Le rôle de chaque emplacement

**`app/layout.tsx`** : il pose l'enveloppe commune, les polices via `next/font` et l'import de `globals.css`. Il ne contient aucun morceau d'interface propre à un écran. L'en-tête et le pied de page, partagés par les quatre pages, vivent dans `components/ui/` et sont montés ici.

**`app/<route>/page.tsx`** : il assemble un écran à partir des composants de `components/pages/<Écran>/`. **Il ne contient pas de balisage de mise en page au-delà de cet assemblage.** Une page qui dépasse quelques dizaines de lignes est le signe qu'un morceau aurait dû sortir dans son dossier d'écran.

**`app/api/<nom>/route.ts`** : le code serveur. C'est le seul endroit qui peut lire une variable d'environnement non préfixée `NEXT_PUBLIC_`, et le seul qui peut détenir une clé ou une adresse de destinataire. **Rien de ce qui est ici ne doit se retrouver dans un composant.**

**`components/ui/`** : tout ce qui est **générique et réutilisé par 2 écrans ou plus** : boutons, champs, en-tête, pied de page, logo, lecteur vidéo, bouton de retour en haut.

**`components/pages/<Écran>/`** : la page **et tous ses morceaux spécifiques** groupés dans son dossier. Un composant reste ici tant qu'un seul écran l'utilise ; il ne remonte dans `ui/` que le jour où un 2ᵉ écran le réutilise.

**Pas de 3ᵉ dossier sous `components/`.** Ni `layout/`, ni `shared/`, ni `common/`, ni `features/`. Et rien à la racine de `src/` : pas de `src/pages/` séparé, qui entrerait d'ailleurs en collision avec l'ancien routeur de Next.js.

**`logic/`** : la logique métier, en fonctions pures qui prennent et rendent des données. **Elle n'importe ni React, ni un composant, ni une route API** : elle doit rester appelable depuis un test sans navigateur et sans serveur. C'est ici que vivent le filtre de la liste de projets et la validation du formulaire de contact.

**`data/`** : le **contenu statique**. Deux usages sur ce projet :

- les libellés des écrans : titres, placeholders, textes de pied de page ;
- **le contenu des projets**, un fichier par projet. Ce ne sont pas des bouchons en attendant une API : il n'y a pas d'API, ces fichiers **sont** la base de données du site. Les modifier et pousser sur GitHub est la façon de mettre le site à jour.

**`types/`** : les types partagés, à commencer par `Project`.

**`assets/`** : uniquement les images réellement utilisées au runtime, en noms sémantiques. Les captures d'écran des projets vont dans `public/images/`, servies telles quelles.

## Sens des dépendances

`components/` → `logic/`, jamais l'inverse. `app/api/` → `logic/`, jamais l'inverse.

- Un composant peut appeler la logique métier.
- **`logic/` n'importe jamais un composant.** Si une fonction métier a besoin d'une donnée, elle la reçoit en paramètre.
- **La validation du formulaire est appelée des deux côtés** : par le composant pour le retour immédiat, et par la route API avant l'envoi. C'est le bénéfice direct d'une fonction pure dans `logic/`.
- `data/` et `types/` ne dépendent de rien : ce sont des feuilles.

Le test, quand on hésite sur un fichier : **est-ce qu'il décide (logic), est-ce qu'il affiche (components), ou est-ce qu'il parle à l'extérieur (app/api) ?**

## Composants serveur et composants client

Par défaut, tout composant est un composant serveur. **`'use client'` ne se pose que sur les composants qui en ont réellement besoin**, et le plus bas possible dans l'arbre.

Sur ce projet, cela concerne exactement :

- le filtre de la liste de projets ;
- les accordéons de la page Parcours ;
- la navigation de sections de la page Parcours ;
- le formulaire de contact ;
- le lecteur vidéo ;
- les liens de la barre de navigation (`NavLinks`), qui lisent la route courante ;
- l'animation du hero de l'accueil au scroll : `HeroScrub` et `HeroLayer` côté hero, `NavProgressLine` et `NavSignature` côté barre, et `MotionProvider` qui charge le moteur de `motion` ;
- `NavbarShell` et `HomeNavPiece`, qui lisent la route courante pour réserver cette animation à l'accueil.

`HeroScrub`, `HeroLayer`, `MotionProvider` et `NavbarShell` sont des **enveloppes** : elles reçoivent leur contenu en `children`, et ce contenu reste rendu côté serveur. `HomePage`, `StatBand` et `Navbar` restent des composants serveur.

**`app/layout.tsx` ne connaît pas l'animation d'une page.** `MotionProvider` se monte autour de ce qui anime, jamais dans le layout.

**Tout le reste est statique et doit le rester.**

Marquer une page entière `'use client'` pour un seul bouton interactif annule l'intérêt du rendu serveur sur toute la page.

## Où vit un fichier et son test

Le rangement d'un fichier et de son test suit `files.md` : le test est colocalisé, à côté de ce qu'il couvre.
