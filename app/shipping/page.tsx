import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Shipping Policy' }

export default function Page() {
  return (
    <LegalPage
      title="Shipping Policy"
      intro="How orders are delivered."
      sections={[
        { heading: 'Delivery areas', body: ['To be provided by the business.'] },
        { heading: 'Rates and timing', body: ['To be provided by the business.'] },
        { heading: 'Order tracking', body: ['To be provided by the business.'] },
      ]}
    />
  )
}
