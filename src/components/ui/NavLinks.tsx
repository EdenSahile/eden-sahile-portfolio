'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITE } from '@/data/site'

/** Client : il lui faut la route courante pour allumer la bonne puce. */
export default function NavLinks() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-wrap items-center gap-x-[20px] gap-y-[4px] text-meta md:gap-[28px]">
      {SITE.nav.map(({ label, href }) => {
        const isContact = href === SITE.contactCta.href
        const isActive = !isContact && pathname.startsWith(href)

        return (
          <Link
            key={href}
            href={href}
            // Sous 768 px, le bouton « Me contacter » voisin mène déjà au même endroit.
            className={`min-h-6 items-center ${isContact ? 'hidden md:inline-flex' : 'inline-flex'} ${isActive ? 'text-accent' : 'text-muted'}`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
