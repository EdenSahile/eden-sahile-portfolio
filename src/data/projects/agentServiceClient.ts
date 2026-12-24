import type { Project } from '@/types/project'

const agentServiceClient: Project = {
  slug: 'agent-service-client',
  name: 'Agent service client',
  cardTagline:
    'Agent autonome orchestré dans n8n et piloté par Claude, outillé sur Drive, Sheets, Agenda, Gmail et Slack.',
  tags: ['Produit IA', 'Agent IA', 'RAG', 'Automatisation'],
  buildApproach: "Construit dans n8n avec l'aide de Claude, affiné au fil des tests.",
  links: [],
  detail: {
    tagline:
      "Un agent de service client construit dans n8n pour une entreprise fictive, La Petite Échappée : il répond aux clients, comprend leur demande et la transmet à l'équipe.",
    meta: {
      kind: 'Projet personnel',
      status: 'Toujours actif sur mon instance n8n',
      period: '2026',
      roleSummary: 'Conception, prompt système et construction des deux workflows.',
    },
    problem:
      "Un assistant qui répond poliment est facile ; un assistant à qui on peut confier une demande client sans la relire est difficile. La plupart inventent une confirmation, demandent trois fois la permission, ou s'arrêtent à la première erreur.",
    role: "J'ai conçu l'agent seule : le comportement attendu, le prompt système qui l'encadre, et les deux workflows qui le font tourner. Le travail n'a pas porté sur la mécanique de n8n, qui s'assemble vite, mais sur les règles : ce que l'agent a le droit d'affirmer, à quel moment il transmet, et ce qu'il fait quand une étape échoue.",
    decisions: [
      "Ne jamais confirmer au client ce que le compte rendu n'indique pas comme fait. L'agent relit quatre indicateurs avant de répondre, et ne revendique que ce qui a réellement eu lieu.",
      "Transmettre sans demander la permission. L'agent acquitte, annonce le transfert et réclame les informations manquantes en un seul message, au lieu de la boucle polie habituelle des assistants.",
      "Ne jamais déduire une quantité, ni employer un mot de catégorie produit que le client n'a pas utilisé lui-même.",
      "Continuer malgré l'échec d'une étape, et dire exactement ce qui a réussi. Une panne de Slack ne doit pas faire perdre la demande.",
    ],
    outcome:
      "L'agent tourne toujours sur mon instance et traite une demande de bout en bout : il comprend, il transmet, et il rend compte au client de ce qui a réellement été fait. C'est une démonstration, pas un produit en service : elle n'a jamais traité de demande d'un vrai client. Ce qu'elle établit, c'est qu'un agent peut être tenu à ne pas inventer ce qu'il a fait.",
    stack: [
      'n8n (no-code)',
      'Claude Sonnet',
      'base de connaissances en RAG alimentée depuis Google Drive',
      'Google Sheets',
      'Gmail',
      'Slack',
      'Google Agenda',
    ],
    media: [],
  },
}

export default agentServiceClient
