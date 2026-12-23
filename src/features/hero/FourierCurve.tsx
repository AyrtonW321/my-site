import { fourierSquareWavePoints, pointsToSvgPath } from '../../lib/fourier'

const WIDTH = 1120
const HEIGHT = 260

const CURVES = [
  {
    terms: 1,
    d: pointsToSvgPath(
      fourierSquareWavePoints({ width: WIDTH, height: HEIGHT, terms: 1, samples: 120, cycles: 2 }),
    ),
    className: 'hero-curve text-accent opacity-[0.07] dark:opacity-[0.09]',
    strokeWidth: 1,
    delay: '0ms',
  },
  {
    terms: 3,
    d: pointsToSvgPath(
      fourierSquareWavePoints({ width: WIDTH, height: HEIGHT, terms: 3, samples: 160, cycles: 2 }),
    ),
    className: 'hero-curve text-accent opacity-[0.10] dark:opacity-[0.12]',
    strokeWidth: 1.25,
    delay: '120ms',
  },
  {
    terms: 7,
    d: pointsToSvgPath(
      fourierSquareWavePoints({ width: WIDTH, height: HEIGHT, terms: 7, samples: 220, cycles: 2 }),
    ),
    className: 'hero-curve text-accent opacity-[0.16] dark:opacity-[0.18]',
    strokeWidth: 1.5,
    delay: '220ms',
  },
] as const

/** Faint Fourier square-wave partial sums plotted behind the hero name. Decorative only. */
export function FourierCurve() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-16 right-0 left-0 -z-10 h-[200px] w-full select-none sm:h-[240px] md:top-24 md:h-[280px]"
    >
      {CURVES.map((curve) => (
        <path
          key={curve.terms}
          d={curve.d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={curve.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={curve.className}
          style={{ animationDelay: curve.delay }}
        />
      ))}
    </svg>
  )
}
