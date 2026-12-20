import { expect, test } from 'vitest'
import { MESSAGE_MIN_LENGTH, validateContact } from '@/logic/contact/validation/validation'
import type { ContactFields } from '@/logic/contact/validation/validation'

function makeFields(overrides: Partial<ContactFields> = {}): ContactFields {
  return {
    firstName: 'Camille',
    lastName: 'Dupont',
    email: 'camille.dupont@exemple.fr',
    subject: 'Une question',
    message: 'Bonjour, je souhaite échanger avec vous au sujet de votre parcours.',
    ...overrides,
  }
}

test('des champs vides sont tous signalés comme obligatoires', () => {
  const emptyFields: ContactFields = {
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  }

  expect(Object.keys(validateContact(emptyFields))).toEqual([
    'firstName',
    'lastName',
    'email',
    'subject',
    'message',
  ])
})

test('un champ qui ne contient que des espaces est obligatoire aussi', () => {
  const fieldsWithBlankFirstName = makeFields({ firstName: '   ' })

  expect(validateContact(fieldsWithBlankFirstName)).toHaveProperty('firstName')
})

test('un email sans arobase ou sans domaine est refusé', () => {
  const fieldsWithBadEmail = makeFields({ email: 'camille.dupont' })

  expect(validateContact(fieldsWithBadEmail)).toHaveProperty('email')
})

test('un email valide ne déclenche aucune erreur sur ce champ', () => {
  const validFields = makeFields()

  expect(validateContact(validFields)).not.toHaveProperty('email')
})

test('un message plus court que le minimum est refusé', () => {
  const fieldsWithShortMessage = makeFields({ message: 'a'.repeat(MESSAGE_MIN_LENGTH - 1) })

  expect(validateContact(fieldsWithShortMessage)).toHaveProperty('message')
})

test('un message qui atteint tout juste le minimum est accepté', () => {
  const fieldsWithMinimalMessage = makeFields({ message: 'a'.repeat(MESSAGE_MIN_LENGTH) })

  expect(validateContact(fieldsWithMinimalMessage)).not.toHaveProperty('message')
})

test('des champs entièrement valides ne renvoient aucune erreur', () => {
  const validFields = makeFields()

  expect(validateContact(validFields)).toEqual({})
})
