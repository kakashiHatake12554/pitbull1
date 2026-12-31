import type { NavLink } from '@/lib/types'

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Puppies', href: '/puppies' },
  { label: 'Shop', href: '/shop' },
  { label: 'Adoption', href: '/adopt' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const adoptionNav: NavLink[] = [
  { label: 'Available Puppies', href: '/puppies' },
  { label: 'Adoption Enquiry', href: '/adopt' },
  { label: 'Adoption FAQ', href: '/faq#puppy-adoption' },
  { label: 'Responsible Ownership', href: '/adopt#responsible-ownership' },
]

export const supportNav: NavLink[] = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Shipping Policy', href: '/shipping' },
  { label: 'Returns & Refunds', href: '/returns' },
  { label: 'Your Cart', href: '/cart' },
]

export const legalNav: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Shipping Policy', href: '/shipping' },
  { label: 'Returns & Refunds', href: '/returns' },
]
