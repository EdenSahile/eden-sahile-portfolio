import { ArrowUpIcon } from 'lucide-react'
import { SITE } from '@/data/site'

export default function BackToTopButton() {
  return (
    <a
      href={SITE.backToTop.href}
      aria-label={SITE.backToTop.label}
      className="fixed right-back-to-top-inset bottom-back-to-top-inset z-50 inline-flex size-back-to-top items-center justify-center rounded-[10px] border border-accent bg-accent text-canvas md:right-[28px] md:bottom-[28px]"
    >
      <ArrowUpIcon className="size-5" />
    </a>
  )
}
