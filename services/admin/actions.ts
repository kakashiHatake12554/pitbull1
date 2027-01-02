'use server'

import { revalidatePath } from 'next/cache'
import { endOtherSessions, hash, matches, newRecoveryCode, owner, record, signedIn } from '@/lib/admin/auth'
import { sections } from '@/components/admin/sections'
import { query } from '@/lib/db/core'
import { get, list, put, remove, setTrashed } from '@/lib/db/records'
import type { Row } from '@/lib/db/types'

export type Result = { error?: string; recoveryCode?: string }

class InputError extends Error {}
function check(ok: unknown, message: string) {
  if (!ok) throw new InputError(message)
}

/** Every change goes through here: signed-in owner only. */
async function run(work: () => Promise<Result | void>): Promise<Result> {
  if (!(await signedIn())) return { error: 'Your session has ended. Reload the page and sign in again.' }
  let result: Result | void
  try {
    result = await work()
  } catch (error) {
    if (!(error instanceof InputError)) console.error(error)
    return { error: error instanceof InputError ? error.message : 'Could not save. Please try again.' }
  }
  revalidatePath('/', 'layout')
  return result ?? {}
}

const text = (v: unknown) => String(v ?? '').trim()
const IMAGE = /^\/(images|media)\/[\w./-]+$/
const imageHolders = ['puppies', 'products', 'categories', 'journal']

const sectionOf = (collection: string) => {
  const section = sections.find((s) => s.slug === collection && s.records)
  check(section || collection === 'media' || collection === 'notifications', 'Unknown screen.')
  return section
}
const label = (collection: string, row: Row) => {
  const records = sectionOf(collection)?.records
  return `${records?.singular ?? collection} "${row[records?.title ?? 'name'] ?? row.text ?? ''}"`
}

const STOCK_LEAVES = ['Paid', 'Dispatched', 'Completed']

/** Stock goes down when an order is marked paid, and comes back if it is cancelled. */
async function moveStock(order: Row, next: string) {
  const taken = order.stockTaken === 'yes'
  const take = !taken && STOCK_LEAVES.includes(next)
  const giveBack = taken && next === 'Cancelled'
  if (!take && !giveBack) return order.stockTaken
  for (const line of JSON.parse(text(order.lines) || '[]') as { id: string; quantity: number }[]) {
    await query(
      `UPDATE records SET data = jsonb_set(data, '{stock}', to_jsonb(GREATEST(0, (data->>'stock')::int + $2)::text)) WHERE collection = 'products' AND id = $1`,
      [line.id, take ? -line.quantity : line.quantity],
    )
  }
  return take ? 'yes' : ''
}

export async function saveRecord(collection: string, input: Row): Promise<Result> {
  return run(async () => {
    const section = sectionOf(collection)
    const id = text(input.id)
    check(/^[\w.-]{1,120}$/.test(id), 'Invalid record.')
    const current = await get(collection, id)
    const config = section?.records
    check(current || config?.canAdd, 'That item no longer exists.')

    // Keep only the fields this screen edits; everything else stays as stored.
    const editable = config ? config.fields : collection === 'media' ? [{ key: 'alt', type: 'text' }] : [{ key: 'read', type: 'text' }]
    const row: Row = { ...current, id }
    for (const field of editable) {
      if (field.type === 'readonly' || input[field.key] === undefined) continue
      const value = text(input[field.key])
      check(value.length <= 20000, 'That text is too long.')
      if (field.type === 'number' && value) check(Number.isFinite(Number(value)) && Number(value) >= 0, 'Numbers must be 0 or more.')
      if (field.type === 'image' && value) check(IMAGE.test(value), 'Choose an image from the media library.')
      if (field.type === 'select') check(config!.fields.find((f) => f.key === field.key)!.options!.includes(value), 'Choose one of the listed options.')
      row[field.key] = value
    }
    for (const field of config?.fields ?? []) if ('required' in field && field.required) check(text(row[field.key]), `${field.label} is required.`)

    if (collection === 'products') {
      check(Number(row.price) > 0, 'The price must be more than 0.')
      check(!text(row.previousPrice) || Number(row.previousPrice) > Number(row.price), 'Previous price must be higher than the price, or left empty.')
      check(Number.isInteger(Number(row.stock || 0)), 'Stock must be a whole number.')
      check((await list('categories')).some((c) => c.slug === row.category), 'Choose a category.')
    }
    if (collection === 'reviews' && row.rating) check(Number(row.rating) >= 1 && Number(row.rating) <= 5, 'Rating must be 1 to 5.')
    if (collection === 'orders' && row.progress !== current?.progress) row.stockTaken = await moveStock(row, text(row.progress))

    if (['puppies', 'products', 'categories', 'journal'].includes(collection) && !row.slug) {
      const base = text(row.name ?? row.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      const used = (await list(collection)).some((r) => r.slug === base)
      row.slug = !base || used ? `${base}-${id.slice(0, 4)}` : base
      row.listedAt = new Date().toISOString().slice(0, 10)
    }

    await put(collection, row)
    if (collection !== 'notifications') await record(`${current ? 'Edited' : 'Added'} ${label(collection, row)}`)
  })
}

export async function trashRecord(collection: string, id: string, trashed: boolean): Promise<Result> {
  return run(async () => {
    const row = await get(collection, id)
    check(row, 'That item no longer exists.')
    if (collection === 'categories' && trashed) {
      check(!(await list('products')).some((p) => !p.trashed && p.category === row!.slug), 'Move or delete the products in this category first.')
    }
    sectionOf(collection)
    await setTrashed(collection, id, trashed)
    await record(`${trashed ? 'Moved to Trash' : 'Restored'}: ${label(collection, row!)}`)
  })
}

export async function deleteRecord(collection: string, id: string): Promise<Result> {
  return run(async () => {
    const row = await get(collection, id)
    check(row, 'That item no longer exists.')
    check(row!.trashed || collection === 'notifications', 'Move it to Trash first.')
    await remove(collection, id)
    if (collection === 'media' && text(row!.image).startsWith('/media/')) await query('DELETE FROM files WHERE id = $1', [text(row!.image).slice(7)])
    if (collection !== 'notifications') await record(`Permanently deleted ${label(collection, row!)}`)
  })
}

function imageType(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8) return 'image/jpeg'
  if (b.subarray(1, 4).toString() === 'PNG') return 'image/png'
  if (b.subarray(8, 12).toString() === 'WEBP') return 'image/webp'
}

/** Adds an image, or with `replace` swaps it everywhere the old one was used. */
export async function uploadImage(form: FormData): Promise<Result & { image?: string }> {
  let image = ''
  const result = await run(async () => {
    const file = form.get('file')
    check(file instanceof File && file.size > 0 && file.size <= 3_000_000, 'Choose an image smaller than 3 MB.')
    const bytes = Buffer.from(await (file as File).arrayBuffer())
    const mime = imageType(bytes)
    check(mime, 'Only JPG, PNG and WebP images are allowed.')
    const id = crypto.randomUUID()
    await query('INSERT INTO files (id, mime, bytes) VALUES ($1, $2, $3)', [id, mime, bytes])
    image = `/media/${id}`

    const name = (file as File).name.slice(0, 120)
    const replacing = text(form.get('replace'))
    const old = replacing ? await get('media', replacing) : undefined
    if (old) {
      for (const collection of imageHolders) {
        for (const row of await list(collection)) {
          const keys = ['image', 'image2', 'image3'].filter((k) => row[k] === old.image)
          if (keys.length) await put(collection, { ...row, ...Object.fromEntries(keys.map((k) => [k, image])) })
        }
      }
      await put('media', { ...old, image, name })
      if (text(old.image).startsWith('/media/')) await query('DELETE FROM files WHERE id = $1', [text(old.image).slice(7)])
    } else {
      await put('media', { id, image, name, alt: '' })
    }
    await record(`${old ? 'Replaced' : 'Uploaded'} image "${name}"`)
  })
  return { ...result, image }
}

const SETTINGS: Record<string, string[]> = {
  contact: ['email', 'phone', 'address', 'hours', 'area', 'instagram', 'facebook', 'youtube'],
  content: ['announcement', 'heroTitle', 'heroText', 'about'],
}

export async function saveSettings(kind: 'contact' | 'content', values: Record<string, string>, publish: boolean): Promise<Result> {
  return run(async () => {
    check(SETTINGS[kind], 'Unknown settings.')
    const row: Row = { id: kind }
    for (const key of SETTINGS[kind]) {
      row[key] = text(values[key]).slice(0, 5000)
      if (['instagram', 'facebook', 'youtube'].includes(key) && row[key]) check(String(row[key]).startsWith('https://'), 'Social links must start with https://')
    }
    if (publish) {
      await put('settings', row)
      await remove('settings', `${kind}-draft`)
      await record(kind === 'contact' ? 'Updated contact details' : 'Published website content')
    } else {
      await put('settings', { ...row, id: `${kind}-draft` })
      await record('Saved a content draft')
    }
  })
}

export async function changePassword(current: string, next: string): Promise<Result> {
  return run(async () => {
    const account = await owner()
    check(account && (await matches(current, account.password_hash)), 'The current password is wrong.')
    check(next.length >= 12 && next.length <= 200, 'Use a password of 12 characters or more.')
    const recoveryCode = newRecoveryCode()
    await query('UPDATE owner SET password_hash = $1, recovery_hash = $2 WHERE id = 1', [await hash(next), await hash(recoveryCode)])
    await endOtherSessions()
    await record('Changed password')
    return { recoveryCode }
  })
}

export async function signOutOthers(): Promise<Result> {
  return run(async () => {
    await endOtherSessions()
    await record('Signed out all other devices')
  })
}
