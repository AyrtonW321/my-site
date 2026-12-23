import { profile } from '../../content/profile'
import { typingSchedule } from '../../lib/typing'
import { NAME_SETTLE_MS } from './AnimatedName'

const SEPARATOR_CHARS = 3 // " / "

/** Monospace tagline that types in segment by segment after the name settles. */
export function Tagline() {
  const items = profile.tagline
  const schedule = typingSchedule(
    items.map((item, i) => item.length + (i < items.length - 1 ? SEPARATOR_CHARS : 0)),
    NAME_SETTLE_MS,
  )
  return (
    <p className="mt-6 font-mono text-[11px] leading-6 tracking-[0.14em] uppercase">
      {items.map((item, i) => {
        const step = schedule[i]
        return (
          <span
            key={item}
            className="hero-type inline-block whitespace-nowrap"
            style={
              step && {
                animationDelay: `${step.delay}ms`,
                animationDuration: `${step.duration}ms`,
                animationTimingFunction: `steps(${step.steps})`,
              }
            }
          >
            <span className={i === 0 ? 'text-accent-text' : 'text-text-2'}>{item}</span>
            {i < items.length - 1 && (
              <span aria-hidden="true" className="mx-2 text-text-decor">
                /
              </span>
            )}
          </span>
        )
      })}
    </p>
  )
}
