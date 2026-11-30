export function validName(value: string) {
  return /\p{L}/u.test(value) && /^[\p{L}\p{M}\s.'’\-]+$/u.test(value.trim())
}

export function validPhone(value: string) {
  const trimmed = value.trim()
  const digits = trimmed.replace(/\D/g, '')
  return /^\+?[\d().\s-]+$/.test(trimmed)
    && (!trimmed.startsWith('+') || digits.startsWith('7') && digits.length === 11)
    && (/^\d{10}$/.test(digits) || /^[78]\d{10}$/.test(digits))
}
