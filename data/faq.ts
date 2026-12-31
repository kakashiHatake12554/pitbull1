import type { FaqGroup } from '@/lib/types'

export const faqGroups: FaqGroup[] = [
  {
    id: 'puppy-adoption',
    title: 'Puppy Adoption',
    items: [
      {
        question: 'Which puppies are currently available?',
        answer:
          'All current listings are shown on the Available Puppies page. Each listing shows whether a puppy is available, reserved or already adopted.',
      },
      {
        question: 'How does the adoption process work?',
        answer:
          'Start by sending an adoption enquiry for the puppy you are interested in. The team will review your enquiry and follow up with next steps. Specific process details will be provided by the business.',
      },
      {
        question: 'What information is shared about each puppy?',
        answer:
          'Each puppy page includes the information supplied for that listing, such as age, sex, coat color and personality notes. If you need more detail, mention it in your enquiry.',
      },
      {
        question: 'Does sending an enquiry reserve a puppy?',
        answer:
          'No. An enquiry is the first step in a conversation. Reservation terms, if any, will be confirmed directly by the business.',
      },
      {
        question: 'How should I prepare my home for a puppy?',
        answer:
          'Puppy-proof the spaces your puppy will use, set up a quiet place to sleep, and have a collar or harness, leash, bowls, a bed and a few durable toys ready before they arrive.',
      },
    ],
  },
  {
    id: 'shopping',
    title: 'Shopping',
    items: [
      {
        question: 'How do I place an order?',
        answer:
          'Add products to your cart, review your items and continue to checkout. Online payment is not yet enabled on this website.',
      },
      {
        question: 'How much does shipping cost?',
        answer:
          'Shipping rates and delivery times will be confirmed by the business. See the Shipping Policy page for updates.',
      },
      {
        question: 'Can I return a product?',
        answer:
          'Return eligibility and timeframes will be published in the Returns & Refunds policy once confirmed by the business.',
      },
      {
        question: 'How do I choose the right size?',
        answer:
          'Measure your dog’s neck or chest and compare with the sizing information provided for each product. If you are unsure, contact the team before ordering.',
      },
    ],
  },
  {
    id: 'general',
    title: 'General',
    items: [
      {
        question: 'Why focus only on American Pit Bull Terriers?',
        answer:
          'Focusing on one breed lets us share relevant care guidance and choose products suited to the breed’s strength, energy and short coat.',
      },
      {
        question: 'How can I get in touch?',
        answer: 'Use the form on the Contact page and include as much detail as you can so the team can help.',
      },
      {
        question: 'What does responsible ownership involve?',
        answer:
          'Daily exercise, consistent positive training, early socialisation, a balanced diet and regular veterinary care are the foundations of a happy, well-adjusted dog.',
      },
    ],
  },
]

export const homeFaq = [
  faqGroups[0].items[1],
  faqGroups[0].items[3],
  faqGroups[1].items[1],
  faqGroups[0].items[4],
]
