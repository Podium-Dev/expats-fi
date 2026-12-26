import type { GuideProvider } from '@/payload-types'
import { guideSlugs, type ComparisonKind } from '@/lib/guide-listings'

// The public examples share this presentation. Date, status and
// internal notes stay outside the template.
type Listing = Pick<
  GuideProvider,
  'id' | 'name' | 'focus' | 'description' | 'ask' | 'url' | 'detailsUrl' | 'buttonLabel' | 'placement'
>

export function Provider({
  row,
  kind,
  previewId,
  preview = false,
}: {
  row: Listing
  kind: ComparisonKind
  previewId?: number
  preview?: boolean
}) {
  const paid = row.placement === 'sponsored'
  const rel = paid ? 'sponsored nofollow' : undefined
  const disabled = preview || previewId !== undefined
  const tracking = disabled
    ? {}
    : {
        'data-provider-id': row.id,
        'data-provider-guide': guideSlugs[kind],
        'data-analytics-event': 'provider_opened',
        'data-analytics-label': row.name,
        'data-analytics-section': kind,
        'data-analytics-position': row.placement,
      }
  return (
    <div
      className="arrival-provider"
      data-placement={row.placement}
      data-preview={row.id === previewId || undefined}
    >
      <div>
        {paid && <strong className="arrival-paid">Sponsored</strong>}
        <h3>{row.name}</h3>
        <span>{row.focus}</span>
      </div>
      <p>
        {row.description}{' '}
        {row.detailsUrl && (
          <a
            data-provider-action={disabled ? undefined : 'details'}
            href={disabled ? undefined : row.detailsUrl}
            rel={rel}
            {...tracking}
          >
            Service details ↗
          </a>
        )}
      </p>
      <p>
        <strong>Ask {row.name}</strong> {row.ask}
      </p>
      <a
        data-provider-action={disabled ? undefined : 'button'}
        href={disabled ? undefined : row.url}
        rel={rel}
        aria-label={disabled ? undefined : row.buttonLabel + ' · ' + row.name}
        {...tracking}
      >
        {row.buttonLabel} ↗
      </a>
    </div>
  )
}

export function ProviderListings({
  providers,
  kind,
  previewId,
  preview = false,
}: {
  providers: GuideProvider[]
  kind: ComparisonKind
  previewId?: number
  preview?: boolean
}) {
  const sponsored = providers.filter((p) => p.placement === 'sponsored')
  const editorial = providers.filter((p) => p.placement === 'editorial')
  return (
    <>
      {sponsored.length > 0 && (
        <div className="arrival-sponsors">
          <h3>Sponsored listings</h3>
          <p>
            Providers pay to appear in this section. Payment does not affect the editorial selection or cost
            comparison.
          </p>
          {sponsored.map((row) => (
            <Provider key={row.id} row={row} kind={kind} previewId={previewId} preview={preview} />
          ))}
        </div>
      )}
      {editorial.length > 0 && (
        <>
          <h3 className="eyebrow">Editorial selection · unpaid</h3>
          {editorial.map((row) => (
            <Provider key={row.id} row={row} kind={kind} previewId={previewId} preview={preview} />
          ))}
        </>
      )}
    </>
  )
}
