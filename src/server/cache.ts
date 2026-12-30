export type Result<T> = {
  status: 'fresh' | 'stale' | 'unavailable'
  checkedAt: number | null
  data: T | null
}
export function cached<T>(load: (id: string) => Promise<T>, ttl = 900000) {
  const entries = new Map<string, Result<T>>()
  const pending = new Map<string, Promise<Result<T>>>()
  const retry = new Map<string, number>()
  return async function read(id: string): Promise<Result<T>> {
    const last = entries.get(id)
    if (last && Date.now() < (retry.get(id) ?? 0)) return last
    if (pending.has(id)) return pending.get(id)!
    const task = load(id)
      .then((data) => {
        const checkedAt = Date.now()
        retry.set(id, checkedAt + ttl)
        return { status: 'fresh' as const, data, checkedAt }
      })
      .catch(() => {
        retry.set(id, Date.now() + 300000)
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
