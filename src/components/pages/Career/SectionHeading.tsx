type SectionHeadingProps = {
  id: string
  label: string
  /** La marge sous le titre : la maquette en donne une différente par section. */
  className?: string
}

/** Filet accent de 2 px sur toute la largeur, puis le titre. 2 épaisseurs de filet sur le site, pas 3. */
export default function SectionHeading({ id, label, className = '' }: SectionHeadingProps) {
  return (
    // La hauteur vient de SectionNav, qui la mesure (seuils-derives.md). 24 px d'air dessous.
    <div id={id} className="scroll-mt-[calc(var(--section-nav-height,0px)+24px)]">
      <div aria-hidden="true" className="h-[2px] w-full bg-accent" />
      <h2
        className={`mt-[24px] font-display text-[34px] leading-[1.1] font-normal tracking-[-0.01em] ${className}`}
      >
        {label}
      </h2>
    </div>
  )
}
