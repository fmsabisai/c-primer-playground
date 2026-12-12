# Exercise 11: Prime numbers

Goes with [chapter 6](../../notes/06-functions.md).

## Your task

Write the function `int is_prime(int n)` that returns 1 if `n` is prime and 0 if not. Then read whole numbers until the input ends, and for each one print:

```
7 is prime
8 is not prime
```

Numbers below 2 are not prime.

Write your program in `main.c` in this folder.

## Example

Input:

```
2 3 4 17
```

Output:

```
2 is prime
3 is prime
4 is not prime
17 is prime
```

## Hints

- Try dividing `n` by every number from 2 upwards. If one divides evenly, `n` is not prime.
- You only need to try divisors `d` while `d * d <= n`.
- Let `main` do the reading and printing, and `is_prime` only the deciding.

## Use AI the smart way

Once your version passes, ask an AI to review it: *"Is this is_prime function correct and clear? Don't rewrite it, just point out problems."*

## Check your work

```
tools/check.sh 11
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 10-sum-and-average](../10-sum-and-average/) · [All exercises](../) · [12-factorial →](../12-factorial/)
