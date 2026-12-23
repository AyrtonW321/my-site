import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'
import { toggleWithTransition } from '../../lib/theme'

const iconBase =
  'col-start-1 row-start-1 size-4 transition-[opacity,transform,filter] duration-300 ease-out'

export function ThemeToggle() {
  const theme = useTheme()
  const isDark = theme === 'dark'
  const next = isDark ? 'light' : 'dark'
  return (
    <button
      type="button"
      aria-label={`Switch to ${next} theme`}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        toggleWithTransition(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 })
      }}
      className="grid size-11 place-items-center rounded-full text-text-2 transition-colors hover:bg-surface-2 hover:text-text md:size-8"
    >
      <span className="grid place-items-center" aria-hidden="true">
        {/* Sun icon (shown in dark mode to switch to light) */}
        <svg
          viewBox="0 0 16 16"
          className={cn(
            iconBase,
            isDark
              ? 'blur-0 scale-100 opacity-100'
              : 'pointer-events-none scale-75 opacity-0 blur-[2px]',
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M12.4 3.6l-1.05 1.05M4.65 11.35 3.6 12.4" />
        </svg>
        {/* Moon icon (shown in light mode to switch to dark) */}
        <svg
          viewBox="0 0 16 16"
          className={cn(
            iconBase,
            !isDark
              ? 'blur-0 scale-100 opacity-100'
              : 'pointer-events-none scale-75 opacity-0 blur-[2px]',
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13.2 9.9A5.4 5.4 0 0 1 6.1 2.8a5.5 5.5 0 1 0 7.1 7.1Z" />
        </svg>
      </span>
    </button>
  )
}
