'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Search } from 'lucide-react'
import type { SearchEntry } from '@/lib/api'

export function HeaderSearch({ id, index, onDone }: { id: string; index: SearchEntry[]; onDone?: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const term = q.trim().toLowerCase()
  // Match the start of a word, so "na" finds Nala but not every word containing those letters.
  const matches = term ? index.filter((e) => ` ${e.keywords.replace(/-/g, ' ')}`.includes(` ${term}`)) : []
  const groups = (['Puppy', 'Product'] as const)
    .map((type) => ({ type, items: matches.filter((m) => m.type === type).slice(0, 4) }))
    .filter((g) => g.items.length)

  function done() {
    setOpen(false)
    setQ('')
    onDone?.()
  }

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault()
        if (!term) return
        router.push(`/search?q=${encodeURIComponent(q.trim().slice(0, 100))}`)
        done()
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <label htmlFor={id} className="sr-only">
        Search puppies and products
      </label>
      <Search className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
      <input
        id={id}
        type="search"
        autoComplete="off"
        value={q}
        maxLength={100}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        placeholder="Search puppies, products"
        className="h-10 w-full rounded-full border border-input bg-background pl-9 pr-4 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 sm:text-sm"
      />
      {open && term && (
        <div className="absolute right-0 top-12 z-50 max-h-[70vh] w-full min-w-72 overflow-y-auto rounded-lg border border-border bg-popover p-2 shadow-lg">
          {groups.length === 0 && <p className="p-3 text-sm text-muted-foreground">No matches. Try a name, colour or product.</p>}
          {groups.map((g) => (
            <div key={g.type}>
              <p className="eyebrow px-2 pb-1 pt-2">{g.type === 'Puppy' ? 'Puppies' : 'Products'}</p>
              <ul>
                {g.items.map((m) => (
                  <li key={m.href}>
                    <Link href={m.href} onClick={done} className="flex items-center gap-3 rounded-md p-2 hover:bg-muted">
                      <Image src={m.image} alt="" width={44} height={44} className="size-11 rounded-md object-cover" />
                      <span className="flex flex-col">
                        <span className="text-sm">{m.name}</span>
                        <span className="text-xs text-muted-foreground">{m.meta}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {groups.length > 0 && (
            <button type="submit" className="w-full rounded-md p-2 text-sm text-primary hover:bg-muted">
              See all {matches.length} results
            </button>
          )}
        </div>
      )}
    </form>
  )
}
