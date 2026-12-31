import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/page-header'
import { PuppyBrowser } from '@/components/puppies/puppy-browser'
import { getPuppies } from '@/lib/api'

export const metadata: Metadata = {
  title: 'Available American Pit Bull Terrier Puppies',
  description:
    'Browse individual American Pit Bull Terrier puppies looking for loving homes. Filter by availability, age, sex and adoption fee, then send an adoption enquiry.',
  alternates: { canonical: '/puppies' },
  openGraph: { title: 'Available American Pit Bull Terrier Puppies', url: '/puppies', images: ['/images/puppies-banner.jpg'] },
}

export default async function PuppiesPage() {
  const puppies = await getPuppies()

  return (
    <>
      <PageHeader
        eyebrow="Adoption"
        title="Our puppies"
        description="Each listing is an individual American Pit Bull Terrier puppy. Read their profiles, then send an enquiry for the one that suits your home."
        crumbs={[{ label: 'Available Puppies' }]}
      />
      <div className="container-page py-12 md:py-16">
        <PuppyBrowser puppies={puppies} />
      </div>
    </>
  )
}
