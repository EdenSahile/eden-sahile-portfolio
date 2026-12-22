type ProductDecisionsProps = {
  decisions: readonly string[]
}

export default function ProductDecisions({ decisions }: ProductDecisionsProps) {
  return (
    <ol className="m-0 flex list-none flex-col gap-[22px] p-0">
      {decisions.map((decision, index) => (
        <li key={decision} className="flex gap-[22px] border-t border-rule pt-[18px]">
          <span aria-hidden="true" className="shrink-0 text-meta text-subtle">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="m-0 text-lead leading-[1.65] text-prose">{decision}</p>
        </li>
      ))}
    </ol>
  )
}
