/**
 * Splits an array into two arrays based on a predicate.
 * The first array contains elements for which the predicate returns true,
 * and the second contains those for which it returns false.
 *
 * @param arr - The array to partition
 * @param predicate - A function that tests each element
 * @returns A tuple of [passing, failing] arrays
 *
 * @example
 * partition([1, 2, 3, 4], n => n % 2 === 0) // → [[2, 4], [1, 3]]
 */
export function partition<T>(arr: T[], predicate: (item: T) => boolean): [T[], T[]] {
  const pass: T[] = []
  const fail: T[] = []

  for (const item of arr) {
    if (predicate(item)) {
      pass.push(item)
    } else {
      fail.push(item)
    }
  }

  return [pass, fail]
}
