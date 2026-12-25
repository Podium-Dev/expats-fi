'use client'

import { save } from '@/components/QuoteLetter'

export function Actions({ csv, filename }: { csv: string; filename: string }) {
  return (
    <div className="export-actions">
      {csv && (
        <button type="button" onClick={() => save(csv, filename, 'text/csv')}>
          Download CSV
        </button>
      )}
      <button type="button" onClick={() => window.print()}>
        Print or save PDF
      </button>
    </div>
  )
}
