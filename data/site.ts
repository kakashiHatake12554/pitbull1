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
} as const
