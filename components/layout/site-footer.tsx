import Link from 'next/link'
import { NewsletterForm } from '@/components/forms/newsletter-form'
import { Logo } from '@/components/layout/logo'
import { adoptionNav, legalNav, supportNav } from '@/data/navigation'
import { contactDetails, shopCategories } from '@/lib/db/site'
import { siteConfig } from '@/data/site'
import type { NavLink } from '@/lib/types'

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-foreground">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={`${title}-${l.href}`}>
            <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export async function SiteFooter() {
  const contact = await contactDetails()
  const social = [['Instagram', contact.instagram], ['Facebook', contact.facebook], ['YouTube', contact.youtube]].filter(([, href]) => href)
  const shopLinks: NavLink[] = (await shopCategories()).slice(0, 5).map((c) => ({ label: c.shortName, href: `/shop/${c.slug}` }))
  shopLinks.push({ label: 'All products', href: '/shop' })
  const aboutLinks: NavLink[] = [
    { label: 'About us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Journal', href: '/journal' },
    { label: 'Wishlist', href: '/wishlist' },
  ]

  return (
    <footer className="border-t border-border bg-secondary">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            American Pit Bull Terrier puppies, and the things they need as they grow.
          </p>
          <NewsletterForm id="footer-newsletter" />
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media">
            {social.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          <FooterColumn title="Puppies" links={adoptionNav} />
          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="About" links={aboutLinks} />
          <FooterColumn title="Help" links={supportNav} />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
