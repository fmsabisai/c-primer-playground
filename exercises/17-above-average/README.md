# Exercise 17: Above average

Goes with [chapter 8](../../notes/08-pointers-and-memory.md).

## Your task

Read a count `n`, then `n` decimal numbers. Store them in memory you get from `malloc`, work out the average, and print it and every number above it, in their original order, two decimals each:

```
Average: 5.00
Above average: 8.00 6.50
```

If no number is above the average, print `Above average: none`. If `n` is less than 1, print `Nothing to do`.

Write your program in `main.c` in this folder.

## Example

Input:

```
4
2 8 3.5 6.5
```

Output:

```
Average: 5.00
Above average: 8.00 6.50
```

## Hints

- `double *values = malloc(n * sizeof *values);` gets room for `n` doubles.
- Always check that `malloc` did not return `NULL`.
- Every `malloc` needs a matching `free(values);` when you are done.

## Use AI the smart way

Leave out the `free` on purpose and run `tools/check.sh 17` in a Codespace. AddressSanitizer reports the leak. Ask an AI to explain the report line by line.

## Check your work

```
tools/check.sh 17
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 16-sort-three](../16-sort-three/) · [All exercises](../) · [18-student-records →](../18-student-records/)
