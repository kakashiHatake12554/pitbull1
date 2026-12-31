'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { CartItem, Product } from '@/lib/types'

const STORAGE_KEY = 'apbt-cart-v1'
export const MAX_QUANTITY = 10

interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  hydrated: boolean
  isDrawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
  addItem: (product: Product, quantity?: number, selectedOptions?: Record<string, string>) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function buildKey(productId: string, options: Record<string, string>) {
  const optionPart = Object.keys(options)
    .sort()
    .map((k) => `${k}:${options[k]}`)
    .join('|')
  return optionPart ? `${productId}__${optionPart}` : productId
}

function clampQuantity(q: number) {
  if (!Number.isFinite(q)) return 1
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(q)))
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    typeof v.key === 'string' &&
    typeof v.productId === 'string' &&
    typeof v.name === 'string' &&
    typeof v.unitPrice === 'number' &&
    typeof v.quantity === 'number'
  )
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [isDrawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) setItems(parsed.filter(isCartItem))
      }
    } catch {
      // Ignore malformed or unavailable storage and start with an empty cart.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage can be unavailable (e.g. private mode); the cart still works in memory.
    }
  }, [items, hydrated])

  const addItem = useCallback<CartContextValue['addItem']>((product, quantity = 1, selectedOptions = {}) => {
    const key = buildKey(product.id, selectedOptions)
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: clampQuantity(i.quantity + quantity) } : i))
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          unitPrice: product.price,
          quantity: clampQuantity(quantity),
          selectedOptions,
        },
      ]
    })
  }, [])

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: clampQuantity(quantity) } : i)))
  }, [])

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
    return {
      items,
      itemCount,
      subtotal,
      hydrated,
      isDrawerOpen,
      setDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }
  }, [items, hydrated, isDrawerOpen, addItem, updateQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
