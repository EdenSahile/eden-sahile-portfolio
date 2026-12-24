'use client'

import { useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { heroProgress } from '@/components/ui/heroProgress'
import MotionProvider from '@/components/ui/MotionProvider'
import { SITE } from '@/data/site'

/** Hors du flux, pour ne pas pousser le menu. Masquée aux lecteurs d'écran : le hero la dit déjà. */
export default function NavSignature() {
  // Monte pendant que l'accroche s'efface, entre 0,1 et 0,4.
  const opacity = useTransform(heroProgress, [0.25, 0.45], [0, 1])

  return (
    <MotionProvider>
      <m.span
        aria-hidden="true"
        style={{ opacity }}
        className="pointer-events-none absolute top-1/2 left-full ml-[14px] hidden -translate-y-1/2 font-display text-lead whitespace-nowrap text-accent italic motion-safe:lg:block"
      >
        {SITE.signature}
      </m.span>
    </MotionProvider>
  )
}
