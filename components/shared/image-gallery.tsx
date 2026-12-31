'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ImageAsset } from '@/lib/types'

interface ImageGalleryProps {
  images: ImageAsset[]
  label: string
  aspect?: 'square' | 'portrait'
  children?: React.ReactNode
}

export function ImageGallery({ images, label, aspect = 'square', children }: ImageGalleryProps) {
  const [index, setIndex] = useState(0)
  const count = images.length
  const current = images[index]
  const go = (next: number) => setIndex((next + count) % count)

  return (
    <div
      className="flex flex-col gap-3"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (count < 2) return
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      <div className={cn('relative overflow-hidden rounded-lg bg-muted', aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-square')}>
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={cn('object-cover transition-opacity duration-300', i === index ? 'opacity-100' : 'opacity-0')}
            aria-hidden={i !== index}
          />
        ))}
        {children}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm transition-colors hover:bg-card"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm transition-colors hover:bg-card"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
            <p className="absolute bottom-3 right-3 rounded-sm bg-foreground/75 px-2 py-1 text-xs font-medium text-background" aria-live="polite">
              {index + 1} / {count}
              <span className="sr-only">: {current.alt}</span>
            </p>
          </>
        )}
      </div>
      {count > 1 && (
        <ul className="grid grid-cols-4 gap-3 sm:grid-cols-5" aria-label="Choose image">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                className={cn(
                  'relative block aspect-square w-full overflow-hidden rounded-md bg-muted ring-offset-2 ring-offset-background transition',
                  i === index ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100',
                )}
              >
                <Image src={img.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
