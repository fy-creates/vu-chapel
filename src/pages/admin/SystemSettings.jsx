import { useState } from 'react'
import { Building2, Clock3, RotateCcw, Save, ShieldCheck } from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

import {
  getSystemSettings,
  saveSystemSettings,
  resetSystemSettings,
} from '../../data/settingsData'

export default function SystemSettings() {
  const [settings, setSettings] = useState(getSystemSettings)
  const [notice, setNotice] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setSettings((current) => ({ ...current, [name]: value }))
    setNotice('')
  }

  function handleSave(event) {
    event.preventDefault()

    const saved = saveSystemSettings(settings)

    setNotice(
      saved
        ? 'Settings saved successfully in this browser.'
        : 'Settings could not be saved. Check your browser storage.',
    )
  }

  function handleReset() {
    const defaults = resetSystemSettings()
    setSettings(defaults)
    setNotice('Settings restored to their default values.')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Settings"
        description="Configure general information and default system preferences."
      />

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
              <Building2 size={21} />
            </div>
            <div>
              <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Institution information</h2>
              <p className="text-sm text-muted">
                General identity and academic information.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              id="systemName"
              name="systemName"
              label="System name"
              value={settings.systemName}
              onChange={updateField}
              required
            />
            <Input
              id="institutionName"
              name="institutionName"
              label="Institution name"
              value={settings.institutionName}
              onChange={updateField}
              required
            />
            <Input
              id="academicSession"
              name="academicSession"
              label="Academic session"
              placeholder="e.g. 2026/2027"
              value={settings.academicSession}
              onChange={updateField}
              required
            />
            <Input
              id="defaultVenue"
              name="defaultVenue"
              label="Default chapel venue"
              value={settings.defaultVenue}
              onChange={updateField}
              required
            />
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
              <Clock3 size={21} />
            </div>
            <div>
              <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Regional settings</h2>
              <p className="text-sm text-muted">
                Set the timezone used when displaying dates and times.
              </p>
            </div>
          </div>

          <div className="max-w-md space-y-1.5">
            <label
              htmlFor="timezone"
              className="block text-sm font-medium text-ink"
            >
              System timezone
            </label>
            <select
              id="timezone"
              name="timezone"
              value={settings.timezone}
              onChange={updateField}
              className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
            >
              <option value="Africa/Lagos">Africa/Lagos (WAT, UTC+1)</option>
              <option value="UTC">UTC</option>
              <option value="Europe/London">Europe/London</option>
            </select>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Security and access</h2>
              <p className="text-sm text-muted">
                Important access-control responsibilities.
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-muted">
            <div className="rounded-lg border border-line p-4">
              <p className="font-semibold text-ink">Account management</p>
              <p className="mt-1">
                Protocol Officer and Administrator accounts are managed from
                Workers & Access Management.
              </p>
            </div>
            <div className="rounded-lg border border-line p-4">
              <p className="font-semibold text-ink">Attendance permissions</p>
              <p className="mt-1">
                Only Administrators can correct attendance records. Protocol
                Officers can record attendance during an open service session.
                Students can view only their own attendance.
              </p>
            </div>
            <div className="rounded-lg border border-line p-4">
              <p className="font-semibold text-ink">Backend security</p>
              <p className="mt-1">
                Authentication, password hashing, session security and
                server-side role permissions must be enforced by the backend.
                These settings cannot be secured through frontend controls alone.
              </p>
            </div>
          </div>
        </Card>

        {notice && (
          <div className="rounded-lg border border-line bg-brand-50 p-3 text-sm text-brand-900">
            {notice}
          </div>
        )}

        <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row">
          <Button type="button" variant="outline" onClick={handleReset}>
            <RotateCcw size={16} />
            Restore defaults
          </Button>
          <Button type="submit">
            <Save size={16} />
            Save settings
          </Button>
        </div>
      </form>

      <p className="text-xs text-muted">
        These settings are demonstration preferences stored in this browser.
        They are not yet shared with other users or connected to the backend.
      </p>
    </div>
  )
}
