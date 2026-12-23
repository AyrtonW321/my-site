import { describe, expect, it } from 'vitest'
import { fourierSquareWavePoints, pointsToSvgPath, squareWavePartialSum } from './fourier'

describe('fourier square-wave partial sums', () => {
  it('evaluates zero at integer multiples of pi', () => {
    expect(squareWavePartialSum(0, 5)).toBeCloseTo(0, 10)
    expect(squareWavePartialSum(Math.PI, 5)).toBeCloseTo(0, 10)
  })

  it('approaches +1 and -1 at quarter and three-quarter periods as terms grow', () => {
    const low = squareWavePartialSum(Math.PI / 2, 1)
    const high = squareWavePartialSum(Math.PI / 2, 25)
    expect(low).toBeCloseTo(4 / Math.PI, 6)
    expect(Math.abs(high - 1)).toBeLessThan(0.05)
    expect(squareWavePartialSum((3 * Math.PI) / 2, 25)).toBeCloseTo(-high, 6)
  })

  it('samples points spanning [0, width] within the viewport height', () => {
    const pts = fourierSquareWavePoints({ width: 1000, height: 200, terms: 5, samples: 40 })
    expect(pts).toHaveLength(41)
    expect(pts[0]?.x).toBe(0)
    expect(pts.at(-1)?.x).toBe(1000)
    for (const p of pts) {
      expect(p.y).toBeGreaterThanOrEqual(0)
      expect(p.y).toBeLessThanOrEqual(200)
    }
  })

  it('formats an SVG path string', () => {
    expect(pointsToSvgPath([])).toBe('')
    expect(
      pointsToSvgPath([
        { x: 0, y: 10 },
        { x: 50, y: 20 },
      ]),
    ).toBe('M0 10 L50 20')
  })
})
