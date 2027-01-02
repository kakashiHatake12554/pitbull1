'use client'

import { useState } from 'react'
import { sendReview } from '@/services/public'
import { Button } from '@/components/ui/button'
import { inputClass, selectClass, textareaClass } from '@/components/forms/form-field'

export function ReviewForm({ products }: { products: { id: string; name: string }[] }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  if (sent) {
    return (
      <p role="status" className="rounded-md bg-muted p-5 text-sm">
        Thank you. Your review will appear after it has been checked.
      </p>
    )
  }
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault()
        const data = Object.fromEntries(new FormData(e.currentTarget)) as { productId: string; rating: string; name: string; text: string }
        const result = await sendReview(data).catch(() => ({ ok: false, error: 'Could not send. Try again.' }))
        if (result.ok) setSent(true)
        else setError(result.error ?? '')
      }}
    >
      <select name="productId" aria-label="Product" required defaultValue="" className={selectClass}>
        <option value="" disabled>Which product did you try?</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <select name="rating" aria-label="Rating" defaultValue="5" className={selectClass}>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>
        ))}
      </select>
      <input name="name" aria-label="Your name" required maxLength={80} placeholder="Your name" className={`${inputClass} sm:col-span-2`} />
      <textarea name="text" aria-label="Your review" required maxLength={1000} rows={4} placeholder="Your review" className={`${textareaClass} sm:col-span-2`} />
      <Button type="submit" size="xl" className="sm:col-span-2">Send review</Button>
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
    </form>
  )
}
