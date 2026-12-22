import { SKILLS } from '@/data/skills'

export default function SkillList() {
  return (
    <div className="flex flex-col">
      {SKILLS.map(({ title, body }, index) => (
        <div
          key={title}
          className={`flex flex-wrap items-start gap-[24px] border-t border-rule pt-[16px] ${
            index === SKILLS.length - 1 ? 'border-b border-rule' : ''
          }`}
        >
          <h3 className="m-0 w-[130px] flex-[0_0_130px] text-body font-medium">{title}</h3>
          <p className="m-0 min-w-0 flex-[999_1_280px] text-body leading-[1.7] text-muted">
            {body}
          </p>
        </div>
      ))}
    </div>
  )
}
