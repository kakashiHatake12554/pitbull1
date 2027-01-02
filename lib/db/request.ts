import 'server-only'
import { headers } from 'next/headers'

/** Where a request came from. Location headers are added by Vercel and Cloudflare. */
export async function visitor() {
  const h = await headers()
  const ua = h.get('user-agent') ?? ''
  const browser = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Unknown browser'
  const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'unknown system'
  let city = h.get('x-vercel-ip-city') ?? h.get('cf-ipcity') ?? ''
  try {
    city = decodeURIComponent(city)
  } catch {}
  return {
    ip: h.get('cf-connecting-ip') ?? h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown',
    city: city || 'Unknown city',
    country: h.get('x-vercel-ip-country') ?? h.get('cf-ipcountry') ?? 'Unknown country',
    device: `${/Mobi|Android|iPhone/.test(ua) ? 'Phone' : 'Computer'}, ${browser} on ${os}`,
  }
}
