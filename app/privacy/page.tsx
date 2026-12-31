import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How customer information is handled."
      sections={[
        { heading: 'Information we collect', body: ['To be provided by the business.'] },
        { heading: 'How we use it', body: ['To be provided by the business.'] },
        { heading: 'Your choices', body: ['To be provided by the business.'] },
      ]}
    />
  )
}
