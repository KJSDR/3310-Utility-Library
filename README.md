# Functional Utility Library

A small, zero-dependency utility library for working with arrays and objects in TypeScript. All functions are pure — they never mutate their inputs and always return the same output for the same input.

---

## Installation

```bash
npm install
```

## Running Tests

```bash
npm test
```

---

## API Reference

### `chunk(array, size)`

Splits an array into smaller arrays of the given size. The last chunk may be smaller if the array length is not evenly divisible by `size`.

**Parameters**

| Name    | Type     | Description                        |
| ------- | -------- | ---------------------------------- |
| `array` | `T[]`    | The array to split                 |
| `size`  | `number` | The maximum length of each chunk   |

**Returns:** `T[][]`

**Example**

```ts
import { chunk } from './src'

chunk([1, 2, 3, 4, 5], 2)
// → [[1, 2], [3, 4], [5]]

chunk(['a', 'b', 'c', 'd'], 3)
// → [['a', 'b', 'c'], ['d']]
```

---

### `groupBy(array, keyFn)`

Groups the elements of an array into an object keyed by the value returned by `keyFn`.

**Parameters**

| Name     | Type                     | Description                                      |
| -------- | ------------------------ | ------------------------------------------------ |
| `array`  | `T[]`                    | The array to group                               |
| `keyFn`  | `(item: T) => string`    | A function that returns the group key for an item|

**Returns:** `Record<string, T[]>`

**Example**

```ts
import { groupBy } from './src'

const users = [
  { name: 'Ana', role: 'admin' },
  { name: 'Bob', role: 'user' },
  { name: 'Cara', role: 'admin' },
]

groupBy(users, u => u.role)
// → {
//     admin: [{ name: 'Ana', role: 'admin' }, { name: 'Cara', role: 'admin' }],
//     user:  [{ name: 'Bob', role: 'user' }]
//   }
```

---

### `partition(array, predicate)`

Splits an array into two arrays. The first contains items for which `predicate` returns `true`; the second contains the rest.

**Parameters**

| Name        | Type                      | Description                                  |
| ----------- | ------------------------- | -------------------------------------------- |
| `array`     | `T[]`                     | The array to partition                       |
| `predicate` | `(item: T) => boolean`    | A function that tests each element           |

**Returns:** `[T[], T[]]` — a tuple of `[passing, failing]`

**Example**

```ts
import { partition } from './src'

partition([1, 2, 3, 4, 5], n => n % 2 === 0)
// → [[2, 4], [1, 3, 5]]
```

---

### `uniqueBy(array, keyFn)`

Returns a new array with duplicates removed. Uniqueness is determined by the value returned from `keyFn`. Only the first occurrence of each key is kept and the original order is preserved.

**Parameters**

| Name     | Type                      | Description                                           |
| -------- | ------------------------- | ----------------------------------------------------- |
| `array`  | `T[]`                     | The array to deduplicate                              |
| `keyFn`  | `(item: T) => unknown`    | A function that returns a comparable key for an item  |

**Returns:** `T[]`

**Example**

```ts
import { uniqueBy } from './src'

const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Ana' },
]

uniqueBy(users, u => u.id)
// → [{ id: 1, name: 'Ana' }, { id: 2, name: 'Bob' }]
```

---

### `flatten(array)`

Recursively flattens a nested array into a single flat array.

**Parameters**

| Name    | Type         | Description              |
| ------- | ------------ | ------------------------ |
| `array` | `unknown[]`  | A potentially nested array |

**Returns:** `unknown[]`

**Example**

```ts
import { flatten } from './src'

flatten([1, [2, 3], [4, [5]]])
// → [1, 2, 3, 4, 5]

flatten([[[1]], [2], 3])
// → [1, 2, 3]
```
