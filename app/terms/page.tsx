import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Terms & Conditions' }

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms for using this website."
      sections={[
        { heading: 'Using this website', body: ['To be provided by the business.'] },
        { heading: 'Puppy enquiries', body: ['To be provided by the business.'] },
        { heading: 'Orders and payment', body: ['To be provided by the business.'] },
      ]}
    />
  )
}
