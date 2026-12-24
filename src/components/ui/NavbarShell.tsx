'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import HomeNavPiece from '@/components/ui/HomeNavPiece'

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
      <HomeNavPiece piece="progressLine" />
    </header>
  )
}
