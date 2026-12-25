# Running the SEO audit locally

Start a local Expats.fi instance. Use a production build for the release check. Development mode can add development-only markup and take longer to load the first page.

Run `npm run audit:seo -- --local` for port 3000. Use `npm run audit:seo -- --local=3100` for a production instance started on that port. Add a path to save the JSON report elsewhere, for example `npm run audit:seo -- --local=3100 ./local-report.json`. The command prints its output path and totals. Keep reports out of Git.

Always include the local flag to target your computer. The original `npm run audit:seo` command still checks the public website.

## Reading the results

Check `fetchedFrom` in the report. With the local flag the script makes HTTP requests only to the loopback port specified. It checks redirect destinations before making each request. URLs in the report keep the public origin so you can compare canonicals and links with previous reports. A redirect off the site is reported for review.

Start with sitemap errors, unexpected redirects, missing or duplicate metadata, canonical mismatches, noindex pages, orphaned URLs and broken internal links. The fragment check inspects server-rendered IDs for sitemap destinations with no query string. A control added by JavaScript can need a manual check. Review missing image attributes and social metadata on the affected templates.

A completed run saves findings even if there are issues. Read the counts before releasing. The audit does not check external sources, private routes, browser interaction, visual layout or rankings. It does not publish changes or contact search engines.
