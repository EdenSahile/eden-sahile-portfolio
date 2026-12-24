import HeroLayer from '@/components/pages/Home/HeroLayer'
import { HOME } from '@/data/home'

type StatBandProps = {
  /** Les 2 blocs de gauche, ou les 2 de droite. */
  stats: (typeof HOME.stats)[number][]
}

export default function StatBand({ stats }: StatBandProps) {
  return (
    <HeroLayer layer="stats" className="flex min-w-0 flex-[1_1_170px] flex-col gap-[34px]">
      {stats.map(({ value, caption }) => (
        <div key={value}>
          <p className="font-display text-stat leading-none">{value}</p>
          <p className="pt-[7px] text-micro tracking-[0.1em] text-subtle uppercase">{caption}</p>
        </div>
      ))}
    </HeroLayer>
  )
}
