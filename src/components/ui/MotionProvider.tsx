'use client'

import { domMin, LazyMotion } from 'motion/react'
import type { ReactNode } from 'react'

type MotionProviderProps = {
  children: ReactNode
}

/** Ne charge que le moteur minimal de motion, sans les gestes ni les animations de layout. */
export default function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={domMin} strict>
      {children}
    </LazyMotion>
  )
}
