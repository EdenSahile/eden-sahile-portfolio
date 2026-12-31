import { parseDescription } from '@/logic/career/description/description'

type DescriptionBodyProps = {
  description: string
}

/** L'espacement d'origine : la ligne vide du texte valait une interligne. */
const BLANK_LINE_SPACING = 'mt-[1.7em]'

/**
 * Le contenu d'un panneau d'expérience ou de formation, en listes et titres de section.
 *
 * Les titres de section sont en `h4` : ils viennent sous le `h3` de l'entrée, qui enveloppe le
 * bouton de l'accordéon.
 */
export default function DescriptionBody({ description }: DescriptionBodyProps) {
  return (
    <>
      {parseDescription(description).map((block, index) => {
        const spacing = block.hasBlankLineBefore ? BLANK_LINE_SPACING : ''

        if (block.kind === 'heading') {
          return (
            <h4 key={index} className={spacing}>
              {block.text}
            </h4>
          )
        }

        if (block.kind === 'list') {
          return (
            // 1.1em est la largeur du « • » qui précédait chaque puce : le marqueur reprend sa place.
            <ul key={index} className={`list-outside list-disc pl-[1.1em] ${spacing}`}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          )
        }

        return (
          <p key={index} className={spacing}>
            {block.text}
          </p>
        )
      })}
    </>
  )
}
