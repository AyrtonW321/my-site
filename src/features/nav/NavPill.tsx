import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { cn } from '../../lib/cn'
import { navLinks } from './links'

interface Props {
  /** Label of the highlighted link, or null for none. */
  activeLabel: string | null
  /** True when the active link is a homepage section rather than the current page. */
  sectionActive: boolean
}

interface PillBox {
  left: number
  right: number
  direction: 'left' | 'right' | 'none'
}

/** The link row with a single highlight whose leading edge moves first and trailing edge catches up. */
export function NavPill({ activeLabel, sectionActive }: Props) {
  const list = useRef<HTMLUListElement>(null)
  const prevLeft = useRef<number | null>(null)
  const [box, setBox] = useState<PillBox | null>(null)
  // No slide-in from zero on first paint.
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    const ul = list.current
    if (!ul) return
    const measure = () => {
      const el = ul.querySelector<HTMLElement>('[aria-current]')
      if (!el) {
        prevLeft.current = null
        setBox(null)
        return
      }
      const left = el.offsetLeft
      const right = Math.max(0, ul.clientWidth - (el.offsetLeft + el.offsetWidth))
      const direction: PillBox['direction'] =
        prevLeft.current === null
          ? 'none'
          : left > prevLeft.current
            ? 'right'
            : left < prevLeft.current
              ? 'left'
              : 'none'
      prevLeft.current = left
      setBox({ left, right, direction })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(ul)
    return () => observer.disconnect()
  }, [activeLabel])

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const transition = !ready
    ? undefined
    : box?.direction === 'right'
      ? 'right 200ms var(--ease-out) 0ms, left 280ms var(--ease-spring) 55ms, opacity 180ms ease'
      : box?.direction === 'left'
        ? 'left 200ms var(--ease-out) 0ms, right 280ms var(--ease-spring) 55ms, opacity 180ms ease'
        : 'left 240ms var(--ease-out), right 240ms var(--ease-out), opacity 180ms ease'

  return (
    <ul ref={list} className="relative ml-3 flex items-center gap-0.5">
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-y-0 rounded-full bg-surface-2')}
        style={{
          left: box?.left ?? 0,
          right: box?.right ?? 0,
          opacity: box ? 1 : 0,
          transition,
        }}
      />
      {navLinks.map((l) => (
        <li key={l.label}>
          <Link
            to={l.to}
            aria-current={
              l.label === activeLabel
                ? sectionActive && l.section
                  ? 'location'
                  : 'page'
                : undefined
            }
            className="relative rounded-full px-3 py-1.5 text-[13px] text-text-2 transition-colors hover:text-text aria-[current]:text-text"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
