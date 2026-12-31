'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { FormField, fieldAria, inputClass, selectClass, textareaClass } from '@/components/forms/form-field'
import { LoadingButton } from '@/components/forms/loading-button'
import { StatusMessage } from '@/components/forms/status-message'
import { Button } from '@/components/ui/button'
import {
  US_STATES,
  hasErrors,
  required,
  simulateSubmission,
  validateEmail,
  validateMessage,
  validatePhone,
  type FieldErrors,
} from '@/lib/validation'

type Field = 'fullName' | 'email' | 'phone' | 'state' | 'puppy' | 'living' | 'experience' | 'message'
type Values = Record<Field, string>

interface PuppyOption {
  slug: string
  name: string
  availability: string
}

const livingOptions = ['House with fenced yard', 'House without fenced yard', 'Apartment or condo', 'Other']
const experienceOptions = [
  'First-time dog owner',
  'Have owned dogs before',
  'Have owned American Pit Bull Terriers or similar breeds',
]

function validate(v: Values): FieldErrors<Field> {
  return {
    fullName: required(v.fullName, 'Full name', 100),
    email: validateEmail(v.email),
    phone: validatePhone(v.phone),
    state: v.state ? undefined : 'Please select your state.',
    puppy: v.puppy ? undefined : 'Please choose a puppy, or select “Not sure yet”.',
    message: validateMessage(v.message, 20),
  }
}

export function AdoptionForm({ puppies, defaultPuppy }: { puppies: PuppyOption[]; defaultPuppy?: string }) {
  const initial: Values = {
    fullName: '',
    email: '',
    phone: '',
    state: '',
    puppy: defaultPuppy ?? '',
    living: '',
    experience: '',
    message: '',
  }
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = validate(values)
    setErrors(result)
    if (hasErrors(result)) {
      const first = Object.keys(result).find((k) => result[k as Field]) as Field
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setStatus('submitting')
    try {
      await simulateSubmission()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    const puppyName = puppies.find((p) => p.slug === values.puppy)?.name
    return (
      <div className="flex flex-col gap-6">
        <StatusMessage variant="success" title="Enquiry ready to send">
          <p>
            Thank you, {values.fullName.split(' ')[0]}. Your enquiry{puppyName ? ` about ${puppyName}` : ''} passed
            validation. This website is a frontend demonstration, so your enquiry has not been sent to the business yet.
          </p>
        </StatusMessage>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            size="xl"
            variant="outline"
            onClick={() => {
              setValues(initial)
              setStatus('idle')
            }}
          >
            Start a new enquiry
          </Button>
          <Link href="/puppies" className="inline-flex h-12 items-center justify-center px-2 text-sm font-semibold text-primary underline underline-offset-4">
            Back to available puppies
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-6" aria-describedby="adopt-required-note">
      <p id="adopt-required-note" className="text-sm text-muted-foreground">
        Fields marked <span className="text-destructive">*</span> are required.
      </p>

      {status === 'error' && (
        <StatusMessage variant="error" title="Something went wrong">
          <p>Your enquiry could not be processed. Please try again.</p>
        </StatusMessage>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="fullName" label="Full name" required error={errors.fullName} className="sm:col-span-2">
          <input {...fieldAria('fullName', errors.fullName)} type="text" autoComplete="name" value={values.fullName} onChange={set('fullName')} className={inputClass} />
        </FormField>
        <FormField id="email" label="Email address" required error={errors.email}>
          <input {...fieldAria('email', errors.email)} type="email" autoComplete="email" value={values.email} onChange={set('email')} className={inputClass} />
        </FormField>
        <FormField id="phone" label="Phone number" required error={errors.phone}>
          <input {...fieldAria('phone', errors.phone)} type="tel" autoComplete="tel" placeholder="(555) 555-5555" value={values.phone} onChange={set('phone')} className={inputClass} />
        </FormField>
        <FormField id="state" label="State" required error={errors.state}>
          <select {...fieldAria('state', errors.state)} autoComplete="address-level1" value={values.state} onChange={set('state')} className={selectClass}>
            <option value="">Select your state</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="puppy" label="Puppy of interest" required error={errors.puppy}>
          <select {...fieldAria('puppy', errors.puppy)} value={values.puppy} onChange={set('puppy')} className={selectClass}>
            <option value="">Select a puppy</option>
            {puppies.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
                {p.availability !== 'Available' ? ` (${p.availability})` : ''}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
        </FormField>
        <FormField id="living" label="Living situation" error={errors.living}>
          <select {...fieldAria('living', errors.living)} value={values.living} onChange={set('living')} className={selectClass}>
            <option value="">Select an option</option>
            {livingOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </FormField>
        <FormField id="experience" label="Dog ownership experience" error={errors.experience}>
          <select {...fieldAria('experience', errors.experience)} value={values.experience} onChange={set('experience')} className={selectClass}>
            <option value="">Select an option</option>
            {experienceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </FormField>
        <FormField
          id="message"
          label="Message"
          required
          error={errors.message}
          hint="Tell us about your household, daily routine and why this puppy is a good fit."
          className="sm:col-span-2"
        >
          <textarea {...fieldAria('message', errors.message, true)} rows={6} maxLength={2000} value={values.message} onChange={set('message')} className={textareaClass} />
        </FormField>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground sm:max-w-sm">
          This is a frontend demonstration. Submitting will not send your details anywhere.
        </p>
        <LoadingButton loading={status === 'submitting'} loadingText="Submitting…">
          Submit enquiry
        </LoadingButton>
      </div>
    </form>
  )
}
