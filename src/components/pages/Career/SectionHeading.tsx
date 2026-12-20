type SectionHeadingProps = {
  id: string
  label: string
}

/** Filet accent de 2 px sur toute la largeur, puis le titre. 2 épaisseurs de filet sur le site, pas 3. */
export default function SectionHeading({ id, label }: SectionHeadingProps) {
  return (
    <div id={id} className="scroll-mt-[96px]">
      <div aria-hidden="true" className="h-[2px] w-full bg-accent" />
      <h2 className="mt-[24px] font-display text-[34px] leading-[1.1] font-normal tracking-[-0.01em]">
        {label}
      </h2>
    </div>
  )
}
