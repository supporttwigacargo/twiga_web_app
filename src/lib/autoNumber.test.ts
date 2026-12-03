import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeDocumentPrefix, previewDatedNumber, previewRunningNumber } from './autoNumber.ts'

test('dated document numbers follow PREFIX-YYYYMMDD-0001', () => {
  assert.equal(previewDatedNumber('TSC-SHP', new Date(2026, 11, 1)), 'TSC-SHP-20261201-0001')
  assert.equal(previewDatedNumber('TSC-INV', new Date(2026, 0, 9), 42), 'TSC-INV-20260109-0042')
})

test('customer numbers are undated running numbers', () => {
  assert.equal(previewRunningNumber('TSC-CUS'), 'TSC-CUS-0001')
  assert.equal(previewRunningNumber('TSC-CUS', 12345), 'TSC-CUS-12345')
})

test('prefixes are normalised the same way as on the server', () => {
  assert.equal(normalizeDocumentPrefix(' tsc-rcp '), 'TSC-RCP')
  assert.equal(normalizeDocumentPrefix('tsc--pl/'), 'TSC-PL')
})
