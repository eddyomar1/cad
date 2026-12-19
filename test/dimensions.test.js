import test from 'node:test'
import assert from 'node:assert/strict'
import { parsePositiveDimension, toUnit } from '../src/lib/dimensions.js'

for (const [unit, value, expected] of [
  ['mm', '125.5', 0.1255],
  ['cm', '12.5', 0.125],
  ['m', '1.25', 1.25],
]) {
  test(`acepta una anchura decimal positiva en ${unit}`, () => {
    assert.equal(parsePositiveDimension(value, unit), expected)
    assert.equal(toUnit(expected, unit), Number(value))
  })
}

for (const unit of ['mm', 'cm', 'm']) {
  for (const value of ['', '0', '-2', 'Infinity', 'texto']) {
    test(`rechaza ${JSON.stringify(value)} como anchura en ${unit}`, () => {
      assert.equal(parsePositiveDimension(value, unit), null)
    })
  }
}
