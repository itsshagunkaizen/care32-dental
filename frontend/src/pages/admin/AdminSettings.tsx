import { useRef, useState } from 'react'
import axios from 'axios'
import { ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react'

import DashboardLayout from '../../components/admin/DashboardLayout'
import { useAuth } from '../../hooks/useAuth'
import { changePassword } from '../../services/account.service'

export default function AdminSettings() {
  const { admin } = useAuth()

  const [current, setCurrent] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const lock = useRef(false)

  async function submit() {
    if (lock.current) return

    setError('')

    if (
      password.length < 12 ||
      new TextEncoder().encode(password).length > 72
    ) {
      setError('Use at least 12 characters and at most 72 UTF-8 bytes.')
      return
    }

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    lock.current = true
    setBusy(true)

    try {
      await changePassword(current, password)

      setCurrent('')
      setPassword('')
      setConfirm('')

      window.location.replace('/admin/login')
    } catch (error) {
      setError(
        axios.isAxiosError(error) &&
        error.response &&
        error.response.status < 500
          ? error.response.data?.message || 'Password change failed.'
          : 'Unable to update password. Please try again.'
      )
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return (
    <DashboardLayout>

      <h1 className="font-heading text-4xl text-primary">
        Account Settings
      </h1>

      <p className="mt-3 text-sm text-ink/60">
        Manage your profile and account security.
      </p>

      <section className="mt-8 rounded-3xl border border-primary/10 bg-white p-7">

        <ShieldCheck size={30} className="text-primary" />

        <h2 className="mt-4 font-heading text-2xl text-primary">
          Your Profile
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-3">

          {[
            ['Full Name', admin?.name],
            ['Login Identity', admin?.email],
            ['Role', admin?.role === 'admin' ? 'Super Admin' : admin?.role],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-ivory p-4">
              <p className="text-xs text-ink/50">{label}</p>
              <p className="mt-2 break-all text-sm font-semibold capitalize text-primary">
                {value}
              </p>
            </div>
          ))}

        </div>

      </section>

      <section className="mt-6 max-w-2xl rounded-3xl border border-primary/10 bg-white p-7">

        <Lock size={27} className="text-primary" />

        <h2 className="mt-4 font-heading text-2xl text-primary">
          Change Password
        </h2>

        <p className="mt-3 text-sm text-ink/60">
          Changing your password signs you out of all existing sessions.
        </p>

        <form
          className="mt-6 space-y-5"
          onSubmit={event => {
            event.preventDefault()
            void submit()
          }}
        >

          {[
            {
              label: 'Current Password',
              value: current,
              setter: setCurrent,
              autoComplete: 'current-password',
            },
            {
              label: 'New Password',
              value: password,
              setter: setPassword,
              autoComplete: 'new-password',
            },
            {
              label: 'Confirm New Password',
              value: confirm,
              setter: setConfirm,
              autoComplete: 'new-password',
            },
          ].map(field => (
            <label key={field.label} className="block">

              <span className="text-sm font-semibold text-primary">
                {field.label}
              </span>

              <input
                required
                disabled={busy}
                type={visible ? 'text' : 'password'}
                autoComplete={field.autoComplete}
                value={field.value}
                onChange={event => field.setter(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/20 p-4 text-sm outline-none focus:border-primary"
              />

            </label>
          ))}

          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="flex items-center gap-2 text-xs text-primary"
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
            {visible ? 'Hide passwords' : 'Show passwords'}
          </button>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            disabled={busy}
            type="submit"
            className="rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? 'Updating...' : 'Update Password'}
          </button>

        </form>

      </section>

    </DashboardLayout>
  )
}
