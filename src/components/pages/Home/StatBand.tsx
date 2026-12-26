import HeroLayer from '@/components/pages/Home/HeroLayer'
import { HOME } from '@/data/home'

type StatBandProps = {
  /** Les 2 blocs de gauche, ou les 2 de droite. */
  stats: (typeof HOME.stats)[number][]
  /** La place du bloc dans la grille du hero. */
  className: string
}

export default function StatBand({ stats, className }: StatBandProps) {
  return (
    <HeroLayer
      layer="stats"
      className={`grid min-w-0 grid-cols-2 gap-x-[24px] lg:grid-cols-1 lg:gap-y-[34px] ${className}`}
    >
      {stats.map(({ value, caption }) => (
        <div key={caption}>
          <p className="font-display text-[36px] leading-none md:text-stat">{value}</p>
          <p className="pt-[7px] text-micro tracking-[0.1em] text-subtle uppercase">{caption}</p>
        </div>
      ))}
    </HeroLayer>
  )
}
