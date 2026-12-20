# Imports : frontend

Le projet utilise l'alias `@/` qui pointe sur `src/`.

## La règle

**Alias `@/` pour tout import interne.** `import Logo from '@/components/ui/Logo'`, jamais `'../../ui/Logo'`. Ça reste lisible et ne casse pas quand on déplace un fichier.

**Toujours `@/`, y compris pour un voisin du même dossier** : un test vers sa prod s'écrit `@/logic/projects/filter/filter`. Ni `./` ni `../` dans `src/`.

Les imports de paquets externes (`react`, `zod`…) restent des specifiers nus.

## Où l'alias est câblé

En Next.js, l'alias tient sur **un seul réglage** : le champ `paths` du `tsconfig.json` à la racine.

```json
"paths": { "@/*": ["./src/*"] }
```

`create-next-app` le pose tout seul quand on répond oui à la question sur l'alias d'import. Next.js et Vitest le lisent tous les deux depuis là. **Il n'y a rien d'autre à configurer**, et en particulier aucun plugin de résolution de chemins à installer.

**Pas de `baseUrl`.** TypeScript 6 le déprécie et le build échoue dessus (`TS5101`). `paths` se résout relativement à l'emplacement du `tsconfig.json`, donc `"@/*": ["./src/*"]` suffit.

## Quand un import en `@/` ne résout pas

Dans l'ordre : vérifier que `paths` est bien dans le `tsconfig.json` de la racine, puis que le fichier visé existe réellement au chemin indiqué. En Next.js, il n'y a pas de troisième cause.
