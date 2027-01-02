import { hasDatabase, query } from '@/lib/db/core'

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const file = hasDatabase() ? (await query('SELECT mime, bytes FROM files WHERE id = $1', [id])).rows[0] : undefined
  if (!file) return new Response('Not found', { status: 404 })
  return new Response(new Uint8Array(file.bytes), {
    headers: { 'Content-Type': file.mime, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' },
  })
}
