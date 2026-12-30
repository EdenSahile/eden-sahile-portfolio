import ButtonLink from '@/components/ui/ButtonLink'
import ContactCall from '@/components/ui/ContactCall'
import { NOT_FOUND } from '@/data/notFound'

export default function NotFoundPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-gutter pt-[48px] pb-section md:pt-[72px]">
        <h1 className="text-title leading-[1.02] font-normal tracking-[-0.04em] md:text-[62px]">
          {NOT_FOUND.heading}
        </h1>
        <p className="max-w-[50ch] text-lead leading-[1.65] text-muted">{NOT_FOUND.intro}</p>
        <div className="flex flex-wrap gap-[14px] pt-[4px]">
          {NOT_FOUND.actions.map((action) => (
            <ButtonLink key={action.href} href={action.href} variant={action.variant}>
              {action.label}
            </ButtonLink>
          ))}
        </div>
      </section>

      <ContactCall />
    </main>
  )
}
