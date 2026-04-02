/**
 * Splits an array into smaller arrays of the given size.
 * The last chunk may be smaller if the array length is not evenly divisible.
 *
 * @param arr - The array to split
 * @param size - The size of each chunk (must be a positive integer)
 * @returns An array of chunks
 *
 * @example
 * chunk([1, 2, 3, 4, 5], 2) // → [[1, 2], [3, 4], [5]]
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  if (size <= 0) throw new RangeError('size must be a positive integer')

  const result: T[][] = []

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }

  return result
}
