import Link from 'next/link'
import ButtonLink from '@/components/ui/ButtonLink'
import HomeNavPiece from '@/components/ui/HomeNavPiece'
import NavbarShell from '@/components/ui/NavbarShell'
import NavLinks from '@/components/ui/NavLinks'
import { SITE } from '@/data/site'

export default function Navbar() {
  return (
    <NavbarShell>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center gap-x-[12px] gap-y-[10px] px-gutter py-[10px] md:flex md:flex-wrap md:justify-between md:gap-[24px] md:py-[22px]">
        <div className="relative">
          <Link href="/" className="flex items-center gap-[11px]">
            <span
              aria-hidden="true"
              className="inline-flex size-[30px] items-center justify-center rounded-[7px] bg-accent text-meta font-semibold text-canvas"
            >
              {SITE.initial}
            </span>
            <span className="text-lead font-medium tracking-[-0.01em] whitespace-nowrap">
              {SITE.name}
            </span>
          </Link>
          <HomeNavPiece piece="signature" />
        </div>

        <NavLinks />

        <ButtonLink
          href={SITE.contactCta.href}
          size="nav"
          className="col-start-2 row-span-2 row-start-1"
        >
          {SITE.contactCta.label}
        </ButtonLink>
      </div>
    </NavbarShell>
  )
}
