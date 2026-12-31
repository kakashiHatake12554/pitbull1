import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Returns & Refunds' }

export default function Page() {
  return (
    <LegalPage
      title="Returns & Refunds"
      intro="How returns and refunds work."
      sections={[
        { heading: 'Return window', body: ['To be provided by the business.'] },
        { heading: 'Condition of items', body: ['To be provided by the business.'] },
        { heading: 'Refunds', body: ['To be provided by the business.'] },
      ]}
    />
  )
}
