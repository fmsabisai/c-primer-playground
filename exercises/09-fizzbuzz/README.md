# Exercise 09: FizzBuzz

Goes with [chapter 5](../../notes/05-loops.md).

## Your task

Read a whole number `n` and print the numbers from 1 to `n`, one per line, but:

- for multiples of 3, print `Fizz` instead
- for multiples of 5, print `Buzz`
- for multiples of both, print `FizzBuzz`

Write your program in `main.c` in this folder.

## Example

Input:

```
15
```

Output:

```
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

## Hints

- Check the "both" case first. Why does the order matter?
- A number that divides by both 3 and 5 divides by 15.

## Use AI the smart way

FizzBuzz is so famous that an AI will write it instantly. That is the point: write it yourself first, then compare with an AI version and decide which is clearer.

## Check your work

```
tools/check.sh 09
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 08-times-table](../08-times-table/) · [All exercises](../) · [10-sum-and-average →](../10-sum-and-average/)
