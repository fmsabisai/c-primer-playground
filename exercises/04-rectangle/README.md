# Exercise 04: Rectangle

Goes with [chapter 3](../../notes/03-variables-types-and-input.md).

## Your task

Read a rectangle's length and width (decimal numbers) and print its area and perimeter, each with two digits after the decimal point:

```
Area: 20.00
Perimeter: 18.00
```

Write your program in `main.c` in this folder.

## Example

Input:

```
4 5
```

Output:

```
Area: 20.00
Perimeter: 18.00
```

## Hints

- Use `double` for decimal numbers and read them with `scanf("%lf", &length)`.
- `printf("%.2f", x)` prints `x` with two decimals.
- The perimeter is `2 * (length + width)`.

## Use AI the smart way

Ask an AI: *"Why does scanf need & before the variable but printf does not?"* You will meet the full answer in the chapter on pointers.

## Check your work

```
tools/check.sh 04
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 03-greeting](../03-greeting/) · [All exercises](../) · [05-temperature →](../05-temperature/)
