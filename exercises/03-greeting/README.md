# Exercise 03: Greeting

Goes with [chapter 3](../../notes/03-variables-types-and-input.md).

## Your task

Read one line of text, a person's full name, and greet them:

```
Hello, <name>! Welcome to C programming.
```

The name can contain spaces. Do not print a prompt such as `Enter your name:` (see [why](#why-no-prompts)).

Write your program in `main.c` in this folder.

## Example

Input:

```
Ndapewa Shikongo
```

Output:

```
Hello, Ndapewa Shikongo! Welcome to C programming.
```

## Hints

- `scanf("%s", ...)` stops at the first space. Use `fgets(name, sizeof name, stdin)` to read a whole line.
- `fgets` keeps the newline at the end of the line. Remove it with `name[strcspn(name, "\n")] = '\0';` (needs `#include <string.h>`).
- The last test has no newline at the end of the input. Your program should still work.

## Use AI the smart way

If your output has an unexpected line break in the middle, describe what you see to an AI and ask *why*, not for the fix. The answer teaches you how `fgets` works.

## Why no prompts?

Messages such as `Enter your name:` are friendly for a person typing, but the tests
compare everything your program prints. Real-world programs that read input from
other programs (and automatic graders) work the same way: the output must be exactly
what was asked for, nothing more. You will see this in every exercise from here on.

## Check your work

```
tools/check.sh 03
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 02-escape-sequences](../02-escape-sequences/) · [All exercises](../) · [04-rectangle →](../04-rectangle/)
