# C Playground

A C compiler that runs in the web browser, made for the C Primer exercises.

**Use it:** https://fmsabisai.github.io/c-primer-playground/

- **Exercises** mode: pick an exercise, read the task, write your code, press
  **Check** to run every test. Passed exercises get a ✓. Your code is saved in
  your browser.
- **Free code** mode: write and run any C program. Type the program's input in
  the **Input** box before you press **Run**. Files your program writes with
  `fopen` are kept between runs, so you can write a file in one program and read it
  in the next.
- **Ctrl+Enter** runs, **Ctrl+Shift+Enter** checks. Click a line number in an error
  message to jump to it.

## How it works

The compiler is real [Clang 22](https://clang.llvm.org) (the same compiler family
as Apple's and Android's), compiled to WebAssembly by the
[YoWASP](https://yowasp.org) project. It runs **inside the browser**: no code is
sent to any server, any number of people can use it at once at no cost, and once
loaded it works offline (handy in a lab or with a poor connection).

- Code is compiled with the course's settings: `-std=c11 -Wall -Wextra -pedantic`.
- Each program runs in its own background worker. One that runs for more than 5
  seconds, or prints more than 1 MB, is stopped, so an endless loop cannot freeze
  the page.
- The first visit downloads about 27 MB (the compiler and C library: 100 MB once
  unpacked). The browser keeps it, so later visits start in a few seconds.

### Differences from a real computer

- Input is typed **before** the program runs, not while it runs. That is how the
  exercises are tested too.
- Programs run as WebAssembly, where address 0 is valid memory, so following a
  `NULL` pointer does not crash as it does on Linux or Windows, and small array
  overruns often go unnoticed. Use `tools/check.sh` in a Codespace, which adds
  AddressSanitizer, to hunt memory bugs.
- There is no debugger. Use `printf` debugging (chapter 10), or a Codespace.

## Host your own copy

The playground is a folder of plain files, so any web server can host it: GitHub
Pages, a university web server, or a lab computer with no internet.

```
cd playground
npm install        # once: gets Clang, the editor and the build tools
npm run build      # makes dist/
```

Copy the `dist` folder to the web server. To try it on your own computer:

```
cd dist
python -m http.server 8000
```

then open http://localhost:8000. Two things to check on another server:

- `.wasm` files must be sent with the type `application/wasm` (most servers
  already do this).
- Turn on gzip or brotli compression if you can: it makes the first download
  much smaller.

The build reads the exercises from `../exercises`, so changes there (new tests,
new exercises) appear in the playground the next time you build it.

## Updating the public copy

The public playground is served from its own repository,
[fmsabisai/c-primer-playground](https://github.com/fmsabisai/c-primer-playground),
which holds a copy of this folder and of `exercises/`. After changing either here,
copy them there and push: GitHub rebuilds and republishes the site in about a
minute.

## Files

| File | What it does |
|---|---|
| `src/index.html`, `src/style.css` | the page |
| `src/app.js` | the editor, running, checking and saving |
| `src/compiler.js` | background worker that keeps Clang loaded and compiles |
| `src/runner.js` | background worker that runs one program, with a time limit |
| `src/sw.js` | keeps the playground working offline |
| `build.mjs` | bundles the code, copies the compiler, packs the exercises |
