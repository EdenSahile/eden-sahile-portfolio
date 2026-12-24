import { ArrowUpIcon } from 'lucide-react'
import { SITE } from '@/data/site'

/**
 * Sous 1300 px, le bouton prend la largeur exacte de la marge de page : plus large, il
 * recouvrirait le contenu qui défile derrière lui. D'où une cible sous 44 px (ui.md).
 */
export default function BackToTopButton() {
  return (
    <a
      href={SITE.backToTop.href}
      aria-label={SITE.backToTop.label}
      className="fixed right-0 bottom-[28px] z-50 inline-flex h-12 w-gutter items-center justify-center rounded-l-[10px] border border-accent bg-accent text-canvas min-[1300px]:right-[28px] min-[1300px]:w-12 min-[1300px]:rounded-[10px]"
    >
      <ArrowUpIcon className="size-5" />
    </a>
  )
}
