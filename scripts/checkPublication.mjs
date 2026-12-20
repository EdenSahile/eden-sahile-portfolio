#!/usr/bin/env node

/**
 * Verrou de publication, pas de qualité de code : il refuse de livrer un site
 * dont le contenu n'est pas fini. Branché sur la commande de build de Vercel,
 * jamais sur `pnpm build` ni sur la CI des PR, qui seraient rouges tant que les
 * fiches ne sont pas écrites.
 *
 * Sortie : 0 si tout est bon, 1 au premier manquement.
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

const marked = []
for (const file of walk(SRC)) {
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, i) => {
    if (line.includes(MARKER)) {
      marked.push(`${relative(ROOT, file)}:${i + 1}`)
    }
  })
}

if (marked.length > 0) {
  const byFile = new Map()
  for (const hit of marked) {
    const name = hit.split(':')[0]
    byFile.set(name, (byFile.get(name) ?? 0) + 1)
  }
  failures.push(
    `${marked.length} marqueurs « ${MARKER} » dans src/ :\n` +
      [...byFile].map(([f, n]) => `      ${n.toString().padStart(3)}  ${f}`).join('\n'),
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
