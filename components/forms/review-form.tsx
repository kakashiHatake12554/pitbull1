'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { inputClass, selectClass, textareaClass } from '@/components/forms/form-field'

export function ReviewForm({ products }: { products: { id: string; name: string }[] }) {
  const [sent, setSent] = useState(false)
  if (sent) {
    return (
      <p role="status" className="rounded-md bg-muted p-5 text-sm">
        Reviews are not switched on yet, so this one was not saved.
      </p>
    )
  }
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <select aria-label="Product" required defaultValue="" className={selectClass}>
        <option value="" disabled>Which product did you try?</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <select aria-label="Rating" defaultValue="5" className={selectClass}>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>
        ))}
      </select>
      <input aria-label="Your name" required maxLength={80} placeholder="Your name" className={`${inputClass} sm:col-span-2`} />
      <textarea aria-label="Your review" required maxLength={1000} rows={4} placeholder="Your review" className={`${textareaClass} sm:col-span-2`} />
      <Button type="submit" size="xl" className="sm:col-span-2">Send review</Button>
    </form>
  )
}
