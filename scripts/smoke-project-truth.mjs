import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const manifest = read("creationos.project.yaml")
const project = read("PROJECT.md")
const site = read("src/site-data.mjs")
const built = read("dist/index.html")

assert.match(manifest, /id: design-site/)
assert.match(manifest, /sourceBranch: codex\/poker-style-template/)
assert.match(manifest, /vercelProject: design-site/)
assert.match(project, /design-site.*看图选型入口/)
assert.match(site, /Design Zondev/)
assert.match(site, /https:\/\/design\.zondev\.top/)
assert.match(built, /36 种网页风格/)
for (const path of ["dist/browse/index.html", "dist/selector/index.html", "dist/about/index.html", "dist/movements/index.html"]) {
  assert.equal(existsSync(new URL(`../${path}`, import.meta.url)), true, `${path} must exist`)
}

console.log("project truth smoke: PASS")
