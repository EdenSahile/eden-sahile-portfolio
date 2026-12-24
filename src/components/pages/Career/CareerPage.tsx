import CareerFooter from '@/components/pages/Career/CareerFooter'
import CareerIntro from '@/components/pages/Career/CareerIntro'
import ExperienceList from '@/components/pages/Career/ExperienceList'
import SectionHeading from '@/components/pages/Career/SectionHeading'
import SectionNav from '@/components/pages/Career/SectionNav'
import SkillList from '@/components/pages/Career/SkillList'
import TrainingList from '@/components/pages/Career/TrainingList'
import { CAREER } from '@/data/career'

export default function CareerPage() {
  const [experience, skills, training] = CAREER.sections

  return (
    <main className="flex-1">
      <CareerIntro />
      <SectionNav />

      <section className="mx-auto flex max-w-[1200px] flex-col px-gutter pt-[28px] md:pt-[16px] md:pb-[64px]">
        <SectionHeading id={experience.id} label={experience.label} className="mb-0" />
        <ExperienceList />
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-gutter pt-section md:pt-[72px] md:pb-[56px]">
        <SectionHeading id={skills.id} label={skills.label} className="mb-[10px]" />
        <SkillList />
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col px-gutter pt-section pb-[56px] md:pt-[72px] md:pb-[72px]">
        <SectionHeading id={training.id} label={training.label} className="mb-[26px]" />
        <TrainingList />
      </section>

      <CareerFooter />
    </main>
  )
}
