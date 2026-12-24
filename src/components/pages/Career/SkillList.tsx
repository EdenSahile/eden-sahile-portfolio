import { SKILLS } from '@/data/skills'

export default function SkillList() {
  return (
    <div className="flex flex-col">
      {SKILLS.map(({ title, body }, index) => (
        <div
          key={title}
          className={`flex flex-wrap items-start gap-[8px] border-t border-rule-strong pt-[20px] pb-[20px] md:gap-[24px] md:border-rule md:pt-[16px] md:pb-0 ${
            index === SKILLS.length - 1 ? 'border-b' : ''
          }`}
        >
          <h3 className="m-0 w-full text-body font-medium md:w-[130px] md:flex-[0_0_130px]">
            {title}
          </h3>
          <p className="m-0 min-w-0 flex-[999_1_280px] text-body leading-[1.7] text-muted">
            {body}
          </p>
        </div>
      ))}
    </div>
  )
}
