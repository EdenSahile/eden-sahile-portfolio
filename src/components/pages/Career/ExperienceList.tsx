'use client'

import { useState } from 'react'
import AccordionRow from '@/components/pages/Career/AccordionRow'
import { CAREER } from '@/data/career'
import { EXPERIENCES } from '@/data/experiences'

/** Les 3 premières sont dépliées au chargement, les 12 autres repliées (runbook §1). */
const INITIAL = new Set(
  EXPERIENCES.slice(0, CAREER.initiallyOpenExperiences).map((experience) => experience.title),
)

export default function ExperienceList() {
  const [open, setOpen] = useState<Set<string>>(INITIAL)

  const toggle = (key: string) =>
    setOpen((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex flex-wrap items-center justify-end gap-[10px] py-[22px]">
        <button
          type="button"
          onClick={() => setOpen(new Set(EXPERIENCES.map((e) => e.title)))}
          className="inline-flex min-h-[44px] items-center rounded-full border border-rule px-[16px] py-[9px] text-[14px] font-medium text-muted"
        >
          {CAREER.expandAllLabel}
        </button>
        <button
          type="button"
          onClick={() => setOpen(new Set())}
          className="inline-flex min-h-[44px] items-center rounded-full border border-rule px-[16px] py-[9px] text-[14px] font-medium text-muted"
        >
          {CAREER.collapseAllLabel}
        </button>
      </div>

      <div className="flex flex-col">
        {EXPERIENCES.map((experience) => (
          <AccordionRow
            key={experience.title}
            isOpen={open.has(experience.title)}
            onToggle={() => toggle(experience.title)}
            panelId={`exp-${experience.title.replaceAll(' ', '-')}`}
            aside={
              <>
                <span className="block text-meta font-medium text-accent">{experience.period}</span>
                <span className="mt-[6px] block text-label text-subtle">{experience.company}</span>
              </>
            }
            main={
              <>
                <span className="block text-[25px] leading-[1.25] font-medium tracking-[-0.02em]">
                  {experience.title}
                </span>
                <span className="mt-[6px] block text-meta text-subtle">
                  {experience.contractAndPlace}
                </span>
              </>
            }
          >
            {experience.description}
          </AccordionRow>
        ))}
      </div>
    </div>
  )
}
