import { readFileSync, readdirSync } from 'node:fs'
import { parkSchema } from '../schema.ts'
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
export function catalog() {
  return slugs.map((slug) => {
    const { name, region, heroAlt, code } = park(slug)!
    return { slug, name, region, heroAlt, code }
  })
}
