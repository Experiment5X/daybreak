import { slugs } from '../../../../../server/parks'
import { conditions, weather } from '../../../../../server/feeds'
export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string; feed: string }> },
) {
  const { slug, feed } = await params
  const load =
    feed === 'conditions' ? conditions : feed === 'weather' ? weather : null
  if (!load || !slugs.includes(slug))
    return Response.json({ error: 'Unknown park or feed' }, { status: 404 })
  const result = await load(slug)
  return Response.json(result, {
    status: result.data ? 200 : 503,
    headers: { 'Cache-Control': 'no-store' },
  })
}
