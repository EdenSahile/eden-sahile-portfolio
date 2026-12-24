---
name: merge-pr
description: Merge la PR de la branche courante vers main, puis ramène le local sur main à jour. Fait cette seule chose. Utiliser quand l'utilisateur dit "merge la PR", "merge-pr", "merge cette PR", "on merge", après que la PR a été ouverte et relue.
---

## Entrée

- La **PR de la branche courante** (celle ouverte par `open-pr` vers `main`), que l'utilisateur veut merger maintenant.

## Sortie

- La **confirmation du merge**, avec le numéro de la PR et le sort de la branche, en local comme sur `origin`.
- L'**endroit où se trouve l'utilisateur à la fin** : branche courante, accord avec `origin/main`, et commit sur lequel il est posé.
- L'**état du déploiement de production** déclenché par le merge, quand un projet Vercel est lié.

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

6. **Trouver le déploiement déclenché par ce merge.** Un merge sur `main` lance un déploiement Vercel. `vercel` résout le projet depuis `.vercel/`, il n'y a pas à le nommer :

   ```
   vercel ls --environment production
   ```

   La première ligne est le plus récent. **Vérifier sa colonne Age** : un déploiement vieux de plusieurs minutes est celui d'un merge précédent, pas celui-ci. Quelques secondes après le merge, il est normal qu'il soit en `● Building` avec une Duration à `--`.

7. **Attendre qu'il se termine, avec le CLI et non avec une boucle.** `vercel inspect --wait` bloque jusqu'à l'état final et rend le statut. Son `--timeout` vaut 3 minutes par défaut, ce qui suffit : les builds de ce projet durent entre 18 et 25 secondes.

   ```
   vercel inspect <url-du-déploiement> --wait
   ```

   Il **sort en 0 si le déploiement aboutit, en 1 s'il échoue**, et sa sortie porte une ligne `status`. Lire cette ligne plutôt que de se fier au code seul, qui ne distingue pas un échec d'un dépassement de délai.

   **Ne pas écrire de boucle de sondage.** Relire `vercel ls` toutes les quelques secondes referait à la main ce que le CLI fait déjà, et c'est lui qui connaît ses propres états.

   **Attention au code de sortie derrière un tube.** `vercel inspect ... | head` rend le code de `head`, pas celui de `vercel` : écrire la sortie dans un fichier, puis lire le code, puis lire le fichier.

   **Rediriger aussi les sorties git vers un fichier plutôt que vers un tube.** Le 22/12/2026, 7 merges enchaînés avec `gh pr merge … | tail` ont laissé un `.git/ORIG_HEAD.lock` résiduel qui bloquait le `git pull` suivant ; le merge fait le 24/12 avec des redirections vers des fichiers n'en a laissé aucun. **C'est le meilleur candidat qu'on ait, pas une cause établie** : un seul essai propre, et le mécanisme reste inexpliqué.

   **Si le verrou est quand même là** : `git` indique lui-même de supprimer le fichier. Vérifier d'abord qu'aucune opération git ne tourne (`ps`), puis `rm -f .git/ORIG_HEAD.lock`, puis relancer le `git pull`. Le dire dans la Restitution plutôt que de le passer sous silence.

8. **Restituer selon l'état final.** **Ne jamais annoncer un déploiement, une URL ou un site qui répond sans avoir lu ce statut.** 3 issues possibles :

   - **`● Ready`** : le site est en ligne. Donner l'URL de production et vérifier qu'elle répond vraiment, au lieu de le supposer :

     ```
     curl -s -o /dev/null -w '%{http_code}' https://<projet>.vercel.app/
     ```

     Donner l'**alias court** `<projet>.vercel.app`, pas l'URL générée qui porte un identifiant de build : la protection de déploiement laisse l'alias public et renvoie un `302` sur l'URL générée. Donner la seconde ferait croire à une panne.

   - **`● Error`** : le build a échoué. Lire pourquoi avant de conclure, avec `vercel inspect <url-du-déploiement> --logs`. **Si c'est `checkPublication` qui a refusé, c'est le comportement attendu** tant que des marqueurs `[À RÉDIGER]` subsistent : le dire comme un état normal, pas comme une panne, et ne jamais proposer de contourner le verrou. Si c'est autre chose, montrer la ligne d'erreur réelle.

   - **Toujours en cours au bout des 3 minutes** : `vercel inspect` rend la main sans statut final. **N'affirmer ni succès ni échec**, et donner le lien du tableau de bord : quand le skill renonce, sa dernière utilité est de dire où regarder. L'adresse se construit à partir de l'identifiant rendu par `vercel inspect`, en retirant son préfixe `dpl_` :

     ```
     id dpl_2G7ELsuXwCShe2nQU6uTPxKEDSE7
     → https://vercel.com/<équipe>/<projet>/2G7ELsuXwCShe2nQU6uTPxKEDSE7
     ```

   **Si aucun projet n'est lié** (pas de dossier `.vercel/`, ou `vercel whoami` ne répond pas), le dire en une ligne et s'arrêter là. Le merge a eu lieu de toute façon : l'absence de déploiement ne le remet pas en cause.

## Restitution

3 lignes : ce qui a été fait, où se trouve l'utilisateur, puis l'état du déploiement.

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
📍 Tu es sur main, à jour avec origin/main (abc1234)
🚀 Déploiement de production en ligne : https://eden-sahile.vercel.app (HTTP 200)
```

**Cas où le build a échoué sur le verrou de publication**, qui est l'état normal tant que le contenu n'est pas écrit :

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
📍 Tu es sur main, à jour avec origin/main (abc1234)
🔒 Déploiement refusé par le verrou de publication : 83 marqueurs « À RÉDIGER » dans src/data/
   Attendu tant que les fiches ne sont pas écrites. Rien n'est en ligne.
```

**Cas où le build a échoué pour une autre raison**, qui demande, lui, de regarder :

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
📍 Tu es sur main, à jour avec origin/main (abc1234)
❌ Déploiement en échec : Module not found: Can't resolve '@/components/ui/Logo'
   Journal : https://vercel.com/<équipe>/<projet>/<id>
```

**Cas où le build tourne encore au bout de 3 minutes**, où l'on n'affirme rien et où l'on dit où regarder :

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
📍 Tu es sur main, à jour avec origin/main (abc1234)
⏳ Déploiement toujours en cours après 3 min, état non connu. Les builds de ce projet
   durent 18 à 25 s : https://vercel.com/<équipe>/<projet>/<id>
```

**Cas où aucun projet Vercel n'est lié**, où la 3e ligne le dit au lieu de disparaître :

```
✅ PR #3 mergée, branche feat/logique supprimée en local et sur origin
📍 Tu es sur main, à jour avec origin/main (abc1234)
➖ Aucun projet Vercel lié : pas de déploiement à vérifier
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
- **Annoncer un site en ligne sans avoir lu l'état du déploiement**, ou présenter un build en cours comme réussi.
- **Écrire une boucle de sondage** pour attendre un déploiement, alors que `vercel inspect --wait` le fait.
- **Présenter un refus du verrou de publication comme une panne**, ou proposer de le contourner pour obtenir un déploiement vert.
