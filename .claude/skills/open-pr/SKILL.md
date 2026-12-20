---
name: open-pr
description: Amène le travail terminé jusqu'à la Pull Request, sans merger. Passe un verrou de qualité bloquant (lint + build + test), pousse la branche, ouvre la PR vers main, et s'arrête là. Ne merge jamais. Utiliser quand l'utilisateur dit "ouvre la PR", "open pr", "envoie en review", "c'est fini, on pousse".
---

## Entrée

- La **branche courante**, considérée comme terminée par l'utilisateur : travail commité, pas encore poussé.

## Sortie

- L'**URL de la PR** ouverte vers `main`.

---

Le skill s'arrête là. Il ne merge pas.

## Étapes

1. **Vérifier le point de départ.** `git status` et branche courante. S'il reste des changements non commités, le signaler et demander, sans commiter à la place de l'utilisateur.
2. **Passer le verrou.** `pnpm lint`, puis `pnpm build` (qui inclut le typecheck en Next.js), puis `pnpm test` (Vitest, les tests colocalisés) **seulement si le script `test` existe dans `package.json`**. Lire le `package.json` avant de lancer, plutôt que lancer et rattraper l'erreur : une commande introuvable apparaîtrait dans la sortie du verrou et se lirait comme un rouge.
   - **Script absent du `package.json`** : ne pas le lancer du tout, et le signaler dans le corps de la PR. Vitest n'arrive qu'à l'étape 5 du runbook, sur `feat/logique` : avant elle, l'absence de `pnpm test` est l'état normal du repo, pas un verrou en échec.
   - **Script présent mais rouge** : s'arrêter, rien n'est poussé.
3. **Pousser.** `git push -u origin <branche>`.
4. **Ouvrir la PR.** `gh pr create --base main --head <branche>`, titre clair et corps dérivé des commits de la branche. Afficher l'URL.

## Règles

- **Le verrou est bloquant quand il tourne.** Au premier rouge : on s'arrête, on montre la sortie réelle de la commande, et **rien n'est poussé**. Ne jamais contourner un test qui échoue ni le désactiver pour pouvoir pousser. Le cas du script absent est traité à l'étape 2.
- **Le verrou = lint + build + tests, rien d'autre.**
- **Ne jamais merger.** Le merge vers `main` est une décision explicite de l'utilisateur, donnée pour CETTE PR précise. Ouvrir la PR ne vaut pas autorisation.
- **Un seul repo**, celui du portfolio, celui de la branche courante. Ne pas pousser ni ouvrir de PR ailleurs (cf. rule `perimetre-frontend`).
- **Rapporter l'état réel.** Si une étape échoue (push refusé, `gh` non authentifié), le dire franchement avec l'erreur, sans prétendre que c'est fait.
