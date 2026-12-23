import { buttonClass } from '../../components/ui/buttonStyles'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'

export function CopyEmailButton({ email }: { email: string }) {
  const { status, copy } = useCopyToClipboard(email)
  const label = { idle: 'Copy email', copied: 'Copied', failed: 'Copy failed' }[status]
  return (
    <>
      <button type="button" onClick={copy} className={buttonClass('outline')}>
        {status === 'copied' && (
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-3.5 text-success"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8.5 6.4 11.8 13 4.8" pathLength={1} className="tick-draw" />
          </svg>
        )}
        {label}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? 'Email copied to clipboard' : ''}
      </span>
    </>
  )
}
