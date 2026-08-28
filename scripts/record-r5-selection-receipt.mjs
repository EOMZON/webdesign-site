import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'

const outcomes = new Set(['adopted', 'shortlisted', 'rejected'])
const stages = new Set(['brief', 'prototype', 'published'])
const entries = new Set(['selector', 'browse', 'direct'])

function arg(name) {
  const index = process.argv.indexOf(`--${name}`)
  return index >= 0 ? process.argv[index + 1] : undefined
}

const styleId = arg('style-id')
const outcome = arg('outcome')
const resultStage = arg('result-stage')
const entry = arg('entry')
const elapsedSeconds = Number(arg('elapsed-seconds'))
const reworkRounds = Number(arg('rework-rounds'))
const observedAtArg = arg('observed-at')

const catalog = JSON.parse(readFileSync(new URL('../dist/data/style-catalog.json', import.meta.url), 'utf8'))
if (!catalog.some((item) => item.id === styleId)) throw new Error(`unknown style id: ${styleId || '<missing>'}`)
if (!outcomes.has(outcome) || !stages.has(resultStage) || !entries.has(entry)) {
  throw new Error('required: --outcome adopted|shortlisted|rejected --result-stage brief|prototype|published --entry selector|browse|direct')
}
if (!Number.isInteger(elapsedSeconds) || elapsedSeconds < 1 || elapsedSeconds > 86_400) throw new Error('--elapsed-seconds must be an integer from 1 to 86400')
if (!Number.isInteger(reworkRounds) || reworkRounds < 0 || reworkRounds > 20) throw new Error('--rework-rounds must be an integer from 0 to 20')
if (observedAtArg && process.env.NODE_ENV !== 'test') throw new Error('--observed-at is only allowed in test mode; production receipts cannot be backfilled')

const observedAt = observedAtArg ? new Date(observedAtArg) : new Date()
if (Number.isNaN(observedAt.getTime())) throw new Error('--observed-at must be an ISO date-time')
const ledgerPath = process.env.DESIGN_SITE_R5_LEDGER || join(homedir(), 'Library', 'Application Support', 'CreationOS', 'design-site', 'r5-selection-receipts.json')
mkdirSync(dirname(ledgerPath), { recursive: true, mode: 0o700 })
const ledger = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, 'utf8')) : { schemaVersion: 'design-site-r5/v1', receipts: [] }
if (ledger.schemaVersion !== 'design-site-r5/v1' || !Array.isArray(ledger.receipts)) throw new Error('unsupported ledger schema')

const receipt = {
  receiptId: crypto.randomUUID(),
  observedAt: observedAt.toISOString(),
  styleId,
  outcome,
  resultStage,
  entry,
  elapsedSeconds,
  reworkRounds,
}
ledger.receipts.push(receipt)
const temporaryPath = `${ledgerPath}.${process.pid}.tmp`
writeFileSync(temporaryPath, `${JSON.stringify(ledger, null, 2)}\n`, { mode: 0o600 })
chmodSync(temporaryPath, 0o600)
renameSync(temporaryPath, ledgerPath)
chmodSync(ledgerPath, 0o600)
console.log(JSON.stringify({ ledgerPath, receipt }, null, 2))
