import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const catalog = JSON.parse(readFileSync(join(dist, 'data/style-catalog.json'), 'utf8'))
const signals = JSON.parse(readFileSync(join(dist, 'data/current-signals.json'), 'utf8'))
const appSource = readFileSync(join(root, 'src/app.js'), 'utf8')

assert.match(appSource, /range\.selectNodeContents\(target\)/, 'copy denial must select the original prompt')
assert.match(appSource, /feedback\.setAttribute\("role", "alert"\)/, 'copy denial must expose a visible alert')
assert.match(appSource, /请按 ⌘C \/ Ctrl\+C 手动复制/, 'copy denial must explain manual recovery')

assert.equal(catalog.length, 36, 'published atlas promise must match the 36 generated styles')
assert.equal(new Set(catalog.map((item) => item.id)).size, catalog.length, 'style IDs must be unique')
assert.equal(new Set(catalog.map((item) => item.slug)).size, catalog.length, 'style slugs must be unique')
const styleIds = new Set(catalog.map((item) => item.id))

for (const item of catalog) {
  assert.match(item.slug, /^[a-z0-9][a-z0-9-]*$/, `${item.id} slug must remain URL-safe`)
  assert.ok(item.nameZh && item.titleEn && item.summaryZh, `${item.id} must retain bilingual identity and summary`)
  assert.ok(item.cardUses.length && item.lookLike.length && item.notFor.length, `${item.id} must explain fit, traits and exclusion`)
  assert.ok(item.references.length > 0, `${item.id} must retain at least one source reference`)
  assert.ok(item.references.every((reference) => /^https:\/\//.test(reference.href)), `${item.id} references must use HTTPS`)

  const cover = join(dist, 'screenshots', item.cover)
  const detail = join(dist, 'browse', item.slug, 'index.html')
  const download = join(dist, 'downloads', `${item.slug}.md`)
  assert.equal(existsSync(cover), true, `${item.id} cover must exist`)
  assert.equal(existsSync(detail), true, `${item.id} detail page must exist`)
  assert.equal(existsSync(download), true, `${item.id} downloadable skill must exist`)

  const detailHtml = readFileSync(detail, 'utf8')
  const skillMarkdown = readFileSync(download, 'utf8')
  assert.match(detailHtml, new RegExp(`data-copy-target=["']style-prompt-${item.slug}["']`), `${item.id} detail must expose a copyable prompt`)
  assert.match(skillMarkdown, /## 适用场景 \/ Use When/)
  assert.match(skillMarkdown, /## 不适合做 \/ Not For/)
  assert.match(skillMarkdown, /## Prompt DNA/)
}

for (const signal of signals) {
  assert.ok(signal.styleIds.length > 0, `${signal.id} must map to at least one style`)
  for (const styleId of signal.styleIds) assert.equal(styleIds.has(styleId), true, `${signal.id} references unknown style ${styleId}`)
}

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}

function resolvePublicPath(value) {
  const pathname = value.split(/[?#]/, 1)[0]
  if (!pathname || pathname === '/') return join(dist, 'index.html')
  const target = join(dist, pathname.replace(/^\//, ''))
  if (existsSync(target)) return target
  return join(target, 'index.html')
}

const pages = walk(dist).filter((path) => path.endsWith('.html'))
for (const page of pages) {
  const html = readFileSync(page, 'utf8')
  assert.match(html, /<html[^>]+lang=["'][^"']+["']/i, `${relative(dist, page)} must declare language`)
  assert.match(html, /<meta[^>]+name=["']viewport["']/i, `${relative(dist, page)} must declare viewport`)
  assert.match(html, /<title>[^<]+<\/title>/i, `${relative(dist, page)} must declare title`)

  for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) {
    const value = match[1]
    if (!value.startsWith('/') || value.startsWith('/_vercel/')) continue
    assert.equal(existsSync(resolvePublicPath(value)), true, `${relative(dist, page)} has broken internal asset/link ${value}`)
  }
}

const emittedText = walk(dist)
  .filter((path) => /\.(?:html|json|md|js|css)$/.test(path))
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n')
assert.doesNotMatch(emittedText, /spreadsheetToken|sheetId|messageId/, 'private intake identifiers must never enter the public build')

console.log(`site integrity smoke: PASS (${catalog.length} styles; ${pages.length} pages; all local links/assets resolved)`)
