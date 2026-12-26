import { ArrowRightIcon } from 'lucide-react'
import ContactForm from '@/components/pages/Home/ContactForm'
import FeaturedProject from '@/components/pages/Home/FeaturedProject'
import HeroLayer from '@/components/pages/Home/HeroLayer'
import HeroScrub from '@/components/pages/Home/HeroScrub'
import ProjectThumbnails from '@/components/pages/Home/ProjectThumbnails'
import StatBand from '@/components/pages/Home/StatBand'
import ButtonLink from '@/components/ui/ButtonLink'
import MotionProvider from '@/components/ui/MotionProvider'
import { HOME } from '@/data/home'
import { PROJECT_LIST } from '@/data/projectList'

export default function HomePage() {
  const [featured] = PROJECT_LIST
  const thumbnails = PROJECT_LIST.filter((project) => project.cardImage).slice(0, 3)
  // Les 2 blocs « 04 » doivent tomber en diagonale, jamais sur une même ligne ni une même
  // colonne : avec « 50+ » en tête, le seul ordre qui le permet les met de part et d'autre
  // de cette coupe, dernier de leftStats et premier de rightStats.
  const [leftStats, rightStats] = [HOME.stats.slice(0, 2), HOME.stats.slice(2)]

  return (
    // 8 px de plus que la barre pour un élément focalisé : son contour déborde du lien.
    <main className="flex-1 motion-safe:lg:[&_:is(a,button,input,textarea)]:scroll-mt-[calc(var(--spacing-navbar)+8px)] motion-safe:lg:[&_section]:scroll-mt-navbar">
      <MotionProvider>
        <HeroScrub className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[32px] px-gutter pt-[36px] pb-[40px] md:pt-[56px] md:pb-[56px] lg:grid-cols-[170px_minmax(0,1fr)_170px] lg:gap-x-[32px] lg:pt-[76px] xl:gap-x-[40px]">
          <div className="flex min-w-0 flex-col items-center gap-[20px] text-center md:gap-[26px] lg:col-start-2 lg:row-start-1">
            <HeroLayer
              layer="title"
              as="h1"
              className="max-w-[17ch] font-display text-[48px] leading-[1.06] font-normal tracking-[-0.015em] md:text-[70px]"
            >
              {HOME.title.lead}
              <em className="text-accent">{HOME.title.emphasis}</em>
              <span className="text-accent">{HOME.title.period}</span>
            </HeroLayer>
            <HeroLayer
              layer="subtitle"
              as="p"
              className="max-w-[50ch] text-lead leading-[1.65] text-muted"
            >
              {HOME.subtitle}
            </HeroLayer>
            <HeroLayer layer="ctas" className="flex flex-wrap justify-center gap-[14px] pt-[4px]">
              {HOME.ctas.map((cta) => (
                <ButtonLink
                  key={cta.href}
                  href={cta.href}
                  size="cta"
                  variant={cta.variant === 'solid' ? 'solid' : 'outline'}
                >
                  {cta.label}
                </ButtonLink>
              ))}
            </HeroLayer>
          </div>

          {/* Lues après le titre à toutes les largeurs. À partir de 1024 px, elles l'encadrent. */}
          <StatBand stats={[...leftStats]} className="lg:col-start-1 lg:row-start-1" />
          <StatBand stats={[...rightStats]} className="lg:col-start-3 lg:row-start-1" />
        </HeroScrub>
      </MotionProvider>

      <ProjectThumbnails projects={thumbnails} />

      <FeaturedProject project={featured} />

      <section id="contact" className="mx-auto max-w-[1200px] px-gutter pb-section md:pb-[96px]">
        <div className="flex flex-wrap items-start gap-[48px] border-t border-rule pt-[40px] md:gap-[72px] md:pt-[56px]">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-[20px]">
            <h2 className="font-display text-[36px] leading-[1.08] font-normal tracking-[-0.02em] md:text-[44px]">
              {HOME.contact.heading}
            </h2>
            <p className="text-body leading-[1.7] text-muted">{HOME.contact.intro}</p>
            <a
              href={HOME.contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] self-start border-b border-accent pb-[2px] text-body font-medium text-accent"
            >
              {HOME.contact.linkedin.label}
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="min-w-0 flex-[999_1_420px]">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
