import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const directory = mkdtempSync(join(tmpdir(), 'design-site-r5-smoke-'))
const ledger = join(directory, 'ledger.json')
const recorder = new URL('./record-r5-selection-receipt.mjs', import.meta.url)
function run(args, expectedStatus = 0) {
  const result = spawnSync(process.execPath, [recorder.pathname, ...args], {
    encoding: 'utf8',
    env: { ...process.env, NODE_ENV: 'test', DESIGN_SITE_R5_LEDGER: ledger },
  })
  assert.equal(result.status, expectedStatus, result.stderr || result.stdout)
}

run([
  '--style-id', 'swiss-typographic-grid', '--outcome', 'adopted', '--result-stage', 'prototype',
  '--entry', 'selector', '--elapsed-seconds', '900', '--rework-rounds', '1',
  '--observed-at', '2026-08-26T12:00:00.000Z',
])
const data = JSON.parse(readFileSync(ledger, 'utf8'))
assert.equal(data.receipts.length, 1)
assert.deepEqual(Object.keys(data.receipts[0]).sort(), [
  'elapsedSeconds', 'entry', 'observedAt', 'outcome', 'receiptId', 'resultStage', 'reworkRounds', 'styleId',
].sort())
assert.equal(statSync(ledger).mode & 0o777, 0o600)
run(['--style-id', '../unknown', '--outcome', 'adopted', '--result-stage', 'brief', '--entry', 'direct', '--elapsed-seconds', '20', '--rework-rounds', '0'], 1)
run(['--style-id', 'swiss-typographic-grid', '--outcome', 'liked', '--result-stage', 'brief', '--entry', 'direct', '--elapsed-seconds', '20', '--rework-rounds', '0'], 1)
run(['--style-id', 'swiss-typographic-grid', '--outcome', 'adopted', '--result-stage', 'brief', '--entry', 'direct', '--elapsed-seconds', '20', '--rework-rounds', '21'], 1)
console.log('Design Site R5 receipt smoke: PASS (catalog allowlist, schema, bounds, owner-only ledger)')
