import type { ReactNode } from 'react'
import ButtonLink from '@/components/ui/ButtonLink'
import { SITE } from '@/data/site'

type ContactCallProps = {
  /** Un 2e bouton, à la suite de « Me contacter ». */
  children?: ReactNode
}

export default function ContactCall({ children }: ContactCallProps) {
  return (
    <div className="border-t border-rule">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-[24px] px-gutter py-[40px]">
        <p className="m-0 font-display text-[32px] font-normal">{SITE.availability}</p>
        <div className="flex flex-wrap gap-[14px]">
          <ButtonLink href={SITE.contactCta.href} size="cta" variant="solid">
            {SITE.contactCta.label}
          </ButtonLink>
          {children}
        </div>
      </div>
    </div>
  )
}
