'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITE } from '@/data/site'

/** Seul morceau client de l'en-tête : il lui faut la route courante pour allumer la bonne puce. */
export default function NavLinks() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-wrap items-center gap-[28px] text-meta">
      {SITE.nav.map(({ label, href }) => {
        const isActive = href === '/#contact' ? false : pathname.startsWith(href)

        return (
          <Link
            key={href}
            href={href}
            className={`inline-flex min-h-6 items-center ${isActive ? 'text-accent' : 'text-muted'}`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
