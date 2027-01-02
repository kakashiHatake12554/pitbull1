'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useActionState } from 'react'
import { createOwner, resetPassword, signIn, type AuthState } from '@/services/auth'
import { card, input, primary } from './ui'

const modes = {
  setup: { title: 'Create the owner account', button: 'Create account', action: createOwner },
  login: { title: 'Owner sign in', button: 'Sign in', action: signIn },
  reset: { title: 'Reset your password', button: 'Save new password', action: resetPassword },
}

export function RecoveryCode({ code }: { code: string }) {
  return (
    <div className="rounded-md border border-destructive/40 bg-muted p-3 text-sm">
      <p className="font-medium">Write down this recovery code now. It is shown only once.</p>
      <p className="my-2 select-all break-all font-mono text-base">{code}</p>
      <p className="text-muted-foreground">You need it if you forget your password.</p>
    </div>
  )
}

export function AuthForm({ mode, base }: { mode: keyof typeof modes; base: string }) {
  const { title, button, action } = modes[mode]
  const [state, submit, pending] = useActionState<AuthState, FormData>(action, {})
  const field = (name: string, label: string, type: string, autoComplete: string) => (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input name={name} type={type} required autoComplete={autoComplete} className={input} />
    </label>
  )

  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <div className={`${card} flex w-full max-w-sm flex-col gap-4 p-6`}>
        <Image src="/logo-shield.png" alt="" width={64} height={64} className="mx-auto" />
        <h1 className="text-center font-display text-2xl font-semibold">{title}</h1>
        {state.recoveryCode ? (
          <>
            <RecoveryCode code={state.recoveryCode} />
            <a href={base} className={primary}>I have saved it, continue</a>
          </>
        ) : (
          <form action={submit} className="flex flex-col gap-4">
            {field('email', 'Email', 'email', 'username')}
            {mode === 'reset' && field('code', 'Recovery code', 'text', 'off')}
            {field('password', mode === 'login' ? 'Password' : 'New password (12 characters or more)', 'password', mode === 'login' ? 'current-password' : 'new-password')}
            {mode !== 'login' && field('confirm', 'Repeat the password', 'password', 'new-password')}
            <button className={primary} disabled={pending}>{pending ? 'Please wait…' : button}</button>
            {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
          </form>
        )}
        {mode !== 'setup' && (
          <Link href={mode === 'login' ? `${base}/forgot-password` : `${base}/login`} className="text-center text-sm text-primary underline">
            {mode === 'login' ? 'Forgot your password?' : 'Back to sign in'}
          </Link>
        )}
      </div>
    </div>
  )
}
