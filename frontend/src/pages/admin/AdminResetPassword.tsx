import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react'

import { completePasswordReset } from '../../services/account.service'

export default function AdminResetPassword() {
  const [token] = useState(() =>
    new URLSearchParams(
      window.location.hash.slice(1)
    ).get('token') || ''
  )

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const lock = useRef(false)
  const validToken = /^[a-f0-9]{64}$/.test(token)

  useEffect(() => {
    window.history.replaceState(
      window.history.state,
      '',
      window.location.pathname
    )
  }, [])

  async function submit() {
    if (lock.current || !validToken) return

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
      await completePasswordReset(token, password)

      setPassword('')
      setConfirm('')
      setSuccess(true)
    } catch (error) {
      setError(
        axios.isAxiosError(error) &&
        error.response &&
        error.response.status < 500
          ? error.response.data?.message || 'Reset failed.'
          : 'Unable to reset password. Please try again.'
      )
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory p-5">

      <section className="w-full max-w-lg rounded-3xl border border-primary/10 bg-white p-8 shadow-xl">

        <ShieldCheck size={38} className="text-primary" />

        <p className="mt-4 text-xs tracking-widest text-primary">
          <span className="inline-flex max-w-full items-center justify-center rounded-xl bg-ivory px-3 py-2">
  <img
    src="/logo/care32-logo.png"
    alt="Care 32 Dental Clinic"
    className="h-12 w-auto max-w-full object-contain"
    decoding="async"
  />
</span>
        </p>

        <h1 className="mt-4 font-heading text-3xl text-primary">
          Reset Password
        </h1>

        {success ? (
          <div className="mt-6 space-y-5">

            <CheckCircle2 size={38} className="text-emerald-600" />

            <p className="text-sm text-ink/70">
              Password reset successfully. Previous sessions are no longer valid.
            </p>

            <Link
              to="/admin/login"
              className="block rounded-xl bg-primary p-4 text-center text-sm font-semibold text-white"
            >
              Sign In
            </Link>

          </div>
        ) : !validToken ? (
          <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            A valid password reset link is required. Contact your Super Admin.
          </p>
        ) : (
          <form
            className="mt-6 space-y-5"
            onSubmit={event => {
              event.preventDefault()
              void submit()
            }}
          >

            <p className="text-sm text-ink/60">
              Create a new password with at least 12 characters.
            </p>

            <label className="block">
              <span className="text-sm font-semibold text-primary">
                New Password
              </span>
              <input
                type="password"
                required
                disabled={busy}
                autoComplete="new-password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/20 p-4"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-primary">
                Confirm Password
              </span>
              <input
                type="password"
                required
                disabled={busy}
                autoComplete="new-password"
                value={confirm}
                onChange={event => setConfirm(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/20 p-4"
              />
            </label>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              disabled={busy}
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary p-4 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Lock size={17} />
              {busy ? 'Updating...' : 'Reset Password'}
            </button>

          </form>
        )}

        <Link
          to="/admin/login"
          className="mt-6 block text-center text-sm text-primary"
        >
          Back to Sign In
        </Link>

      </section>

    </main>
  )
}
