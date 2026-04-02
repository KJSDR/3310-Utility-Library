import { describe, test, expect } from 'vitest'
import { groupBy } from '../src/groupBy'

describe('groupBy', () => {
  test('groups objects by a string property', () => {
    const users = [
      { name: 'Ana', role: 'admin' },
      { name: 'Bob', role: 'user' },
      { name: 'Cara', role: 'admin' },
    ]
    expect(groupBy(users, u => u.role)).toEqual({
      admin: [
        { name: 'Ana', role: 'admin' },
        { name: 'Cara', role: 'admin' },
      ],
      user: [{ name: 'Bob', role: 'user' }],
    })
  })

  test('groups numbers by a computed key', () => {
    expect(groupBy([1, 2, 3, 4, 5], n => (n % 2 === 0 ? 'even' : 'odd'))).toEqual({
      odd: [1, 3, 5],
      even: [2, 4],
    })
  })

  test('returns empty object for empty input', () => {
    expect(groupBy([], x => String(x))).toEqual({})
  })

  test('does not modify the original array', () => {
    const original = [{ name: 'Ana', role: 'admin' }]
    groupBy(original, u => u.role)
    expect(original).toEqual([{ name: 'Ana', role: 'admin' }])
  })

  test('all elements in same group when key function is constant', () => {
    expect(groupBy([1, 2, 3], () => 'all')).toEqual({ all: [1, 2, 3] })
  })
})
