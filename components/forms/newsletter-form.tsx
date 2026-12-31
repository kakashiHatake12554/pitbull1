'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function NewsletterForm({ id }: { id: string }) {
  const [sent, setSent] = useState(false)
  if (sent) {
    return (
      <p role="status" className="text-sm">
        Signup is not switched on yet, so your address was not saved.
      </p>
    )
  }
  return (
    <form
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} type="email" required autoComplete="email" placeholder="Your email address" className="h-12 min-w-0 rounded-md border border-input bg-card px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-1 sm:text-sm" />
      <Button type="submit" size="xl">Subscribe</Button>
    </form>
  )
}
