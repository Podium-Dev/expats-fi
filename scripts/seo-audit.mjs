import { writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'

const ORIGIN = 'https://expats.fi'
const SITEMAP_URL = `${ORIGIN}/sitemap.xml`
const args = process.argv.slice(2)
const localMode = args[0]?.match(/^--local(?:=([1-9]\d{0,4}))?$/)
if (localMode) args.shift()
if (args.length > 1 || args[0]?.startsWith('-') || Number(localMode?.[1]) > 65535) {
  throw new Error('Usage: npm run audit:seo -- [--local[=PORT]] [output.json]')
}
const LOCAL = localMode ? new URL('http://127.0.0.1:' + (localMode[1] || 3000)).origin : ''
const OUTPUT_PATH = args[0] || join(tmpdir(), LOCAL ? 'expats-fi-local-audit.json' : 'expats-fi-seo-audit.json')
const CONCURRENCY = LOCAL ? 2 : 4

// Keep canonical and report URLs comparable across runs. Only transport
// changes locally, and every redirect is checked before issuing a request.
function logicalUrl(value) {
  const url = new URL(value, ORIGIN)
  if (LOCAL && url.origin === LOCAL) return new URL(ORIGIN + url.pathname + url.search + url.hash)
  return url
}

async function fetchPage(value, options) {
  if (!LOCAL) return fetch(value, options)
  let url = logicalUrl(value)
  for (let hop = 0; hop <= 8; hop++) {
    if (url.origin !== ORIGIN || url.username || url.password) throw new Error('Refused off-site URL in local audit')
    const requestUrl = LOCAL + url.pathname + url.search
    const response = await fetch(requestUrl, { ...options, redirect: 'manual' })
    const location = response.headers.get('location')
    if (options.redirect === 'manual' || !location || ![301, 302, 303, 307, 308].includes(response.status)) return response
    await response.body?.cancel()
    url = logicalUrl(new URL(location, requestUrl))
  }
  throw new Error('Local redirect limit reached')
}
const TIMEOUT_MS = 20_000

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

function normalizeUrl(value) {
  const url = new URL(value, ORIGIN)
  url.hash = ''
  if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '')
  return url.toString()
}

function requestedUrl(value) {
  const url = new URL(value, ORIGIN)
  url.hash = ''
  return url.toString()
}

async function request(url, options = {}, attempt = 0) {
  try {
    const response = await fetchPage(url, {
      ...options,
      headers: {
        'user-agent': 'Expats.fi internal SEO audit',
        ...options.headers,
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    if (response.status >= 500 && attempt < 1) {
      await response.body?.cancel()
      await sleep(750)
      return request(url, options, attempt + 1)
    }

    return response
  } catch (error) {
    if (attempt < 1 && !error.message?.startsWith('Refused off-site')) {
      await sleep(750)
      return request(url, options, attempt + 1)
    }
    throw error
  }
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length)
  let cursor = 0

  async function run() {
    while (cursor < items.length) {
      const index = cursor++
      results[index] = await worker(items[index], index)
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run))
  return results
}

function metaContent(document, selector) {
  return document.querySelector(selector)?.getAttribute('content')?.trim() || ''
}

function textContent(element) {
  return element?.textContent?.replace(/\s+/g, ' ').trim() || ''
}

function jsonLdTypes(document) {
  const types = new Set()

  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const parsed = JSON.parse(script.textContent)
      const entries = Array.isArray(parsed) ? parsed : [parsed]
      for (const entry of entries) {
        const graph = Array.isArray(entry?.['@graph']) ? entry['@graph'] : [entry]
        for (const node of graph) {
          const value = node?.['@type']
          for (const type of Array.isArray(value) ? value : [value]) {
            if (type) types.add(type)
          }
        }
      }
    } catch {
      types.add('INVALID_JSON_LD')
    }
  }

  return [...types]
}

async function inspectPage(url, index, total) {
  const startedAt = Date.now()
  const result = {
    url,
    initialStatus: null,
    status: null,
    finalUrl: '',
    redirectLocation: '',
    contentType: '',
    title: '',
    description: '',
    canonical: '',
    robots: '',
    openGraphTitle: '',
    openGraphDescription: '',
    openGraphImage: '',
    twitterCard: '',
    h1: [],
    wordCount: 0,
    jsonLdTypes: [],
    internalLinks: [],
    duplicateIds: [],
    brokenLabels: [],
    images: 0,
    imagesMissingAlt: 0,
    imagesWithoutSizingHints: 0,
    editorialGuideHeaderImage: null,
    elapsedMs: 0,
    error: '',
  }

  try {
    const initial = await request(url, { redirect: 'manual' })
    result.initialStatus = initial.status
    result.redirectLocation = initial.headers.get('location') || ''

    let response = initial
    if (result.redirectLocation && initial.status >= 300 && initial.status < 400) {
      await initial.body?.cancel()
      response = await request(url)
    }
    result.status = response.status
    result.finalUrl = requestedUrl(logicalUrl(response.url || url))
    result.contentType = response.headers.get('content-type') || ''

    if (result.contentType.includes('text/html')) {
      const html = await response.text()
      const dom = new JSDOM(html, { url: result.finalUrl })
      const { document } = dom.window
      result.title = textContent(document.querySelector('title'))
      result.description = metaContent(document, 'meta[name="description"]')
      result.canonical = document.querySelector('link[rel="canonical"]')?.href || ''
      result.robots = metaContent(document, 'meta[name="robots"]')
      result.openGraphTitle = metaContent(document, 'meta[property="og:title"]')
      result.openGraphDescription = metaContent(document, 'meta[property="og:description"]')
      result.openGraphImage = metaContent(document, 'meta[property="og:image"]')
      result.twitterCard = metaContent(document, 'meta[name="twitter:card"]')
      result.h1 = [...document.querySelectorAll('h1')].map(textContent).filter(Boolean)
      result.jsonLdTypes = jsonLdTypes(document)

      const content = document.querySelector('main') || document.body
      result.wordCount = textContent(content).split(/\s+/).filter(Boolean).length

      const pageIds = new Set()
      const duplicates = new Set()
      for (const { id } of document.querySelectorAll('[id]')) {
        if (pageIds.has(id)) duplicates.add(id)
        pageIds.add(id)
      }
      ids.set(normalizeUrl(url), pageIds)
      result.duplicateIds = [...duplicates]
      for (const node of document.querySelectorAll('label[for], [aria-labelledby], [aria-describedby]')) {
        for (const attribute of ['for', 'aria-labelledby', 'aria-describedby']) {
          const value = node.getAttribute(attribute)
          if (!value) continue
          for (const ref of value.trim().split(/\s+/)) {
            if (!pageIds.has(ref)) result.brokenLabels.push({ attribute, ref })
          }
        }
      }
      const links = new Set()
      for (const anchor of document.querySelectorAll('a[href]')) {
        try {
          const target = logicalUrl(new URL(anchor.getAttribute('href'), result.finalUrl))
          if (target.origin === ORIGIN && ['http:', 'https:'].includes(target.protocol)) {
            links.add(normalizeUrl(target))
            if (target.hash && !target.search && !target.hash.startsWith('#:~:text=')) {
              let fragment = target.hash.slice(1)
              try { fragment = decodeURIComponent(fragment) } catch { /* Exact ID comparison below. */ }
              anchors.push({ source: url, target: normalizeUrl(target), fragment })
            }
          }
        } catch {}
      }
      result.internalLinks = [...links].sort()

      const images = [...document.querySelectorAll('img')]
      result.images = images.length
      result.imagesMissingAlt = images.filter((image) => image.getAttribute('alt') === null).length
      // Fill images reserve space on their parent. Check those visually, not as missing attributes.
      result.imagesWithoutSizingHints = images.filter(image =>
        image.getAttribute('data-nimg') !== 'fill' &&
        !(Number(image.getAttribute('width')) > 0 && Number(image.getAttribute('height')) > 0)
      ).length
      if (document.querySelector('main.family-detail')) {
        result.editorialGuideHeaderImage = Boolean(document.querySelector('.family-detail__header-media img'))
      }
      dom.window.close()
    }
  } catch (error) {
    result.error = error instanceof Error ? error.message : String(error)
  }

  result.elapsedMs = Date.now() - startedAt
  if ((index + 1) % 50 === 0 || index + 1 === total) {
    console.log(`Inspected ${index + 1}/${total} sitemap URLs`)
  }
  return result
}

function duplicates(pages, field) {
  const grouped = new Map()
  for (const page of pages) {
    const value = page[field]?.trim()
    if (!value) continue
    grouped.set(value, [...(grouped.get(value) || []), page.url])
  }
  return [...grouped.entries()]
    .filter(([, urls]) => urls.length > 1)
    .map(([value, urls]) => ({ value, urls }))
}

const ids = new Map()
const anchors = []
const sitemapResponse = await request(SITEMAP_URL)
if (!sitemapResponse.ok) throw new Error(`Sitemap returned ${sitemapResponse.status}`)
const sitemapXml = await sitemapResponse.text()
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => requestedUrl(match[1]))
  .filter((url) => new URL(url).origin === ORIGIN)
if (!sitemapUrls.length) throw new Error('Empty sitemap or unexpected origin')

console.log(`Found ${sitemapUrls.length} URLs in the sitemap`)
const pages = await mapLimit(sitemapUrls, CONCURRENCY, (url, index) =>
  inspectPage(url, index, sitemapUrls.length),
)

const linkedUrls = [...new Set(pages.flatMap((page) => page.internalLinks))]
const sitemapSet = new Set(sitemapUrls.map(normalizeUrl))
const nonSitemapInternalUrls = linkedUrls.filter((url) => !sitemapSet.has(normalizeUrl(url)))
  .filter((url) => new URL(url).pathname !== '/cdn-cgi/l/email-protection')

console.log(`Checking ${nonSitemapInternalUrls.length} linked URLs outside the sitemap`)
const linkedChecks = await mapLimit(nonSitemapInternalUrls, CONCURRENCY, async (url, index) => {
  const check = { url, status: null, finalUrl: '', error: '' }
  try {
    const response = await request(url)
    check.status = response.status
    check.finalUrl = normalizeUrl(logicalUrl(response.url || url))
    await response.body?.cancel()
  } catch (error) {
    check.error = error instanceof Error ? error.message : String(error)
  }
  if ((index + 1) % 100 === 0 || index + 1 === nonSitemapInternalUrls.length) {
    console.log(`Checked ${index + 1}/${nonSitemapInternalUrls.length} linked URLs`)
  }
  return check
})

const normalizedCanonical = (page) => {
  try {
    return page.canonical ? normalizeUrl(page.canonical) : ''
  } catch {
    return page.canonical
  }
}

const inboundLinks = new Map(sitemapUrls.map((url) => [normalizeUrl(url), new Set()]))
for (const page of pages) {
  for (const link of page.internalLinks) {
    const normalizedLink = normalizeUrl(link)
    if (normalizeUrl(page.url) !== normalizedLink && inboundLinks.has(normalizedLink)) {
      inboundLinks.get(normalizedLink).add(page.url)
    }
  }
}

const findings = {
  duplicateIds: pages.flatMap((page) => page.duplicateIds.map((id) => ({ url: page.url, id }))),
  brokenLabels: pages.flatMap((page) => page.brokenLabels.map((label) => ({ url: page.url, ...label }))),
  brokenFragments: anchors.filter(({ target, fragment }) =>
    ids.has(target) && !ids.get(target).has(fragment) && fragment.toLowerCase() !== 'top'
  ),
  sitemapNon200: pages.filter((page) => page.status !== 200 || page.error).map((page) => ({
    url: page.url,
    status: page.status,
    error: page.error,
  })),
  sitemapRedirects: pages.filter((page) => page.initialStatus >= 300 && page.initialStatus < 400).map((page) => ({
    url: page.url,
    status: page.initialStatus,
    location: page.redirectLocation,
    finalUrl: page.finalUrl,
  })),
  missingTitle: pages.filter((page) => !page.title).map((page) => page.url),
  missingDescription: pages.filter((page) => !page.description).map((page) => page.url),
  missingCanonical: pages.filter((page) => !page.canonical).map((page) => page.url),
  canonicalMismatch: pages.filter((page) => page.canonical && normalizedCanonical(page) !== normalizeUrl(page.url)).map((page) => ({
    url: page.url,
    canonical: page.canonical,
  })),
  noindexInSitemap: pages.filter((page) => /noindex/i.test(page.robots)).map((page) => ({
    url: page.url,
    robots: page.robots,
  })),
  missingH1: pages.filter((page) => page.h1.length === 0).map((page) => page.url),
  multipleH1: pages.filter((page) => page.h1.length > 1).map((page) => ({ url: page.url, h1: page.h1 })),
  duplicateTitles: duplicates(pages, 'title'),
  duplicateDescriptions: duplicates(pages, 'description'),
  invalidJsonLd: pages.filter((page) => page.jsonLdTypes.includes('INVALID_JSON_LD')).map((page) => page.url),
  missingSocialPreview: pages.filter((page) =>
    !page.openGraphTitle ||
    !page.openGraphDescription ||
    !page.openGraphImage ||
    !page.twitterCard
  ).map((page) => ({
    url: page.url,
    openGraphTitle: Boolean(page.openGraphTitle),
    openGraphDescription: Boolean(page.openGraphDescription),
    openGraphImage: Boolean(page.openGraphImage),
    twitterCard: Boolean(page.twitterCard),
  })),
  orphanedSitemapPages: [...inboundLinks.entries()]
    .filter(([url, sources]) => normalizeUrl(url) !== normalizeUrl(ORIGIN) && sources.size === 0)
    .map(([url]) => url),
  missingImageAlt: pages.filter((page) => page.imagesMissingAlt > 0).map((page) => ({
    url: page.url,
    missing: page.imagesMissingAlt,
    total: page.images,
  })),
  reviewImageSizing: pages.filter(page => page.imagesWithoutSizingHints > 0).map(page => ({
    url: page.url, count: page.imagesWithoutSizingHints,
  })),
  editorialGuidesMissingHeaderImage: pages.filter((page) => page.editorialGuideHeaderImage === false).map((page) => page.url),
  brokenInternalLinks: linkedChecks.filter((check) => check.error || check.status >= 400).map((check) => ({
    ...check,
    foundOn: pages.filter((page) => page.internalLinks.includes(check.url)).map((page) => page.url),
  })),
}

const report = {
  generatedAt: new Date().toISOString(),
  origin: ORIGIN,
  fetchedFrom: LOCAL || ORIGIN,
  sitemapUrl: SITEMAP_URL,
  totals: {
    sitemapUrls: sitemapUrls.length,
    internalUrlsOutsideSitemap: nonSitemapInternalUrls.length,
    ...Object.fromEntries(Object.entries(findings).map(([key, value]) => [key, value.length])),
  },
  findings,
  pages,
  linkedChecks,
}

await writeFile(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`)
console.log(`Audit written to ${OUTPUT_PATH}`)
console.log(JSON.stringify(report.totals, null, 2))
