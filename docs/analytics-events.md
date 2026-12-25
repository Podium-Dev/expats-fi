# Expats.fi interaction events

Expats.fi uses its existing Google Analytics installation for these lightweight events. No additional analytics package or third-party tracker is added by this work.

## Events

| Event | When it fires | Anonymous context |
| --- | --- | --- |
| `search_submitted` | A visitor submits a search or filter form | Site section only |
| `guide_opened` | A visitor opens a practical guide from a guide card | Public guide slug and link position |
| `event_opened` | A visitor opens an event from an event card | Public event slug and link position |
| `business_profile_opened` | A visitor opens a directory profile from a business card | Public business slug and link position |
| `business_website_clicked` | A visitor leaves a profile for the business website | Public business slug |
| `business_contact_clicked` | A visitor uses a listed phone, booking, newsletter or WhatsApp link | Public business slug and contact type |
| `guide_saved` / `guide_unsaved` | A signed-in member changes a saved guide | Public guide slug |
| `business_saved` / `business_unsaved` | A signed-in member changes a saved business | Public business slug |
| `business_submission_started` | A visitor opens the free listing route from the homepage | Site section only |
| `business_submission_completed` | A signed-in member successfully submits a listing for review | No form values or identifying fields |
| `content_shared` | A visitor shares a public page or copies its link | Content type and share method only |
| `account_created` / `account_signed_in` | A member completes the email registration or sign-in journey | Authentication method only |
| `community_post_submitted` | A member successfully sends a community post | Published or review-queue status only |
| `community_reply_submitted` | A member successfully sends a community reply | Published or review-queue status only |
| `community_report_submitted` | A member successfully reports community content | Post or reply only |

## Privacy boundary

Do not add names, email addresses, phone numbers, search terms, free-text fields or complete destination URLs to analytics event parameters. The delegated event listener reads only the explicit `data-analytics-*` attributes placed on links and forms.

## Useful first reports

1. Compare `search_submitted` by `site_section` to see where visitors need the most help finding content.
2. Compare profile opens with `business_website_clicked` and `business_contact_clicked` to understand whether directory entries lead to useful action.
3. Rank public slugs for guides, events and businesses to identify the content worth strengthening and linking more prominently.
4. Watch saves separately from opens. Saves are a stronger signal that a guide or business is genuinely useful.
5. Compare account creation with community posts and replies to spot friction between joining and contributing.
6. Use `content_shared` by content type and method to see what visitors consider worth passing on.

## Discovery and local services

- Search reports search_results with a count bucket and search_result_clicked with a position and section. These event parameters omit the submitted text. Check page URL capture separately in the analytics provider.
- checklist_started, checklist_resumed and checklist_completed describe progress. The browser stores task selections locally.
- official_source_clicked identifies the resource guide slug for its primary source action.
- web_vital records LCP and INP in milliseconds and CLS multiplied by 1,000. Compare distributions by section after sufficient real traffic.
- With analytics consent the directory counts contact and website clicks for all published listings. Members can see totals for their own submissions. The browser ignores repeated clicks on the same listing, action and position within 1.5 seconds. Totals can still include repeat visits and exclude visitors using essential storage only. Keep map actions separate.

## Moving and furnished accommodation guides

With analytics consent, `provider_opened` records the public provider name, guide type and placement (editorial or sponsored) when a reader follows a provider link. Compare these clicks with visits to the corresponding guide. The separate `quote_request_copy_clicked` and `quote_request_download` events record button clicks by guide type. They do not measure successful delivery. The tools process quote values and message contents in the browser and omit them from event parameters.

Use these counts to assess interest. A click does not establish a booking, a confirmed lead or a basis for billing.

The local provider report groups clicks by Helsinki calendar day, guide ID, provider ID, placement and link type. No visitor identifier, link URL, contact field or quote amount is stored in this table. It counts only active published listings on their assigned published guide and ignores rapid repeat clicks on the same link. Exports require an authenticated editorial account. A deleted listing or article loses its totals. Use pause for campaigns that may be renewed.

Development builds leave external analytics scripts disabled. The same-origin aggregate endpoints are available locally for consent testing.
