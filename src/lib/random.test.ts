import assert from 'node:assert/strict'
import { test } from 'node:test'
import { randomItem, randomOtherItem } from './random.ts'

test('every item is about equally likely', () => {
  const counts = { a: 0, b: 0, c: 0, d: 0 }
  for (let i = 0; i < 40_000; i++) {
    const item = randomItem(['a', 'b', 'c', 'd'] as const)
    if (item) counts[item]++
  }
  // Expected 10,000 each, with a standard deviation of about 87.
  for (const count of Object.values(counts)) assert.ok(Math.abs(count - 10_000) < 700)
})

test('randomOtherItem does not repeat the previous item', () => {
  for (let i = 0; i < 200; i++) assert.notEqual(randomOtherItem(['a', 'b', 'c'], 'b'), 'b')
})

test('a single item can repeat, and an empty list gives nothing', () => {
  assert.equal(randomOtherItem(['a'], 'a'), 'a')
  assert.equal(randomItem([]), undefined)
  assert.equal(randomOtherItem([], 'a'), undefined)
})
