'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'

const PIECES = {
  progressLine: dynamic(() => import('@/components/ui/NavProgressLine')),
  signature: dynamic(() => import('@/components/ui/NavSignature')),
}

type HomeNavPieceProps = {
  piece: keyof typeof PIECES
}

/** La barre est commune à toutes les pages : ce qui l'anime n'est rendu que sur l'accueil. */
export default function HomeNavPiece({ piece }: HomeNavPieceProps) {
  const Piece = PIECES[piece]

  return usePathname() === '/' ? <Piece /> : null
}
