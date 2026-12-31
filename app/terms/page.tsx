import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/legal-page'

export const metadata: Metadata = { title: 'Terms & Conditions' }

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms for using this website."
      sections={[
        {
          heading: "Using this website",
          body: [
            "You may use this website to browse our puppies and products and to contact us. Please do not misuse it, interfere with how it works or submit false information.",
            "We try to keep descriptions, photos, prices and availability accurate, but they can change and mistakes can happen. If we find an error, we will correct it.",
            "The text, images and branding on this website may not be copied or reused without permission.",
          ],
        },
        {
          heading: "Puppy enquiries",
          body: [
            "Sending an enquiry or adoption application does not reserve a puppy or guarantee approval. We may ask further questions about your home and experience, and we may decline an application.",
            "A puppy is reserved only once we have confirmed it to you in writing. You are responsible for checking that you can legally keep this breed where you live, including local laws, lease terms and insurance.",
          ],
        },
        {
          heading: "Orders and payment",
          body: [
            "An order is accepted only when we confirm it. The total price, including any delivery charges and taxes, will be shown or confirmed to you before you pay.",
            "If we cannot supply something you ordered, we will tell you and refund any amount you paid for it.",
            "Nothing in these terms limits any rights you have under the law.",
          ],
        },
      ]}
    />
  )
}
