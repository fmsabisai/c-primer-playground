# Exercise 13: Array statistics

Goes with [chapter 7](../../notes/07-arrays-and-strings.md).

## Your task

Read a count `n`, then `n` whole numbers. Store them in an array and print the largest, the smallest, and all of them in reverse order:

```
Largest: 9
Smallest: -2
Reversed: 4 9 -2 7
```

If `n` is not between 1 and 100, print `Please enter between 1 and 100 numbers`.

Write your program in `main.c` in this folder.

## Example

Input:

```
4
7 -2 9 4
```

Output:

```
Largest: 9
Smallest: -2
Reversed: 4 9 -2 7
```

## Hints

- Declare `int values[100];` and only use the first `n` places.
- Start the largest and smallest at `values[0]`, not at 0. Why? Look at the test with only negative numbers.
- To reverse, loop from `n - 1` down to 0.

## Use AI the smart way

If a test fails, ask an AI to explain *array index out of bounds* and check whether your loops stay inside the array.

## Check your work

```
tools/check.sh 13
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 12-factorial](../12-factorial/) · [All exercises](../) · [14-palindrome →](../14-palindrome/)
