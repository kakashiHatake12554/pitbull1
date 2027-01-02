'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { Lock } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { CartSummary } from '@/components/cart/cart-summary'
import { EmptyCart } from '@/components/cart/empty-cart'
import { FormField, fieldAria, inputClass, selectClass } from '@/components/forms/form-field'
import { LoadingButton } from '@/components/forms/loading-button'
import { StatusMessage } from '@/components/forms/status-message'
import { buttonVariants } from '@/components/ui/button'
import { formatUSD } from '@/lib/format'
import { cn } from '@/lib/utils'
import { placeOrder } from '@/services/public'
import {
  US_STATES,
  hasErrors,
  required,
  validateEmail,
  validatePhone,
  validateZip,
  type FieldErrors,
} from '@/lib/validation'
import type { CartItem } from '@/lib/types'

type Field = 'firstName' | 'lastName' | 'email' | 'phone' | 'street' | 'unit' | 'city' | 'state' | 'zip'
type Values = Record<Field, string>

const empty: Values = { firstName: '', lastName: '', email: '', phone: '', street: '', unit: '', city: '', state: '', zip: '' }

function validate(v: Values): FieldErrors<Field> {
  return {
    firstName: required(v.firstName, 'First name', 60),
    lastName: required(v.lastName, 'Last name', 60),
    email: validateEmail(v.email),
    phone: validatePhone(v.phone),
    street: required(v.street, 'Street address', 120),
    unit: v.unit.length > 40 ? 'Apartment or unit must be 40 characters or fewer.' : undefined,
    city: required(v.city, 'City', 80),
    state: v.state ? undefined : 'Please select your state.',
    zip: validateZip(v.zip),
  }
}

interface Confirmation {
  reference: string
  items: CartItem[]
  subtotal: number
  email: string
}

export function CheckoutForm() {
  const { items, subtotal, hydrated, clearCart } = useCart()
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [failure, setFailure] = useState('')

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = validate(values)
    setErrors(result)
    if (hasErrors(result)) {
      const first = (Object.keys(result) as Field[]).find((k) => result[k])
      if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setSubmitting(true)
    setFailure('')
    const sent = await placeOrder(values, items.map(({ productId, quantity, selectedOptions }) => ({ productId, quantity, selectedOptions }))).catch(() => null)
    if (!sent?.ok) {
      setFailure(sent?.error ?? 'Your order could not be sent. Please try again.')
      setSubmitting(false)
      return
    }
    setConfirmation({ reference: sent.reference!, items, subtotal: sent.subtotal!, email: values.email.trim() })
    clearCart()
    setSubmitting(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (confirmation) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <StatusMessage variant="success" title="Order received">
          <p>
            Reference <span className="font-semibold text-foreground">{confirmation.reference}</span>. No payment has been
            taken. We will contact you at {confirmation.email} to confirm the total and arrange payment.
          </p>
        </StatusMessage>
        <div className="rounded-lg bg-card p-6 ring-1 ring-border">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Order summary</h2>
          <OrderLines items={confirmation.items} />
          <div className="mt-4 border-t border-border pt-4">
            <CartSummary subtotal={confirmation.subtotal} />
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className={cn(buttonVariants({ size: 'xl' }))}>
            Continue shopping
          </Link>
          <Link href="/puppies" className={cn(buttonVariants({ size: 'xl', variant: 'outline' }))}>
            Meet the puppies
          </Link>
        </div>
      </div>
    )
  }

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-lg bg-muted" aria-busy="true" aria-label="Loading checkout" />
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card">
        <EmptyCart />
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-10 lg:grid-cols-12">
      {failure && (
        <div className="lg:col-span-12">
          <StatusMessage variant="error" title="Order not sent">
            <p>{failure}</p>
          </StatusMessage>
        </div>
      )}
      <div className="flex flex-col gap-10 lg:col-span-7">
        <fieldset className="flex flex-col gap-6">
          <legend className="mb-6 font-display text-xl font-semibold text-primary">Customer details</legend>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField id="firstName" label="First name" required error={errors.firstName}>
              <input {...fieldAria('firstName', errors.firstName)} autoComplete="given-name" value={values.firstName} onChange={set('firstName')} className={inputClass} />
            </FormField>
            <FormField id="lastName" label="Last name" required error={errors.lastName}>
              <input {...fieldAria('lastName', errors.lastName)} autoComplete="family-name" value={values.lastName} onChange={set('lastName')} className={inputClass} />
            </FormField>
            <FormField id="email" label="Email" required error={errors.email}>
              <input {...fieldAria('email', errors.email)} type="email" autoComplete="email" value={values.email} onChange={set('email')} className={inputClass} />
            </FormField>
            <FormField id="phone" label="Phone" required error={errors.phone}>
              <input {...fieldAria('phone', errors.phone)} type="tel" autoComplete="tel" placeholder="(555) 555-5555" value={values.phone} onChange={set('phone')} className={inputClass} />
            </FormField>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-6">
          <legend className="mb-6 font-display text-xl font-semibold text-primary">Shipping address</legend>
          <div className="grid gap-6 sm:grid-cols-6">
            <FormField id="street" label="Street address" required error={errors.street} className="sm:col-span-6">
              <input {...fieldAria('street', errors.street)} autoComplete="address-line1" value={values.street} onChange={set('street')} className={inputClass} />
            </FormField>
            <FormField id="unit" label="Apartment or unit" error={errors.unit} className="sm:col-span-6">
              <input {...fieldAria('unit', errors.unit)} autoComplete="address-line2" value={values.unit} onChange={set('unit')} className={inputClass} />
            </FormField>
            <FormField id="city" label="City" required error={errors.city} className="sm:col-span-2">
              <input {...fieldAria('city', errors.city)} autoComplete="address-level2" value={values.city} onChange={set('city')} className={inputClass} />
            </FormField>
            <FormField id="state" label="State" required error={errors.state} className="sm:col-span-2">
              <select {...fieldAria('state', errors.state)} autoComplete="address-level1" value={values.state} onChange={set('state')} className={selectClass}>
                <option value="">Select</option>
                {US_STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </FormField>
            <FormField id="zip" label="ZIP code" required error={errors.zip} className="sm:col-span-2">
              <input {...fieldAria('zip', errors.zip)} inputMode="numeric" autoComplete="postal-code" value={values.zip} onChange={set('zip')} className={inputClass} />
            </FormField>
          </div>
        </fieldset>

        <section aria-labelledby="payment-title" className="flex flex-col gap-3 rounded-lg border border-dashed border-input bg-card p-6">
          <h2 id="payment-title" className="flex items-center gap-2 font-display text-xl font-semibold text-foreground">
            <Lock className="size-4" aria-hidden="true" />
            Payment
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            No payment is taken online and no card details are collected. We will contact you to arrange payment.
          </p>
        </section>
      </div>

      <aside aria-labelledby="checkout-summary" className="lg:col-span-5">
        <div className="flex flex-col gap-6 rounded-lg bg-card p-6 ring-1 ring-border lg:sticky lg:top-28">
          <h2 id="checkout-summary" className="text-lg font-semibold text-foreground">
            Order summary
          </h2>
          <OrderLines items={items} />
          <div className="border-t border-border pt-4">
            <CartSummary subtotal={subtotal} />
          </div>
          <LoadingButton loading={submitting} loadingText="Sending order…" className="sm:w-full">
            Send order request
          </LoadingButton>
          <Link href="/cart" className="text-center text-sm font-medium text-primary underline-offset-4 hover:underline">
            Edit cart
          </Link>
        </div>
      </aside>
    </form>
  )
}

function OrderLines({ items }: { items: CartItem[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => {
        const opts = Object.values(item.selectedOptions).join(' · ')
        return (
          <li key={item.key} className="flex items-center gap-4">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
              <Image src={item.image.src} alt="" fill sizes="64px" className="object-cover" />
              <span className="absolute right-0.5 top-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-bold leading-5 text-primary-foreground">
                {item.quantity}
                <span className="sr-only"> ×</span>
              </span>
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">{item.name}</span>
              <span className="text-xs text-muted-foreground">
                {opts ? `${opts} · ` : ''}Qty {item.quantity}
              </span>
            </span>
            <span className="text-sm font-semibold tabular-nums">{formatUSD(item.unitPrice * item.quantity)}</span>
          </li>
        )
      })}
    </ul>
  )
}
