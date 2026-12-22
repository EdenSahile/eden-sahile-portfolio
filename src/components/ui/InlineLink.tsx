import Link from 'next/link'
import type { ReactNode } from 'react'

type InlineLinkProps = {
  href: string
  children: ReactNode
  /** `accent` pour l'action principale, `muted` pour la secondaire. */
  variant?: 'accent' | 'muted'
}

const VARIANTS = {
  accent: 'text-accent border-accent',
  muted: 'text-ink border-edge',
}

export default function InlineLink({ href, children, variant = 'accent' }: InlineLinkProps) {
  const classes = `text-meta font-medium border-b pb-[2px] ${VARIANTS[variant]}`
  // Seule une vraie route interne passe par next/link, qui refuse tout href non résolvable.
  // Une URL encore marquée comme à rédiger rendrait un lien mort plutôt qu'une erreur 500.
  // Un chemin interne qui pointe un fichier, un PDF par exemple, n'est pas une route : il
  // s'ouvre dans un nouvel onglet comme un lien externe, pour ne pas faire quitter le site.
  const isFile = /\.[a-z0-9]+$/i.test(href)
  const isInternalRoute = href.startsWith('/') && !isFile
  const isExternal = href.startsWith('http') || isFile

  if (!isInternalRoute) {
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
