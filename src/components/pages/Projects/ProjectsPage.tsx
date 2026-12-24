import ProjectFilters from '@/components/pages/Projects/ProjectFilters'
import ContactCall from '@/components/ui/ContactCall'
import { PROJECT_LIST } from '@/data/projectList'
import { PROJECTS_SCREEN } from '@/data/projectsScreen'

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-[1200px] flex-col gap-[30px] px-gutter pt-[48px] pb-[40px] md:pt-[72px]">
        <h1 className="text-title leading-[1.02] font-normal tracking-[-0.04em] md:text-[62px]">
          {PROJECTS_SCREEN.heading}
        </h1>
        <ProjectFilters projects={PROJECT_LIST} />
      </section>

      <ContactCall />
    </main>
  )
}
