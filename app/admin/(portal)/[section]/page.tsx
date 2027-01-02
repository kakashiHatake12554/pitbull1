import { notFound } from 'next/navigation'
import { Section } from '@/components/admin/screens'
import { sections } from '@/components/admin/sections'

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!section || !sections.some((s) => s.slug === section)) notFound()
  return <Section key={section} slug={section} />
}
