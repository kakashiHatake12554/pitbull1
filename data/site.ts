export const siteConfig = {
  name: 'American Pitbull Terrier',
  shortName: 'APBT',
  description:
    'American Pit Bull Terrier puppies looking for homes, plus collars, harnesses, beds and everyday accessories for the dogs they grow into.',
  /** Edit freely. Keep it short and factual. */
  announcement: {
    text: 'New puppies are added as they become available.',
    link: { label: 'See who’s here', href: '/puppies' },
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com',
  ogImage: '/images/hero.jpg',
  /**
   * Business contact details are intentionally left as placeholders.
   * Replace these with real values provided by the business.
   */
  contact: {
    email: '[Business email to be provided]',
    phone: '[Business phone to be provided]',
    hours: '[Business hours to be provided]',
    location: '[Service area to be provided]',
  },
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
} as const
