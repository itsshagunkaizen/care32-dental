import { useRef, useState } from 'react'
import axios from 'axios'
import { KeyRound, Copy, ShieldOff } from 'lucide-react'

import {
  createPasswordReset,
  revokePasswordResets,
} from '../../services/account.service'

export default function StaffPasswordReset({
  staffId,
}: {
  staffId: string
}) {
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const lock = useRef(false)

  async function execute(action: 'create' | 'revoke') {
    if (lock.current) return

    lock.current = true
    setBusy(true)
    setMessage('')
    setUrl('')

    try {
      if (action === 'create') {
        const result = await createPasswordReset(staffId)
        setUrl(result.resetUrl)
        setMessage('Private reset link generated. Valid for 30 minutes.')
      } else {
        await revokePasswordResets(staffId)
        setMessage('Outstanding reset links revoked.')
      }
    } catch (error) {
      setMessage(
        axios.isAxiosError(error) &&
        error.response &&
        error.response.status < 500
          ? error.response.data?.message || 'Request failed.'
          : 'Unable to complete request.'
      )
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return (
    <div className="mt-4 space-y-3">

      <div className="flex flex-wrap gap-2">

        <button
          disabled={busy}
          onClick={() => void execute('create')}
          className="flex items-center gap-2 rounded-xl border border-primary/20 px-3 py-2 text-xs font-semibold text-primary disabled:opacity-50"
        >
          <KeyRound size={15} />
          Generate Reset Link
        </button>

        <button
          disabled={busy}
          onClick={() => void execute('revoke')}
          className="flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-xs text-red-600 disabled:opacity-50"
        >
          <ShieldOff size={15} />
          Revoke Reset Links
        </button>

      </div>

      {message && (
        <p role="status" className="text-xs text-primary">
          {message}
        </p>
      )}

      {url && (
        <div className="space-y-3 rounded-xl bg-ivory p-4">

          <input
            aria-label="Private reset link"
            readOnly
            value={url}
            className="w-full rounded-lg border border-primary/20 bg-white p-3 text-xs"
          />

          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url)
                setMessage('Reset link copied.')
              } catch {
                setMessage('Select and copy the link manually.')
              }
            }}
            className="flex items-center gap-2 text-xs font-semibold text-primary"
          >
            <Copy size={15} />
            Copy Private Link
          </button>

          <button
            onClick={() => setUrl('')}
            className="text-xs text-ink/60"
          >
            Hide Link
          </button>

        </div>
      )}

    </div>
  )
}
