import Link from 'next/link'
import { siteConfig } from '@/data/site'

export function AnnouncementBar({ text }: { text: string }) {
  const { link } = siteConfig.announcement
  return (
    <div className="bg-primary text-primary-foreground">
      <p className="container-page py-2.5 text-center text-xs tracking-[0.06em]">
        {text}{' '}
        <Link href={link.href} className="underline decoration-primary-foreground/50 underline-offset-4 hover:decoration-primary-foreground">
          {link.label}
        </Link>
      </p>
    </div>
  )
}
