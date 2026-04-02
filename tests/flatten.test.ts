import { describe, test, expect } from 'vitest'
import { flatten } from '../src/flatten'

describe('flatten', () => {
  test('flattens a singly-nested array', () => {
    expect(flatten([1, [2, 3], [4, 5]])).toEqual([1, 2, 3, 4, 5])
  })

  test('flattens deeply nested arrays', () => {
    expect(flatten([1, [2, 3], [4, [5]]])).toEqual([1, 2, 3, 4, 5])
  })

  test('returns a copy of an already-flat array', () => {
    expect(flatten([1, 2, 3])).toEqual([1, 2, 3])
  })

  test('returns empty array for empty input', () => {
    expect(flatten([])).toEqual([])
  })

  test('handles arrays nested many levels deep', () => {
    expect(flatten([[[[[1]]]]])).toEqual([1])
  })

  test('does not modify the original array', () => {
    const original = [1, [2, 3]]
    flatten(original)
    expect(original).toEqual([1, [2, 3]])
  })
})
