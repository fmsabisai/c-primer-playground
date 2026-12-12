# Exercises

> ▶ You can also do every exercise in your browser, with nothing to install, in
> the [**C Playground**](https://fmsabisai.github.io/c-primer-playground/).

Each folder has a task (`README.md`), a starter file (`main.c`) for your code, and
tests. Do them in order: each one uses what the one before it taught.

| # | Exercise | Chapter |
|---|---|---|
| [01](./01-hello-world/) | Hello, World! | [2](../notes/02-your-first-program.md) |
| [02](./02-escape-sequences/) | Escape sequences | [2](../notes/02-your-first-program.md) |
| [03](./03-greeting/) | Greeting | [3](../notes/03-variables-types-and-input.md) |
| [04](./04-rectangle/) | Rectangle | [3](../notes/03-variables-types-and-input.md) |
| [05](./05-temperature/) | Temperature converter | [3](../notes/03-variables-types-and-input.md) |
| [06](./06-grade/) | Grade calculator | [4](../notes/04-making-decisions.md) |
| [07](./07-leap-year/) | Leap year | [4](../notes/04-making-decisions.md) |
| [08](./08-times-table/) | Times table | [5](../notes/05-loops.md) |
| [09](./09-fizzbuzz/) | FizzBuzz | [5](../notes/05-loops.md) |
| [10](./10-sum-and-average/) | Sum and average | [5](../notes/05-loops.md) |
| [11](./11-prime-check/) | Prime numbers | [6](../notes/06-functions.md) |
| [12](./12-factorial/) | Factorial | [6](../notes/06-functions.md) |
| [13](./13-array-stats/) | Array statistics | [7](../notes/07-arrays-and-strings.md) |
| [14](./14-palindrome/) | Palindromes | [7](../notes/07-arrays-and-strings.md) |
| [15](./15-word-count/) | Word count | [7](../notes/07-arrays-and-strings.md) |
| [16](./16-sort-three/) | Sort three numbers | [8](../notes/08-pointers-and-memory.md) |
| [17](./17-above-average/) | Above average | [8](../notes/08-pointers-and-memory.md) |
| [18](./18-student-records/) | Student records | [9](../notes/09-structs-and-files.md) |

## How to check your work

From the top folder of the repository:

```
tools/check.sh        # every exercise
tools/check.sh 05     # just exercise 05
```

A ✓ means every test passed. A ✗ shows the input that failed, what was expected,
and what your program printed. When you push to GitHub, the same checks run
automatically: open the **Actions** tab of your repository to see your score.

## Make your own tests

Every `NAME.in` file in a `tests` folder is fed to your program, and the output
must match `NAME.out`. Add your own pairs to test cases you think of.
