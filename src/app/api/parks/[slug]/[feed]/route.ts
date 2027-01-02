import { slugs } from '../../../../../server/parks'
import { conditions, weather } from '../../../../../server/feeds'

const HTTP_OK = 200
const HTTP_SERVICE_UNAVAILABLE = 503
export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string; feed: string }> },
) {
  const { slug, feed } = await params
  if ((feed !== 'conditions' && feed !== 'weather') || !slugs.includes(slug))
    return Response.json({ error: 'Unknown park or feed' }, { status: 404 })
  const load = feed === 'conditions' ? conditions : weather
  const result = await load(slug)
  return Response.json(result, {
    status: result.data ? HTTP_OK : HTTP_SERVICE_UNAVAILABLE,
    headers: {
      // The CDN absorbs bursts of traffic. Failures are never cached there.
      'Cache-Control': result.data
        ? 'public, max-age=0, s-maxage=60'
        : 'no-store',
    },
  })
}
