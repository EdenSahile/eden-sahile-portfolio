import { ArrowUpIcon } from 'lucide-react'
import { SITE } from '@/data/site'

/**
 * Sous 1300 px, le bouton visible occupe toute la marge de 40 px de la page. Le pseudo-élément
 * porte la zone de clic à 44 px (ui.md) : elle dépasse donc de 4 px, invisibles, sur le contenu.
 */
export default function BackToTopButton() {
  return (
    <a
      href={SITE.backToTop.href}
      aria-label={SITE.backToTop.label}
      className="fixed right-0 bottom-[28px] z-50 inline-flex h-12 w-[40px] items-center justify-center rounded-l-[10px] border border-accent bg-accent text-canvas before:absolute before:inset-y-0 before:right-0 before:-left-[4px] min-[1300px]:right-[28px] min-[1300px]:w-12 min-[1300px]:rounded-[10px] min-[1300px]:before:hidden"
    >
      <ArrowUpIcon className="size-5" />
    </a>
  )
}
