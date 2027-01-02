import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { parkSchema } from '../schema.ts'

const CATALOG_LANDMARK_LIMIT = 3
const HERO_VERSION_LENGTH = 12
const root = process.cwd() + '/content/parks'
export const slugs = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort()
export function park(slug: string) {
  if (!slugs.includes(slug)) return
  const data = parkSchema.safeParse(
    JSON.parse(readFileSync(root + '/' + slug + '/park.json', 'utf8')),
  )
  if (!data.success) throw Error(slug + ': ' + data.error.message)
  if (data.data.slug !== slug) throw Error('Slug mismatch: ' + slug)
  return data.data
}
export function heroPath(slug: string) {
  const path = '/parks/' + slug + '/hero.webp'
  // Request a new optimized image only when the illustration changes. File times
  // change on every deployment.
  const hash = createHash('sha256')
    .update(readFileSync(process.cwd() + '/public' + path))
    .digest('hex')
  return `${path}?v=${hash.slice(0, HERO_VERSION_LENGTH)}`
}
export function catalog() {
  return slugs.map((slug) => {
    const {
      name,
      region,
      heroAlt,
      code,
      overview,
      places,
      stay,
      established,
      visits,
    } = park(slug)!
    return {
      slug,
      name,
      region,
      heroAlt,
      code,
      stay,
      established,
      visits,
      // The opening sentence introduces the park on its own. "St." is a name.
      hook: overview.match(/^.+?(?<!\bSt)[.!?](?=\s|$)/)?.[0] ?? overview,
      landmarks: places
        .filter((x) => x.icon !== 'visitor-center')
        .slice(0, CATALOG_LANDMARK_LIMIT)
        .map(({ name, icon }) => ({ name, icon })),
    }
  })
}
