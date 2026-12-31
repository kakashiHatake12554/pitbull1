import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Shipping Policy' }

export default function Page() {
  return (
    <LegalPage
      title="Shipping Policy"
      intro="How orders are delivered."
      sections={[
        {
          heading: "Delivery areas",
          body: [
            "Delivery availability depends on your address and the items ordered. We will confirm whether we can deliver to you before you pay.",
          ],
        },
        {
          heading: "Rates and timing",
          body: [
            "Any delivery charge and estimated delivery time will be confirmed before you pay. Estimates are not guaranteed, and we will let you know about significant delays.",
            "Puppy collection or transport is arranged separately with each approved adopter.",
          ],
        },
        {
          heading: "Order tracking",
          body: [
            "For an update on your order, contact us through our Contact page with your name and order details. If a tracking number is available, we will share it with you.",
          ],
        },
      ]}
    />
  )
}
