import Image from 'next/image'
import Link from 'next/link'
import { getArticles } from '@/lib/api'

export async function ArticleCards() {
  const articles = await getArticles()
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
      {articles.map((a) => (
        <li key={a.slug}>
          <Link href={`/journal/${a.slug}`} className="group flex flex-col gap-3">
            <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-muted">
              <Image src={a.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <p className="eyebrow">{a.tag}</p>
            <h3 className="text-2xl group-hover:underline group-hover:underline-offset-4">{a.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
