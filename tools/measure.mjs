import { chromium } from 'playwright'
const [url, w, js] = process.argv.slice(2)
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: +w, height: 900 } })
await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500)
console.log(JSON.stringify(await p.evaluate(js)))
await b.close()
