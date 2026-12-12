# Exercise 06: Grade calculator

Goes with [chapter 4](../../notes/04-making-decisions.md).

## Your task

Read a whole-number mark and print its grade:

| Mark | Output |
|---|---|
| 80 to 100 | `Grade: A` |
| 70 to 79 | `Grade: B` |
| 60 to 69 | `Grade: C` |
| 50 to 59 | `Grade: D` |
| 0 to 49 | `Grade: F` |
| anything else | `Invalid mark` |

(This scale is an example for practice, not an official UNAM rule.)

Write your program in `main.c` in this folder.

## Example

Input:

```
85
```

Output:

```
Grade: A
```

## Hints

- Check for invalid marks first, then go from the highest grade down with `else if`.
- The tests include the edges: 80, 79, 50, 49, 0, 100. Edges are where bugs hide.

## Use AI the smart way

Before you run the tests, ask an AI: *"What test cases should I use for a grade calculator?"* Compare its list with the ten in the `tests` folder.

## Check your work

```
tools/check.sh 06
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 05-temperature](../05-temperature/) · [All exercises](../) · [07-leap-year →](../07-leap-year/)
