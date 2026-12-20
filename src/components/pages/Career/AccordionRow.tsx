'use client'

import { MinusIcon, PlusIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type AccordionRowProps = {
  isOpen: boolean
  onToggle: () => void
  /** La colonne de gauche, 220 px : période et entité. */
  aside: ReactNode
  /** La colonne de droite : intitulé et complément. */
  main: ReactNode
  /** Le panneau qui s'ouvre, aligné sur la colonne de droite. */
  children: ReactNode
  panelId: string
}

export default function AccordionRow({
  isOpen,
  onToggle,
  aside,
  main,
  children,
  panelId,
}: AccordionRowProps) {
  return (
    <div className="border-t border-rule">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="-mx-[14px] flex w-full flex-wrap items-start gap-[40px] bg-transparent px-[14px] py-[22px] text-left"
      >
        <span className="block w-[220px] flex-[0_0_220px]">{aside}</span>
        <span className="block min-w-0 flex-[999_1_380px]">{main}</span>
        <span aria-hidden="true" className="block shrink-0 text-accent">
          {isOpen ? <MinusIcon className="size-5" /> : <PlusIcon className="size-5" />}
        </span>
      </button>

      {isOpen ? (
        <div id={panelId} className="flex flex-wrap gap-[40px] pb-[26px]">
          <span aria-hidden="true" className="block w-[220px] flex-[0_0_220px]" />
          <div className="min-w-0 flex-[999_1_380px] text-body leading-[1.7] whitespace-pre-line text-prose">
            {children}
          </div>
        </div>
      ) : null}
    </div>
  )
}
