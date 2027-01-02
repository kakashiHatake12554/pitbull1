'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { signOut } from '@/services/auth'
import { Menu, X } from 'lucide-react'
import { sections } from './sections'
import { useAdmin } from './store'
import { secondary } from './ui'

export function Shell({ children }: { children: React.ReactNode }) {
  const { base, rows, error, clearError, busy } = useAdmin()
  const { section } = useParams<{ section?: string }>()
  const [open, setOpen] = useState(false)
  const unread = rows.notifications.filter((n) => !n.read).length

  const link = (slug: string, text: string) => (
    <Link key={slug} href={slug ? `${base}/${slug}` : base} onClick={() => setOpen(false)} aria-current={(section ?? '') === slug ? 'page' : undefined}
      className={`flex items-center justify-between rounded-md px-3 py-2 text-sm ${(section ?? '') === slug ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}>
      {text}
      {slug === 'notifications' && unread > 0 && <span className="rounded-full bg-accent px-2 text-xs text-foreground">{unread}</span>}
    </Link>
  )

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <header className="flex items-center justify-between border-b border-border bg-card p-3 lg:hidden">
        <span className="font-display text-lg font-semibold text-primary">Admin</span>
        <button type="button" className={secondary} onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? <X className="size-4" /> : <Menu className="size-4" />} Menu
        </button>
      </header>
      <aside className={`${open ? 'flex' : 'hidden'} w-full shrink-0 flex-col gap-1 border-r border-border bg-card p-3 lg:flex lg:w-60`}>
        <div className="mb-2 hidden items-center gap-2 px-2 lg:flex">
          <Image src="/logo-shield.png" alt="" width={40} height={40} />
          <span className="font-display text-lg font-semibold text-primary">Owner admin</span>
        </div>
        {link('', 'Overview')}
        {(['Catalogue', 'Inbox', 'Website', 'Security'] as const).map((group) => (
          <div key={group} className="flex flex-col gap-1">
            <p className="px-3 pt-3 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">{group}</p>
            {sections.filter((s) => s.group === group).map((s) => link(s.slug, s.label))}
          </div>
        ))}
        <button type="button" onClick={() => signOut()} className="mt-3 px-3 py-2 text-left text-sm text-muted-foreground underline">Sign out</button>
        <a href="/" target="_blank" rel="noreferrer" className="px-3 py-2 text-sm text-muted-foreground underline">View website</a>
      </aside>
      <div className="min-w-0 flex-1">
        {busy && <p role="status" className="bg-muted px-4 py-2 text-center text-xs text-muted-foreground">Working…</p>}
        {error && (
          <p role="alert" className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-destructive px-4 py-2 text-sm text-white">
            {error}
            <button type="button" onClick={clearError} className="underline">Dismiss</button>
          </p>
        )}
        <div className="mx-auto max-w-6xl p-4 md:p-8">{children}</div>
      </div>
    </div>
  )
}
