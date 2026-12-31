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
    <div className="border-t border-rule-strong md:border-rule">
      {/* Le h3 enveloppe le bouton : l'entrée devient un titre, atteignable au lecteur d'écran. */}
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="-mx-[14px] grid w-[calc(100%+28px)] grid-cols-[minmax(0,1fr)_auto] items-start gap-x-[16px] gap-y-[12px] bg-transparent px-[14px] py-[28px] text-left md:flex md:w-full md:gap-[40px] md:py-[22px]"
        >
          <span className="block md:w-[220px] md:flex-[0_0_220px]">{aside}</span>
          <span className="col-start-1 row-start-2 block min-w-0 md:flex-1">{main}</span>
          <span aria-hidden="true" className="col-start-2 row-start-1 block shrink-0 text-accent">
            {isOpen ? <MinusIcon className="size-5" /> : <PlusIcon className="size-5" />}
          </span>
        </button>
      </h3>

      {/*
        Le panneau reste dans le DOM même replié : l'id visé par aria-controls existe
        donc toujours, et le Ctrl+F trouve le texte d'une expérience repliée. Un
        navigateur qui ignore la valeur « until-found » applique quand même le
        `hidden`, donc le repli est préservé.
        Il ne porte aucune classe : un `flex` annulerait ce repli dans ces navigateurs, et
        une marge intérieure resterait visible sous la ligne repliée.
      */}
      <div ref={panelRef} id={panelId} hidden={!isOpen}>
        <div className="pb-[32px] md:flex md:gap-[40px] md:pb-[26px]">
          <span aria-hidden="true" className="hidden w-[220px] flex-[0_0_220px] md:block" />
          <div className="min-w-0 text-body leading-[1.7] text-prose md:flex-1">{children}</div>
        </div>
      </div>
    </div>
  )
}
