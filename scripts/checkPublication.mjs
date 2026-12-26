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

// Le verrou garde la publication, pas la relecture. Un déploiement de preview sert
// à ouvrir une branche dans un navigateur, pas à dire si le site est publiable :
// c'est le build de production qui répond à ça, et lui reste contrôlé.
//
// La polarité compte. On n'exempte QUE le cas nommé « preview » : tester l'inverse
// ferait aussi taire le script en local, où VERCEL_ENV n'existe pas, donc là où il
// sert le plus. Par défaut on contrôle.
if (process.env.VERCEL_ENV === 'preview') {
  console.log('○ Verrou de publication : contrôle ignoré, VERCEL_ENV vaut « preview ».')
  console.log('  Une preview sert à relire la branche. Seul le build de production est verrouillé.')
  process.exit(0)
}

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

// --- 2. Chaque fichier référencé existe sur le disque -----------------------
//
// Tout chemin absolu portant une extension, images et PDF confondus. Un fichier
// manquant ne casse pas le build : il donne un lien mort ou une image absente en
// production, sans que rien ne le signale.
//
// La recherche porte sur tout src/, et pas seulement sur les fiches projet :
// src/data/career.ts cite le portrait de la page Parcours, et il échappait au
// verrou. L'extension est lue sans tenir compte de la casse et jusqu'à
// 6 caractères, sinon « .PNG » et « .webmanifest » passeraient au travers.

const missing = []
const found = []

for (const file of walk(SRC)) {
  const content = readFileSync(file, 'utf8')
  for (const match of content.matchAll(/['"`](\/[^'"`\s]+\.[A-Za-z0-9]{2,6})['"`]/g)) {
    const ref = match[1]
    const onDisk = join(PUBLIC, ref)
    const exists = existsSync(onDisk) && statSync(onDisk).isFile()
    ;(exists ? found : missing).push(`${ref}  (${relative(ROOT, file)})`)
  }
}

const missingUnique = [...new Set(missing)]
if (missingUnique.length > 0) {
  failures.push(
    `${missingUnique.length} fichier(s) référencé(s) absent(s) de public/ :\n` +
      missingUnique.map((m) => `      ${m}`).join('\n'),
  )
}

// --- Verdict ---------------------------------------------------------------

if (failures.length === 0) {
  console.log(`✓ Verrou de publication : rien à signaler.`)
  console.log(
    `  0 marqueur « ${MARKER} », ${new Set(found).size} fichier(s) référencé(s) présent(s).`,
  )
  process.exit(0)
}

console.error('✗ Verrou de publication : publication refusée.\n')
failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}\n`))
console.error('  Rien ne part en ligne tant que ces points ne sont pas réglés.')
process.exit(1)
