import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { cn } from '../../lib/cn'
import { navLinks, resumeLink } from './links'

const iconBase =
  'col-start-1 row-start-1 size-4 transition-[opacity,transform,filter] duration-250 ease-out'

export function MobileMenu() {
  const menu = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => menu.current?.hidePopover()
  return (
    <>
      <button
        type="button"
        popoverTarget="menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className="grid size-11 place-items-center rounded-full text-text-2 hover:bg-surface-2 hover:text-text"
      >
        <span className="grid place-items-center" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            className={cn(
              iconBase,
              !open
                ? 'blur-0 scale-100 opacity-100'
                : 'pointer-events-none scale-75 opacity-0 blur-[2px]',
            )}
          >
            <path
              d="M2 4.5h12M2 8h12M2 11.5h12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <svg
            viewBox="0 0 16 16"
            className={cn(
              iconBase,
              open
                ? 'blur-0 scale-100 opacity-100'
                : 'pointer-events-none scale-75 opacity-0 blur-[2px]',
            )}
          >
            <path
              d="M3.5 3.5l9 9M12.5 3.5l-9 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </span>
      </button>
      <nav
        id="menu"
        ref={menu}
        popover="auto"
        aria-label="Menu"
        onToggle={(e) => setOpen(e.newState === 'open')}
        className="fixed inset-x-4 top-16 bottom-auto m-0 h-fit w-auto rounded-2xl border bg-surface p-2 text-text shadow-lg"
      >
        {navLinks.map((l) => (
          <Link
            key={l.label}
            to={l.to}
            onClick={close}
            className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-surface-2"
          >
            {l.label}
          </Link>
        ))}
        <Link
          to={resumeLink}
          onClick={close}
          className="mt-1 flex min-h-11 items-center justify-center rounded-lg bg-text px-3 text-sm font-medium text-bg"
        >
          Résumé
        </Link>
      </nav>
    </>
  )
}
