'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const KEY = 'apbt-wishlist'
const Ctx = createContext<{ items: string[]; toggle: (id: string) => void }>({ items: [], toggle: () => {} })
export const useWishlist = () => useContext(Ctx)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([])

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(KEY) ?? '[]')
      if (Array.isArray(saved)) setItems(saved.filter((v) => typeof v === 'string'))
    } catch {}
  }, [])

  function toggle(id: string) {
    setItems((current) => {
      const next = current.includes(id) ? current.filter((v) => v !== id) : [...current, id]
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  return <Ctx.Provider value={{ items, toggle }}>{children}</Ctx.Provider>
}

export function WishlistButton({ id, name, className }: { id: string; name: string; className?: string }) {
  const { items, toggle } = useWishlist()
  const saved = items.includes(id)
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={saved}
      aria-label={`Save ${name} to wishlist`}
      className={cn('inline-flex size-10 items-center justify-center rounded-full bg-card/95 text-foreground hover:bg-card', className)}
    >
      <Heart className={cn('size-4', saved && 'fill-primary text-primary')} aria-hidden="true" />
    </button>
  )
}
