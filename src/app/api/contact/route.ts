import { validateContact } from '@/logic/contact/validation/validation'
import type { ContactFields } from '@/logic/contact/validation/validation'

const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email'

/** Un robot qui remplit tous les champs remplit aussi celui-ci, qu'un humain ne voit pas. */
const TRAP_FIELD = 'website'

function readFields(body: Record<string, unknown>): ContactFields {
  const read = (key: keyof ContactFields) => (typeof body[key] === 'string' ? body[key] : '')

  return {
    firstName: read('firstName'),
    lastName: read('lastName'),
    email: read('email'),
    subject: read('subject'),
    message: read('message'),
  }
}

/**
 * Les messages d'erreur renvoyés ici ne sont jamais affichés : ContactForm ne lit que le
 * statut HTTP et montre son propre texte. Ils disent donc ce que le serveur a constaté, et
 * ne recopient pas celui du site, qui se désynchroniserait au premier changement de ton.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: 'Requête illisible.' }, { status: 400 })
  }

  // Le piège répond comme un succès : signaler le rejet apprendrait au robot à le contourner.
  if (typeof body[TRAP_FIELD] === 'string' && body[TRAP_FIELD].trim() !== '') {
    return Response.json({ ok: true })
  }

  const fields = readFields(body)
  const errors = validateContact(fields)
  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 400 })
  }

  const apiKey = process.env.BREVO_API_KEY
  const recipient = process.env.CONTACT_EMAIL
  const sender = process.env.CONTACT_SENDER_EMAIL

  // Les 3 sont testées une par une : TypeScript ne déduit pas leur présence
  // depuis un tableau, et le `fetch` plus bas exige une clé de type string.
  if (!apiKey || !recipient || !sender) {
    const missing = [
      apiKey ? null : 'BREVO_API_KEY',
      recipient ? null : 'CONTACT_EMAIL',
      sender ? null : 'CONTACT_SENDER_EMAIL',
    ].filter((name) => name !== null)

    // Les noms manquants, jamais les valeurs présentes.
    console.error(`[contact] Envoi impossible, variables absentes : ${missing.join(', ')}`)
    return Response.json({ error: "Configuration incomplète du service d'envoi." }, { status: 503 })
  }

  let response: Response
  try {
    response = await fetch(BREVO_ENDPOINT, {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { email: sender, name: 'Formulaire du portfolio' },
        to: [{ email: recipient }],
        replyTo: { email: fields.email, name: `${fields.firstName} ${fields.lastName}` },
        subject: `[Portfolio] ${fields.subject}`,
        textContent: `De : ${fields.firstName} ${fields.lastName} <${fields.email}>\nObjet : ${fields.subject}\n\n${fields.message}`,
      }),
    })
  } catch {
    console.error('[contact] Brevo injoignable.')
    return Response.json({ error: "Service d'envoi injoignable." }, { status: 502 })
  }

  if (!response.ok) {
    console.error(`[contact] Brevo a refusé l'envoi, statut ${response.status}.`)
    return Response.json({ error: "Service d'envoi en erreur." }, { status: 502 })
  }

  return Response.json({ ok: true })
}
