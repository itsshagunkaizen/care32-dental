import StaffPasswordReset from '../../components/admin/StaffPasswordReset'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  UserCheck,
  UserX,
  Stethoscope,
  UserPlus,
  Search,
  RefreshCw,
  Ban,
  LogOut,
  Trash2,
  History,
  Lock,
} from 'lucide-react'

import {
  listStaff,
  suspendStaff,
  restoreStaff,
  revokeStaffSessions,
  deleteStaff,
  listStaffAudit,
  getStaffError,
} from '../../services/staff.service'

import type {
  StaffAccount,
  StaffAudit,
} from '../../services/staff.service'

import ConfirmActionDialog from '../../components/admin/ConfirmActionDialog'

type Action = 'suspend' | 'restore' | 'revoke' | 'delete'

interface PendingAction {
  account: StaffAccount
  action: Action
}

const roleLabels = {
  admin: 'Super Admin',
  doctor: 'Doctor',
  receptionist: 'Receptionist',
}

const actionLabels = {
  suspend: 'Suspend Account',
  restore: 'Restore Account',
  revoke: 'Revoke All Sessions',
  delete: 'Delete Account',
}

const auditLabels = {
  suspended: 'Account suspended',
  restored: 'Account restored',
  sessions_revoked: 'All sessions revoked',
  deleted: 'Account deleted',
}

function formatDate(value?: string | null) {
  if (!value) return 'Never'

  return new Date(value).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }) + ' IST'
}

function describeAction(pending: PendingAction) {
  const name = pending.account.name

  switch (pending.action) {
    case 'suspend':
      return `${name} will lose access to the portal. Existing sessions will be invalidated. You can restore access later.`

    case 'restore':
      return `${name} will regain access and can sign in again using the existing password.`

    case 'revoke':
      return `All existing login sessions belonging to ${name} will become invalid. The account will remain active if it is currently active.`

    case 'delete':
      return `${name} will permanently lose access. The identity will be removed from the staff directory but retained for administrative history. Patient records will not be deleted.`
  }
}

export default function AdminStaff() {
  const [accounts, setAccounts] = useState<StaffAccount[]>([])
  const [audit, setAudit] = useState<StaffAudit[]>([])
  const [tab, setTab] = useState<'accounts' | 'audit'>('accounts')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [pending, setPending] = useState<PendingAction | null>(null)

  const lock = useRef(false)

  useEffect(() => {
    let active = true

    Promise.all([listStaff(), listStaffAudit()])
      .then(([staff, logs]) => {
        if (!active) return
        setAccounts(staff)
        setAudit(logs)
      })
      .catch((error) => {
        if (active) setError(getStaffError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function refresh() {
    setLoading(true)
    setError('')

    try {
      const [staff, logs] = await Promise.all([
        listStaff(),
        listStaffAudit(),
      ])

      setAccounts(staff)
      setAudit(logs)
    } catch (error) {
      setError(getStaffError(error))
    } finally {
      setLoading(false)
    }
  }

  async function executeAction() {
    if (!pending || lock.current) return

    lock.current = true
    setBusy(true)
    setError('')
    setNotice('')

    const { account, action } = pending

    try {
      switch (action) {
        case 'suspend':
          await suspendStaff(account.id)
          break

        case 'restore':
          await restoreStaff(account.id)
          break

        case 'revoke':
          await revokeStaffSessions(account.id)
          break

        case 'delete':
          await deleteStaff(account.id)
          break
      }

      setNotice(`${actionLabels[action]} completed for ${account.name}.`)
      setPending(null)

      await refresh()
    } catch (error) {
      setPending(null)
      setError(getStaffError(error))
    } finally {
      setBusy(false)
      lock.current = false
    }
  }

  const filtered = accounts.filter((account) => {
    const matchesSearch =
      `${account.name} ${account.email} ${account.role}`
        .toLowerCase()
        .includes(search.toLowerCase().trim())

    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && account.isActive) ||
      (filter === 'suspended' && !account.isActive) ||
      filter === account.role

    return matchesSearch && matchesFilter
  })

  const stats = [
    {
      label: 'Total Accounts',
      value: accounts.length,
      icon: Users,
    },
    {
      label: 'Active Accounts',
      value: accounts.filter((a) => a.isActive).length,
      icon: UserCheck,
    },
    {
      label: 'Suspended',
      value: accounts.filter((a) => !a.isActive).length,
      icon: UserX,
    },
    {
      label: 'Doctors',
      value: accounts.filter((a) => a.role === 'doctor').length,
      icon: Stethoscope,
    },
  ]

  const actionClass =
    'flex items-center justify-center gap-2 rounded-xl border border-primary/15 px-4 py-3 text-xs font-semibold text-primary transition hover:bg-ivory disabled:opacity-50'

  return (
    <main className="min-h-screen bg-ivory">

      <header className="bg-primary px-6 py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <ShieldCheck size={30} className="text-mint" />

            <div>
              <h1 className="font-heading text-2xl"><span className="inline-flex max-w-full items-center justify-center rounded-xl bg-ivory px-3 py-2">
  <img
    src="/logo/care32-logo.png"
    alt="Care 32 Dental Clinic"
    className="h-12 w-auto max-w-full object-contain"
    decoding="async"
  />
</span></h1>
              <p className="text-xs text-white/60">
                Super Admin Workspace
              </p>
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

        <div className="flex flex-wrap items-center justify-between gap-5">

          <div>
            <h2 className="font-heading text-4xl text-primary">
              Staff Management
            </h2>

            <p className="mt-3 text-sm text-ink/60">
              Manage clinic identities, permissions and account access.
            </p>
          </div>

          <Link
            to="/admin/invitations"
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-semibold text-white"
          >
            <UserPlus size={19} />
            Invite New Staff
          </Link>

        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm"
            >
              <stat.icon size={25} className="text-primary-light" />

              <p className="mt-4 text-xs text-ink/60">
                {stat.label}
              </p>

              <p className="mt-2 font-heading text-3xl text-primary">
                {loading ? '-' : stat.value}
              </p>
            </div>
          ))}

        </div>

        {error && (
          <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {notice && (
          <p role="status" className="mt-6 rounded-xl bg-mint/30 p-4 text-sm text-primary">
            {notice}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">

          <button
            onClick={() => setTab('accounts')}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${
              tab === 'accounts' ? 'bg-primary text-white' : 'bg-white text-primary'
            }`}
          >
            <Users size={17} />
            Staff Accounts
          </button>

          <button
            onClick={() => setTab('audit')}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${
              tab === 'audit' ? 'bg-primary text-white' : 'bg-white text-primary'
            }`}
          >
            <History size={17} />
            Activity Logs
          </button>

          <button
            onClick={() => void refresh()}
            disabled={loading || busy}
            aria-label="Refresh records"
            className="ml-auto rounded-xl bg-white p-3 text-primary disabled:opacity-50"
          >
            <RefreshCw size={19} className={loading ? 'animate-spin' : ''} />
          </button>

        </div>

        {tab === 'accounts' ? (

          <>

            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_220px]">

              <div className="flex items-center gap-3 rounded-xl border border-primary/10 bg-white px-4 py-3">

                <Search size={19} className="text-primary/50" />

                <input
                  aria-label="Search staff accounts"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email or role..."
                  className="w-full bg-transparent text-sm outline-none"
                />

              </div>

              <select
                aria-label="Filter staff accounts"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm text-primary"
              >
                <option value="all">All Accounts</option>
                <option value="active">Active Accounts</option>
                <option value="suspended">Suspended Accounts</option>
                <option value="admin">Super Admins</option>
                <option value="doctor">Doctors</option>
                <option value="receptionist">Receptionists</option>
              </select>

            </div>

            <div className="mt-6 grid gap-4 xl:grid-cols-2">

              {filtered.map((account) => (
                <article
                  key={account.id}
                  className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm"
                >

                  <div className="flex flex-wrap items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint/50 font-semibold text-primary">
                      {account.name.split(' ').slice(0, 2).map((n) => n[0]).join('')}
                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="font-semibold text-primary">
                        {account.name}
                      </h3>

                      <p className="mt-1 break-all text-xs text-ink/60">
                        {account.email}
                      </p>

                      <p className="mt-2 text-xs font-medium text-primary-light">
                        {roleLabels[account.role]}
                      </p>

                    </div>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      account.isActive
                        ? 'bg-mint/40 text-primary'
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {account.isActive ? 'Active' : 'Suspended'}
                    </span>

                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-ivory p-4">

                    <div>
                      <p className="text-xs text-ink/50">Last Login</p>
                      <p className="mt-1 text-xs font-medium text-primary">
                        {formatDate(account.lastLogin)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-ink/50">Account Created</p>
                      <p className="mt-1 text-xs font-medium text-primary">
                        {formatDate(account.createdAt)}
                      </p>
                    </div>

                  </div>

                  {account.role === 'admin' ? (

                    <div className="mt-5 flex items-center gap-2 text-xs text-ink/60">
                      <Lock size={15} />
                      Protected Super Admin account
                    </div>

                  ) : (

                    <div className="mt-5 flex flex-wrap gap-2">

                      <button
                        disabled={busy || loading}
                        onClick={() => setPending({
                          account,
                          action: account.isActive ? 'suspend' : 'restore',
                        })}
                        className={actionClass}
                      >
                        {account.isActive
                          ? <Ban size={15} />
                          : <UserCheck size={15} />}

                        {account.isActive ? 'Suspend' : 'Restore'}
                      </button>

                      <button
                        disabled={busy || loading}
                        onClick={() => setPending({
                          account,
                          action: 'revoke',
                        })}
                        className={actionClass}
                      >
                        <LogOut size={15} />
                        Revoke Sessions
                      </button>

                      <button
                        disabled={busy || loading}
                        onClick={() => setPending({
                          account,
                          action: 'delete',
                        })}
                        className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={15} />
                        Delete ID
                      </button>

                    </div>

                  )}

                  {account.role !== 'admin' && account.isActive && !busy && !loading && (
                    <div className="mt-5 border-t border-primary/10 pt-4">

                      <p className="text-xs font-semibold text-primary">
                        Password Recovery
                      </p>

                      <StaffPasswordReset
                        key={account.id}
                        staffId={account.id}
                      />

                    </div>
                  )}

                </article>
              ))}

            </div>

            {!loading && !error && filtered.length === 0 && (
              <div className="mt-6 rounded-2xl bg-white p-10 text-center text-sm text-ink/60">
                No matching staff accounts found.
              </div>
            )}

          </>

        ) : (

          <div className="mt-6 rounded-3xl border border-primary/10 bg-white p-6">

            <h3 className="font-heading text-2xl text-primary">
              Administrative Activity
            </h3>

            <p className="mt-2 text-xs text-ink/60">
              Recent staff account security actions.
            </p>

            <div className="mt-6 space-y-4">

              {audit.map((record) => (
                <article
                  key={record._id}
                  className="flex items-start gap-4 rounded-2xl border border-primary/10 p-4"
                >

                  <div className="rounded-xl bg-ivory p-3 text-primary">
                    <History size={19} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h4 className="text-sm font-semibold text-primary">
                      {auditLabels[record.action]}
                    </h4>

                    <p className="mt-2 text-xs text-ink/70">
                      Target: {record.targetAccount?.name || 'Unavailable'}
                    </p>

                    <p className="mt-1 text-xs text-ink/60">
                      Performed by: {record.performedBy?.name || 'Unavailable'}
                    </p>

                    <p className="mt-2 text-xs text-ink/50">
                      {formatDate(record.createdAt)}
                    </p>

                  </div>

                </article>
              ))}

              {!loading && !error && audit.length === 0 && (
                <p className="text-sm text-ink/60">
                  No administrative activity recorded yet.
                </p>
              )}

            </div>

          </div>

        )}

      </section>

      <ConfirmActionDialog
        open={pending !== null}
        title={pending ? actionLabels[pending.action] : ''}
        description={pending ? describeAction(pending) : ''}
        confirmLabel={pending ? actionLabels[pending.action] : 'Confirm'}
        dangerous={pending?.action === 'delete'}
        busy={busy}
        onConfirm={() => void executeAction()}
        onCancel={() => {
          if (!busy) setPending(null)
        }}
      />

    </main>
  )
}

