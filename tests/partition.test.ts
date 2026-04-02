import { describe, test, expect } from 'vitest'
import { partition } from '../src/partition'

describe('partition', () => {
  test('splits numbers into even and odd', () => {
    expect(partition([1, 2, 3, 4], n => n % 2 === 0)).toEqual([[2, 4], [1, 3]])
  })

  test('preserves the original order of elements', () => {
    expect(partition([5, 1, 4, 2, 3], n => n > 3)).toEqual([[5, 4], [1, 2, 3]])
  })

  test('all elements pass — second array is empty', () => {
    expect(partition([2, 4, 6], n => n % 2 === 0)).toEqual([[2, 4, 6], []])
  })

  test('no elements pass — first array is empty', () => {
    expect(partition([1, 3, 5], n => n % 2 === 0)).toEqual([[], [1, 3, 5]])
  })

  test('returns two empty arrays for empty input', () => {
    expect(partition([], () => true)).toEqual([[], []])
  })

  test('does not modify the original array', () => {
    const original = [1, 2, 3]
    partition(original, n => n > 1)
    expect(original).toEqual([1, 2, 3])
  })
})
