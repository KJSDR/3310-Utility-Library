import { describe, test, expect } from 'vitest'
import { uniqueBy } from '../src/uniqueBy'

describe('uniqueBy', () => {
  test('removes duplicate objects by id', () => {
    const users = [
      { id: 1, name: 'Ana' },
      { id: 2, name: 'Bob' },
      { id: 1, name: 'Ana' },
    ]
    expect(uniqueBy(users, u => u.id)).toEqual([
      { id: 1, name: 'Ana' },
      { id: 2, name: 'Bob' },
    ])
  })

  test('keeps only the first occurrence of each key', () => {
    const items = [
      { id: 1, val: 'first' },
      { id: 1, val: 'second' },
    ]
    expect(uniqueBy(items, i => i.id)).toEqual([{ id: 1, val: 'first' }])
  })

  test('preserves original order', () => {
    const input = [
      { id: 3 },
      { id: 1 },
      { id: 2 },
      { id: 1 },
    ]
    expect(uniqueBy(input, i => i.id)).toEqual([{ id: 3 }, { id: 1 }, { id: 2 }])
  })

  test('returns empty array for empty input', () => {
    expect(uniqueBy([], x => x)).toEqual([])
  })

  test('does not modify the original array', () => {
    const original = [{ id: 1 }, { id: 1 }]
    uniqueBy(original, u => u.id)
    expect(original).toHaveLength(2)
  })

  test('works with primitive values', () => {
    expect(uniqueBy([1, 2, 1, 3, 2], n => n)).toEqual([1, 2, 3])
  })
})
