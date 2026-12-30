import { park } from '../../../../server/parks'
export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const data = park((await params).slug)
  return data
    ? Response.json(data)
    : Response.json({ error: 'Unknown park' }, { status: 404 })
}
