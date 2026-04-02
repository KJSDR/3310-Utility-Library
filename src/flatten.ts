/**
 * Recursively flattens a nested array into a single flat array.
 *
 * @param arr - A potentially nested array
 * @returns A new flat array containing all values
 *
 * @example
 * flatten([1, [2, 3], [4, [5]]]) // → [1, 2, 3, 4, 5]
 */
export function flatten(arr: unknown[]): unknown[] {
  const result: unknown[] = []

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item))
    } else {
      result.push(item)
    }
  }

  return result
}
