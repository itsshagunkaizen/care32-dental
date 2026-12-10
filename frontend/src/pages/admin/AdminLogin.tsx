import { useState, useRef } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion } from 'motion/react'

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'
import { getAuthError } from '../../services/auth.service'

export default function AdminLogin() {
  const { admin, loading, login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const lock = useRef(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (lock.current) return

    lock.current = true
    setSubmitting(true)
    setError('')

    try {
      await login(email.trim(), password)
      setPassword('')
    } catch (error) {
      setError(getAuthError(error))
    } finally {
      lock.current = false
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <LoaderCircle
          size={40}
          className="animate-spin text-primary"
        />
      </div>
    )
  }

  if (admin) {
    return <Navigate to="/admin/dashboard" replace />
  }

  return (
    <main className="grid min-h-screen bg-ivory lg:grid-cols-2">

      <aside className="relative flex flex-col justify-center overflow-hidden bg-primary p-10 text-white lg:p-20">

        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-mint/10" />

        <div className="relative">
          <ShieldCheck size={60} className="mb-8 text-mint" />

          <p className="text-xs font-semibold tracking-[0.3em] text-mint">
            <span className="inline-flex max-w-full items-center justify-center rounded-xl bg-ivory px-3 py-2">
  <img
    src="/logo/care32-logo.png"
    alt="Care 32 Dental Clinic"
    className="h-12 w-auto max-w-full object-contain"
    decoding="async"
  />
</span>
          </p>

          <h1 className="mt-6 font-heading text-5xl leading-tight lg:text-7xl">
            Exceptional care.
            <span className="block italic text-mint">
              Effortless management.
            </span>
          </h1>

          <p className="mt-6 max-w-md leading-8 text-white/70">
            A dedicated workspace for managing your clinic,
            patient appointments and everyday operations.
          </p>
        </div>
      </aside>

      <section className="flex items-center justify-center p-6 sm:p-12">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="rounded-[2rem] border border-primary/10 bg-white p-7 shadow-xl sm:p-10">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/30">
              <ShieldCheck size={30} className="text-primary" />
            </div>

            <h2 className="font-heading text-4xl text-primary">
              Welcome, Doctor.
            </h2>

            <p className="mt-3 text-sm leading-6 text-ink/60">
              Sign in to your clinic management portal.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Email address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-primary/15 bg-ivory px-4">
                  <Mail size={18} className="shrink-0 text-primary/60" />

                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    required
                    maxLength={254}
                    disabled={submitting}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-primary/15 bg-ivory px-4">
                  <Lock size={18} className="shrink-0 text-primary/60" />

                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    maxLength={72}
                    disabled={submitting}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-primary/60"
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary-light disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Secure Sign In
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            </form>

          <details className="mt-5 rounded-xl border border-primary/10 bg-ivory p-4">

            <summary className="cursor-pointer text-xs font-semibold text-primary">
              Forgot your password?
            </summary>

            <p className="mt-3 text-xs leading-6 text-ink/70">
              Contact your Care32 Super Admin to request a secure,
              one-time password reset link. Never share your existing
              password with anyone.
            </p>

          </details>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-ink/60">
              <ShieldCheck size={16} className="text-primary" />
              Authorized personnel only
            </div>

                        <div className="mt-7 border-t border-primary/10 pt-6">

              <p className="mb-4 text-center text-sm text-ink/60">
                New authorized staff member?
              </p>

              <Link
                to="/admin/activate"
                className="block rounded-xl border border-primary px-5 py-3 text-center text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                Create / Activate Account
              </Link>

              <p className="mt-3 text-center text-xs text-ink/50">
                A private staff invitation is required.
              </p>

            </div>

<div className="mt-7 border-t border-primary/10 pt-6">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-primary"
              >
                <ArrowLeft size={16} />
                Back to clinic website
              </Link>
            </div>

          </div>

          <p className="mt-6 text-center text-xs text-ink/50">
            Care32 Dental Clinic | Management Portal
          </p>
        </motion.div>

      </section>
    </main>
  )
}


