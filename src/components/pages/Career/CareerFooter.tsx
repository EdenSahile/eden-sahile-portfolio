import ButtonLink from '@/components/ui/ButtonLink'
import ContactCall from '@/components/ui/ContactCall'
import { SITE } from '@/data/site'

export default function CareerFooter() {
  return (
    <footer>
      <ContactCall>
        <ButtonLink href={SITE.projectsCta.href} size="cta" variant="outline">
          {SITE.projectsCta.label}
        </ButtonLink>
      </ContactCall>
    </footer>
  )
}
