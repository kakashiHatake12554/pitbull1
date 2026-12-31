import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How customer information is handled."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you fill in a form on this website, the details you enter may include your name, email address, phone number, delivery address and your message or application answers.",
            "Your cart and wishlist are saved in your own browser. We also use Vercel Analytics to measure how the website is used.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your details to answer enquiries, review adoption applications, handle orders and meet our legal obligations.",
            "We do not sell your personal information. We share it only with service providers who help us run the website and fulfil orders, or where the law requires it.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You can ask us to see, correct or delete the personal information we hold about you by getting in touch through our Contact page. Some records may need to be kept where the law requires it.",
            "You can remove your saved cart and wishlist at any time by clearing your browser data.",
          ],
        },
      ]}
    />
  )
}
