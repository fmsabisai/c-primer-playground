# Exercise 08: Times table

Goes with [chapter 5](../../notes/05-loops.md).

## Your task

Read a whole number `n` and print its times table from 1 to 12:

```
7 x 1 = 7
7 x 2 = 14
...
7 x 12 = 84
```

Write your program in `main.c` in this folder.

## Example

Input:

```
7
```

Output:

```
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
7 x 11 = 77
7 x 12 = 84
```

## Hints

- A `for` loop from 1 to 12: `for (int i = 1; i <= 12; i++)`.
- Print `n`, ` x `, `i`, ` = ` and the product in one `printf`.

## Use AI the smart way

Ask an AI to *trace* your loop: "Show me the value of i on each pass of this loop." Then check it by adding a `printf` yourself.

## Check your work

```
tools/check.sh 08
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 07-leap-year](../07-leap-year/) · [All exercises](../) · [09-fizzbuzz →](../09-fizzbuzz/)
