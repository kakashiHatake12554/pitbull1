import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { adminSlug } from '@/lib/admin/config'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s | Admin' },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!adminSlug()) notFound()
  return children
}
