import { JSDOM } from 'jsdom'
import { writeFile } from 'node:fs/promises'

// Render an unsent, recipient-free draft from a running local preview.
const port = Number(process.env.PORT || 3088)
const response = await fetch(`http://127.0.0.1:${port}/friday/`, { redirect: 'error' })
if (!response.ok) throw new Error('Briefing unavailable. Start the local site first.')
const { document } = new JSDOM(await response.text()).window
const main = document.querySelector('main.briefing')
if (!main || main.querySelectorAll('section').length < 2) throw new Error('Incomplete briefing')
main.querySelectorAll('script,style,.quick-links').forEach((el) => el.remove())
main.querySelector('p')?.remove()
main.querySelector('p:last-of-type')?.remove()
main.querySelectorAll('a').forEach((link) => {
  const url = new URL(link.getAttribute('href'), 'https://expats.fi')
  if (url.origin !== 'https://expats.fi') throw new Error('Unexpected link in draft')
  link.setAttribute('href', url.toString())
  link.setAttribute('style', 'color:#003580;font-weight:600')
})
main.querySelectorAll('section').forEach((el) => el.setAttribute('style', 'padding:14px 0;border-bottom:1px solid #d6e0e5'))
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Expats.fi · Friday briefing</title><body style="background:#faf8f1;color:#122844;font:16px/1.5 Arial,sans-serif"><div style="max-width:600px;margin:auto;padding:24px"><b style="color:#003580">EXPATS.FI</b>${main.innerHTML}<hr><p>You chose the Friday briefing on Expats.fi. <a href="https://expats.fi/account/#account-details">Manage your email preferences</a></p></div></body></html>`
const output = process.argv[2] || 'friday-draft.html'
await writeFile(output, html, { flag: 'wx' })
console.log('Saved an unsent HTML draft to', output)
