import type { Metadata } from 'next'
import { AuthForm } from '@/components/admin/auth-form'
import { owner } from '@/lib/admin/auth'
import { adminSlug } from '@/lib/admin/config'
import { hasDatabase } from '@/lib/db/core'

export const metadata: Metadata = { title: 'Sign in' }

export default async function Page() {
  if (!hasDatabase()) return <p className="p-8 text-center">Add DATABASE_URL to .env.local (or your host’s settings), then restart the site.</p>
  return <AuthForm mode={(await owner()) ? 'login' : 'setup'} base={`/${adminSlug()}`} />
}
