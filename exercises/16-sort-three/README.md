# Exercise 16: Sort three numbers

Goes with [chapter 8](../../notes/08-pointers-and-memory.md).

## Your task

Write `void swap(int *a, int *b)`, which swaps the two values that `a` and `b` point at. Read three whole numbers and use `swap` to put them in order, smallest first:

```
-4 2 9
```

Write your program in `main.c` in this folder.

## Example

Input:

```
9 2 -4
```

Output:

```
-4 2 9
```

## Hints

- Inside `swap`, `*a` is the value `a` points at. You need a temporary variable.
- Call it as `swap(&x, &y)`: `&x` is the address of `x`.
- Three compare-and-swap steps are enough: (x, y), then (y, z), then (x, y) again.

## Use AI the smart way

Draw boxes for `x`, `y` and `a`, `b` on paper. Then ask an AI to check your drawing against what the code does. Pointers make sense once you have drawn them.

## Check your work

```
tools/check.sh 16
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 15-word-count](../15-word-count/) · [All exercises](../) · [17-above-average →](../17-above-average/)
