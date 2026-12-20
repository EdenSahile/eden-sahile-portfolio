# Imports : frontend

Le projet utilise l'alias `@/` qui pointe sur `src/`.

## La règle

**Alias `@/` pour tout import interne.** `import Logo from '@/components/ui/Logo'`, jamais `'../../ui/Logo'`. Ça reste lisible et ne casse pas quand on déplace un fichier.

**Toujours `@/`, y compris pour un voisin du même dossier** : un test vers sa prod s'écrit `@/logic/projects/filter/filter`. Ni `./` ni `../` dans `src/`.

Les imports de paquets externes (`react`, `zod`…) restent des specifiers nus.

## Où l'alias est câblé : 2 endroits, pas un

L'alias se déclare **2 fois**, parce que 2 outils différents résolvent les imports et qu'ils ne lisent pas la même source.

**1. `tsconfig.json` à la racine**, pour TypeScript et pour Next.js :

```json
"paths": { "@/*": ["./src/*"] }
```

`create-next-app` le pose tout seul quand on répond oui à la question sur l'alias d'import.

**2. `vitest.config.mts` à la racine**, pour Vitest :

```ts
resolve: {
  alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
}
```

**Vitest ne lit pas les `paths` du `tsconfig.json`.** TypeScript s'en sert pour **vérifier les types**, mais Vitest résout les imports **à l'exécution** via Vite, qui ignore ce champ. Un test qui importe en `@/` sans ce réglage échoue avant d'exécuter la moindre assertion :

```
Error: Cannot find package '@/data/tags' imported from
/…/src/logic/sonde/sonde.test.ts
```

**Aucun plugin de résolution de chemins n'est pour autant nécessaire** : `resolve.alias` est natif à Vite, il ne coûte aucune dépendance. Ne pas installer `vite-tsconfig-paths`.

Le fichier porte l'extension **`.mts`** et non `.ts` : en `.ts`, Vite le charge comme du CommonJS et avertit que la syntaxe ESM qu'il contient cessera d'être acceptée.

### Le test qui le prouve

Pour ne pas refaire le doute, la vérification tient en un fichier jetable :

```ts
import { expect, test } from 'vitest'
import { PROJECT_TAGS } from '@/data/tags'

test("l'alias @/ résout depuis Vitest", () => {
  expect(PROJECT_TAGS).toHaveLength(7)
})
```

S'il passe, les 2 déclarations sont en place. S'il échoue sur `Cannot find package`, c'est `vitest.config.mts` qui manque, jamais le `tsconfig.json`.

**Pas de `baseUrl`.** TypeScript 6 le déprécie et le build échoue dessus (`TS5101`). `paths` se résout relativement à l'emplacement du `tsconfig.json`, donc `"@/*": ["./src/*"]` suffit.

## Quand un import en `@/` ne résout pas

Dans l'ordre :

1. **L'import vient-il d'un test ?** Si oui, vérifier `resolve.alias` dans `vitest.config.mts` : c'est la cause la plus fréquente, et le message est `Cannot find package '@/…'`.
2. Vérifier que `paths` est bien dans le `tsconfig.json` de la racine.
3. Vérifier que le fichier visé existe réellement au chemin indiqué.
