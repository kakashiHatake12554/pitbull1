'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

/** Keeps the shop header, footer and visitor analytics out of the admin portal. */
export function SiteOnly({ children }: { children: React.ReactNode }) {
  return useSelectedLayoutSegment() === 'admin' ? null : <>{children}</>
}
