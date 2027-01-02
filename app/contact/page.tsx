import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '@/components/layout/page-header'
import { ContactForm } from '@/components/contact/contact-form'
import { contactDetails } from '@/lib/db/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with American Pitbull Terrier about puppy adoption, shop orders or general questions.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage() {
  const contact = await contactDetails()
  const details = [
    { icon: Mail, label: 'Email', value: contact.email },
    { icon: Phone, label: 'Phone', value: contact.phone },
    { icon: MapPin, label: 'Address', value: contact.address },
    { icon: Clock, label: 'Hours', value: contact.hours },
    { icon: MapPin, label: 'Service area', value: contact.area },
  ].filter((d) => d.value)
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We’d love to hear from you"
        description="Questions about a puppy, a product or an order? Send a message and include as much detail as you can."
        crumbs={[{ label: 'Contact' }]}
      />
      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-12">
        <div className="rounded-lg bg-card p-6 ring-1 ring-border md:p-10 lg:col-span-8">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Send a message</h2>
          <ContactForm />
        </div>
        <aside className="flex flex-col gap-8 lg:col-span-4">
          {details.length > 0 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold text-foreground">Contact details</h2>
              <ul className="flex flex-col gap-4">
                {details.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
                      <span className="whitespace-pre-line break-words text-sm">{value}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-col gap-3 rounded-lg bg-secondary p-6">
            <h2 className="font-semibold text-foreground">Interested in a puppy?</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Use the adoption enquiry form so we have all the details we need.
            </p>
            <Link href="/adopt" className="text-sm font-semibold text-primary underline underline-offset-4">
              Start an adoption enquiry
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-foreground">Looking for a quick answer?</h2>
            <Link href="/faq" className="text-sm font-semibold text-primary underline underline-offset-4">
              Read the FAQ
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}
