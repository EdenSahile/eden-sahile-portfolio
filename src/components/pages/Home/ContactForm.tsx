'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import ContactField, { FIELD_CLASS, LABEL_CLASS } from '@/components/pages/Home/ContactField'
import { HOME } from '@/data/home'
import { validateContact } from '@/logic/contact/validation/validation'
import type { ContactErrors, ContactFields } from '@/logic/contact/validation/validation'

const EMPTY_FIELDS: ContactFields = {
  firstName: '',
  lastName: '',
  email: '',
  subject: '',
  message: '',
}

type SendStatus = 'idle' | 'sending' | 'sent' | 'failed'

export default function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(EMPTY_FIELDS)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<SendStatus>('idle')
  const [trap, setTrap] = useState('')

  const update = (key: keyof ContactFields) => (value: string) =>
    setFields((previous) => ({ ...previous, [key]: value }))

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // La même fonction que src/app/api/contact/route.ts, jamais une copie.
    const found = validateContact(fields)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...fields, website: trap }),
      })
      if (!response.ok) throw new Error(String(response.status))
      setStatus('sent')
      setFields(EMPTY_FIELDS)
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <p className="bg-accent px-[26px] py-[22px] text-body font-medium text-canvas" role="status">
        {HOME.contact.successMessage}
      </p>
    )
  }

  const { fields: labels } = HOME.contact

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[26px]">
      <div className="flex flex-wrap gap-[26px]">
        <ContactField
          id="prenom"
          className="flex-[1_1_200px]"
          label={labels.firstName.label}
          value={fields.firstName}
          error={errors.firstName}
          onChange={update('firstName')}
        />
        <ContactField
          id="nom"
          className="flex-[1_1_200px]"
          label={labels.lastName.label}
          value={fields.lastName}
          error={errors.lastName}
          onChange={update('lastName')}
        />
      </div>

      <ContactField
        id="email"
        type="email"
        label={labels.email.label}
        placeholder={labels.email.placeholder}
        value={fields.email}
        error={errors.email}
        onChange={update('email')}
      />

      <ContactField
        id="objet"
        label={labels.subject.label}
        placeholder={labels.subject.placeholder}
        value={fields.subject}
        error={errors.subject}
        onChange={update('subject')}
      />

      <div className="flex flex-col gap-[10px]">
        <label htmlFor="message" className={LABEL_CLASS}>
          {labels.message.label}
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder={labels.message.placeholder}
          value={fields.message}
          onChange={(event) => update('message')(event.target.value)}
          aria-invalid={errors.message !== undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${FIELD_CLASS} resize-y`}
        />
        {errors.message ? (
          <p id="message-error" className="text-label text-accent">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Piège à robots : hors écran et hors tabulation, un humain ne le remplit jamais. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-[20px] pt-[4px]">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-[50px] items-center rounded-full bg-accent px-[28px] text-body font-semibold text-canvas disabled:opacity-60"
        >
          {status === 'sending' ? HOME.contact.sendingLabel : HOME.contact.submitLabel}
        </button>
        {status === 'failed' ? (
          <p role="alert" className="text-meta text-accent">
            {HOME.contact.errorMessage.lead}
            <a
              href={HOME.contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              {HOME.contact.errorMessage.linkLabel}
            </a>
            {HOME.contact.errorMessage.tail}
          </p>
        ) : null}
      </div>
    </form>
  )
}
