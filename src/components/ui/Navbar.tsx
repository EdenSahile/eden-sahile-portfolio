import Link from 'next/link'
import ButtonLink from '@/components/ui/ButtonLink'
import HomeNavPiece from '@/components/ui/HomeNavPiece'
import NavbarShell from '@/components/ui/NavbarShell'
import NavLinks from '@/components/ui/NavLinks'
import { SITE } from '@/data/site'

export default function Navbar() {
  return (
    <NavbarShell>
      <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-[10px] px-gutter py-[10px] md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-[24px] md:py-[22px]">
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

        {/* Sous 768 px, le lien « Contact » voisin mène au même endroit. */}
        <ButtonLink href={SITE.contactCta.href} size="nav" className="max-md:hidden">
          {SITE.contactCta.label}
        </ButtonLink>
      </div>
    </NavbarShell>
  )
}
