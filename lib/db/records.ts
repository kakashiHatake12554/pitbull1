import 'server-only'
import { hasDatabase, query } from './core'
import { starterRows } from './starter'
import type { Row } from './types'

/** Newest first. */
export async function list(collection: string): Promise<Row[]> {
  if (!hasDatabase()) return starterRows()[collection] ?? []
  const { rows } = await query('SELECT id, data, trashed FROM records WHERE collection = $1 ORDER BY created_at DESC', [collection])
  return rows.map((r) => ({ ...r.data, id: r.id, trashed: r.trashed }))
}

export async function get(collection: string, id: string): Promise<Row | undefined> {
  if (!hasDatabase()) return undefined
  const { rows } = await query('SELECT id, data, trashed FROM records WHERE collection = $1 AND id = $2', [collection, id])
  return rows[0] && { ...rows[0].data, id: rows[0].id, trashed: rows[0].trashed }
}

export async function put(collection: string, row: Row) {
  const { id, trashed: _, ...data } = row
  await query(
    'INSERT INTO records (collection, id, data) VALUES ($1, $2, $3) ON CONFLICT (collection, id) DO UPDATE SET data = $3',
    [collection, id, data],
  )
}

export const setTrashed = (collection: string, id: string, trashed: boolean) =>
  query('UPDATE records SET trashed = $3 WHERE collection = $1 AND id = $2', [collection, id, trashed])

export const remove = (collection: string, id: string) => query('DELETE FROM records WHERE collection = $1 AND id = $2', [collection, id])

export const notify = (text: string) => put('notifications', { id: crypto.randomUUID(), text, read: '' })
