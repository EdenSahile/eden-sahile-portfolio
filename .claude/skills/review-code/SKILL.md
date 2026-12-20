---
name: review-code
description: Fait relire le travail en cours par l'agent code-reviewer, et restitue sa revue telle quelle. Prépare son contexte, le lance une fois, ne corrige rien. Utiliser quand l'utilisateur dit "relis mon code", "review", "code review", "fais la revue", "lance le code reviewer".
---

## Entrée

- Le **périmètre à relire**, optionnel. Sans précision, le diff de la branche courante face à `main`.
- Ce que le travail était censé faire, s'il est connu de la conversation.

## Sortie

- La **revue de l'agent `code-reviewer`, restituée telle quelle** : le titre de verdict, le tableau compact des défauts, l'invitation à développer un numéro.
- Le **détail d'un défaut**, quand l'utilisateur en demande le numéro.

---

Ce skill **ne relit rien lui-même** et **ne corrige rien**. Il prépare le contexte, lance l'agent, et rend sa sortie.

## Étapes

1. **Rassembler le contexte** que l'agent n'a aucun moyen de deviner, et le mettre dans son prompt :
   - le périmètre (par défaut le diff face à `main`, sinon les fichiers ou le numéro de PR donnés) ;
   - ce que le travail devait produire, et la section correspondante de `docs/MISE-EN-ROUTE.md` si elle existe ;
   - les **fichiers les plus risqués** de la livraison, nommés, avec ce qu'ils font ;
   - l'**état des vérifications** déjà passées (tests, build, lint exécutés ou non) ;
   - les **points déjà connus**, en demandant à l'agent de dire s'il les juge plus graves que ce qu'on a estimé, plutôt que de les redécouvrir.
2. **Lancer `code-reviewer`, une seule fois.** Sa revue est un document structuré, classé par gravité : plusieurs lancements produisent plusieurs classements qui ne se recollent pas.
3. **Restituer sa revue telle quelle**, en commençant par le titre de verdict, sans rien écrire au-dessus.
4. **Rendre le détail à la demande.** L'utilisateur donne un numéro, on développe ce défaut-là.
5. **Ne corriger que ce qu'il demande.** Il décide, défaut par défaut.

## Points de vigilance propres à ce projet

À signaler à l'agent comme zones à regarder en priorité :

- **L'adresse de contact ou une clé d'API qui fuiterait côté client** : toute variable d'environnement lue ailleurs que dans une route API, ou préfixée `NEXT_PUBLIC_` alors qu'elle est un secret.
- **Un `'use client'` posé trop haut** dans l'arbre, qui bascule toute une page en rendu client pour un seul bouton.
- **Une couleur ou une taille écrite en dur** là où un token de `globals.css` existe.
- **Un `<svg>` écrit à la main** survivant de la maquette, au lieu de son icône Lucide.

## Règles

- **Restituer la revue telle quelle, sans la reformuler.** Ni résumé, ni prose, ni sélection des défauts qu'on juge importants.
- **Le titre de verdict passe en premier, et rien ne le précède.**
- **Ne jamais gonfler une cellule du tableau.** Recopier un paragraphe dans la colonne « Problème » fait s'effondrer les colonnes et rend la revue illisible dans un terminal.
- **Le format appartient à l'agent.** Ne pas le redécrire ici.
- **Un seul lancement**, jamais un par fichier ni par couche.
- **Ne corriger aucun défaut de sa propre initiative.**
- **Ne pas plaider pour son propre code.** Si un défaut est faux, le dire une fois avec l'argument, sans supprimer la ligne du tableau.
- **Ne pas inventer de contexte.**
