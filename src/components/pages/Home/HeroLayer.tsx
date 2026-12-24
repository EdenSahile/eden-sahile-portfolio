'use client'

import { useMotionValue, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import type { FocusEvent, ReactNode } from 'react'
import { heroProgress } from '@/components/ui/heroProgress'

/** Un accès calculé, `m[as]`, embarquerait toutes les balises de motion dans le bundle. */
const TAGS = { div: m.div, h1: m.h1, p: m.p }

/** Bornes en progression du hero, jamais en pixels de scroll ni en millisecondes. */
const LAYERS = {
  stats: { fade: [0, 0.4], move: [0, 0.4], rise: -16, endScale: 1 },
  subtitle: { fade: [0.05, 0.45], move: [0.05, 0.45], rise: -16, endScale: 1 },
  ctas: { fade: [0.1, 0.5], move: [0.1, 0.5], rise: -16, endScale: 1 },
  // Le titre passe sous la barre vers 0,4 : un fondu plus tardif ne se verrait pas.
  title: { fade: [0.1, 0.4], move: [0, 1], rise: -24, endScale: 0.94 },
}

type HeroLayerProps = {
  layer: keyof typeof LAYERS
  as?: keyof typeof TAGS
  className: string
  children: ReactNode
}

export default function HeroLayer({ layer, as = 'div', className, children }: HeroLayerProps) {
  const { fade, move, rise, endScale } = LAYERS[layer]
  const hasKeyboardFocus = useMotionValue(false)
  // Un calque atteint au clavier revient à son état normal, sinon le focus serait invisible.
  const layerProgress = useTransform(() => (hasKeyboardFocus.get() ? 0 : heroProgress.get()))

  const opacity = useTransform(layerProgress, fade, [1, 0])
  const scale = useTransform(layerProgress, fade, [1, endScale])
  const y = useTransform(layerProgress, move, [0, rise])
  const pointerEvents = useTransform(layerProgress, (progress) =>
    progress >= fade[1] ? 'none' : 'auto',
  )

  const handleFocus = (event: FocusEvent<HTMLElement>) =>
    hasKeyboardFocus.set(event.target.matches(':focus-visible'))
  const handleBlur = () => hasKeyboardFocus.set(false)

  const Tag = TAGS[as]

  return (
    <Tag
      style={{ opacity, y, scale, pointerEvents }}
      className={className}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {children}
    </Tag>
  )
}
