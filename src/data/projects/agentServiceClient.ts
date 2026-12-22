import type { Project } from '@/types/project'

const agentServiceClient: Project = {
  slug: 'agent-service-client',
  name: 'Agent service client',
  cardTagline:
    'Agent autonome orchestré dans n8n et piloté par Claude, outillé sur Drive, Sheets, Agenda, Gmail et Slack.',
  tags: ['Produit IA', 'Agent IA', 'RAG', 'Automatisation'],
  buildApproach:
    '[À RÉDIGER] Texte de remplissage sur la façon dont le projet a été construit, à la longueur d’une ligne.',
  links: [{ kind: 'demo', label: 'Voir la vidéo', url: '[À RÉDIGER]' }],
  detail: {
    tagline:
      '[À RÉDIGER] Accroche de la fiche détail, une phrase un peu plus longue que celle de la carte, qui pose ce que fait l’agent pour l’entreprise fictive La Petite Échappée.',
    meta: {
      kind: '[À RÉDIGER]',
      status: '[À RÉDIGER]',
      period: '[À RÉDIGER]',
      roleSummary: '[À RÉDIGER] Les rôles tenus, en une ligne',
    },
    problem:
      '[À RÉDIGER] Texte de remplissage pour la section Le problème. Il occupe le volume du texte définitif, environ quatre à six phrases, afin que la mise en page soit éprouvée au bon volume. Texte de remplissage. Texte de remplissage. Texte de remplissage, à remplacer avant toute mise en ligne.',
    role: '[À RÉDIGER] Texte de remplissage pour la section Mon rôle. Il occupe le volume du texte définitif, environ trois phrases. Texte de remplissage, à remplacer avant toute mise en ligne.',
    decisions: [
      '[À RÉDIGER] Première décision produit. Texte de remplissage à la longueur d’une décision réelle, soit deux phrases environ.',
      '[À RÉDIGER] Deuxième décision produit. Texte de remplissage à la longueur d’une décision réelle, soit deux phrases environ.',
      '[À RÉDIGER] Troisième décision produit. Texte de remplissage à la longueur d’une décision réelle, soit deux phrases environ.',
    ],
    outcome:
      '[À RÉDIGER] Texte de remplissage pour la section Le résultat. Il occupe le volume du texte définitif, environ trois phrases. Texte de remplissage, à remplacer avant toute mise en ligne.',
    stack: ['n8n', 'Claude', '[À RÉDIGER]'],
    media: [],
  },
}

export default agentServiceClient
