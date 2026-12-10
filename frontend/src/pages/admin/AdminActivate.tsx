import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  LoaderCircle,
  CheckCircle,
  Eye,
  EyeOff,
} from 'lucide-react'

import {
  verifyInvitation,
  activateAccount,
  getInvitationError,
} from '../../services/invitation.service'

import type {
  VerifiedInvitation,
} from '../../services/invitation.service'

const fieldClass =
  'mt-2 w-full rounded-xl border border-primary/15 bg-ivory px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30'

export default function AdminActivate() {
  const [token] = useState(() =>
    new URLSearchParams(window.location.hash.slice(1)).get('token') || ''
  )

  const [invitation, setInvitation] =
    useState<VerifiedInvitation | null>(null)

  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [visible, setVisible] = useState(false)

  const lock = useRef(false)

  useEffect(() => {
    let active = true

    async function verify() {
      try {
        if (!/^[a-f0-9]{64}$/.test(token)) {
          if (active) {
            setError('Open the private activation link provided by your clinic administrator.')
          }
          return
        }

        const data = await verifyInvitation(token)

        if (active) setInvitation(data)
      } catch (error) {
        if (active) setError(getInvitationError(error))
      } finally {
        if (active) setLoading(false)
      }
    }

    void verify()

    return () => {
      active = false
    }
  }, [token])

  async function handleActivate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (lock.current || !invitation) return

    setError('')

    if (password.length < 12) {
      setError('Use at least 12 characters.')
      return
    }

    if (new TextEncoder().encode(password).length > 72) {
      setError('Password exceeds the supported length.')
      return
    }

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    lock.current = true
    setBusy(true)

    try {
      await activateAccount(token, password)

      setPassword('')
      setConfirm('')
      setSuccess(true)

      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname
      )
    } catch (error) {
      setError(getInvitationError(error))
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory p-6">

      <div className="w-full max-w-lg">

        <div className="mb-8 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <ShieldCheck size={36} className="text-mint" />
          </div>

          <h1 className="mt-4 font-heading text-3xl text-primary">
            <span className="inline-flex max-w-full items-center justify-center rounded-xl bg-ivory px-3 py-2">
  <img
    src="/logo/care32-logo.png"
    alt="Care 32 Dental Clinic"
    className="h-12 w-auto max-w-full object-contain"
    decoding="async"
  />
</span>
          </h1>

          <p className="mt-2 text-xs tracking-widest text-primary/60">
            SECURE ACCOUNT ACTIVATION
          </p>

        </div>

        <section className="rounded-[2rem] border border-primary/10 bg-white p-7 shadow-xl sm:p-10">

          {loading ? (

            <div className="flex flex-col items-center gap-4 py-8">
              <LoaderCircle size={40} className="animate-spin text-primary" />
              <p className="text-sm text-ink/60">
                Verifying your invitation...
              </p>
            </div>

          ) : success ? (

            <div className="text-center">

              <CheckCircle size={60} className="mx-auto text-primary" />

              <h2 className="mt-5 font-heading text-3xl text-primary">
                Account Activated
              </h2>

              <p className="mt-4 text-sm leading-6 text-ink/60">
                Your Care32 account is ready. Sign in using your assigned
                login identity and the password you just created.
              </p>

              <Link
                to="/admin/login"
                replace
                className="mt-7 block rounded-xl bg-primary px-6 py-4 font-semibold text-white"
              >
                Continue to Sign In
              </Link>

            </div>

          ) : (

            <>

              <h2 className="font-heading text-3xl text-primary">
                {invitation ? 'Welcome to Care32.' : 'Activate Account'}
              </h2>

              {error && (
                <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              )}

              {invitation && (

                <>

                  <div className="mt-6 rounded-2xl bg-ivory p-5">

                    <p className="font-semibold text-primary">
                      {invitation.name}
                    </p>

                    <p className="mt-2 break-all text-sm text-ink/70">
                      {invitation.email}
                    </p>

                    <p className="mt-2 text-xs capitalize text-primary/70">
                      Assigned role: {invitation.role}
                    </p>

                  </div>

                  <form onSubmit={handleActivate} className="mt-6 space-y-5">

                    <label className="block text-sm font-semibold text-primary">
                      Create password

                      <input
                        type={visible ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        minLength={12}
                        maxLength={72}
                        disabled={busy}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 12 characters"
                        className={fieldClass}
                      />
                    </label>

                    <label className="block text-sm font-semibold text-primary">
                      Confirm password

                      <input
                        type={visible ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        maxLength={72}
                        disabled={busy}
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        placeholder="Re-enter your password"
                        className={fieldClass}
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => setVisible(!visible)}
                      className="flex items-center gap-2 text-xs font-semibold text-primary"
                    >
                      {visible ? <EyeOff size={16} /> : <Eye size={16} />}
                      {visible ? 'Hide passwords' : 'Show passwords'}
                    </button>

                    <button
                      type="submit"
                      disabled={busy}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-semibold text-white disabled:opacity-50"
                    >
                      {busy && <LoaderCircle size={18} className="animate-spin" />}
                      {busy ? 'Activating...' : 'Activate My Account'}
                    </button>

                  </form>

                </>

              )}

              <Link
                to="/admin/login"
                className="mt-7 block text-center text-sm font-semibold text-primary"
              >
                Back to Sign In
              </Link>

            </>

          )}

        </section>

        <p className="mt-6 text-center text-xs text-ink/50">
          Care32 Dental Clinic | Authorized Staff Only
        </p>

      </div>

    </main>
  )
}
