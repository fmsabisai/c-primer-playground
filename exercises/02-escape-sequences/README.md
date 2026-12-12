# Exercise 02: Escape sequences

Goes with [chapter 2](../../notes/02-your-first-program.md).

## Your task

Print this text exactly. The last three lines of the list start with a **tab**, not spaces.

```
Welcome to "C Primer" at UNAM!
Your files live in C:\Users\student\c-primer
Lessons:
	1. printf
	2. Escape sequences
100% ready to code.
```

Write your program in `main.c` in this folder.

## Hints

- Inside a string, `\"` prints a double quote and `\\` prints one backslash.
- `\t` prints a tab.
- In `printf`, `%` starts a format code. Print a real percent sign with `%%`.

## Use AI the smart way

Ask an AI: *"Give me a table of C escape sequences with an example of each."* Check its answer against [cppreference](https://en.cppreference.com/w/c/language/escape).

## Check your work

```
tools/check.sh 02
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 01-hello-world](../01-hello-world/) · [All exercises](../) · [03-greeting →](../03-greeting/)
