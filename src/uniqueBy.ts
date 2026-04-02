/**
 * Returns a new array with duplicates removed, where uniqueness is determined
 * by the value returned from a key function. Only the first occurrence of each
 * key is kept; the original order is preserved.
 *
 * @param arr - The array to deduplicate
 * @param keyFn - A function that produces a comparable key for each element
 * @returns A new array with duplicates removed
 *
 * @example
 * const users = [
 *   { id: 1, name: 'Ana' },
 *   { id: 2, name: 'Bob' },
 *   { id: 1, name: 'Ana' },
 * ]
 * uniqueBy(users, u => u.id) // → [{ id: 1, name: 'Ana' }, { id: 2, name: 'Bob' }]
 */
export function uniqueBy<T>(arr: T[], keyFn: (item: T) => unknown): T[] {
  const seen = new Set<unknown>()
  const result: T[] = []

  for (const item of arr) {
    const key = keyFn(item)
    if (!seen.has(key)) {
      seen.add(key)
      result.push(item)
    }
  }

  return result
}
