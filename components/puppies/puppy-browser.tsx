'use client'

import { useState } from 'react'
import { PuppyCard } from '@/components/puppies/puppy-card'
import { EmptyState } from '@/components/shared/empty-state'
import { PillGroup } from '@/components/shared/pill-group'
import { Button } from '@/components/ui/button'
import type { Puppy } from '@/lib/types'

const ages: Record<string, (w: number) => boolean> = {
  'Under 10 weeks': (w) => w < 10,
  '10 to 13 weeks': (w) => w >= 10 && w <= 13,
  '14 weeks and over': (w) => w >= 14,
}
const coats = ['Blue', 'Red', 'Brindle', 'Black', 'White', 'Buckskin']
const hasCoat = (p: Puppy, coat: string) => (p.coatColor ?? '').toLowerCase().includes(coat.toLowerCase())

export function PuppyBrowser({ puppies }: { puppies: Puppy[] }) {
  const [sex, setSex] = useState('Any')
  const [status, setStatus] = useState('Any')
  const [age, setAge] = useState('Any')
  const [coat, setCoat] = useState('Any')
  const [sort, setSort] = useState('newest')

  const results = puppies
    .filter(
      (p) =>
        (sex === 'Any' || p.sex === sex) &&
        (status === 'Any' || p.availability === status) &&
        (age === 'Any' || (p.ageWeeks !== undefined && ages[age](p.ageWeeks))) &&
        (coat === 'Any' || hasCoat(p, coat)),
    )
    .sort((a, b) => {
      if (sort === 'newest') return b.listedAt.localeCompare(a.listedAt)
      // Listings without a fee always go last.
      if (a.adoptionFee === undefined || b.adoptionFee === undefined) return Number(a.adoptionFee === undefined) - Number(b.adoptionFee === undefined)
      return sort === 'low' ? a.adoptionFee - b.adoptionFee : b.adoptionFee - a.adoptionFee
    })

  function clear() {
    setSex('Any')
    setStatus('Any')
    setAge('Any')
    setCoat('Any')
  }
  const filtered = [sex, status, age, coat].some((v) => v !== 'Any')

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 border-b border-border pb-6">
        <PillGroup label="Sex" value={sex} options={['Male', 'Female']} onChange={setSex} />
        <PillGroup label="Status" value={status} options={['Available', 'Reserved', 'Adopted']} onChange={setStatus} />
        <PillGroup label="Age" value={age} options={Object.keys(ages)} onChange={setAge} />
        <PillGroup label="Coat" value={coat} options={coats.filter((c) => puppies.some((p) => hasCoat(p, c)))} onChange={setCoat} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing {results.length} of {puppies.length} puppies
          {filtered && (
            <button type="button" onClick={clear} className="ml-3 text-primary underline underline-offset-4">
              Clear filters
            </button>
          )}
        </p>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-md border border-input bg-card px-3 text-base text-foreground sm:text-sm">
            <option value="newest">Newest</option>
            <option value="low">Fee: low to high</option>
            <option value="high">Fee: high to low</option>
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No puppies match these filters"
          description="Try removing a filter to see more puppies."
          action={
            <Button type="button" variant="outline" size="xl" onClick={clear}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => (
            <li key={p.id}>
              <PuppyCard puppy={p} priority={i < 3} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
