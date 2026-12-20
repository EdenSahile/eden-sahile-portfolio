import { expect, test } from 'vitest'
import { filterProjects } from '@/logic/projects/filter/filter'
import type { Project, ProjectTag } from '@/types/project'

function makeProject(name: string, tags: readonly ProjectTag[]): Project {
  return {
    slug: name.toLowerCase().replaceAll(' ', '-'),
    name,
    cardTagline: '',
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
