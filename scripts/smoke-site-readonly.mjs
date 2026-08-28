import { strict as assert } from 'node:assert'
import { existsSync, readFileSync } from 'node:fs'
import vm from 'node:vm'
import { currentWebSignalsCatalog, styleSkillSpecCatalog } from '../src/style-atlas-catalog.mjs'

const read = (relative) => readFileSync(new URL(`../${relative}`, import.meta.url), 'utf8')
const styles = JSON.parse(read('dist/data/style-catalog.json'))
const signals = JSON.parse(read('dist/data/current-signals.json'))
const ecosystem = JSON.parse(read('dist/data/atlas-ecosystem.json'))
const styleIds = styles.map((item) => item.id)

assert.equal(new Set(styleIds).size, styles.length, 'Rendered style ids must be unique')
assert.deepEqual(new Set(styleIds), new Set(Object.keys(styleSkillSpecCatalog)), 'Every rendered style needs a source skill spec')
assert.deepEqual(signals.map((item) => item.id), currentWebSignalsCatalog.map((item) => item.id), 'Rendered signals must match source order')
assert.ok(ecosystem.length > 0, 'Atlas ecosystem data must not be empty')

for (const page of ['dist/index.html', 'dist/browse/index.html', 'dist/selector/index.html', 'dist/about/index.html']) {
  const html = read(page)
  assert.match(html, /<title>[^<]+<\/title>/, `${page} needs a title`)
  assert.match(html, /https:\/\/webdesign\.zondev\.top/, `${page} needs the production origin`)
}
const appScript = read('dist/app.js')
const sourceAppScript = read('src/app.js')
assert.match(sourceAppScript, /selectNodeContents\(target\)/, 'Clipboard denial must select the original prompt')
assert.match(sourceAppScript, /role", "alert"/, 'Clipboard denial must announce manual recovery')
assert.match(sourceAppScript, /image-fallback/, 'Broken images must render a local fallback')
assert.match(read('scripts/build-site.mjs'), /这个页面不存在/, 'The source build must provide a recovery 404')
if (existsSync(new URL('../dist/404.html', import.meta.url))) {
  const notFound = read('dist/404.html')
  assert.match(notFound, /这个页面不存在/)
  assert.match(notFound, /href="\/browse\/"/)
  assert.match(notFound, /href="\/selector\/"/)
}
for (const style of styles) {
  const detail = read(`dist/browse/${style.slug}/index.html`)
  assert.match(detail, new RegExp(style.nameZh.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.ok(read(`dist/downloads/${style.slug}.md`).length > 100, `${style.slug} needs a downloadable skill packet`)
}
new vm.Script(appScript)

console.log(`webdesign readonly smoke passed: ${styles.length} styles, ${signals.length} signals, ${ecosystem.length} ecosystem entries`)
