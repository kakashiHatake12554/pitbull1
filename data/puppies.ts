import type { Puppy } from '@/lib/types'

/**
 * Demonstration puppy listings.
 * Replace with API responses once the backend is available (see lib/api.ts).
 */
export const puppies: Puppy[] = [
  {
    id: 'pup-001',
    slug: 'blue',
    name: 'Blue',
    breed: 'American Pit Bull Terrier',
    description:
      'Blue is a gentle, curious puppy with a soft slate coat and a small white patch on his chest. He loves exploring new rooms, settles quickly for naps and is happiest when someone is close by.',
    ageWeeks: 9,
    sex: 'Male',
    adoptionFee: 1800,
    availability: 'Available',
    coatColor: 'Blue with white chest',
    eyeColor: 'Blue-grey',
    personality: ['Gentle', 'Curious', 'Affectionate'],
    listedAt: '2026-12-20',
    images: [
      { src: '/images/puppies/blue-1.jpg', alt: 'Blue, a slate-grey American Pit Bull Terrier puppy, sitting and looking at the camera' },
      { src: '/images/puppies/blue-2.jpg', alt: 'Blue playing with a rope toy on a wooden floor' },
    ],
  },
  {
    id: 'pup-002',
    slug: 'koda',
    name: 'Koda',
    breed: 'American Pit Bull Terrier',
    description:
      'Koda is a confident red-nose puppy with warm amber eyes. He is playful and outgoing, enjoys time outdoors and would suit an active household ready to keep up with his energy.',
    ageWeeks: 11,
    sex: 'Male',
    adoptionFee: 1650,
    availability: 'Available',
    coatColor: 'Red nose, copper fawn',
    eyeColor: 'Amber',
    personality: ['Confident', 'Playful', 'Energetic'],
    listedAt: '2026-12-14',
    images: [
      { src: '/images/puppies/koda-1.jpg', alt: 'Koda, a red-nose copper fawn American Pit Bull Terrier puppy, sitting proudly' },
      { src: '/images/puppies/koda-2.jpg', alt: 'Koda walking across green grass in a backyard' },
    ],
  },
  {
    id: 'pup-003',
    slug: 'nala',
    name: 'Nala',
    breed: 'American Pit Bull Terrier',
    description:
      'Nala is a sweet, people-focused girl with a distinctive brown patch over one eye. She loves cuddles, follows her people from room to room and is quickly learning her name.',
    ageWeeks: 8,
    sex: 'Female',
    adoptionFee: 1900,
    availability: 'Available',
    coatColor: 'White with brown patches',
    personality: ['Sweet', 'Cuddly', 'Attentive'],
    listedAt: '2026-12-22',
    images: [
      { src: '/images/puppies/nala-1.jpg', alt: 'Nala, a white American Pit Bull Terrier puppy with a brown eye patch, tilting her head' },
      { src: '/images/puppies/nala-2.jpg', alt: 'Nala asleep on a soft grey knit blanket' },
    ],
  },
  {
    id: 'pup-004',
    slug: 'diesel',
    name: 'Diesel',
    breed: 'American Pit Bull Terrier',
    description:
      'Diesel is a sturdy brindle puppy with a calm, steady nature. He is happy to watch the world go by, enjoys gentle play and responds well to a consistent routine.',
    ageWeeks: 12,
    sex: 'Male',
    availability: 'Reserved',
    coatColor: 'Black brindle with white blaze',
    personality: ['Calm', 'Steady', 'Easy-going'],
    listedAt: '2026-12-05',
    images: [
      { src: '/images/puppies/diesel-1.jpg', alt: 'Diesel, a black brindle American Pit Bull Terrier puppy, lying down with paws forward' },
      { src: '/images/puppies/diesel-2.jpg', alt: 'Diesel sitting on a doormat on a front porch' },
    ],
  },
  {
    id: 'pup-005',
    slug: 'rosie',
    name: 'Rosie',
    breed: 'American Pit Bull Terrier',
    description:
      'Rosie is a soft-natured buckskin girl with a dark mask and a very expressive face. She is gentle with people, loves being held and enjoys short play sessions followed by long naps.',
    ageWeeks: 10,
    sex: 'Female',
    adoptionFee: 1750,
    availability: 'Available',
    coatColor: 'Buckskin with black mask',
    personality: ['Gentle', 'Loving', 'Relaxed'],
    listedAt: '2026-12-18',
    images: [
      { src: '/images/puppies/rosie-1.jpg', alt: 'Rosie, a buckskin American Pit Bull Terrier puppy with a black mask' },
      { src: '/images/puppies/rosie-2.jpg', alt: 'Rosie being held gently in a person’s arms' },
    ],
  },
  {
    id: 'pup-006',
    slug: 'atlas',
    name: 'Atlas',
    breed: 'American Pit Bull Terrier',
    description:
      'Atlas has a striking blue fawn coat and light eyes. He is an inquisitive puppy who loves sniffing out new scents on walks and is building confidence with every new experience.',
    ageWeeks: 14,
    sex: 'Male',
    adoptionFee: 1600,
    availability: 'Available',
    coatColor: 'Blue fawn',
    eyeColor: 'Light grey',
    personality: ['Inquisitive', 'Adventurous', 'Bright'],
    listedAt: '2026-11-28',
    images: [
      { src: '/images/puppies/atlas-1.jpg', alt: 'Atlas, a blue fawn American Pit Bull Terrier puppy, standing' },
      { src: '/images/puppies/atlas-2.jpg', alt: 'Atlas sniffing autumn leaves in a park' },
    ],
  },
  {
    id: 'pup-007',
    slug: 'luna',
    name: 'Luna',
    breed: 'American Pit Bull Terrier',
    description:
      'Luna is a bright, alert girl with a glossy black coat and white socks. She is quick to learn, loves her toys and is always ready to see what is happening next.',
    ageWeeks: 9,
    sex: 'Female',
    availability: 'Available',
    coatColor: 'Black with white paws and chest',
    personality: ['Alert', 'Smart', 'Playful'],
    listedAt: '2026-12-24',
    images: [
      { src: '/images/puppies/luna-1.jpg', alt: 'Luna, a black American Pit Bull Terrier puppy with white paws, ears perked' },
      { src: '/images/puppies/luna-2.jpg', alt: 'Luna sitting in a woven basket with a grey blanket' },
    ],
  },
  {
    id: 'pup-008',
    slug: 'tank',
    name: 'Tank',
    breed: 'American Pit Bull Terrier',
    description:
      'Tank is a broad-chested red brindle boy with a big, friendly grin. He already enjoys walking on a harness and would thrive with an owner who loves daily outings.',
    ageWeeks: 16,
    sex: 'Male',
    adoptionFee: 1500,
    availability: 'Adopted',
    coatColor: 'Red brindle',
    personality: ['Friendly', 'Outgoing', 'Sturdy'],
    listedAt: '2026-11-15',
    images: [
      { src: '/images/puppies/tank-1.jpg', alt: 'Tank, a red brindle American Pit Bull Terrier puppy, with a friendly open-mouth expression' },
      { src: '/images/puppies/tank-2.jpg', alt: 'Tank walking on a leash in a slate blue harness' },
    ],
  },
]
