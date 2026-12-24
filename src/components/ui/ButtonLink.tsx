import Link from 'next/link'
import type { ReactNode } from 'react'

type ButtonLinkSize = 'nav' | 'cta' | 'flat'
type ButtonLinkVariant = 'solid' | 'outline'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  size?: ButtonLinkSize
  variant?: ButtonLinkVariant
  className?: string
}

/**
 * Les 3 gabarits relevés sur les maquettes. Les valeurs ne sont pas arrondies.
 * `nav` se resserre sous 375 px pour que le nom tienne sur une ligne à 360 px.
 */
const SIZES: Record<ButtonLinkSize, string> = {
  nav: 'min-h-[44px] px-[16px] min-[375px]:px-[22px] text-meta rounded-full',
  cta: 'min-h-[50px] px-[28px] text-body rounded-full',
  flat: 'min-h-12 px-[26px] text-body',
}

const VARIANTS: Record<ButtonLinkVariant, string> = {
  solid: 'bg-accent text-canvas font-semibold',
  outline: 'border border-edge text-ink',
}

export default function ButtonLink({
  href,
  children,
  size = 'cta',
  variant = 'solid',
  className = '',
}: ButtonLinkProps) {
  // Seule une vraie route interne passe par next/link, qui refuse tout href non résolvable.
  // Une URL encore marquée comme à rédiger rendrait un lien mort plutôt qu'une erreur 500.
  // Un chemin interne qui pointe un fichier, un PDF par exemple, n'est pas une route : il
  // s'ouvre dans un nouvel onglet comme un lien externe, pour ne pas faire quitter le site.
  const isFile = /\.[a-z0-9]+$/i.test(href)
  const isInternalRoute = href.startsWith('/') && !isFile
  const isExternal = href.startsWith('http') || isFile
  const classes = `inline-flex items-center ${SIZES[size]} ${VARIANTS[variant]} ${className}`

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
