import type { Metadata } from 'next'
import { AuthForm } from '@/components/admin/auth-form'
import { adminSlug } from '@/lib/admin/config'

export const metadata: Metadata = { title: 'Reset password' }

export default function Page() {
  return <AuthForm mode="reset" base={`/${adminSlug()}`} />
}
