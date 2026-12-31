import type { Metadata } from 'next'
import { ArticleCards } from '@/components/journal/article-cards'
import { PageHeader } from '@/components/layout/page-header'

export const metadata: Metadata = { title: 'Journal', description: 'Care guides for American Pit Bull Terrier owners.' }

export default function JournalPage() {
  return (
    <>
      <PageHeader eyebrow="The journal" title="Care guides and stories" crumbs={[{ label: 'Journal' }]} />
      <div className="container-page py-12 md:py-16">
        <ArticleCards />
      </div>
    </>
  )
}
