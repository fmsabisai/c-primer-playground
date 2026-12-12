# Exercise 07: Leap year

Goes with [chapter 4](../../notes/04-making-decisions.md).

## Your task

Read a year and say whether it is a leap year:

```
2024 is a leap year
1900 is not a leap year
```

A year is a leap year if it divides by 4, except that years dividing by 100 are not, except that years dividing by 400 are.

Write your program in `main.c` in this folder.

## Example

Input:

```
2024
```

Output:

```
2024 is a leap year
```

## Hints

- `year % 4 == 0` is true when `year` divides by 4.
- Combine conditions with `&&` (and) and `||` (or). Brackets make your meaning clear.

## Use AI the smart way

Write the condition in plain English first, then in C. If you ask an AI for help, ask it to check your English description, not to write the C.

## Check your work

```
tools/check.sh 07
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 06-grade](../06-grade/) · [All exercises](../) · [08-times-table →](../08-times-table/)
