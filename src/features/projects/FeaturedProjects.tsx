import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowIcon } from '../../components/ui/ArrowIcon'
import { Section } from '../../components/ui/Section'
import { buttonClass } from '../../components/ui/buttonStyles'
import { profile } from '../../content/profile'
import { openingIndex, shuffleShowcase } from '../../lib/projects'
import { ProjectCard } from './ProjectCard'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  )
}

function centerScrollLeft(list: HTMLUListElement, item: HTMLElement) {
  return Math.max(0, item.offsetLeft - (list.clientWidth - item.clientWidth) / 2)
}

// Shuffled once per page load, so coming back from a project page keeps the same order.
const items = shuffleShowcase()
const initialIndex = openingIndex(items.length)

export function FeaturedProjects() {
  const listRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const targetLeftRef = useRef<number | null>(null)
  const settleTimerRef = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(initialIndex)

  // Centre the opening project on initial mount using scrollLeft, never scrollIntoView.
  useLayoutEffect(() => {
    const list = listRef.current
    const target = itemRefs.current[initialIndex]
    if (!list || !target) return
    list.scrollLeft = centerScrollLeft(list, target)
  }, [])

  useEffect(() => {
    return () => {
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current)
    }
  }, [])

  const scrollToIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index))
    const list = listRef.current
    const target = itemRefs.current[clamped]
    setActiveIndex(clamped)
    if (!list || !target) return
    const left = centerScrollLeft(list, target)
    targetLeftRef.current = left
    if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current)
    settleTimerRef.current = window.setTimeout(() => {
      targetLeftRef.current = null
    }, 500)
    if (typeof list.scrollTo === 'function') {
      list.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    } else {
      list.scrollLeft = left
      targetLeftRef.current = null
    }
  }, [])

  // When a user tabs into any interactive element inside a slide, centre that slide.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node | null
      if (!target) return
      const idx = itemRefs.current.findIndex((el) => el?.contains(target))
      if (idx !== -1) scrollToIndex(idx)
    }
    list.addEventListener('focusin', onFocusIn)
    return () => list.removeEventListener('focusin', onFocusIn)
  }, [scrollToIndex])

  const handleScroll = () => {
    const list = listRef.current
    if (!list) return
    if (targetLeftRef.current !== null) {
      if (Math.abs(list.scrollLeft - targetLeftRef.current) <= 4) {
        targetLeftRef.current = null
      } else {
        return
      }
    }
    const viewportCenter = list.scrollLeft + list.clientWidth / 2
    let closest = activeIndex
    let bestDist = Infinity
    for (let i = 0; i < items.length; i++) {
      const el = itemRefs.current[i]
      if (!el) continue
      const center = el.offsetLeft + el.clientWidth / 2
      const dist = Math.abs(center - viewportCenter)
      if (dist < bestDist) {
        bestDist = dist
        closest = i
      }
    }
    if (closest !== activeIndex) setActiveIndex(closest)
  }

  return (
    <Section
      id="projects"
      index="01"
      label="Projects"
      title={profile.sections.projects}
      action={
        <Link
          to="/projects"
          className={buttonClass('outline', 'h-9 min-h-0 text-xs max-md:hidden')}
        >
          View all <ArrowIcon />
        </Link>
      }
    >
      <div className="relative overflow-x-clip">
        <ul
          ref={listRef}
          onScroll={handleScroll}
          aria-label="Featured projects"
          className="carousel-track flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-min(42vw,240px))] py-3 md:gap-6"
        >
          {items.map((project, i) => (
            <li
              key={project.slug}
              ref={(el) => {
                itemRefs.current[i] = el
              }}
              className="carousel-card w-[min(84vw,480px)] shrink-0 snap-center"
            >
              <ProjectCard project={project} index={i} />
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            disabled={activeIndex <= 0}
            onClick={() => scrollToIndex(activeIndex - 1)}
            className="grid size-11 place-items-center rounded-full border bg-surface text-text transition-colors hover:border-accent disabled:pointer-events-none disabled:opacity-35"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
              <path
                d="M10 3.5 5.5 8 10 12.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Timing-board position counter: monospace, tabular digits rolling into place. */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="inline-flex items-center gap-1.5 rounded-full border bg-surface px-3.5 py-1.5 font-mono text-xs text-text-2 tabular-nums"
          >
            <span className="sr-only">
              Project {activeIndex + 1} of {items.length}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[1.2em] overflow-hidden align-middle"
            >
              <span
                className="flex flex-col transition-transform duration-300 ease-out"
                style={{ transform: `translateY(-${activeIndex * 1.2}em)` }}
              >
                {items.map((p, i) => (
                  <span
                    key={p.slug}
                    className="block h-[1.2em] leading-[1.2em] font-medium text-text"
                  >
                    {i + 1}
                  </span>
                ))}
              </span>
            </span>
            <span aria-hidden="true" className="text-text-decor">
              /
            </span>
            <span aria-hidden="true">{items.length}</span>
          </div>

          <button
            type="button"
            aria-label="Next project"
            disabled={activeIndex >= items.length - 1}
            onClick={() => scrollToIndex(activeIndex + 1)}
            className="grid size-11 place-items-center rounded-full border bg-surface text-text transition-colors hover:border-accent disabled:pointer-events-none disabled:opacity-35"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
              <path
                d="M6 3.5 10.5 8 6 12.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-8 flex justify-center md:hidden">
        <Link to="/projects" className={buttonClass('outline')}>
          View all projects <ArrowIcon />
        </Link>
      </div>
    </Section>
  )
}
