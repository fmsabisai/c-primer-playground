# Exercise 12: Factorial

Goes with [chapter 6](../../notes/06-functions.md).

## Your task

Write the function `unsigned long long factorial(int n)`. Read one whole number and print its factorial:

```
5! = 120
```

For numbers below 0 or above 20, print `Please enter a number from 0 to 20` (21! is too big even for `unsigned long long`).

Write your program in `main.c` in this folder.

## Example

Input:

```
5
```

Output:

```
5! = 120
```

## Hints

- 0! is 1.
- Print an `unsigned long long` with `%llu`.
- You can write `factorial` with a loop or by calling itself (recursion). Try both.

## Use AI the smart way

Ask an AI: *"What happens in C when an integer gets too big?"* Then try printing 25! with your function and see.

## Check your work

```
tools/check.sh 12
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 11-prime-check](../11-prime-check/) · [All exercises](../) · [13-array-stats →](../13-array-stats/)
