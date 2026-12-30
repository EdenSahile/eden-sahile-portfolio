export const FIELD_CLASS =
  'w-full border-0 border-b border-rule bg-transparent pb-[11px] text-[17px] text-ink outline-none focus-visible:border-accent'

export const LABEL_CLASS = 'text-field font-medium tracking-[0.09em] text-subtle uppercase'

type ContactFieldProps = {
  id: string
  label: string
  /** Absente quand le libellé suffit : un champ vide n'a pas toujours besoin d'une indication. */
  placeholder?: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: string
  /** Le parent décide si le champ s'étire : en colonne il ne doit pas. */
  className?: string
}

export default function ContactField({
  id,
  label,
  placeholder,
  value,
  error,
  onChange,
  type = 'text',
  className = '',
}: ContactFieldProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-[10px] ${className}`}>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error !== undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={FIELD_CLASS}
      />
      {error ? (
        <p id={`${id}-error`} className="text-label text-accent">
          {error}
        </p>
      ) : null}
    </div>
  )
}
