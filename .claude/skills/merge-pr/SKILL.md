---
name: merge-pr
description: Merge la PR de la branche courante vers main. Fait cette seule chose. Utiliser quand l'utilisateur dit "merge la PR", "merge-pr", "merge cette PR", "on merge", après que la PR a été ouverte et relue.
---

## Entrée

- La **PR de la branche courante** (celle ouverte par `open-pr` vers `main`), que l'utilisateur veut merger maintenant.

## Sortie

- La **confirmation du merge**, sous forme de l'**URL de la PR**.

---

## Garde-fou merge (NON négociable)

Aucun merge sans accord explicite **pour cette PR précise**.

- **L'invocation de ce skill PAR L'UTILISATEUR vaut accord ponctuel pour CE merge-là, et lui seul.**
- Ne jamais déclencher ce skill de soi-même, ni l'enchaîner sur plusieurs PR. Un seul `merge-pr` = une seule PR mergée.
- Au moindre doute sur le fait que l'utilisateur veut merger maintenant : demander avant, ne pas merger.

## Étapes

1. **Récupérer la PR courante.** `gh pr view --json number,url,state`. Si aucune PR n'est ouverte pour la branche, s'arrêter et le dire.
2. **Vérifier que la CI est verte.** `gh pr checks`. Si un check est rouge ou en cours, s'arrêter et le dire : on ne merge pas sur une CI rouge, on ne force pas.
3. **Merger.** `gh pr merge --merge --delete-branch`. Si la PR n'est pas mergeable (conflits), s'arrêter, expliquer pourquoi, ne pas forcer.
4. **Signaler le déploiement.** Le merge sur `main` déclenche un déploiement Vercel. Donner l'URL de production et rappeler de vérifier que le site répond.

## Restitution

Une ligne :

```
PR #12 mergée (branche supprimée), déploiement Vercel déclenché
```

## Anti-patterns

- Merger sans que l'utilisateur ait invoqué le skill pour CETTE PR.
- Enchaîner sur une 2e PR dans la foulée.
- Forcer un merge sur une PR avec conflits ou checks rouges.
- Annoncer le déploiement comme réussi sans l'avoir vérifié.
