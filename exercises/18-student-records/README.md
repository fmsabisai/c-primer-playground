# Exercise 18: Student records

Goes with [chapter 9](../../notes/09-structs-and-files.md).

## Your task

Read a count `n`, then `n` lines, each with a first name and a whole-number mark. Store each student in a `struct` and print a report: every student with PASS (50 or more) or FAIL, the class average with one decimal, and the top student. If two share the top mark, name the first one.

Input:

```
3
Ndapewa 74
Johannes 48
Maria 91
```

Output:

```
Ndapewa: 74 (PASS)
Johannes: 48 (FAIL)
Maria: 91 (PASS)
Average: 71.0
Top student: Maria (91)
```

Write your program in `main.c` in this folder.

## Example

Input:

```
3
Ndapewa 74
Johannes 48
Maria 91
```

Output:

```
Ndapewa: 74 (PASS)
Johannes: 48 (FAIL)
Maria: 91 (PASS)
Average: 71.0
Top student: Maria (91)
```

## Hints

- `struct student { char name[50]; int mark; };` then `struct student class_list[100];`.
- `scanf("%49s %d", s.name, &s.mark)` reads one line. The 49 stops a long name from overflowing the array.
- Use `%.1f` for the average, and divide as `double`, not `int`.

## Use AI the smart way

When you are done, ask an AI: *"How could this program save the records to a file and load them again?"* Then try it yourself with `fopen` from chapter 9.

## Check your work

```
tools/check.sh 18
```

Run it from the top folder of the repository. It compiles `main.c` and runs it on every test in the `tests` folder.

---

[← 17-above-average](../17-above-average/) · [All exercises](../)
