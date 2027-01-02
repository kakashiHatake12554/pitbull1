'use server'

import { redirect } from 'next/navigation'
import { endSession, hash, matches, newRecoveryCode, owner, record, startSession, tooMany } from '@/lib/admin/auth'
import { adminSlug } from '@/lib/admin/config'
import { hasDatabase, query } from '@/lib/db/core'
import { visitor } from '@/lib/db/request'

export type AuthState = { error?: string; recoveryCode?: string }

const field = (f: FormData, name: string) => String(f.get(name) ?? '')
const ready = () => Boolean(adminSlug()) && hasDatabase()
const OFF = { error: 'The database is not connected. Check DATABASE_URL.' }

function passwordProblem(f: FormData) {
  const password = field(f, 'password')
  if (password.length < 12 || password.length > 200) return 'Use a password of 12 characters or more.'
  if (password !== field(f, 'confirm')) return 'The passwords do not match.'
}

/** Only works while no owner account exists. */
export async function createOwner(_: AuthState, f: FormData): Promise<AuthState> {
  if (!ready()) return OFF
  const email = field(f, 'email').trim().toLowerCase()
  const problem = passwordProblem(f)
  if (!email.includes('@') || problem) return { error: problem ?? 'Enter a valid email.' }
  const recoveryCode = newRecoveryCode()
  const made = await query('INSERT INTO owner (id, email, password_hash, recovery_hash) VALUES (1, $1, $2, $3) ON CONFLICT (id) DO NOTHING', [email, await hash(field(f, 'password')), await hash(recoveryCode)])
  if (!made.rowCount) return { error: 'An owner account already exists. Sign in instead.' }
  await record('Created the owner account')
  await startSession()
  return { recoveryCode }
}

export async function signIn(_: AuthState, f: FormData): Promise<AuthState> {
  if (!ready()) return OFF
  const { ip, device, country } = await visitor()
  if ((await tooMany(`login:${ip}`, 5)) || (await tooMany('login:all', 30))) return { error: 'Too many attempts. Wait 15 minutes and try again.' }
  const account = await owner()
  const ok = account && field(f, 'email').trim().toLowerCase() === account.email && (await matches(field(f, 'password'), account.password_hash))
  if (!ok) {
    await record('Failed sign-in', 'Failed sign-in')
    return { error: 'Wrong email or password.' }
  }
  const before = (await query("SELECT device, country FROM activity WHERE action IN ('Signed in', 'Created the owner account')")).rows
  const flag = !before.length ? null : !before.some((b) => b.country === country) ? 'New country' : !before.some((b) => b.device === device) ? 'New device' : null
  await startSession()
  await record('Signed in', flag)
  await query('DELETE FROM throttle WHERE key = $1', [`login:${ip}`])
  redirect(`/${adminSlug()}`)
}

/** No email service is needed: the owner keeps a recovery code. */
export async function resetPassword(_: AuthState, f: FormData): Promise<AuthState> {
  if (!ready()) return OFF
  const { ip } = await visitor()
  if ((await tooMany(`reset:${ip}`, 5)) || (await tooMany('reset:all', 20))) return { error: 'Too many attempts. Wait 15 minutes and try again.' }
  const problem = passwordProblem(f)
  if (problem) return { error: problem }
  const account = await owner()
  const ok = account && field(f, 'email').trim().toLowerCase() === account.email && (await matches(field(f, 'code').trim(), account.recovery_hash))
  if (!ok) {
    await record('Failed password reset', 'Failed password reset')
    return { error: 'The email or recovery code is wrong.' }
  }
  const recoveryCode = newRecoveryCode()
  await query('UPDATE owner SET password_hash = $1, recovery_hash = $2 WHERE id = 1', [await hash(field(f, 'password')), await hash(recoveryCode)])
  await query('DELETE FROM sessions')
  await record('Reset the password with the recovery code')
  await startSession()
  return { recoveryCode }
}

export async function signOut() {
  await record('Signed out')
  await endSession()
  redirect(`/${adminSlug()}/login`)
}
