import { euroCents } from './credit-compare'

export const exampleWages = {
  ceiling: '36000',
  received: '21000',
  remaining: '13000',
  other: '2700',
}

export function wageEstimate(entries: typeof exampleWages) {
  const ceiling = euroCents(entries.ceiling)
  const received = euroCents(entries.received)
  const remaining = euroCents(entries.remaining)
  const other = euroCents(entries.other)
  if (ceiling === null || received === null || remaining === null || other === null) return null
  const projected = received + remaining + other
  return { projected, difference: projected - ceiling, received, ceiling }
}
