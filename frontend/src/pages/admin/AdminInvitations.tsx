import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ShieldCheck,
  UserPlus,
  Copy,
  Check,
  RefreshCw,
  Link2,
  LoaderCircle,
} from 'lucide-react'

import {
  createInvitation,
  listInvitations,
  revokeInvitation,
  getInvitationError,
} from '../../services/invitation.service'

import type {
  Invitation,
  InvitationInput,
  CreatedInvitation,
  StaffRole,
} from '../../services/invitation.service'

const initialForm: InvitationInput = {
  name: '',
  email: '',
  role: 'doctor',
  expiresInHours: 24,
}

const fieldClass =
  'mt-2 w-full rounded-xl border border-primary/15 bg-ivory px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30'

export default function AdminInvitations() {
  const [form, setForm] = useState(initialForm)
  const [items, setItems] = useState<Invitation[]>([])
  const [created, setCreated] = useState<CreatedInvitation | null>(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const lock = useRef(false)

  async function refresh() {
    setLoading(true)

    try {
      setItems(await listInvitations())
    } catch (error) {
      setError(getInvitationError(error))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    listInvitations()
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((error) => {
        if (active) setError(getInvitationError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (lock.current) return

    lock.current = true
    setBusy(true)
    setError('')
    setCreated(null)
    setCopied(false)

    try {
      const invitation = await createInvitation(form)

      setCreated(invitation)
      setForm(initialForm)

      await refresh()
    } catch (error) {
      setError(getInvitationError(error))
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  async function handleRevoke(id: string) {
    if (lock.current) return

    if (!window.confirm('Revoke this invitation?')) return

    lock.current = true
    setBusy(true)
    setError('')

    try {
      await revokeInvitation(id)

      if (created?.id === id) setCreated(null)

      await refresh()
    } catch (error) {
      setError(getInvitationError(error))
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  async function copyLink() {
    if (!created) return

    try {
      await navigator.clipboard.writeText(created.activationUrl)
      setCopied(true)
    } catch {
      setError('Copy failed. Please copy the link manually.')
    }
  }

  return (
    <main className="min-h-screen bg-ivory">

      <header className="bg-primary px-6 py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <ShieldCheck className="text-mint" size={30} />

            <div>
              <h1 className="font-heading text-2xl"><span className="inline-flex max-w-full items-center justify-center rounded-xl bg-ivory px-3 py-2">
  <img
    src="/logo/care32-logo.png"
    alt="Care 32 Dental Clinic"
    className="h-12 w-auto max-w-full object-contain"
    decoding="async"
  />
</span></h1>
              <p className="text-xs text-white/60">Super Admin Workspace</p>
            </div>
          </div>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 text-sm text-mint"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>

        </div>
      </header>

      <section className="mx-auto max-w-7xl p-6 lg:p-12">

        <Link
          to="/admin/staff"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={16} />
          Staff Directory
        </Link>

        <h2 className="font-heading text-4xl text-primary">
          Staff Invitations
        </h2>

        <p className="mt-3 text-ink/60">
          Create and manage authorized Care32 staff accounts.
        </p>

        {error && (
          <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">

          <div className="space-y-6">

            <form
              onSubmit={handleCreate}
              className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm"
            >

              <UserPlus size={30} className="text-primary" />

              <h3 className="mt-4 font-heading text-2xl text-primary">
                Invite Staff Member
              </h3>

              <fieldset disabled={busy} className="mt-6 space-y-5">

                <label className="block text-sm font-semibold text-primary">
                  Full name
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={fieldClass}
                    placeholder="Staff member's full name"
                  />
                </label>

                <label className="block text-sm font-semibold text-primary">
                  Care32 login identity
                  <input
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={fieldClass}
                    placeholder="name@care32.example"
                  />
                  <span className="mt-2 block text-xs font-normal text-ink/50">
                    Internal login identity, not an email mailbox.
                  </span>
                </label>

                <label className="block text-sm font-semibold text-primary">
                  Account role
                  <select
                    value={form.role}
                    onChange={(e) => setForm({
                      ...form,
                      role: e.target.value as StaffRole,
                    })}
                    className={fieldClass}
                  >
                    <option value="doctor">Doctor</option>
                    <option value="receptionist">Receptionist</option>
                  </select>
                </label>

                <label className="block text-sm font-semibold text-primary">
                  Invitation validity
                  <select
                    value={form.expiresInHours}
                    onChange={(e) => setForm({
                      ...form,
                      expiresInHours: Number(e.target.value) as 1 | 12 | 24,
                    })}
                    className={fieldClass}
                  >
                    <option value={1}>1 hour</option>
                    <option value={12}>12 hours</option>
                    <option value={24}>24 hours</option>
                  </select>
                </label>

                <button
                  type="submit"
                  disabled={busy}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-white transition hover:bg-primary-light disabled:opacity-50"
                >
                  {busy
                    ? <LoaderCircle size={18} className="animate-spin" />
                    : <Link2 size={18} />}
                  Generate Activation Link
                </button>

              </fieldset>

            </form>

            {created && (
              <div className="rounded-3xl border border-mint bg-white p-6">

                <Check size={30} className="text-primary" />

                <h3 className="mt-3 font-heading text-2xl text-primary">
                  Invitation Created
                </h3>

                <p className="mt-3 text-sm text-ink/70">
                  {created.name} | {created.email}
                </p>

                <p className="mt-2 text-xs text-ink/60">
                  Expires: {new Date(created.expiresAt).toLocaleString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                  })} IST
                </p>

                <input
                  aria-label="Private activation link"
                  readOnly
                  value={created.activationUrl}
                  className={fieldClass}
                  onFocus={(e) => e.target.select()}
                />

                <button
                  onClick={copyLink}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Link Copied' : 'Copy Private Activation Link'}
                </button>

                <p className="mt-4 text-xs leading-5 text-ink/60">
                  Share privately with the intended staff member.
                  This link cannot be retrieved after leaving this page.
                </p>

                <button
                  onClick={() => setCreated(null)}
                  className="mt-4 text-xs font-semibold text-primary"
                >
                  Hide activation link
                </button>

              </div>
            )}

          </div>

          <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between gap-4">

              <h3 className="font-heading text-2xl text-primary">
                Invitation History
              </h3>

              <button
                onClick={() => void refresh()}
                disabled={loading || busy}
                aria-label="Refresh invitations"
                className="rounded-full bg-ivory p-3 text-primary"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              </button>

            </div>

            {loading && (
              <p className="mt-6 text-sm text-ink/60">
                Loading invitations...
              </p>
            )}

            {!loading && items.length === 0 && (
              <p className="mt-6 text-sm text-ink/60">
                No invitations created yet.
              </p>
            )}

            <div className="mt-6 space-y-4">

              {items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-primary/10 p-4"
                >

                  <div className="flex flex-wrap items-start justify-between gap-3">

                    <div className="min-w-0">
                      <h4 className="font-semibold text-primary">
                        {item.name}
                      </h4>

                      <p className="mt-1 break-all text-xs text-ink/60">
                        {item.email}
                      </p>

                      <p className="mt-2 text-xs capitalize text-ink/60">
                        {item.role}
                      </p>
                    </div>

                    <span className="rounded-full bg-mint/30 px-3 py-1 text-xs font-semibold capitalize text-primary">
                      {item.status}
                    </span>

                  </div>

                  <p className="mt-4 text-xs text-ink/50">
                    Expires: {new Date(item.expiresAt).toLocaleString('en-IN', {
                      timeZone: 'Asia/Kolkata',
                    })} IST
                  </p>

                  {item.status === 'pending' && (
                    <button
                      disabled={busy}
                      onClick={() => void handleRevoke(item.id)}
                      className="mt-4 text-xs font-semibold text-red-600 disabled:opacity-50"
                    >
                      Revoke Invitation
                    </button>
                  )}

                </article>
              ))}

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}

