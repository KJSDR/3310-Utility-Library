/**
 * Groups the elements of an array by the key returned by a key function.
 *
 * @param arr - The array to group
 * @param keyFn - A function that produces a string key for each element
 * @returns An object mapping each key to the array of elements that produced it
 *
 * @example
 * const users = [
 *   { name: 'Ana', role: 'admin' },
 *   { name: 'Bob', role: 'user' },
 *   { name: 'Cara', role: 'admin' },
 * ]
 * groupBy(users, u => u.role)
 * // → { admin: [Ana, Cara], user: [Bob] }
 */
export function groupBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, T[]> {
  const result: Record<string, T[]> = {}

  for (const item of arr) {
    const key = keyFn(item)
    if (result[key] === undefined) {
      result[key] = []
    }
    result[key].push(item)
  }

  return result
}
