import type { Skill } from '@/types/career'

/** Les 4 lignes de la section Compétences. */
export const SKILLS: readonly Skill[] = [
  {
    title: 'Produit',
    body: "Cadrage, discovery, user stories, critères d'acceptation en Gherkin, règles de gestion, découpage en lots",
  },
  {
    title: 'IA',
    body: "Pipelines RAG avec Pinecone et embeddings OpenAI, workflows d'agents, API Claude, pilotage de Claude Code",
  },
  {
    title: 'Automatisation',
    body: 'Make, n8n, Power Automate',
  },
  {
    title: 'Tech',
    body: 'React, TypeScript, Node.js, Supabase, Vercel',
  },
]
