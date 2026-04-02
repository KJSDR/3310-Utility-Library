import { describe, test, expect } from 'vitest'
import { chunk } from '../src/chunk'

describe('chunk', () => {
  test('splits an even array into equal-sized chunks', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]])
  })

  test('last chunk is smaller when array length is not divisible by size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
  })

  test('chunk size equal to array length returns a single chunk', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]])
  })

  test('chunk size of 1 returns each element in its own array', () => {
    expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]])
  })

  test('does not modify the original array', () => {
    const original = [1, 2, 3, 4]
    chunk(original, 2)
    expect(original).toEqual([1, 2, 3, 4])
  })

  test('returns empty array for empty input', () => {
    expect(chunk([], 2)).toEqual([])
  })

  test('throws when size is 0 or negative', () => {
    expect(() => chunk([1, 2], 0)).toThrow(RangeError)
    expect(() => chunk([1, 2], -1)).toThrow(RangeError)
  })
})
