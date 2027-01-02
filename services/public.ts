'use server'

import { tooMany } from '@/lib/admin/auth'
import { hasDatabase } from '@/lib/db/core'
import { get, list, notify, put } from '@/lib/db/records'
import { visitor } from '@/lib/db/request'
import { shopProducts, shopPuppies } from '@/lib/db/site'
import { US_STATES, required, validateEmail, validateMessage, validatePhone, validateZip } from '@/lib/validation'

export type Sent = { ok: boolean; error?: string; reference?: string; subtotal?: number }

const text = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max)
const today = () => new Date().toISOString().slice(0, 10)
const id = () => crypto.randomUUID()
const fail = (error: string): Sent => ({ ok: false, error })

/** Shared guard: database present and not being flooded. */
async function accept(kind: string, work: () => Promise<Sent>): Promise<Sent> {
  if (!hasDatabase()) return fail('Online forms are not available yet. Please try again later.')
  try {
    const { ip } = await visitor()
    if ((await tooMany(`${kind}:${ip}`, 5)) || (await tooMany(`${kind}:all`, 100))) return fail('Too many submissions. Please wait a few minutes and try again.')
    return await work()
  } catch (error) {
    console.error(error)
    return fail('Something went wrong. Please try again.')
  }
}

export async function sendContact(v: Record<string, string>) {
  return accept('contact', async () => {
    const error = required(text(v.name, 101), 'Name', 100) ?? validateEmail(text(v.email, 255)) ?? validatePhone(text(v.phone), false) ?? validateMessage(text(v.message, 2001))
    if (error) return fail(error)
    await put('messages', { id: id(), name: text(v.name), email: text(v.email, 254), phone: text(v.phone), subject: text(v.subject), message: text(v.message, 2000), date: today(), progress: 'New' })
    await notify(`New contact message from ${text(v.name)}`)
    return { ok: true }
  })
}

export async function sendEnquiry(v: Record<string, string>) {
  return accept('enquiry', async () => {
    const error = required(text(v.fullName, 101), 'Full name', 100) ?? validateEmail(text(v.email, 255)) ?? validatePhone(text(v.phone)) ?? validateMessage(text(v.message, 2001), 20)
    if (error) return fail(error)
    const puppy = (await shopPuppies()).find((p) => p.slug === v.puppy)
    await put('enquiries', { id: id(), name: text(v.fullName), email: text(v.email, 254), phone: text(v.phone), state: text(v.state), puppy: puppy?.name ?? 'Not sure yet', living: text(v.living), experience: text(v.experience), message: text(v.message, 2000), date: today(), progress: 'New' })
    await notify(`New puppy enquiry from ${text(v.fullName)}`)
    return { ok: true }
  })
}

export async function subscribe(email: string) {
  return accept('subscribe', async () => {
    const address = text(email, 254).toLowerCase()
    const error = validateEmail(address)
    if (error) return fail(error)
    if (!(await list('subscribers')).some((s) => s.email === address)) {
      await put('subscribers', { id: id(), email: address, date: today() })
    }
    return { ok: true }
  })
}

export async function sendReview(v: { productId: string; rating: string; name: string; text: string }) {
  return accept('review', async () => {
    const product = (await shopProducts()).find((p) => p.id === v.productId)
    const rating = Number(v.rating)
    if (!product || !(rating >= 1 && rating <= 5) || !text(v.name) || !text(v.text)) return fail('Please complete every field.')
    await put('reviews', { id: id(), product: product.id, productName: product.name, rating: String(rating), name: text(v.name, 80), text: text(v.text, 1000), progress: 'Waiting' })
    await notify(`New review waiting: ${product.name}`)
    return { ok: true }
  })
}

type Line = { productId: string; quantity: number; selectedOptions: Record<string, string> }

/** Prices and stock come from the database, never from the browser. No payment is taken. */
export async function placeOrder(v: Record<string, string>, items: Line[]) {
  return accept('order', async () => {
    const error =
      required(text(v.firstName, 61), 'First name', 60) ?? required(text(v.lastName, 61), 'Last name', 60) ?? validateEmail(text(v.email, 255)) ??
      validatePhone(text(v.phone)) ?? required(text(v.street, 121), 'Street address', 120) ?? required(text(v.city, 81), 'City', 80) ??
      (US_STATES.includes(v.state as (typeof US_STATES)[number]) ? undefined : 'Please select your state.') ?? validateZip(text(v.zip))
    if (error) return fail(error)
    if (!Array.isArray(items) || !items.length || items.length > 50) return fail('Your cart is empty.')

    const products = await shopProducts()
    const lines: { id: string; quantity: number; label: string; price: number }[] = []
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId)
      const quantity = Math.floor(Number(item.quantity))
      if (!product) return fail('An item in your cart is no longer available. Please remove it and try again.')
      if (!(quantity >= 1 && quantity <= 99)) return fail('Check the quantities in your cart.')
      const stock = Number((await get('products', product.id))?.stock ?? 0)
      const wanted = items.filter((i) => i.productId === product.id).reduce((t, i) => t + Number(i.quantity), 0)
      if (wanted > stock) return fail(stock ? `Only ${stock} of ${product.name} left.` : `${product.name} is out of stock.`)
      const options = Object.values(item.selectedOptions ?? {}).map((o) => text(o, 40)).join(', ')
      lines.push({ id: product.id, quantity, price: product.price, label: `${quantity} x ${product.name}${options ? ` (${options})` : ''} at $${product.price.toFixed(2)}` })
    }

    const subtotal = Math.round(lines.reduce((t, l) => t + l.price * l.quantity, 0) * 100) / 100
    const name = `${text(v.firstName)} ${text(v.lastName)}`
    const email = text(v.email, 254).toLowerCase()
    const address = [v.street, v.unit, v.city, `${v.state} ${v.zip}`].map((p) => text(p)).filter(Boolean).join(', ')
    const orderId = id()
    const reference = `APBT-${orderId.slice(0, 8).toUpperCase()}`
    await put('orders', { id: orderId, number: reference, customer: name, email, phone: text(v.phone), address, items: lines.map((l) => l.label).join('\n'), lines: JSON.stringify(lines.map(({ id, quantity }) => ({ id, quantity }))), total: subtotal.toFixed(2), date: today(), progress: 'Awaiting payment' })
    if (!(await list('customers')).some((c) => c.email === email)) {
      await put('customers', { id: id(), name, email, phone: text(v.phone), address })
    }
    await notify(`New order ${reference} from ${name}`)
    return { ok: true, reference, subtotal }
  })
}
