import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Sponsored listing report · Expats.fi',
  robots: { index: false, follow: false, nocache: true },
  referrer: 'no-referrer',
}

export default function ReportLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
