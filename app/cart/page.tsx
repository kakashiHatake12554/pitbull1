import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/page-header'
import { CartPageView } from '@/components/cart/cart-page-view'

export const metadata: Metadata = {
  title: 'Your Cart',
  description: 'Review the accessories in your cart before checkout.',
  robots: { index: false, follow: true },
}

export default function CartPage() {
  return (
    <>
      <PageHeader title="Your cart" crumbs={[{ label: 'Shop', href: '/shop' }, { label: 'Cart' }]} />
      <div className="container-page py-12 md:py-16">
        <CartPageView />
      </div>
    </>
  )
}
