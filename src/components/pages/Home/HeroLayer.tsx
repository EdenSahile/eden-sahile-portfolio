'use client'

import { useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import type { ReactNode } from 'react'
import { heroProgress } from '@/components/ui/heroProgress'

/** Bornes en progression du hero, jamais en pixels de scroll ni en millisecondes. */
const LAYERS = {
  stats: { fade: [0, 0.4], move: [0, 0.4], rise: -16, scale: 1 },
  subtitle: { fade: [0.05, 0.45], move: [0.05, 0.45], rise: -16, scale: 1 },
  ctas: { fade: [0.1, 0.5], move: [0.1, 0.5], rise: -16, scale: 1 },
  // Le titre passe sous la barre vers 0,4 : un fondu plus tardif ne se verrait pas.
  title: { fade: [0.1, 0.4], move: [0, 1], rise: -24, scale: 0.94 },
}

type HeroLayerProps = {
  layer: keyof typeof LAYERS
  as?: 'div' | 'h1' | 'p'
  className: string
  children: ReactNode
}

export default function HeroLayer({ layer, as = 'div', className, children }: HeroLayerProps) {
  const { fade, move, rise, scale: endScale } = LAYERS[layer]
  const opacity = useTransform(heroProgress, fade, [1, 0])
  const y = useTransform(heroProgress, move, [0, rise])
  const scale = useTransform(heroProgress, move, [1, endScale])
  // Un bouton invisible ne doit pas rester cliquable.
  const pointerEvents = useTransform(opacity, (value) => (value === 0 ? 'none' : 'auto'))
  const Tag = m[as]

  return (
    <Tag style={{ opacity, y, scale, pointerEvents }} className={className}>
      {children}
    </Tag>
  )
}
