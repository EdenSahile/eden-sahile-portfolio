'use client'

import { useState } from 'react'
import AccordionRow from '@/components/pages/Career/AccordionRow'
import DescriptionBody from '@/components/pages/Career/DescriptionBody'
import { TRAININGS } from '@/data/trainings'

/** Les 7 formations sont toutes fermées au chargement (runbook §1). */
export default function TrainingList() {
  const [open, setOpen] = useState<Set<string>>(new Set())

  const toggle = (key: string) =>
    setOpen((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  return (
    <div className="flex flex-col">
      {TRAININGS.map((training) => (
        <AccordionRow
          key={training.title}
          isOpen={open.has(training.title)}
          onToggle={() => toggle(training.title)}
          panelId={`form-${training.title.replaceAll(' ', '-')}`}
          aside={
            <>
              <span className="block text-meta font-medium text-accent">{training.period}</span>
              <span className="mt-[6px] block text-label text-subtle">{training.school}</span>
            </>
          }
          main={
            <span className="block text-[20px] leading-[1.3] font-medium tracking-[-0.015em]">
              {training.title}
            </span>
          }
        >
          <DescriptionBody description={training.description} />
        </AccordionRow>
      ))}
    </div>
  )
}
