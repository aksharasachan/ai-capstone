import { useId, useMemo, useState } from 'react'
import {
  DEFAULT_SETTINGS,
  isSettingsFormValid,
  validateSettings,
} from '../utils/settingsValidation'
import './SettingsForm.css'

function SettingsForm() {
  const formId = useId()
  const [values, setValues] = useState(DEFAULT_SETTINGS)
  const [touched, setTouched] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const errors = useMemo(() => validateSettings(values), [values])
  const isValid = isSettingsFormValid(values)

  const fieldIds = {
    fullName: `${formId}-full-name`,
    email: `${formId}-email`,
    theme: `${formId}-theme`,
    enableNotifications: `${formId}-enable-notifications`,
  }

  const errorIds = {
    fullName: `${formId}-full-name-error`,
    email: `${formId}-email-error`,
  }

  function shouldShowError(field) {
    return Boolean(errors[field] && (touched[field] || submitAttempted))
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSuccessMessage('')
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitAttempted(true)
    setTouched({ fullName: true, email: true })

    if (!isValid) {
      return
    }

    setSuccessMessage('Your settings were saved successfully.')
  }

  return (
    <form
      className="settings-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${formId}-title`}
    >
      <header className="settings-form__header">
        <h1 id={`${formId}-title`}>Settings</h1>
        <p>Update your profile and preferences.</p>
      </header>

      <div className="settings-form__fields">
        <div className="settings-form__field">
          <label htmlFor={fieldIds.fullName}>Full Name</label>
          <input
            id={fieldIds.fullName}
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            aria-required="true"
            aria-invalid={shouldShowError('fullName')}
            aria-describedby={
              shouldShowError('fullName') ? errorIds.fullName : undefined
            }
            className={
              shouldShowError('fullName') ? 'settings-form__input--error' : ''
            }
          />
          {shouldShowError('fullName') && (
            <p
              id={errorIds.fullName}
              className="settings-form__error"
              role="alert"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor={fieldIds.email}>Email Address</label>
          <input
            id={fieldIds.email}
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            inputMode="email"
            aria-required="true"
            aria-invalid={shouldShowError('email')}
            aria-describedby={
              shouldShowError('email') ? errorIds.email : undefined
            }
            className={
              shouldShowError('email') ? 'settings-form__input--error' : ''
            }
          />
          {shouldShowError('email') && (
            <p id={errorIds.email} className="settings-form__error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor={fieldIds.theme}>Theme</label>
          <select
            id={fieldIds.theme}
            name="theme"
            value={values.theme}
            onChange={handleChange}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="settings-form__field settings-form__field--checkbox">
          <input
            id={fieldIds.enableNotifications}
            name="enableNotifications"
            type="checkbox"
            checked={values.enableNotifications}
            onChange={handleChange}
          />
          <label htmlFor={fieldIds.enableNotifications}>
            Enable Notifications
          </label>
        </div>
      </div>

      <div className="settings-form__actions">
        <button
          type="submit"
          className="settings-form__button"
          disabled={!isValid}
          aria-disabled={!isValid}
        >
          Save
        </button>
      </div>

      {successMessage && (
        <p className="settings-form__success" role="status" aria-live="polite">
          {successMessage}
        </p>
      )}
    </form>
  )
}

export default SettingsForm
