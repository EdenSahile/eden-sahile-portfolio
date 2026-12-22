'use client'

import { MinusIcon, PlusIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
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
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    // React réduit hidden à un booléen et n'émet pas « until-found » : on pose la
    // valeur nous-mêmes après l'hydratation. Le rendu serveur garde le hidden
    // booléen, sinon tout s'afficherait déplié le temps du chargement.
    if (!isOpen) panel.setAttribute('hidden', 'until-found')

    // Au Ctrl+F, le navigateur déplie lui-même et retire l'attribut. Sans ça, l'état
    // React resterait sur « fermé » et le marqueur afficherait + sur un panneau ouvert.
    const followBrowser = () => {
      if (!isOpen) onToggle()
    }

    panel.addEventListener('beforematch', followBrowser)
    return () => panel.removeEventListener('beforematch', followBrowser)
  }, [isOpen, onToggle])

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

      {/*
        Le panneau reste dans le DOM même replié : l'id visé par aria-controls existe
        donc toujours, et le Ctrl+F trouve le texte d'une expérience repliée. Un
        navigateur qui ignore la valeur « until-found » applique quand même le
        `hidden`, donc le repli est préservé.
      */}
      <div
        ref={panelRef}
        id={panelId}
        hidden={!isOpen}
        className="flex flex-wrap gap-[40px] pb-[26px]"
      >
        <span aria-hidden="true" className="block w-[220px] flex-[0_0_220px]" />
        <div className="min-w-0 flex-[999_1_380px] text-body leading-[1.7] whitespace-pre-line text-prose">
          {children}
        </div>
      </div>
    </div>
  )
}
