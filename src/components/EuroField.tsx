'use client'

import { useId } from 'react'
import { cents } from '@/lib/arrival-quotes'

export function EuroField({
  value,
  onChange,
  label,
  base = false,
  limit,
  placeholder,
}: {
  value: string
  onChange: (amount: string) => void
  label?: string
  base?: boolean
  limit?: number
  placeholder?: string
}) {
  const hint = useId()
  const amount = cents(value)
  let error = ''
  if (value !== '') {
    if (!Number.isFinite(amount)) error = 'Use a euro amount such as 12,50. Leave out symbols and spaces.'
    else if (base && amount === 0) error = 'Use a price above zero.'
    else if (limit !== undefined && amount > limit)
      error = 'Enter only the stay cost paid now. Leave the refundable deposit out.'
  }
  return (
    <span className="guide-euro-input">
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        maxLength={14}
        value={value}
        aria-label={label}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? hint : undefined}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && <small id={hint}>{error}</small>}
    </span>
  )
}
