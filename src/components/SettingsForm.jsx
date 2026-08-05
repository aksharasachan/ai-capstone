import { useState } from 'react'
import './SettingsForm.css'

const DEFAULT_SETTINGS = {
  displayName: '',
  email: '',
  theme: 'system',
  language: 'en',
  emailNotifications: true,
  productUpdates: false,
}

function SettingsForm() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [savedMessage, setSavedMessage] = useState('')

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setSettings((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSavedMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSavedMessage('Settings saved successfully.')
  }

  function handleReset() {
    setSettings(DEFAULT_SETTINGS)
    setSavedMessage('Settings reset to defaults.')
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <header className="settings-form__header">
        <h1>Settings</h1>
        <p>Manage your profile and app preferences.</p>
      </header>

      <fieldset className="settings-form__section">
        <legend>Profile</legend>

        <label className="settings-form__field">
          <span>Display name</span>
          <input
            type="text"
            name="displayName"
            value={settings.displayName}
            onChange={handleChange}
            placeholder="Akshara Sachan"
            autoComplete="name"
          />
        </label>

        <label className="settings-form__field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Preferences</legend>

        <label className="settings-form__field">
          <span>Theme</span>
          <select name="theme" value={settings.theme} onChange={handleChange}>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label className="settings-form__field">
          <span>Language</span>
          <select
            name="language"
            value={settings.language}
            onChange={handleChange}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="hi">Hindi</option>
          </select>
        </label>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Notifications</legend>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="emailNotifications"
            checked={settings.emailNotifications}
            onChange={handleChange}
          />
          <span>Email me about account activity</span>
        </label>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="productUpdates"
            checked={settings.productUpdates}
            onChange={handleChange}
          />
          <span>Send product updates and tips</span>
        </label>
      </fieldset>

      <div className="settings-form__actions">
        <button type="submit" className="settings-form__button settings-form__button--primary">
          Save changes
        </button>
        <button
          type="button"
          className="settings-form__button settings-form__button--secondary"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>

      {savedMessage && (
        <p className="settings-form__status" role="status" aria-live="polite">
          {savedMessage}
        </p>
      )}
    </form>
  )
}

export default SettingsForm
