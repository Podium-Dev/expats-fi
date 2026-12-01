import Link from 'next/link'
import { FinnishYearCallout } from './FinnishYearCallout'
import '@/app/(frontend)/joulu/joulu.css'

export function JouluCallout() {
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Helsinki' })
  if (today < '2026-12-01' || today > '2027-01-06') return <FinnishYearCallout />
  return <><section className="shell joulu-promo"><Link href="/joulu/"><span className="joulu-promo__tag">December in Finland</span><div><strong>Joulu</strong><p>Festive traditions, markets, family days and all the dates worth saving.</p></div><span className="joulu-promo__action">Explore Joulu <span aria-hidden="true">→</span></span></Link></section><FinnishYearCallout /></>
}
