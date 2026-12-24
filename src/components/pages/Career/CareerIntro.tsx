import Image from 'next/image'
import { CAREER } from '@/data/career'

export default function CareerIntro() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-[40px] px-gutter pt-[48px] pb-[40px] md:gap-[56px] md:pt-[72px] md:pb-[56px]">
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-[26px]">
        <h1 className="font-display text-[40px] leading-[1.04] font-normal tracking-[-0.015em] md:text-[72px]">
          {CAREER.heading}
        </h1>
        {/* 30.6px = la hauteur d'une ligne vide en 18px interligne 1,7, telle que la maquette
            la produit par un <div><br></div>. Ne pas arrondir, et ne pas écrire 1.7em :
            em se résoudrait sur la police du conteneur, pas sur celle des paragraphes. */}
        <div className="flex flex-col gap-[30.6px]">
          {CAREER.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="m-0 text-lead leading-[1.7] text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* L'arrondi vit sur le conteneur : globals.css met tout img à border-radius 0. */}
      <div className="mx-auto size-[260px] flex-[0_0_260px] overflow-hidden rounded-full lg:mx-0">
        <Image
          src={CAREER.portrait.src}
          alt={CAREER.portrait.alt}
          width={400}
          height={400}
          sizes="260px"
          className="size-full object-cover"
        />
      </div>
    </section>
  )
}
