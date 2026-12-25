# Une techno s'écrit de la même façon dans toutes les fiches

Dans `detail.stack`, le nom d'une techno est **identique d'une fiche à l'autre, majuscules et ponctuation comprises**.

- ✓ `'React'` dans toutes les fiches
- ✗ `'React.js'` dans une fiche, `'React'` dans les autres
- ✓ `'Embeddings OpenAI'`
- ✗ `'embeddings OpenAI'`

**Avant d'ajouter une techno**, chercher comment les autres fiches l'écrivent, et reprendre cette forme : `grep -rni "react" src/data/projects`.

## « .js » seulement quand il fait partie du nom

`'Next.js'` et `'Node.js'` le gardent : c'est leur nom officiel. `'React'` et `'Express'` n'en portent pas.

**Cette partie vaut pour tous les champs que la recherche lit** : `name`, `cardTagline`, `detail.stack`, `detail.tagline` et `detail.meta.roleSummary`. Une accroche peut raccourcir un nom, « Sheets » pour « Google Sheets », mais jamais ajouter « js » à un nom qui n'en porte pas.

## Pourquoi

**Une seule fiche qui écrit « React.js » masque les autres.** La recherche ignore le « js » final d'un mot seulement quand aucun projet ne contient ce mot. Si une fiche l'écrit, « React.js » ne trouve plus qu'elle, et les projets qui écrivent « React » disparaissent du résultat. Constaté le 25/12/2026, en essayant avec Kommit.

**La casse, elle, ne change rien à la recherche**, mais la stack s'affiche sur chaque ligne de `/projets` : 2 écritures de la même techno s'y voient côte à côte. `storypilot.ts` écrivait « embeddings OpenAI » et `flowdiff.ts` « Embeddings OpenAI », jusqu'au 24/12/2026.

**Un test de `filter.test.ts` échoue** quand une techno est écrite avec et sans « js ». Rien ne signale un écart de majuscules.
