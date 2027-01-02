const RETRY_DELAY_MS = 300000
export type Result<T> = {
  status: 'fresh' | 'stale' | 'unavailable'
  checkedAt: number | null
  data: T | null
}
type Loaded<T> = (
  id: string,
  period: number,
) => Promise<{ data: T; checkedAt: number }>
// `share` can wrap the load in a cache that other servers also read.
export function cached<T>(
  load: (id: string) => Promise<T>,
  ttl: number,
  share = (fetchOnce: Loaded<T>) => fetchOnce,
) {
  const fetchOnce = share(async (id) => ({
    data: await load(id),
    checkedAt: Date.now(),
  }))
  const entries = new Map<string, Result<T>>()
  const pending = new Map<string, Promise<Result<T>>>()
  const retry = new Map<string, number>()
  return async function read(id: string): Promise<Result<T>> {
    const last = entries.get(id)
    if (last && Date.now() < (retry.get(id) ?? 0)) return last
    if (pending.has(id)) return pending.get(id)!
    // A new period is a new cache key, so old alerts are never served as fresh.
    const task = fetchOnce(id, Math.floor(Date.now() / ttl))
      .then(({ data, checkedAt }) => {
        retry.set(id, checkedAt + ttl)
        return { status: 'fresh' as const, data, checkedAt }
      })
      .catch((error) => {
        console.error('Feed failed for ' + id, error)
        retry.set(id, Date.now() + RETRY_DELAY_MS)
        return last?.data != null
          ? { ...last, status: 'stale' as const }
          : { status: 'unavailable' as const, data: null, checkedAt: null }
      })
      .then((result) => {
        entries.set(id, result)
        pending.delete(id)
        return result
      })
    pending.set(id, task)
    return task
  }
}
