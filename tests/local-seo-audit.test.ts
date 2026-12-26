import test from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createServer, type RequestListener } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const script = join(process.cwd(), 'scripts/seo-audit.mjs')
test('local audit never follows off-site redirects and resolves canonical paths and anchors', async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'expats-seo-test-'))
  t.after(() => rm(temp, { recursive: true, force: true }))
  const output = join(temp, 'report.json')
  const listen = async (handler: RequestListener) => {
    const server = createServer(handler)
    await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
    t.after(() => {
      server.close()
    })
    const addr = server.address()
    assert.ok(addr && typeof addr !== 'string')
    return addr.port
  }
  let crossedOrigin = false
  const otherPort = await listen((_req, res) => {
    crossedOrigin = true
    res.end()
  })
  const port = await listen((req, res) => {
    if (req.url === '/sitemap.xml') {
      res.end(
        '<urlset><url><loc>https://expats.fi/</loc></url><url><loc>https://expats.fi/guide/</loc></url></urlset>',
      )
    } else if (req.url === '/outside') {
      res.writeHead(302, { Location: 'http://127.0.0.1:' + otherPort + '/off-site' })
      res.end()
    } else if (req.url === '/old') {
      res.writeHead(308, { Location: 'https://expats.fi/guide/' })
      res.end()
    } else {
      res.setHeader('content-type', 'text/html')
      res.end(
        '<link rel="canonical" href="https://expats.fi' +
          req.url +
          '"><main>' +
          (req.url === '/'
            ? '<a href="/guide/#real">A</a><a href="/guide/#missing">B</a><a href="/outside/">C</a><a href="/old">D</a>'
            : '<h1 id="real">Hello</h1><label for="amount">Enter amount</label><input id="amount" aria-describedby="real help"><div id="amount"></div>') +
          '</main>',
      )
    }
  })
  await run(process.execPath, [script, '--local=' + port, output], { timeout: 30000 })
  const report = JSON.parse(await readFile(output, 'utf8'))
  assert.equal(crossedOrigin, false)
  assert.equal(report.totals.canonicalMismatch, 0)
  assert.equal(report.totals.sitemapUrls, 2)
  assert.equal(report.totals.brokenInternalLinks, 1)
  assert.match(report.findings.brokenInternalLinks[0].error, /Refused off-site/)
  assert.equal(report.totals.duplicateIds, 1)
  assert.equal(report.findings.duplicateIds[0].id, 'amount')
  assert.equal(report.totals.brokenLabels, 1)
  assert.equal(report.findings.brokenLabels[0].ref, 'help')
  assert.equal(report.totals.brokenFragments, 1)
  assert.equal(report.findings.brokenFragments[0].fragment, 'missing')
})
test('invalid local options fail before sending any request', async () => {
  await assert.rejects(run(process.execPath, [script, '--local=99999']), /Usage/)
})
