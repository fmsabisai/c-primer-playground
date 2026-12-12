// C Playground: write C, compile it in the browser, run it, check exercises.
import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { indentWithTab } from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import { setDiagnostics, lintGutter } from '@codemirror/lint';

const TIME_LIMIT = 5000;  // ms a program may run before it is stopped
const $ = (id) => document.getElementById(id);
const store = {
  get: (key, fallback) => { try { return JSON.parse(localStorage.getItem('cprimer.' + key)) ?? fallback; } catch { return fallback; } },
  set: (key, value) => { try { localStorage.setItem('cprimer.' + key, JSON.stringify(value)); } catch { /* private mode */ } },
};

const FREE_STARTER = `#include <stdio.h>

int main(void)
{
    char name[50];

    printf("What is your name? ");
    if (scanf("%49s", name) == 1) {
        printf("\\nHello, %s! Welcome to C.\\n", name);
    }
    return 0;
}
`;

let exercises = [];
let current = null;          // the open exercise, or null in free mode
let mode = store.get('mode', 'exercises');
let passed = new Set(store.get('passed', []));
let busy = false;

// ---------- editor ----------

const saveSoon = debounce(() => {
  const key = mode === 'free' ? 'code.free' : 'code.' + current?.slug;
  store.set(key, editor.state.doc.toString());
}, 400);

const editor = new EditorView({
  parent: $('editor'),
  extensions: [
    basicSetup,
    cpp(),
    lintGutter(),
    keymap.of([indentWithTab]),
    Prec.highest(keymap.of([
      { key: 'Mod-Enter', run: () => { run(); return true; } },
      { key: 'Mod-Shift-Enter', run: () => { if (mode === 'exercises') check(); return true; } },
    ])),
    EditorView.updateListener.of((u) => { if (u.docChanged) saveSoon(); }),
  ],
});

function setCode(text) {
  editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: text } });
  editor.dispatch(setDiagnostics(editor.state, []));
}

// ---------- the compiler ----------

const compiler = new Worker('compiler.js', { type: 'module' });
const pending = new Map();
let nextId = 1;
let compilerReady = false;

compiler.onmessage = ({ data }) => {
  if (data.type === 'progress') {
    const pct = data.total ? Math.min(100, Math.round(100 * data.done / data.total)) : 0;
    status(`Downloading the compiler… ${pct}%`, '', pct);
  } else if (data.type === 'ready') {
    compilerReady = true;
    status('Compiler ready', 'ready');
  } else if (data.type === 'compiled' || data.type === 'failed') {
    pending.get(data.id)?.(data);
    pending.delete(data.id);
  }
};
compiler.onerror = (e) => status('The compiler could not start: ' + (e.message || 'unknown error'), 'error');
compiler.postMessage({ type: 'load' });

function compile(code) {
  const id = nextId++;
  return new Promise((resolve) => {
    pending.set(id, resolve);
    compiler.postMessage({ type: 'compile', id, code });
  });
}

function status(text, state = '', pct = null) {
  $('status-text').textContent = text;
  $('status').className = 'status ' + state;
  if (pct !== null) $('status-bar').style.width = pct + '%';
}

// ---------- running programs ----------

function execute(wasm, stdin, files = {}) {
  return new Promise((resolve) => {
    const worker = new Worker('runner.js', { type: 'module' });
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({ stdout: '', stderr: '', code: null, trap: 'timeout', ms: TIME_LIMIT, files });
    }, TIME_LIMIT);
    worker.onmessage = ({ data }) => { clearTimeout(timer); worker.terminate(); resolve(data); };
    worker.onerror = (e) => {
      clearTimeout(timer); worker.terminate();
      resolve({ stdout: '', stderr: '', code: null, trap: e.message || 'crash', ms: 0, files });
    };
    worker.postMessage({ wasm, stdin, files });  // a copy: each run gets its own
  });
}

function explainTrap(trap) {
  if (!trap) return null;
  if (trap === 'timeout') return 'Your program was still running after 5 seconds, so it was stopped. Is there a loop that never ends?';
  if (trap === 'output-limit') return 'Your program printed more than 1 MB, so it was stopped. Is there a loop that never ends?';
  if (/out of bounds/i.test(trap)) return 'Your program crashed: it used memory it does not own. Look for an array index out of range, or a bad pointer.';
  if (/divide by zero|division by zero/i.test(trap)) return 'Your program crashed: it divided a whole number by zero.';
  if (/stack|recursion/i.test(trap)) return 'Your program crashed: too many function calls inside each other. Does a recursive function have a base case?';
  if (/unreachable/i.test(trap)) return 'Your program crashed (it called abort(), or a check inside the C library failed).';
  return 'Your program crashed: ' + trap;
}

// ---------- compiler messages ----------

function showDiagnostics(text) {
  const doc = editor.state.doc;
  const marks = [];
  const lines = text.split('\n').filter((l) => l.trim() && !/^\d+ (warning|error)s? generated\.$/.test(l));
  const html = lines.map((line) => {
    const m = /^main\.c:(\d+):(\d+): (error|warning|note): (.*)$/.exec(line);
    if (!m) return `<span>${esc(line)}</span>`;
    const [, ln, col, kind, msg] = m;
    if (+ln >= 1 && +ln <= doc.lines && kind !== 'note') {
      const l = doc.line(+ln);
      // Underline one character; at the end of a line, the last one, so it shows.
      let from = Math.min(l.from + +col - 1, l.to);
      if (from >= l.to) from = Math.max(l.from, l.to - 1);
      marks.push({ from, to: Math.min(Math.max(from + 1, from), l.to), severity: kind, message: msg });
    }
    return `<span class="d-${kind}"><button data-line="${ln}" data-col="${col}">line ${ln}</button>: ${kind}: ${esc(msg)}</span>`;
  }).join('\n');
  editor.dispatch(setDiagnostics(editor.state, marks));
  return lines.length ? `<pre class="diag">${html}</pre>` : '';
}

$('output').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-line]');
  if (!b) return;
  const line = editor.state.doc.line(Math.min(+b.dataset.line, editor.state.doc.lines));
  const pos = Math.min(line.from + +b.dataset.col - 1, line.to);
  editor.dispatch({ selection: { anchor: pos }, scrollIntoView: true });
  editor.focus();
});

// ---------- Run and Check ----------

async function build() {
  if (!compilerReady) status('Downloading the compiler… your code will run when it is ready', '');
  out(`<p class="hint">${compilerReady ? 'Compiling…' : 'Waiting for the compiler to download (only the first time)…'}</p>`);
  const result = await compile(editor.state.doc.toString());
  if (result.type === 'failed') {
    out(`<p class="bad">Something went wrong inside the compiler: ${esc(result.message)}</p>`);
    return null;
  }
  const diag = showDiagnostics(result.diagnostics);
  if (!result.ok) {
    out(`<div class="section">Compiler errors</div>${diag}<p class="note">Fix the first error first: later ones are often caused by it. Click a line number to jump there.</p>`);
    return null;
  }
  return { wasm: result.wasm, diag };
}

async function run() {
  if (busy) return;
  setBusy(true);
  try {
    const built = await build();
    if (!built) return;
    out(`${built.diag ? '<div class="section">Compiler warnings</div>' + built.diag : ''}<p class="hint">Running…</p>`);
    const files = mode === 'free' ? store.get('files', {}) : {};
    const r = await execute(built.wasm, $('stdin').value, files);
    if (mode === 'free') store.set('files', r.files || {});
    let html = built.diag ? `<div class="section">Compiler warnings</div>${built.diag}` : '';
    html += '<div class="section">Program output</div>';
    html += r.stdout ? `<pre>${esc(r.stdout)}</pre>` : '<p class="note">(The program printed nothing.)</p>';
    if (r.stderr) html += `<div class="section">Error output (stderr)</div><pre class="bad">${esc(r.stderr)}</pre>`;
    const trap = explainTrap(r.trap);
    if (trap) html += `<p class="note bad">${esc(trap)}</p>`;
    else html += `<p class="note">Finished with exit code ${r.code} in ${Math.max(1, Math.round(r.ms))} ms.</p>`;
    if (mode === 'free' && Object.keys(r.files || {}).length) {
      html += '<div class="section">Files your programs have written</div>';
      for (const [name, text] of Object.entries(r.files)) {
        html += `<details class="file"><summary>${esc(name)} (${text.length} characters)</summary><pre>${esc(text)}</pre></details>`;
      }
      html += '<p class="note"><button id="clear-files" class="plain" type="button">Delete these files</button></p>';
    }
    out(html);
  } finally {
    setBusy(false);
  }
}

async function check() {
  if (busy || !current) return;
  setBusy(true);
  try {
    const built = await build();
    if (!built) return;
    let ok = 0;
    const rows = [];
    for (const [i, t] of current.tests.entries()) {
      out(`<p class="hint">Running test ${i + 1} of ${current.tests.length}…</p>`);
      const r = await execute(built.wasm, t.input);
      const got = tidy(r.stdout), want = tidy(t.output);
      const trap = explainTrap(r.trap);
      const pass = !trap && r.code === 0 && got === want;
      if (pass) ok++;
      rows.push({ t, r, got, want, pass, trap });
    }
    const all = ok === current.tests.length;
    if (all) passed.add(current.slug); else passed.delete(current.slug);
    store.set('passed', [...passed]);
    fillPicker();
    let html = `<div class="score ${all ? 'good' : 'bad'}">${all ? '✓' : '✗'} ${ok} of ${current.tests.length} tests pass</div>`;
    if (all) html += '<p class="note good">Well done! Ask yourself: could you explain every line to a friend?</p>';
    if (built.diag) html += `<div class="section">Compiler warnings (worth fixing)</div>${built.diag}`;
    for (const { t, r, got, want, pass, trap } of rows) {
      html += `<details class="test"${pass ? '' : ' open'}><summary class="${pass ? 'good' : 'bad'}">${pass ? '✓' : '✗'} Test ${esc(t.name)}</summary>`;
      if (!pass) {
        html += `<div class="cols"><div><span>Input</span><pre>${esc(t.input) || '(nothing)'}</pre></div><div></div>`;
        html += `<div><span>Expected output</span><pre>${esc(want) || '(nothing)'}</pre></div>`;
        html += `<div><span>Your output</span><pre>${trap ? '' : markDiff(got, want) || '(nothing)'}</pre></div></div>`;
        if (trap) html += `<p class="note bad">${esc(trap)}</p>`;
        else if (r.code !== 0) html += `<p class="note bad">main returned ${r.code}, but it should return 0.</p>`;
      }
      html += '</details>';
    }
    out(html);
  } finally {
    setBusy(false);
  }
}

function setBusy(on) {
  busy = on;
  $('run').disabled = on;
  $('test').disabled = on;
}

$('run').onclick = run;
$('test').onclick = check;
$('output').addEventListener('click', (e) => {
  if (e.target.id === 'clear-files') { store.set('files', {}); out('<p class="hint">Files deleted.</p>'); }
});

// ---------- exercises ----------

function fillPicker() {
  const sel = $('exercise');
  const value = sel.value;
  sel.innerHTML = exercises.map((x) =>
    `<option value="${x.slug}">${passed.has(x.slug) ? '✓ ' : ''}${x.num} · ${esc(x.title)}</option>`).join('');
  if (value) sel.value = value;
}

function openExercise(slug) {
  current = exercises.find((x) => x.slug === slug) || exercises[0];
  store.set('exercise', current.slug);
  $('exercise').value = current.slug;
  $('task-body').innerHTML = `<h1>${current.num} · ${esc(current.title)}</h1>${current.html}`;
  $('task-body').scrollTop = 0;
  setCode(store.get('code.' + current.slug, current.starter));
  $('stdin').value = current.tests[0]?.input ?? '';
  out('<p class="hint">Write your program, then press <b>Run</b> to try it with the input above, or <b>Check</b> to run every test.</p>');
}

function setMode(next) {
  mode = next;
  store.set('mode', mode);
  document.body.className = 'mode-' + mode;
  $('mode-exercises').setAttribute('aria-selected', mode === 'exercises');
  $('mode-free').setAttribute('aria-selected', mode === 'free');
  if (mode === 'free') {
    current = null;
    setCode(store.get('code.free', FREE_STARTER));
    $('stdin').value = store.get('stdin.free', 'Ndapewa');
    out('<p class="hint">Write any C program and press <b>Run</b>. Files your program writes with fopen are kept between runs.</p>');
  } else {
    openExercise(store.get('exercise', exercises[0]?.slug));
  }
}

$('exercise').onchange = (e) => openExercise(e.target.value);
$('mode-exercises').onclick = () => setMode('exercises');
$('mode-free').onclick = () => setMode('free');
$('stdin').addEventListener('input', () => { if (mode === 'free') store.set('stdin.free', $('stdin').value); });
$('reset').onclick = () => {
  if (current && confirmReset()) { setCode(current.starter); store.set('code.' + current.slug, current.starter); }
};
$('download').onclick = () => {
  const blob = new Blob([editor.state.doc.toString()], { type: 'text/x-csrc' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'main.c';
  a.click();
  URL.revokeObjectURL(a.href);
};

// A gentle check before throwing work away. Uses the page, not a browser dialog.
let resetArmed = false;
function confirmReset() {
  if (resetArmed) { resetArmed = false; $('reset').textContent = 'Reset'; return true; }
  resetArmed = true;
  $('reset').textContent = 'Click again to reset';
  setTimeout(() => { resetArmed = false; $('reset').textContent = 'Reset'; }, 3000);
  return false;
}

// ---------- helpers ----------

function out(html) { $('output').innerHTML = html; }
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
// Same rule as tools/check.sh: ignore line endings and spaces at the ends of lines.
function tidy(s) { return s.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, ''); }
function markDiff(got, want) {
  const g = got.split('\n'), w = want.split('\n');
  return g.map((line, i) => (line === w[i] ? esc(line) : `<mark>${esc(line) || ' '}</mark>`)).join('\n');
}
function debounce(fn, ms) { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; }

// ---------- start ----------

fetch('exercises.json').then((r) => r.json()).then((list) => {
  exercises = list;
  fillPicker();
  setMode(mode);
}).catch(() => {
  exercises = [];
  setMode('free');
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
