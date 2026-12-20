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

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-[40px] pt-[56px] pb-[64px]">
        <SectionHeading id={experience.id} label={experience.label} />
        <ExperienceList />
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-[40px] pb-[64px]">
        <SectionHeading id={skills.id} label={skills.label} />
        <SkillList />
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-[40px] pb-[80px]">
        <SectionHeading id={training.id} label={training.label} />
        <TrainingList />
      </section>

      <CareerFooter />
    </main>
  )
}
