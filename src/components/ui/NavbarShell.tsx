'use client'

import * as m from 'motion/react-m'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { heroProgress } from '@/components/ui/heroProgress'

type NavbarShellProps = {
  children: ReactNode
}

/** Collante sur l'accueil seulement : la page Parcours a déjà sa navigation collée en haut. */
export default function NavbarShell({ children }: NavbarShellProps) {
  const isHome = usePathname() === '/'

  return (
    <header
      className={`border-b border-rule bg-canvas lg:h-navbar ${isHome ? 'motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:z-40' : ''}`}
    >
      {children}
      {isHome ? (
        <m.span
          aria-hidden="true"
          style={{ scaleX: heroProgress }}
          className="absolute inset-x-0 -bottom-px hidden h-px origin-left bg-accent motion-safe:lg:block"
        />
      ) : null}
    </header>
  )
}
