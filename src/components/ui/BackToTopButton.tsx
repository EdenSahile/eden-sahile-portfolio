import { ArrowUpIcon } from 'lucide-react'
import { SITE } from '@/data/site'

export default function BackToTopButton() {
  return (
    <a
      href={SITE.backToTop.href}
      aria-label={SITE.backToTop.label}
      className="fixed right-[28px] bottom-[28px] z-50 inline-flex size-12 items-center justify-center rounded-[10px] border border-accent bg-accent text-canvas"
    >
      <ArrowUpIcon className="size-5" />
    </a>
  )
}
