import Link from 'next/link'
import ButtonLink from '@/components/ui/ButtonLink'
import NavLinks from '@/components/ui/NavLinks'
import { SITE } from '@/data/site'

export default function Navbar() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-[24px] px-[40px] py-[22px]">
        <Link href="/" className="flex items-center gap-[11px]">
          <span
            aria-hidden="true"
            className="inline-flex size-[30px] items-center justify-center rounded-[7px] bg-accent text-meta font-semibold text-canvas"
          >
            {SITE.initial}
          </span>
          <span className="text-lead font-medium tracking-[-0.01em]">{SITE.name}</span>
        </Link>

        <NavLinks />

        <ButtonLink href={SITE.contactCta.href} size="nav">
          {SITE.contactCta.label}
        </ButtonLink>
      </div>
    </header>
  )
}
