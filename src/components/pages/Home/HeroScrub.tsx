'use client'

import { useScroll } from 'motion/react'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { heroProgress } from '@/components/ui/heroProgress'

/** Même condition que les classes `motion-safe:lg:` de la barre. */
const SCRUB_QUERY = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'

function subscribeToScrubQuery(onChange: () => void) {
  const query = window.matchMedia(SCRUB_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

type HeroScrubProps = {
  children: ReactNode
  className: string
}

/** Hors de SCRUB_QUERY, la progression reste à 0 : aucun calque ne bouge. */
export default function HeroScrub({ children, className }: HeroScrubProps) {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const isScrubEnabled = useSyncExternalStore(
    subscribeToScrubQuery,
    () => window.matchMedia(SCRUB_QUERY).matches,
    () => false,
  )

  useEffect(() => {
    if (!isScrubEnabled) return

    heroProgress.set(scrollYProgress.get())
    const stopSync = scrollYProgress.on('change', (progress) => heroProgress.set(progress))

    return () => {
      stopSync()
      heroProgress.set(0)
    }
  }, [isScrubEnabled, scrollYProgress])

  return (
    <section ref={heroRef} className={className}>
      {children}
    </section>
  )
}
