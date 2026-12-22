#!/usr/bin/env node

/**
 * Verrou de publication, pas de qualité de code : il refuse de livrer un site
 * dont le contenu n'est pas fini. Branché sur la commande de build de Vercel,
 * jamais sur `pnpm build` ni sur la CI des PR, qui seraient rouges tant que les
 * fiches ne sont pas écrites.
 *
 * Sortie : 0 si tout est bon, 1 au premier manquement.
 *
 * La recherche du marqueur est SENSIBLE À LA CASSE, et il ne faut pas la rendre
 * insensible. Les commentaires de ButtonLink.tsx et InlineLink.tsx parlent d'une
 * « URL encore marquée comme à rédiger », en minuscules, précisément pour ne pas
 * déclencher ce verrou. Les écrire en majuscules bloquait la publication pour un
 * texte qui n'existait pas, et il a fallu les débusquer un par un. Une comparaison
 * insensible à la casse les rattraperait tous les deux, et la chasse recommencerait.
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const SRC = join(ROOT, 'src')
const PUBLIC = join(ROOT, 'public')
const MARKER = 'À RÉDIGER'

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

const failures = []

// --- 1. Aucun marqueur de texte non rédigé ---------------------------------

// Le marqueur n'est légitime que dans le contenu. Ailleurs, c'est un faux positif
// qui bloquerait la publication après que tout le contenu a été écrit : on le
// signale à part plutôt que de l'ignorer, et surtout plutôt que d'apprendre au
// script à reconnaître un commentaire, ce qui le rendrait fragile.
const DATA = join(SRC, 'data')

const markedInData = []
const markedOutsideData = []

for (const file of walk(SRC)) {
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, i) => {
    if (!line.includes(MARKER)) return
    const hit = `${relative(ROOT, file)}:${i + 1}`
    ;(file.startsWith(DATA) ? markedInData : markedOutsideData).push(hit)
  })
}

function countByFile(hits) {
  const byFile = new Map()
  for (const hit of hits) {
    const name = hit.slice(0, hit.lastIndexOf(':'))
    byFile.set(name, (byFile.get(name) ?? 0) + 1)
  }
  return [...byFile].map(([f, n]) => `      ${n.toString().padStart(3)}  ${f}`).join('\n')
}

if (markedInData.length > 0) {
  failures.push(
    `${markedInData.length} marqueurs « ${MARKER} » dans src/data/ :\n` + countByFile(markedInData),
  )
}

if (markedOutsideData.length > 0) {
  failures.push(
    `${markedOutsideData.length} marqueur(s) « ${MARKER} » hors de src/data/ :\n` +
      countByFile(markedOutsideData) +
      `\n      Le marqueur n'a rien à faire là : il ne désigne du contenu à écrire que dans\n` +
      `      src/data/. Ailleurs, c'est une mention dans du code ou un commentaire, et elle\n` +
      `      bloquera la publication même une fois tout le contenu rédigé. La reformuler\n` +
      `      sans le marqueur littéral (« marquée comme à rédiger ») lève le blocage.`,
  )
}

// --- 2. Chaque image référencée existe sur le disque ------------------------

const PROJECTS = join(SRC, 'data', 'projects')
const missing = []
const found = []

if (existsSync(PROJECTS)) {
  for (const file of walk(PROJECTS)) {
    const content = readFileSync(file, 'utf8')
    for (const match of content.matchAll(/['"`](\/images\/[^'"`]+)['"`]/g)) {
      const ref = match[1]
      const onDisk = join(PUBLIC, ref)
      const exists = existsSync(onDisk) && statSync(onDisk).isFile()
      ;(exists ? found : missing).push(`${ref}  (${relative(ROOT, file)})`)
    }
  }
}

const missingUnique = [...new Set(missing)]
if (missingUnique.length > 0) {
  failures.push(
    `${missingUnique.length} image(s) référencée(s) absente(s) de public/ :\n` +
      missingUnique.map((m) => `      ${m}`).join('\n'),
  )
}

// --- Verdict ---------------------------------------------------------------

if (failures.length === 0) {
  console.log(`✓ Verrou de publication : rien à signaler.`)
  console.log(
    `  0 marqueur « ${MARKER} », ${new Set(found).size} image(s) référencée(s) présente(s).`,
  )
  process.exit(0)
}

console.error('✗ Verrou de publication : publication refusée.\n')
failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}\n`))
console.error('  Rien ne part en ligne tant que ces points ne sont pas réglés.')
process.exit(1)
