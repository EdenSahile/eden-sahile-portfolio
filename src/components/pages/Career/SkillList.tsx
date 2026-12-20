import { SKILLS } from '@/data/skills'

export default function SkillList() {
  return (
    <div className="flex flex-col">
      {SKILLS.map(({ title, body }) => (
        <div
          key={title}
          className="flex flex-wrap items-start gap-[40px] border-t border-rule py-[22px]"
        >
          <h3 className="m-0 w-[220px] flex-[0_0_220px] text-meta font-medium text-accent">
            {title}
          </h3>
          <p className="m-0 min-w-0 flex-[999_1_380px] text-[22px] leading-[1.45] font-normal">
            {body}
          </p>
        </div>
      ))}
    </div>
  )
}
