# Exercise 14: Palindromes

Goes with [chapter 7](../../notes/07-arrays-and-strings.md).

## Your task

Read lines of text until the input ends. For each line, print `Palindrome` if it reads the same forwards and backwards, otherwise `Not a palindrome`. Ignore capital letters, spaces and punctuation: only letters and digits count.

```
Never odd or even  ->  Palindrome
Namibia            ->  Not a palindrome
```

Write your program in `main.c` in this folder.

## Example

Input:

```
racecar
UNAM
```

Output:

```
Palindrome
Not a palindrome
```

## Hints

- First copy only the letters and digits, in lower case, into a second string. `isalnum` and `tolower` from `<ctype.h>` help.
- Then compare the first and last characters, moving inwards.
- `while (fgets(line, sizeof line, stdin) != NULL)` reads lines until the input ends.

## Use AI the smart way

Ask an AI for *five tricky palindrome test cases*. Add them as new `.in` and `.out` files in the `tests` folder.

## Check your work

```
tools/check.sh 14
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 13-array-stats](../13-array-stats/) · [All exercises](../) · [15-word-count →](../15-word-count/)
