'use client'

import { useState } from 'react'
import { subscribe } from '@/services/public'
import { Button } from '@/components/ui/button'

export function NewsletterForm({ id }: { id: string }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  if (sent) {
    return (
      <p role="status" className="text-sm">
        Thank you, you are on the list.
      </p>
    )
  }
  return (
    <form
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
      onSubmit={async (e) => {
        e.preventDefault()
        const email = new FormData(e.currentTarget).get('email')
        const result = await subscribe(String(email)).catch(() => ({ ok: false, error: 'Could not sign you up. Try again.' }))
        if (result.ok) setSent(true)
        else setError(result.error ?? '')
      }}
    >
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} name="email" type="email" required autoComplete="email" placeholder="Your email address" className="h-12 min-w-0 rounded-md border border-input bg-card px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-1 sm:text-sm" />
      <Button type="submit" size="xl">Subscribe</Button>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </form>
  )
}
