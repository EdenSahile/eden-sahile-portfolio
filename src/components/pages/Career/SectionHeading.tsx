type SectionHeadingProps = {
  id: string
  label: string
  /** La marge sous le titre : la maquette en donne une différente par section. */
  className?: string
}

/** Filet accent de 2 px sur toute la largeur, puis le titre. 2 épaisseurs de filet sur le site, pas 3. */
export default function SectionHeading({ id, label, className = '' }: SectionHeadingProps) {
  return (
    // La barre collante fait 124 px tant que ses 3 puces passent à la ligne, 72 px ensuite.
    // Un décalage fixe ferait atterrir le titre derrière elle sur mobile (runbook §6).
    <div id={id} className="scroll-mt-[148px] md:scroll-mt-[96px]">
      <div aria-hidden="true" className="h-[2px] w-full bg-accent" />
      <h2
        className={`mt-[24px] font-display text-[34px] leading-[1.1] font-normal tracking-[-0.01em] ${className}`}
      >
        {label}
      </h2>
    </div>
  )
}
