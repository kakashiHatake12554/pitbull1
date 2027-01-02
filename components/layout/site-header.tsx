'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { AnnouncementBar } from '@/components/layout/announcement-bar'
import { HeaderSearch } from '@/components/layout/header-search'
import { Logo } from '@/components/layout/logo'
import { useCart } from '@/components/cart/cart-provider'
import { useWishlist } from '@/components/wishlist/wishlist-provider'
import { mainNav } from '@/data/navigation'
import type { SearchEntry } from '@/lib/api'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/products')
  return pathname.startsWith(href)
}

const iconBtn = 'relative inline-flex size-10 items-center justify-center rounded-md hover:bg-muted'

function Count({ value }: { value: number }) {
  if (!value) return null
  return (
    <span aria-hidden="true" className="absolute right-0 top-0 flex min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] leading-4.5 text-primary-foreground">
      {value}
    </span>
  )
}

export function SiteHeader({ searchIndex, announcement }: { searchIndex: SearchEntry[]; announcement: string }) {
  const pathname = usePathname()
  const { itemCount, hydrated, setDrawerOpen } = useCart()
  const { items: wishlist } = useWishlist()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <AnnouncementBar text={announcement} />
      <div className="container-page flex h-18 items-center justify-between gap-2 md:h-20">
        <button type="button" className={cn(iconBtn, 'lg:hidden')} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu className="size-5" aria-hidden="true" />
        </button>

        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {mainNav.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-block py-2 text-sm after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100',
                      active ? 'text-foreground after:scale-x-100' : 'text-foreground/75 after:scale-x-0',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden w-60 xl:block">
            <HeaderSearch id="desktop-search" index={searchIndex} />
          </div>
          <button type="button" className={cn(iconBtn, 'xl:hidden')} aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)}>
            <Search className="size-5" aria-hidden="true" />
          </button>
          <Link href="/wishlist" className={cn(iconBtn, 'hidden sm:inline-flex')} aria-label={`Wishlist, ${wishlist.length} items`}>
            <Heart className="size-5" aria-hidden="true" />
            <Count value={wishlist.length} />
          </Link>
          <button type="button" className={iconBtn} aria-label={`Open cart, ${hydrated ? itemCount : 0} items`} onClick={() => setDrawerOpen(true)}>
            <ShoppingBag className="size-5" aria-hidden="true" />
            <Count value={hydrated ? itemCount : 0} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="container-page pb-3 xl:hidden">
          <HeaderSearch id="compact-search" index={searchIndex} onDone={() => setSearchOpen(false)} />
        </div>
      )}

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" initialFocus={false} className="w-[85%] max-w-sm gap-0 overflow-y-auto bg-background p-6">
          <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <div className="mt-4">
            <HeaderSearch id="menu-search" index={searchIndex} onDone={() => setMenuOpen(false)} />
          </div>
          <nav aria-label="Mobile" className="mt-2 flex flex-col">
            {[...mainNav, { label: 'FAQ', href: '/faq' }, { label: 'Wishlist', href: '/wishlist' }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                className="border-b border-border py-3.5 font-display text-2xl last:border-b-0 aria-[current=page]:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
