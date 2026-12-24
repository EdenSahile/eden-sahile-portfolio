'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITE } from '@/data/site'

/** Client : il lui faut la route courante pour allumer la bonne puce. */
export default function NavLinks() {
  const pathname = usePathname()

  return (
    // Sous 768 px, les liens ne passent jamais à la ligne : trop larges, ils prennent sur la gouttière.
    <nav className="flex min-w-0 items-center gap-x-[24px] text-body md:flex-wrap md:gap-[28px] md:text-meta">
      {SITE.nav.map(({ label, href }) => {
        const isActive = pathname.startsWith(href)

        return (
          <Link
            key={href}
            href={href}
            className={`inline-flex min-h-[44px] items-center md:min-h-6 ${isActive ? 'text-accent' : 'text-muted'}`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
