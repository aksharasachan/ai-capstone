const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const DEFAULT_SETTINGS = {
  fullName: '',
  email: '',
  theme: 'light',
  enableNotifications: false,
}

export function validateFullName(value) {
  if (!value.trim()) {
    return 'Full name is required.'
  }
  return ''
}

export function validateEmail(value) {
  const trimmed = value.trim()
  if (!trimmed) {
    return 'Email address is required.'
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email address.'
  }
  return ''
}

export function validateSettings(values) {
  return {
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
  }
}

export function isSettingsFormValid(values) {
  const errors = validateSettings(values)
  return !errors.fullName && !errors.email
}
