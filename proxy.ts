import { NextResponse, type NextRequest } from 'next/server'
import { adminSlug } from '@/lib/admin/config'

/** Serves the admin at the secret address and hides the plain /admin one. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const slug = adminSlug()
  const url = req.nextUrl.clone()

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    url.pathname = '/_not-found'
    return NextResponse.rewrite(url, { status: 404 })
  }
  if (slug && (pathname === `/${slug}` || pathname.startsWith(`/${slug}/`))) {
    url.pathname = `/admin${pathname.slice(slug.length + 1)}`
    const res = NextResponse.rewrite(url)
    res.headers.set('X-Robots-Tag', 'noindex, nofollow')
    res.headers.set('Referrer-Policy', 'no-referrer')
    res.headers.set('Cache-Control', 'no-store')
    return res
  }
  return NextResponse.next()
}

export const config = { matcher: ['/((?!_next/|images/|.*\\..*).*)'] }
