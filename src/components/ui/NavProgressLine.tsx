'use client'

import * as m from 'motion/react-m'
import { heroProgress } from '@/components/ui/heroProgress'
import MotionProvider from '@/components/ui/MotionProvider'

/** Le filet citron qui se trace par-dessus la bordure basse de la barre. */
export default function NavProgressLine() {
  return (
    <MotionProvider>
      <m.span
        aria-hidden="true"
        style={{ scaleX: heroProgress }}
        className="absolute inset-x-0 -bottom-px hidden h-px origin-left bg-accent motion-safe:lg:block"
      />
    </MotionProvider>
  )
}
