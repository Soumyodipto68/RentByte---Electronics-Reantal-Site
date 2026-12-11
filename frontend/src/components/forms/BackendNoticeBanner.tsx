import { AlertCircle } from 'lucide-react'
import { API_NOT_CONNECTED_MESSAGE } from '#/lib/constants'

export function BackendNoticeBanner({
  message = API_NOT_CONNECTED_MESSAGE,
}: {
  message?: string
}) {
  return (
    <div
      role="status"
      className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-relaxed text-amber-900"
    >
      <AlertCircle
        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
        aria-hidden="true"
      />
      <span>{message}</span>
    </div>
  )
}
