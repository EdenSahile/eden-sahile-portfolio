'use client'

import { useEffect, useState } from 'react'
import { CAREER } from '@/data/career'

/** Hauteur de la barre collante : une section est « atteinte » quand son titre passe dessous. */
const STICKY_OFFSET = 120

/**
 * La maquette ne peut pas allumer la puce de la section visible : c'est une limite du canvas,
 * pas un choix.
 *
 * L'observateur ne sert qu'à déclencher le calcul. C'est la position réelle des titres qui
 * décide, car un titre de 2 lignes peut n'intersecter aucune bande au moment où on le franchit.
 */
export default function SectionNav() {
  const [activeId, setActiveId] = useState<string>(CAREER.sections[0].id)

  useEffect(() => {
    const update = () => {
      const crossed = CAREER.sections.filter((section) => {
        const element = document.getElementById(section.id)
        return element !== null && element.getBoundingClientRect().top <= STICKY_OFFSET
      })

      setActiveId(crossed.at(-1)?.id ?? CAREER.sections[0].id)
    }

    update()

    // L'observateur ne sert qu'à déclencher le calcul au franchissement d'un titre,
    // ce qui suffit : entre 2 franchissements, la section courante ne change pas.
    const observer = new IntersectionObserver(update, {
      rootMargin: `-${STICKY_OFFSET}px 0px 0px 0px`,
      threshold: [0, 1],
    })

    for (const { id } of CAREER.sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    window.addEventListener('resize', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="sticky top-0 z-40 border-b border-rule bg-canvas">
      <nav
        aria-label="Sections de la page"
        className="mx-auto flex max-w-[1200px] flex-wrap gap-[8px] px-gutter pt-[14px] pb-[13px]"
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
