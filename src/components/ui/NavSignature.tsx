'use client'

import { useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { usePathname } from 'next/navigation'
import { heroProgress } from '@/components/ui/heroProgress'
import { HOME } from '@/data/home'

/** Hors du flux, pour ne pas pousser le menu. Masquée aux lecteurs d'écran : le titre la dit déjà. */
export default function NavSignature() {
  const opacity = useTransform(heroProgress, [0.7, 1], [0, 1])

  if (usePathname() !== '/') return null

  return (
    <m.span
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none absolute top-1/2 left-full ml-[14px] hidden -translate-y-1/2 font-display text-lead whitespace-nowrap text-accent italic motion-safe:lg:block"
    >
      {HOME.title.emphasis}
    </m.span>
  )
}
