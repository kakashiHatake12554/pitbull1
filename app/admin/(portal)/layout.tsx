import { redirect } from 'next/navigation'
import { Shell } from '@/components/admin/shell'
import { AdminProvider, type Snapshot } from '@/components/admin/store'
import { signedIn } from '@/lib/admin/auth'
import { adminSlug } from '@/lib/admin/config'
import { query } from '@/lib/db/core'
import { get, list } from '@/lib/db/records'
import { contentDefaults } from '@/lib/db/site'

const collections = ['puppies', 'products', 'categories', 'media', 'orders', 'customers', 'enquiries', 'messages', 'subscribers', 'journal', 'reviews', 'notifications']

async function snapshot(): Promise<Snapshot> {
  const rows = Object.fromEntries(await Promise.all(collections.map(async (c) => [c, await list(c)] as const)))
  const log = (await query('SELECT id, at, action, ip, city, country, device, flag FROM activity ORDER BY id DESC LIMIT 300')).rows.map((r) => ({ ...r, at: new Date(r.at).toISOString() }))
  const pick = async (id: string) => (await get('settings', id)) as Record<string, string> | undefined
  const contact = { ...(await pick('contact')) } as Record<string, string>
  const content = { ...contentDefaults, ...((await pick('content-draft')) ?? (await pick('content'))) } as Record<string, string>
  return { rows, log, settings: { contact, content } }
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const base = `/${adminSlug()}`
  if (!(await signedIn())) redirect(`${base}/login`)
  return (
    <AdminProvider base={base} data={await snapshot()}>
      <Shell>{children}</Shell>
    </AdminProvider>
  )
}
