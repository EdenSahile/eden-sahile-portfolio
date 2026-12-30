import type { Project } from '@/types/project'

const agentServiceClient: Project = {
  slug: 'agent-service-client',
  name: 'Agent service client',
  cardTagline:
    'Agent autonome pour une boutique fictive, orchestré dans n8n et piloté par Claude, outillé sur Drive, Sheets, Agenda, Gmail et Slack.',
  tags: ['Produit IA', 'Agent IA', 'RAG', 'Automatisation'],
  buildApproach: "Construit dans n8n avec l'aide de Claude, affiné au fil des tests.",
  links: [
    { kind: 'other', label: 'Voir le carrousel', url: '/agent-service-client-carrousel.pdf' },
  ],
  cardImage: '/images/agent-service-client-conversation.png',
  thumbnailCaption: 'Agent service client : demande traitée de bout en bout',
  detail: {
    tagline:
      "Un agent de service client construit dans n8n pour une entreprise fictive, La Petite Échappée : il répond aux clients, comprend leur demande et la transmet à l'équipe.",
    meta: {
      kind: 'Projet personnel',
      status: 'Actif sur mon instance, démonstration sur demande',
      period: '2026',
      roleSummary: 'Conception, prompt système et construction des deux workflows.',
    },
    problem:
      "Un assistant qui répond poliment est facile ; un assistant à qui on peut confier une demande client sans la relire est difficile. La plupart inventent une confirmation, demandent trois fois la permission, s'arrêtent à la première erreur, ou cherchent indéfiniment une réponse qui n'existe pas.",
    role: "J'ai conçu l'agent seule : le comportement attendu, le prompt système qui l'encadre, et les deux workflows qui le font tourner. Le travail n'a pas porté sur la mécanique de n8n, qui s'assemble vite, mais sur les règles : ce que l'agent a le droit d'affirmer, à quel moment il transmet, ce qu'il fait quand une étape échoue, et quand il doit renoncer à chercher.",
    keyPoint:
      "L'agent ne peut rien affirmer que l'automatisation n'ait réellement fait : chaque réponse au client est contrainte par un compte rendu de ce qui a réussi.",
    decisions: [
      "Transmettre sans demander la permission. L'agent acquitte, annonce le transfert et réclame les informations manquantes en un seul message, au lieu de la boucle polie habituelle des assistants.",
      "Ne jamais déduire une quantité, ni employer un mot de catégorie produit que le client n'a pas utilisé lui-même.",
      "Continuer malgré l'échec d'une étape, et dire exactement ce qui a réussi. Une panne de Slack ne doit pas faire perdre la demande.",
      "Chercher le créneau de rappel au lieu d'en proposer un au hasard. L'agent prend le prochain jour ouvré, entre 10h et 16h, et retient 30 minutes à condition que l'heure qui précède et l'heure qui suit soient libres : on ne rappelle pas un client dans la minute qui suit une autre réunion, ni juste avant la suivante. Il cherche sur 14 jours.",
      "Savoir renoncer à chercher. Un résultat vide est une réponse, pas un échec : l'agent s'autorise au maximum deux recherches documentaires par message, et s'il n'y trouve rien, il le dit et transmet au lieu de reformuler indéfiniment. Sur une demande identique et une base vide, le comportement est passé de dix recherches et 60 614 jetons sans aucune réponse, à deux recherches et 18 665 jetons avec une réponse construite.",
    ],
    outcome:
      "Le workflow est actif sur mon instance et traite une demande de bout en bout : il comprend, il transmet, et il rend compte au client de ce qui a réellement été fait. Sa documentation vit en mémoire : elle disparaît quand n8n redémarre et ne revient qu'au prochain fichier créé ou modifié dans le dossier de documents, donc je la recharge avant chaque démonstration. C'est une démonstration, pas un produit en service : elle n'a jamais traité de demande d'un vrai client. Ce qu'elle établit, c'est qu'un agent peut être tenu à ne pas inventer ce qu'il a fait. Il n'y a ni démonstration publique ni dépôt ouvert : l'export du workflow contient les identifiants de mes propres comptes de fichiers, d'agenda et de messagerie, qui n'ont pas à être publiés. Le carrousel en montre l'architecture et les comptes rendus.",
    stack: [
      'n8n (no-code)',
      'Claude Sonnet 5',
      'Embeddings OpenAI',
      'RAG sur un dossier Drive, index en mémoire',
      'Google Sheets',
      'Gmail',
      'Slack',
      'Google Agenda',
    ],
    stackNote:
      "L'index vit en mémoire, c'est un choix de démonstration et non une base qui dure. Il se reconstruit à la création ou à la modification d'un fichier du dossier.",
    media: [
      {
        kind: 'image',
        src: '/images/agent-service-client-reponses.png',
        alt: "Les 2 réponses de l'agent, normale et en cas d'échec, avec le journal n8n de l'erreur",
        caption:
          "Ce que l'agent répond quand tout a fonctionné, et ce qu'il répond quand une étape a échoué. En dessous, l'erreur telle que n8n l'a enregistrée : la seconde réponse ne confirme que ce qui a réellement eu lieu.",
        isUncropped: true,
        width: 1400,
        height: 1750,
      },
      {
        kind: 'image',
        src: '/images/agent-service-client-statuts.png',
        alt: "Le schéma du sous-workflow, jusqu'aux 4 statuts renvoyés à l'agent",
        caption:
          "Le parcours d'une demande transmise, jusqu'aux 4 indicateurs renvoyés à l'agent : demande enregistrée, e-mail envoyé, équipe prévenue, rappel créé. Ce sont eux qui limitent ce qu'il a le droit d'affirmer.",
        isUncropped: true,
        width: 1400,
        height: 1750,
      },
    ],
  },
}

export default agentServiceClient
