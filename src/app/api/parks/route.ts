import { catalog } from '../../../server/parks'
export function GET() {
  return Response.json(catalog())
}
