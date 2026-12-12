# C Playground · C Primer UNAM 2027

**Write, compile and run C in your browser. Nothing to install.**

### ▶ https://fmsabisai.github.io/c-primer-playground/

A free C playground for hobbyists, makers, self-learners and students. It has 18
beginner exercises that check themselves, from *Hello, World!* to pointers,
`malloc` and structs, plus a free-coding mode for anything else.

- **Real compiler.** Clang 22, compiled to WebAssembly, with all warnings on
  (`-std=c11 -Wall -Wextra -pedantic`).
- **Private.** Your code is compiled and run inside your own browser and is never
  sent to a server.
- **Works offline.** After the first visit (a 27 MB download, once), it starts quickly
  and keeps working without a connection.
- **Safe to experiment.** A program stuck in an endless loop is stopped after 5
  seconds.

It is the browser companion to the **C Primer** course from the University of
Namibia (first edition 2025, this edition 2027).

## Use it

1. Open the link above. The first visit downloads the compiler: watch the
   progress at the top right.
2. **Exercises**: pick one, read the task, write your code, press **Check**.
   **Free code**: write any program and press **Run**.
3. Type your program's input in the **Input** box *before* you press Run.

Keys: **Ctrl+Enter** runs, **Ctrl+Shift+Enter** checks.

## Host your own copy

Everything is plain files, so a school, club or lab can host its own copy on any
web server, or on a computer with no internet. See
[playground/README.md](playground/README.md).

---

Built on [YoWASP Clang](https://yowasp.org) (ISC licence),
[CodeMirror](https://codemirror.net) (MIT) and
[browser_wasi_shim](https://github.com/bjorn3/browser_wasi_shim) (MIT/Apache-2.0).
The UNAM name and logo belong to the University of Namibia.
