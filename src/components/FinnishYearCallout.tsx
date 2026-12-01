import Link from 'next/link'
import '@/app/(frontend)/finnish-year/finnish-year.css'

export function FinnishYearCallout() {
  return <section className="shell fy-promo"><Link href="/finnish-year/"><strong>The Finnish Year</strong><span>Celebrations, traditions and special days in Finland, from Joulu to Juhannus.</span><i aria-hidden="true">Explore →</i></Link></section>
}
