export interface Point {
  x: number
  y: number
}

export interface FourierCurveOptions {
  width: number
  height: number
  /** Number of odd harmonics to sum (1 = fundamental sine, 5+ = square-wave approximation). */
  terms: number
  /** Number of sample intervals across the width (produces samples + 1 points). */
  samples: number
  /** Number of full periods across the width. Defaults to 2. */
  cycles?: number
  /** Peak vertical amplitude as a fraction of half-height (0..1). Defaults to 0.72. */
  amplitude?: number
}

/** Partial sum of the Fourier series for a unit square wave at phase `x` (radians). */
export function squareWavePartialSum(x: number, terms: number): number {
  const count = Math.max(1, Math.floor(terms))
  let sum = 0
  for (let k = 0; k < count; k++) {
    const n = 2 * k + 1
    sum += Math.sin(n * x) / n
  }
  return (4 / Math.PI) * sum
}

/** Samples a Fourier square-wave partial sum into SVG coordinates. */
export function fourierSquareWavePoints({
  width,
  height,
  terms,
  samples,
  cycles = 2,
  amplitude = 0.72,
}: FourierCurveOptions): Point[] {
  const count = Math.max(2, Math.floor(samples))
  const midY = height / 2
  const scaleY = (height / 2) * amplitude
  const points: Point[] = []
  for (let i = 0; i <= count; i++) {
    const t = i / count
    const phase = t * cycles * Math.PI * 2
    const x = +(t * width).toFixed(2)
    const y = +(midY - squareWavePartialSum(phase, terms) * scaleY).toFixed(2)
    points.push({ x, y })
  }
  return points
}

/** Formats points into a compact SVG path string (`M x y L x y ...`). */
export function pointsToSvgPath(points: readonly Point[]): string {
  if (points.length === 0) return ''
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ')
}
