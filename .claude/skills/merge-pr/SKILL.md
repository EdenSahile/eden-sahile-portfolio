---
name: merge-pr
description: Merge la PR de la branche courante vers main, puis ramène le local sur main à jour. Fait cette seule chose. Utiliser quand l'utilisateur dit "merge la PR", "merge-pr", "merge cette PR", "on merge", après que la PR a été ouverte et relue.
---

## Entrée

- La **PR de la branche courante** (celle ouverte par `open-pr` vers `main`), que l'utilisateur veut merger maintenant.

## Sortie

- La **confirmation du merge**, avec le numéro de la PR et le sort de la branche, en local comme sur `origin`.
- L'**endroit où se trouve l'utilisateur à la fin** : branche courante, accord avec `origin/main`, et commit sur lequel il est posé.

---

## Garde-fou merge (NON négociable)

Aucun merge sans accord explicite **pour cette PR précise**.

- **L'invocation de ce skill PAR L'UTILISATEUR vaut accord ponctuel pour CE merge-là, et lui seul.**
- Ne jamais déclencher ce skill de soi-même, ni l'enchaîner sur plusieurs PR. Un seul `merge-pr` = une seule PR mergée.
- Au moindre doute sur le fait que l'utilisateur veut merger maintenant : demander avant, ne pas merger.

## Étapes

1. **Récupérer la PR courante.** `gh pr view --json number,url,state,headRefName`. Si aucune PR n'est ouverte pour la branche, s'arrêter et le dire. Retenir le nom de la branche : après le merge, elle n'existera plus pour le redemander.

2. **Vérifier que la CI est verte.** `gh pr checks`. Si un check est rouge ou en cours, s'arrêter et le dire : on ne merge pas sur une CI rouge, on ne force pas. « En cours » n'est pas « vert » : attendre la fin ou rendre la main, jamais merger pendant.

3. **Merger.** `gh pr merge --merge --delete-branch`. Si la PR n'est pas mergeable (conflits), s'arrêter, expliquer pourquoi, **ne pas forcer**.

4. **Revenir sur `main` et le mettre à jour.** `gh pr merge --delete-branch` bascule parfois tout seul sur la branche de base, mais **rien ne garantit qu'il fasse un `git pull`** : sans cette étape, l'utilisateur reste sur un `main` en retard du commit de merge qu'il vient de créer. Les 2 commandes sont idempotentes, les lancer même si on croit être déjà au bon endroit :

   ```
   git checkout main
   git pull
   ```

5. **Constater l'état réel, ne pas le supposer.** Lire ce qui est, pour pouvoir le restituer sans rien inventer :

   ```
   git branch --show-current          la branche où on se trouve vraiment
   git rev-parse --short HEAD         le commit local
   git rev-parse --short origin/main  le commit distant
   git branch --list <branche>        vide si la branche locale a bien disparu
   ```

   **La suppression de la branche locale peut échouer** sans que le merge en souffre, par exemple si des modifications non commitées s'y trouvaient. Dans ce cas, le dire dans la Restitution au lieu de l'annoncer comme faite.

## Restitution

2 lignes, toujours : ce qui a été fait, puis où se trouve l'utilisateur.

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
📍 Tu es sur main, à jour avec origin/main (abc1234)
```

**Cas dégradé, quand la branche locale n'a pas pu être supprimée** : le dire, avec la raison, plutôt que de la présenter comme supprimée.

```
✅ PR #3 mergée, branche feat/logique supprimée sur origin
⚠️  La branche locale feat/logique existe encore : des modifications non commitées s'y trouvent
📍 Tu es sur main, à jour avec origin/main (abc1234)
```

**Cas dégradé, quand le local n'est pas à jour** après le `pull`, ce qui signale un problème à ne pas masquer :

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
⚠️  Tu es sur main en abc1234, mais origin/main est en def5678
```

## Anti-patterns

- Merger sans que l'utilisateur ait invoqué le skill pour CETTE PR.
- Enchaîner sur une 2e PR dans la foulée.
- Forcer un merge sur une PR avec conflits ou checks rouges.
- **Annoncer un retour sur `main` à jour sans l'avoir constaté**, ou une branche locale supprimée sans avoir vérifié qu'elle a disparu.
- Rendre la main sans dire où l'utilisateur se trouve.
