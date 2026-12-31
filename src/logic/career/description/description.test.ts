import { expect, test } from 'vitest'
import { EXPERIENCES } from '@/data/experiences'
import { TRAININGS } from '@/data/trainings'
import { parseDescription, toDescriptionLines } from '@/logic/career/description/description'

const ALL_DESCRIPTIONS: readonly { label: string; description: string }[] = [
  ...EXPERIENCES.map((experience) => ({
    label: `${experience.company} — ${experience.title}`,
    description: experience.description,
  })),
  ...TRAININGS.map((training) => ({
    label: `${training.school} — ${training.title}`,
    description: training.description,
  })),
]

test('reconnaît un titre de section, ses puces et le paragraphe qui précède', () => {
  const description = 'Intro du poste.\n\nFLUX EDI\n• Première puce\n• Deuxième puce'

  const blocks = parseDescription(description)

  expect(blocks).toEqual([
    { kind: 'paragraph', text: 'Intro du poste.', hasBlankLineBefore: false },
    { kind: 'heading', text: 'FLUX EDI', hasBlankLineBefore: true },
    {
      kind: 'list',
      items: ['Première puce', 'Deuxième puce'],
      hasBlankLineBefore: false,
    },
  ])
})

test('sépare en 2 listes des puces coupées par une ligne vide', () => {
  const description = '• Avant la coupure\n\n• Après la coupure'

  const blocks = parseDescription(description)

  expect(blocks).toEqual([
    { kind: 'list', items: ['Avant la coupure'], hasBlankLineBefore: false },
    { kind: 'list', items: ['Après la coupure'], hasBlankLineBefore: true },
  ])
})

test("ne prend pas pour un titre une ligne en capitales qui n'a aucune lettre", () => {
  const description = '1 500 €'

  const blocks = parseDescription(description)

  expect(blocks).toEqual([{ kind: 'paragraph', text: '1 500 €', hasBlankLineBefore: false }])
})

// Le garde-fou : une ligne mal reconnue doit faire échouer ce test, pas disparaître à l'écran.
test.each(ALL_DESCRIPTIONS)('ne perd aucun texte de $label', ({ description }) => {
  const rebuiltDescription = toDescriptionLines(parseDescription(description)).join('\n')

  expect(rebuiltDescription).toBe(description)
})

// Une ligne en capitales analysée en paragraphe ne perdrait aucun texte : elle s'afficherait
// seulement sans être un titre. Le test de non-perte ne la verrait pas, celui-ci si.
test.each(ALL_DESCRIPTIONS)('ne laisse aucun titre de $label en paragraphe', ({ description }) => {
  const paragraphsInCapitals = parseDescription(description).filter(
    (block) => block.kind === 'paragraph' && block.text === block.text.toUpperCase(),
  )

  expect(paragraphsInCapitals).toEqual([])
})
