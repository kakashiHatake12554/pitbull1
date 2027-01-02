'use client'

import { useRef, useState } from 'react'
import { FormField, fieldAria, inputClass, selectClass, textareaClass } from '@/components/forms/form-field'
import { LoadingButton } from '@/components/forms/loading-button'
import { StatusMessage } from '@/components/forms/status-message'
import { Button } from '@/components/ui/button'
import { sendContact } from '@/services/public'
import { hasErrors, required, validateEmail, validateMessage, validatePhone, type FieldErrors } from '@/lib/validation'

type Field = 'name' | 'email' | 'phone' | 'subject' | 'message'
type Values = Record<Field, string>
const empty: Values = { name: '', email: '', phone: '', subject: '', message: '' }

const subjects = ['Puppy adoption', 'Shop order or product question', 'Shipping or returns', 'General enquiry']

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<FieldErrors<Field>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const [failure, setFailure] = useState('')

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result: FieldErrors<Field> = {
      name: required(values.name, 'Name', 100),
      email: validateEmail(values.email),
      phone: validatePhone(values.phone, false),
      subject: values.subject ? undefined : 'Please choose a subject.',
      message: validateMessage(values.message),
    }
    setErrors(result)
    if (hasErrors(result)) {
      const first = (Object.keys(result) as Field[]).find((k) => result[k])
      if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setStatus('submitting')
    setFailure('')
    const sent = await sendContact(values).catch(() => ({ ok: false, error: 'Could not send. Try again.' }))
    if (!sent.ok) setFailure(sent.error ?? '')
    setStatus(sent.ok ? 'success' : 'idle')
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col gap-6">
        <StatusMessage variant="success" title="Message sent">
          <p>
            Thanks, {values.name.split(' ')[0]}. We have received your message and will get back to you.
          </p>
        </StatusMessage>
        <Button
          type="button"
          variant="outline"
          size="xl"
          className="self-start"
          onClick={() => {
            setValues(empty)
            setStatus('idle')
          }}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {failure && (
        <StatusMessage variant="error" title="Not sent">
          <p>{failure}</p>
        </StatusMessage>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="name" label="Name" required error={errors.name}>
          <input {...fieldAria('name', errors.name)} autoComplete="name" value={values.name} onChange={set('name')} className={inputClass} />
        </FormField>
        <FormField id="email" label="Email" required error={errors.email}>
          <input {...fieldAria('email', errors.email)} type="email" autoComplete="email" value={values.email} onChange={set('email')} className={inputClass} />
        </FormField>
        <FormField id="phone" label="Phone" error={errors.phone}>
          <input {...fieldAria('phone', errors.phone)} type="tel" autoComplete="tel" placeholder="(555) 555-5555" value={values.phone} onChange={set('phone')} className={inputClass} />
        </FormField>
        <FormField id="subject" label="Subject" required error={errors.subject}>
          <select {...fieldAria('subject', errors.subject)} value={values.subject} onChange={set('subject')} className={selectClass}>
            <option value="">Choose a subject</option>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </FormField>
        <FormField id="message" label="Message" required error={errors.message} className="sm:col-span-2">
          <textarea {...fieldAria('message', errors.message)} rows={6} maxLength={2000} value={values.message} onChange={set('message')} className={textareaClass} />
        </FormField>
      </div>
      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground sm:max-w-sm">
          We use your details only to reply to you.
        </p>
        <LoadingButton loading={status === 'submitting'} loadingText="Sending…">
          Send message
        </LoadingButton>
      </div>
    </form>
  )
}
