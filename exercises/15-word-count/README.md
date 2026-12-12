# Exercise 15: Word count

Goes with [chapter 7](../../notes/07-arrays-and-strings.md).

## Your task

Read all of the input and count its lines, words and characters, like the `wc` tool:

```
Lines: 2
Words: 9
Characters: 47
```

- A line ends with a newline character `\n`.
- A word is a group of characters with no spaces, tabs or newlines inside.
- Every character counts, including spaces and newlines.

Write your program in `main.c` in this folder.

## Example

Input:

```
The quick brown fox
jumps over the lazy dog
```

Output:

```
Lines: 2
Words: 9
Characters: 44
```

## Hints

- Read one character at a time: `int c; while ((c = getchar()) != EOF)`. Note that `c` is an `int`, not a `char`.
- Keep a flag that says whether you are inside a word. A new word starts when you go from outside to inside.

## Use AI the smart way

Ask an AI why `getchar` returns an `int` and not a `char`. It is a classic C question, and the answer explains how `EOF` works.

## Check your work

```
tools/check.sh 15
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 14-palindrome](../14-palindrome/) · [All exercises](../) · [16-sort-three →](../16-sort-three/)
