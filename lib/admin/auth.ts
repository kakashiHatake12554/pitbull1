import 'server-only'
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { promisify } from 'node:util'
import { hasDatabase, query } from '@/lib/db/core'
import { visitor } from '@/lib/db/request'
import { notify } from '@/lib/db/records'
import { adminSlug } from './config'

const derive = promisify(scrypt) as (password: string, salt: Buffer, length: number) => Promise<Buffer>
const COOKIE = 'apbt_admin'
const sha = (v: string) => createHash('sha256').update(v).digest('hex')

export async function hash(secret: string) {
  const salt = randomBytes(16)
  return `${salt.toString('hex')}:${(await derive(secret, salt, 64)).toString('hex')}`
}

export async function matches(secret: string, stored: string) {
  const [salt, key] = stored.split(':')
  return timingSafeEqual(await derive(secret, Buffer.from(salt, 'hex'), 64), Buffer.from(key, 'hex'))
}

export const newRecoveryCode = () => randomBytes(15).toString('base64url')

export async function owner(): Promise<{ email: string; password_hash: string; recovery_hash: string } | undefined> {
  return (await query('SELECT email, password_hash, recovery_hash FROM owner WHERE id = 1')).rows[0]
}

export async function record(action: string, flag: string | null = null) {
  const v = await visitor()
  await query('INSERT INTO activity (action, ip, city, country, device, flag) VALUES ($1, $2, $3, $4, $5, $6)', [action, v.ip, v.city, v.country, v.device, flag])
  if (flag) await notify(`${flag}: ${action} from ${v.city}, ${v.country}`)
}

export async function startSession() {
  const token = randomBytes(32).toString('base64url')
  await query("INSERT INTO sessions (token_hash, expires_at) VALUES ($1, now() + interval '7 days')", [sha(token)])
  ;(await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 7 * 24 * 60 * 60 })
}

async function currentToken() {
  return (await cookies()).get(COOKIE)?.value
}

export async function signedIn() {
  if (!adminSlug() || !hasDatabase()) return false
  const token = await currentToken()
  if (!token) return false
  return Boolean((await query('SELECT 1 FROM sessions WHERE token_hash = $1 AND expires_at > now()', [sha(token)])).rowCount)
}

export async function endSession() {
  const token = await currentToken()
  if (token) await query('DELETE FROM sessions WHERE token_hash = $1', [sha(token)])
  ;(await cookies()).delete(COOKIE)
}

export async function endOtherSessions() {
  await query('DELETE FROM sessions WHERE token_hash <> $1', [sha((await currentToken()) ?? '')])
}

/** True once a key has been used `limit` times in 15 minutes. Counts this attempt. */
export async function tooMany(key: string, limit: number) {
  await query("DELETE FROM throttle WHERE at < now() - interval '1 day'")
  await query('INSERT INTO throttle (key) VALUES ($1)', [key])
  const { rows } = await query("SELECT count(*)::int AS n FROM throttle WHERE key = $1 AND at > now() - interval '15 minutes'", [key])
  return rows[0].n > limit
}
