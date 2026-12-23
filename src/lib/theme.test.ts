import { afterEach, describe, expect, it } from 'vitest'
import { resolveInitialTheme, toggleWithTransition } from './theme'

describe('resolveInitialTheme', () => {
  it('prefers a saved choice over the system', () => {
    expect(resolveInitialTheme('light', true)).toBe('light')
    expect(resolveInitialTheme('dark', false)).toBe('dark')
  })

  it('falls back to the system when nothing valid is saved', () => {
    expect(resolveInitialTheme(null, true)).toBe('dark')
    expect(resolveInitialTheme(null, false)).toBe('light')
    expect(resolveInitialTheme('garbage', true)).toBe('dark')
  })
})

describe('toggleWithTransition', () => {
  afterEach(() => {
    Reflect.deleteProperty(document, 'startViewTransition')
  })

  it('keeps the wipe on when a second toggle cuts the first one short', async () => {
    const finish: (() => void)[] = []
    Object.assign(document, {
      startViewTransition: (update: () => void) => {
        update()
        return { finished: new Promise<void>((resolve) => finish.push(resolve)) }
      },
    })
    const flag = () => document.documentElement.dataset.themeTransition

    toggleWithTransition('dark', { x: 0, y: 0 })
    toggleWithTransition('light', { x: 0, y: 0 })
    finish[0]?.()
    await Promise.resolve()
    await Promise.resolve()
    expect(flag()).toBe('true')

    finish[1]?.()
    await Promise.resolve()
    await Promise.resolve()
    expect(flag()).toBeUndefined()
  })
})
