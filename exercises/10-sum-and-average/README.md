# Exercise 10: Sum and average

Goes with [chapter 5](../../notes/05-loops.md).

## Your task

Read decimal numbers until the input ends, then print how many there were, their sum and their average:

```
Count: 6
Sum: 108.00
Average: 18.00
```

If there are no numbers at all, print `No numbers entered`.

Write your program in `main.c` in this folder.

## Example

Input:

```
4 8 15 16 23 42
```

Output:

```
Count: 6
Sum: 108.00
Average: 18.00
```

## Hints

- `scanf` returns how many values it read. Keep reading while it returns 1: `while (scanf("%lf", &x) == 1)`.
- When typing input yourself, end it with Ctrl+D (Linux, Mac, Codespaces) or Ctrl+Z then Enter (Windows).
- Check for zero numbers before you divide.

## Use AI the smart way

Ask an AI: *"What does scanf return, and what is EOF?"* Then test it: print what `scanf` returns at the end of the input.

## Check your work

```
tools/check.sh 10
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 09-fizzbuzz](../09-fizzbuzz/) · [All exercises](../) · [11-prime-check →](../11-prime-check/)
