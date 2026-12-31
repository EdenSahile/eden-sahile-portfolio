/** Le marqueur de puce écrit dans les descriptions de `experiences.ts` et `trainings.ts`. */
const BULLET_MARKER = '• '

/**
 * Un bloc d'une description de poste ou de formation.
 *
 * `hasBlankLineBefore` retient la ligne vide qui séparait le bloc du précédent : elle porte
 * l'espacement d'origine, et c'est elle qui permet de reconstituer la chaîne à l'identique.
 */
export type DescriptionBlock =
  | { kind: 'heading'; text: string; hasBlankLineBefore: boolean }
  | { kind: 'paragraph'; text: string; hasBlankLineBefore: boolean }
  | { kind: 'list'; items: readonly string[]; hasBlankLineBefore: boolean }

/** Une ligne entièrement en capitales sert de titre de section dans ces descriptions. */
function isHeading(line: string): boolean {
  return line === line.toUpperCase() && line !== line.toLowerCase()
}

/**
 * Découpe une description en blocs : titres de section, paragraphes et listes de puces.
 *
 * Toute ligne non reconnue devient un paragraphe, donc aucune ligne ne disparaît. La garantie
 * est vérifiée par `toDescriptionLines`, qui reconstitue la chaîne d'origine.
 */
export function parseDescription(description: string): readonly DescriptionBlock[] {
  const blocks: DescriptionBlock[] = []
  let hasBlankLineBefore = false

  for (const line of description.split('\n')) {
    if (line === '') {
      hasBlankLineBefore = true
      continue
    }

    if (line.startsWith(BULLET_MARKER)) {
      const item = line.slice(BULLET_MARKER.length)
      const previous = blocks.at(-1)

      // Des puces qui se suivent sans ligne vide forment une seule liste.
      if (previous?.kind === 'list' && !hasBlankLineBefore) {
        blocks[blocks.length - 1] = { ...previous, items: [...previous.items, item] }
      } else {
        blocks.push({ kind: 'list', items: [item], hasBlankLineBefore })
      }
    } else if (isHeading(line)) {
      blocks.push({ kind: 'heading', text: line, hasBlankLineBefore })
    } else {
      blocks.push({ kind: 'paragraph', text: line, hasBlankLineBefore })
    }

    hasBlankLineBefore = false
  }

  return blocks
}

/**
 * Reconstitue les lignes de la description d'origine à partir des blocs analysés.
 *
 * Elle existe pour le test de non-perte : `toDescriptionLines(parseDescription(d)).join('\n')`
 * doit rendre `d`. Une ligne mal reconnue fait alors échouer le test au lieu de disparaître.
 */
export function toDescriptionLines(blocks: readonly DescriptionBlock[]): readonly string[] {
  const lines: string[] = []

  for (const block of blocks) {
    if (block.hasBlankLineBefore) lines.push('')

    if (block.kind === 'list') {
      for (const item of block.items) lines.push(`${BULLET_MARKER}${item}`)
    } else {
      lines.push(block.text)
    }
  }

  return lines
}
