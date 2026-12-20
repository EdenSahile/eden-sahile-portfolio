export type ContactFields = {
  firstName: string
  lastName: string
  email: string
  subject: string
  message: string
}

/** Une entrée par champ en faute. Un objet vide vaut « formulaire valide ». */
export type ContactErrors = Partial<Record<keyof ContactFields, string>>

export const MESSAGE_MIN_LENGTH = 10

// Volontairement permissif : il écarte les fautes de frappe, pas les adresses exotiques.
// Seul l'envoi réel prouve qu'une adresse existe.
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const REQUIRED_LABELS: Record<keyof ContactFields, string> = {
  firstName: 'Le prénom est obligatoire.',
  lastName: 'Le nom est obligatoire.',
  email: "L'email est obligatoire.",
  subject: "L'objet est obligatoire.",
  message: 'Le message est obligatoire.',
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}

  for (const key of Object.keys(REQUIRED_LABELS) as (keyof ContactFields)[]) {
    if (fields[key].trim() === '') {
      errors[key] = REQUIRED_LABELS[key]
    }
  }

  if (errors.email === undefined && !EMAIL_SHAPE.test(fields.email.trim())) {
    errors.email = 'Cet email ne ressemble pas à une adresse valide.'
  }

  if (errors.message === undefined && fields.message.trim().length < MESSAGE_MIN_LENGTH) {
    errors.message = `Le message doit faire au moins ${MESSAGE_MIN_LENGTH} caractères.`
  }

  return errors
}
