import { useEffect, useRef } from 'react'
import { AlertTriangle, LoaderCircle } from 'lucide-react'

interface Props {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  dangerous?: boolean
  busy: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmActionDialog({
  open,
  title,
  description,
  confirmLabel,
  dangerous = false,
  busy,
  onConfirm,
  onCancel,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current

    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="action-title"
      aria-describedby="action-description"
      onCancel={(event) => {
        event.preventDefault()
        if (!busy) onCancel()
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-primary/10 bg-white p-7 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <AlertTriangle size={25} />
      </div>

      <h2
        id="action-title"
        className="mt-5 font-heading text-2xl text-primary"
      >
        {title}
      </h2>

      <p
        id="action-description"
        className="mt-3 text-sm leading-6 text-ink/70"
      >
        {description}
      </p>

      <div className="mt-7 flex flex-wrap justify-end gap-3">

        <button
          autoFocus
          disabled={busy}
          onClick={onCancel}
          className="rounded-xl border border-primary/20 px-5 py-3 text-sm font-semibold text-primary disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          disabled={busy}
          onClick={onConfirm}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-50 ${
            dangerous ? 'bg-red-600' : 'bg-primary'
          }`}
        >
          {busy && <LoaderCircle size={16} className="animate-spin" />}
          {busy ? 'Processing...' : confirmLabel}
        </button>

      </div>
    </dialog>
  )
}
