import { ArrowUpIcon } from 'lucide-react'
import { SITE } from '@/data/site'

export default function BackToTopButton() {
  return (
    <a
      href={SITE.backToTop.href}
      aria-label={SITE.backToTop.label}
      className="fixed right-[16px] bottom-[16px] z-50 inline-flex size-12 items-center justify-center rounded-[10px] border border-accent bg-accent text-canvas md:right-[28px] md:bottom-[28px]"
    >
      <ArrowUpIcon className="size-5" />
    </a>
  )
}
