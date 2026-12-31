import { parseDescription } from '@/logic/career/description/description'

type DescriptionBodyProps = {
  description: string
}

/** L'espacement d'origine : la ligne vide du texte valait une interligne. */
const BLANK_LINE_SPACING = 'mt-[1.7em]'

/**
 * Le contenu d'un panneau d'expérience ou de formation, en listes et titres de section.
 *
 * Les titres sont en `h3` : l'intitulé du poste, au-dessus, n'est pas un titre, donc le niveau
 * disponible sous le `h2` de la section est le 3.
 */
export default function DescriptionBody({ description }: DescriptionBodyProps) {
  return (
    <>
      {parseDescription(description).map((block, index) => {
        const spacing = block.hasBlankLineBefore ? BLANK_LINE_SPACING : ''

        if (block.kind === 'heading') {
          return (
            <h3 key={index} className={spacing}>
              {block.text}
            </h3>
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
