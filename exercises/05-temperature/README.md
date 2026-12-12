# Exercise 05: Temperature converter

Goes with [chapter 3](../../notes/03-variables-types-and-input.md).

## Your task

Read a temperature in degrees Celsius and print it in Fahrenheit, one decimal each:

```
36.6 C = 97.9 F
```

The formula is F = C × 9 / 5 + 32.

Write your program in `main.c` in this folder.

## Example

Input:

```
0
```

Output:

```
0.0 C = 32.0 F
```

## Hints

- Be careful with `9 / 5` in C: with two whole numbers, the answer is `1`, not `1.8`. Write `9.0 / 5.0`.
- `%.1f` prints one decimal.

## Use AI the smart way

Write the version with `9 / 5` on purpose, run it, and see what happens. Then ask an AI to explain *integer division* and check: was your guess right?

## Check your work

```
tools/check.sh 05
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 04-rectangle](../04-rectangle/) · [All exercises](../) · [06-grade →](../06-grade/)
