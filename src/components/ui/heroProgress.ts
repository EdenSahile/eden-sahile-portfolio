import { motionValue } from 'motion/react'

/**
 * Progression du hero, de 0 à 1. HeroScrub l'écrit, la barre et le hero la lisent : la barre
 * est montée par le layout, elle n'a pas d'autre accès à la position du hero.
 * À 0, tout est dans son état normal : c'est ce que rend le serveur.
 */
export const heroProgress = motionValue(0)
