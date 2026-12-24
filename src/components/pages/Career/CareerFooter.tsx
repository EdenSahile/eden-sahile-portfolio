import ButtonLink from '@/components/ui/ButtonLink'
import { CAREER } from '@/data/career'
import { SITE } from '@/data/site'

export default function CareerFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-[24px] px-gutter py-[40px]">
        <p className="m-0 font-display text-[32px] font-normal">{CAREER.footer.line}</p>
        <div className="flex flex-wrap gap-[14px]">
          <ButtonLink href={SITE.contactCta.href} size="cta" variant="solid">
            {SITE.contactCta.label}
          </ButtonLink>
          <ButtonLink href={SITE.projectsCta.href} size="cta" variant="outline">
            {SITE.projectsCta.label}
          </ButtonLink>
        </div>
      </div>
    </footer>
  )
}
