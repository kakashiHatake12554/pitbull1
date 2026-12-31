export type FieldErrors<T extends string> = Partial<Record<T, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ZIP_RE = /^\d{5}(-\d{4})?$/

export function required(value: string, label: string, max = 200) {
  const v = value.trim()
  if (!v) return `${label} is required.`
  if (v.length > max) return `${label} must be ${max} characters or fewer.`
  return undefined
}

export function validateEmail(value: string) {
  const v = value.trim()
  if (!v) return 'Email address is required.'
  if (v.length > 254 || !EMAIL_RE.test(v)) return 'Enter a valid email address, like name@example.com.'
  return undefined
}

export function validatePhone(value: string, isRequired = true) {
  const digits = value.replace(/\D/g, '')
  if (!digits) return isRequired ? 'Phone number is required.' : undefined
  const normalized = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits
  if (normalized.length !== 10) return 'Enter a 10-digit US phone number.'
  return undefined
}

export function validateZip(value: string) {
  const v = value.trim()
  if (!v) return 'ZIP code is required.'
  if (!ZIP_RE.test(v)) return 'Enter a valid ZIP code, like 30301 or 30301-1234.'
  return undefined
}

export function validateMessage(value: string, min = 10, max = 2000) {
  const v = value.trim()
  if (!v) return 'Message is required.'
  if (v.length < min) return `Please write at least ${min} characters.`
  if (v.length > max) return `Message must be ${max} characters or fewer.`
  return undefined
}

export function hasErrors(errors: Record<string, string | undefined>) {
  return Object.values(errors).some(Boolean)
}

/** Simulates network latency for frontend-only demonstration submissions. */
export function simulateSubmission(ms = 1100) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas',
  'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island',
  'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
] as const
