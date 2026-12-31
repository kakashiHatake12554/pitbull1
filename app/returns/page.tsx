import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Returns & Refunds' }

export default function Page() {
  return (
    <LegalPage
      title="Returns & Refunds"
      intro="How returns and refunds work."
      sections={[
        {
          heading: "Return window",
          body: [
            "If you would like to return a product, contact us as soon as possible through our Contact page with your order details. We will confirm whether it can be returned and how to send it.",
            "These terms cover products only. Arrangements for puppies are agreed in writing before adoption.",
          ],
        },
        {
          heading: "Condition of items",
          body: [
            "Returned items should be unused, complete and in their original packaging where possible. For hygiene and safety, opened food, treats and similar items may not be returnable.",
            "If an item arrives damaged, faulty or incorrect, please tell us and include a photo.",
          ],
        },
        {
          heading: "Refunds",
          body: [
            "Once we have received and checked an approved return, we will refund you using your original payment method. The time it takes to appear depends on your bank or card provider.",
            "This policy does not limit any rights you have under the law.",
          ],
        },
      ]}
    />
  )
}
