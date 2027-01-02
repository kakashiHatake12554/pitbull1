import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/page-header'
import { CheckoutForm } from '@/components/checkout/checkout-form'

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Enter your details and shipping address to complete your order.',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        title="Checkout"
        description="Send your order request. No payment is taken online."
        crumbs={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]}
      />
      <div className="container-page py-12 md:py-16">
        <CheckoutForm />
      </div>
    </>
  )
}
