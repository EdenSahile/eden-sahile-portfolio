'use client'

import { useEffect, useRef, useState } from 'react'
import { CAREER } from '@/data/career'

/** Tolérance sous la ligne d'arrivée : un défilement s'arrête sur une fraction de pixel. */
const LANDING_TOLERANCE = 2

/**
 * La barre publie sa hauteur réelle dans --section-nav-height. SectionHeading en tire sa marge
 * d'ancre, et la puce active se règle sur cette même marge : les 2 ne peuvent pas diverger,
 * que les puces tiennent sur 1 ligne ou sur 2.
 */
export default function SectionNav() {
  const navRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string>(CAREER.sections[0].id)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const root = document.documentElement

    const updateActive = () => {
      const crossed = CAREER.sections.filter(({ id }) => {
        const heading = document.getElementById(id)
        if (!heading) return false
        const landing = parseFloat(getComputedStyle(heading).scrollMarginTop)
        return heading.getBoundingClientRect().top <= landing + LANDING_TOLERANCE
      })

      // En bas de page, le dernier titre peut ne jamais atteindre la barre (limite : runbook §1).
      const isAtBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 1
      const current = isAtBottom ? CAREER.sections.at(-1) : crossed.at(-1)

      setActiveId(current?.id ?? CAREER.sections[0].id)
    }

    const publishHeight = () => {
      root.style.setProperty('--section-nav-height', `${nav.getBoundingClientRect().height}px`)
      updateActive()
    }

    publishHeight()

    // Arrivée directe sur une ancre : le navigateur a défilé avant que la hauteur soit connue.
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) {
      const { top } = target.getBoundingClientRect()
      if (top >= 0 && top < nav.getBoundingClientRect().bottom) target.scrollIntoView()
    }

    const resizeObserver = new ResizeObserver(publishHeight)
    resizeObserver.observe(nav)
    window.addEventListener('scroll', updateActive, { passive: true })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', updateActive)
      root.style.removeProperty('--section-nav-height')
    }
  }, [])

  return (
    <div ref={navRef} className="sticky top-0 z-40 border-b border-rule bg-canvas">
      <nav
        aria-label="Sections de la page"
        className="mx-auto flex max-w-[1200px] flex-wrap gap-[12px] px-gutter pt-[14px] pb-[13px]"
      >
        {CAREER.sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeId === id ? 'true' : undefined}
            className={`inline-flex min-h-[44px] items-center rounded-[8px] border px-[14px] text-label font-medium ${
              activeId === id ? 'border-accent text-accent' : 'border-rule text-muted'
            }`}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}
