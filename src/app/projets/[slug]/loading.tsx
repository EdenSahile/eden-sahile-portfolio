/**
 * Frontière Suspense du segment. Sans elle, Next 16 signale que `params` est lu hors
 * de toute frontière quand cacheComponents est actif.
 */
export default function Loading() {
  return null
}
