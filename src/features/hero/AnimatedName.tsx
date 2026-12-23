import { useEffect, useState } from 'react'
import { profile } from '../../content/profile'

export const NAME_SETTLE_MS = 720
const DECODE_START_MS = 80
const LETTER_STAGGER_MS = 52
const SCRAMBLE_STEP_MS = 42
const GLYPHS = '0123456789ABCDEF∑πλΔ#/'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  )
}

function Letters({
  text,
  offset,
  decoded,
  tick,
}: {
  text: string
  offset: number
  decoded: number
  tick: number
}) {
  return [...text].map((char, i) => {
    const idx = offset + i
    const settled = idx < decoded || char === ' '
    const display = settled ? char : GLYPHS[(tick + idx * 5) % GLYPHS.length]
    return (
      <span key={i} className="hero-letter relative inline-block">
        {/* Reserves exact proportional width of the final Geist glyph so nothing shifts. */}
        <span className="invisible">{char}</span>
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
          {display}
        </span>
      </span>
    )
  })
}

/** Plain name for screen readers; sighted visitors with motion allowed see a left-to-right decode. */
export function AnimatedName() {
  const { first, last } = profile
  const total = first.length + last.length + 1
  const [state, setState] = useState(() =>
    prefersReducedMotion() ? { decoded: total, tick: 0 } : { decoded: 0, tick: 0 },
  )

  useEffect(() => {
    if (prefersReducedMotion()) return
    let raf = 0
    const start = performance.now()
    let lastTick = -1

    const frame = (now: number) => {
      const elapsed = now - start
      const decoded =
        elapsed < DECODE_START_MS
          ? 0
          : Math.min(total, Math.floor((elapsed - DECODE_START_MS) / LETTER_STAGGER_MS) + 1)
      const tick = Math.floor(elapsed / SCRAMBLE_STEP_MS)

      if (tick !== lastTick || decoded >= total) {
        lastTick = tick
        setState({ decoded, tick })
      }
      if (decoded < total) {
        raf = requestAnimationFrame(frame)
      }
    }

    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [total])

  return (
    <h1
      id="hero-title"
      className="mt-8 text-[64px] leading-[0.95] font-bold tracking-[-0.045em] sm:text-[88px] md:text-[120px]"
    >
      <span className="sr-only">
        {first} {last}.
      </span>
      <span aria-hidden="true" className="block">
        <Letters text={first} offset={0} decoded={state.decoded} tick={state.tick} />
      </span>
      <span aria-hidden="true" className="block text-accent-display">
        <Letters
          text={`${last}.`}
          offset={first.length}
          decoded={state.decoded}
          tick={state.tick}
        />
      </span>
    </h1>
  )
}
