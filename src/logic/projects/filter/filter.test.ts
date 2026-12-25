import { expect, test } from 'vitest'
import { PROJECT_LIST } from '@/data/projectList'
import { filterProjects } from '@/logic/projects/filter/filter'
import type { Project, ProjectDetail, ProjectTag } from '@/types/project'

function makeProject(
  name: string,
  tags: readonly ProjectTag[],
  { cardTagline = '', ...detail }: Partial<ProjectDetail> & { cardTagline?: string } = {},
): Project {
  return {
    slug: name.toLowerCase().replaceAll(' ', '-'),
    name,
    cardTagline,
    tags,
    buildApproach: '',
    links: [],
    detail: {
      tagline: '',
      meta: { kind: '', status: '', period: '', roleSummary: '' },
      problem: '',
      role: '',
      decisions: [],
      outcome: '',
      stack: [],
      media: [],
      ...detail,
    },
  }
}

test('une recherche vide et aucun tag renvoient tous les projets', () => {
  const allProjects = [
    makeProject('FlowDiff', ['B2B']),
    makeProject('StoryPilot AI', ['Produit IA']),
  ]

  expect(filterProjects(allProjects, { search: '', tag: null })).toEqual(allProjects)
})

test('la recherche filtre sur le nom sans tenir compte de la casse', () => {
  const flowdiff = makeProject('FlowDiff', ['B2B'])
  const storypilot = makeProject('StoryPilot AI', ['Produit IA'])

  expect(filterProjects([flowdiff, storypilot], { search: 'flowDIFF', tag: null })).toEqual([
    flowdiff,
  ])
})

test('un tag ne renvoie que les projets qui le portent', () => {
  const flowdiff = makeProject('FlowDiff', ['B2B'])
  const storypilot = makeProject('StoryPilot AI', ['Produit IA'])

  expect(filterProjects([flowdiff, storypilot], { search: '', tag: 'Produit IA' })).toEqual([
    storypilot,
  ])
})

test('la recherche et le tag se combinent', () => {
  const flowdiff = makeProject('FlowDiff', ['B2B'])
  const flowAutomatise = makeProject('Flow automatisé', ['Automatisation'])
  const maisonBuna = makeProject('Maison Buna', ['Automatisation'])
  const projects = [flowdiff, flowAutomatise, maisonBuna]

  expect(filterProjects(projects, { search: 'flow', tag: 'Automatisation' })).toEqual([
    flowAutomatise,
  ])
})

test.each([
  ['le nom', 'storypilot'],
  ["l'accroche de la liste", 'gherkin'],
  ['un tag', 'produit ia'],
  ['la stack', 'pinecone'],
  ["l'accroche de la fiche", 'hebdomadaire'],
  ['le résumé du rôle', 'claude code'],
])('la recherche porte sur %s', (_field, search) => {
  const storypilot = makeProject('StoryPilot AI', ['Produit IA'], {
    cardTagline: 'User stories en Gherkin',
    stack: ['Pinecone'],
    tagline: "Né d'un besoin hebdomadaire",
    meta: { kind: '', status: '', period: '', roleSummary: 'Pilotage de Claude Code' },
  })
  const crazyBurger = makeProject('Crazy Burger', ['Code manuel'])

  expect(filterProjects([crazyBurger, storypilot], { search, tag: null })).toEqual([storypilot])
})

test('la recherche ignore les longs textes, où un mot peut être cité pour dire son absence', () => {
  const crazyBurger = makeProject('Crazy Burger', ['Code manuel'], {
    outcome: "Il n'y a pas de paiement.",
  })

  expect(filterProjects([crazyBurger], { search: 'paiement', tag: null })).toEqual([])
})

test.each(['modelisees', 'MODÉLISÉES'])(
  'la recherche « %s » ignore les accents et la casse',
  (search) => {
    const flowdiff = makeProject('FlowDiff', ['B2B'], { tagline: 'Les règles modélisées' })

    expect(filterProjects([flowdiff], { search, tag: null })).toEqual([flowdiff])
  },
)

test('la recherche compare des débuts de mots, pas des morceaux', () => {
  const maisonBuna = makeProject('Maison Buna', ['B2B'], { cardTagline: 'Café de spécialité' })

  expect(filterProjects([maisonBuna], { search: 'ci', tag: null })).toEqual([])
})

test.each([
  ['next.js', 'Next.js'],
  ['nextjs', 'Next.js'],
  ['next js', 'Next.js'],
  ['no-code', 'Make (no-code)'],
  ['nocode', 'Make (no-code)'],
  ['no code', 'Make (no-code)'],
])('« %s » trouve « %s »', (search, tool) => {
  const projectWithTool = makeProject('Outillé', ['Automatisation'], { stack: [tool] })
  const projectWithNode = makeProject('Autre', ['B2B'], { stack: ['Node.js', 'Claude Code'] })

  expect(filterProjects([projectWithTool, projectWithNode], { search, tag: null })).toEqual([
    projectWithTool,
  ])
})

// « no » est le début de « Node » et « code » celui de « Code » : sans l'exception sur les mots de 1 ou 2 lettres, chercher le no-code afficherait des projets codés.
test('« no code » ne trouve pas un projet qui cite Node.js et Claude Code', () => {
  const codedProject = makeProject('Codé', ['Full stack'], { stack: ['Node.js', 'Claude Code'] })

  expect(filterProjects([codedProject], { search: 'no code', tag: null })).toEqual([])
})

test('« Claude Code » ne trouve pas un projet qui cite Claude et le no-code', () => {
  const agent = makeProject('Agent', ['Agent IA'], { stack: ['n8n (no-code)', 'Claude Sonnet'] })

  expect(filterProjects([agent], { search: 'Claude Code', tag: null })).toEqual([])
})

test('plusieurs mots doivent tous être présents, dans des champs différents ou non', () => {
  const flowdiff = makeProject('FlowDiff', ['B2B'], { stack: ['TypeScript', 'Vercel'] })
  const maisonBuna = makeProject('Maison Buna', ['B2B'], { stack: ['React', 'Render'] })

  expect(filterProjects([flowdiff, maisonBuna], { search: 'vercel b2b', tag: null })).toEqual([
    flowdiff,
  ])
})

test.each(['React/TypeScript', 'react,typescript', 'React, TypeScript', 'react;typescript'])(
  '« %s » cherche les 2 mots, comme avec une espace',
  (search) => {
    const kommit = makeProject('Kommit', ['Full stack'], { stack: ['React', 'Vite', 'TypeScript'] })
    const maisonBuna = makeProject('Maison Buna', ['B2B'], { stack: ['React', 'Vite'] })

    expect(filterProjects([kommit, maisonBuna], { search, tag: null })).toEqual([kommit])
  },
)

test.each([
  'Next.js',
  'shadcn/ui',
  'better-auth',
  'React Router',
  'n8n (no-code)',
  'RAG alimenté depuis Google Drive',
])('un projet est trouvé par « %s », écrit comme dans sa stack', (tool) => {
  const projectWithTool = makeProject('Outillé', ['Full stack'], { stack: ['Vite', tool] })

  expect(filterProjects([projectWithTool], { search: tool, tag: null })).toEqual([projectWithTool])
})

test.each([
  'React.js',
  'ReactJS',
  'React js',
  'React, JS',
  'React.js/TypeScript',
  'React js TypeScript',
  'React.j',
  'React j',
])('« %s » trouve un projet dont la stack cite « React »', (search) => {
  const kommit = makeProject('Kommit', ['Full stack'], { stack: ['React', 'TypeScript'] })
  const flowdiff = makeProject('FlowDiff', ['B2B'], { stack: ['Next.js', 'TypeScript'] })

  expect(filterProjects([kommit, flowdiff], { search, tag: null })).toEqual([kommit])
})

test("« Node.js » reste précis : son « js » n'est retiré que si rien ne correspond", () => {
  const withNode = makeProject('Serveur', ['Full stack'], { stack: ['Node.js'] })
  const withNodeRed = makeProject('Domotique', ['Automatisation'], { stack: ['Node-RED'] })

  expect(filterProjects([withNode, withNodeRed], { search: 'Node.js', tag: null })).toEqual([
    withNode,
  ])
})

test('« js » cherché seul trouve les projets qui citent un outil en « .js »', () => {
  const flowdiff = makeProject('FlowDiff', ['B2B'], { stack: ['Next.js'] })
  const kommit = makeProject('Kommit', ['Full stack'], { stack: ['React'] })

  expect(filterProjects([flowdiff, kommit], { search: 'js', tag: null })).toEqual([flowdiff])
})

test.each(['DJ', 'EJS'])("« %s » n'affiche pas tous les projets", (search) => {
  const drive = makeProject('Drive', ['Automatisation'], { stack: ['Express'] })

  expect(filterProjects([drive], { search, tag: null })).toEqual([])
})

test('chaque techno des vrais projets retrouve son projet', () => {
  const projectTools = PROJECT_LIST.flatMap((project) =>
    project.detail.stack.map((tool) => ({ project, tool })),
  )

  const unfindableTools = projectTools
    .filter(
      ({ project, tool }) =>
        !filterProjects(PROJECT_LIST, { search: tool, tag: null }).includes(project),
    )
    .map(({ project, tool }) => `${project.name} : ${tool}`)

  expect(projectTools).not.toEqual([])
  expect(unfindableTools).toEqual([])
})

test("aucune techno des vrais projets n'est aussi écrite avec « js », ce qui masquerait des projets", () => {
  const searchedTexts = PROJECT_LIST.flatMap(({ name, cardTagline, detail }) => [
    name,
    cardTagline,
    ...detail.stack,
    detail.tagline,
    detail.meta.roleSummary,
  ]).map((text) => text.toLowerCase())
  const tools = PROJECT_LIST.flatMap((project) => project.detail.stack)

  const toolsWrittenBothWays = tools.filter((tool) =>
    ['.js', 'js', ' js'].some((suffix) =>
      searchedTexts.some((text) => text.includes(tool.toLowerCase() + suffix)),
    ),
  )

  expect(toolsWrittenBothWays).toEqual([])
})
