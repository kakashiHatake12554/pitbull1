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
        description="This checkout is a frontend demonstration. No payment is taken and no order is placed."
        crumbs={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]}
      />
      <div className="container-page py-12 md:py-16">
        <CheckoutForm />
      </div>
    </>
  )
}
