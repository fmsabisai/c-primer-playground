// Builds the playground into dist/, a folder of plain files that any web server
// (or GitHub Pages) can host.
//
//   npm install      once
//   npm run build
//
// It bundles the page's code, copies the compiler, and turns the exercises in
// ../exercises into exercises.json.
import * as esbuild from 'esbuild';
import { marked } from 'marked';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const dist = path.join(here, 'dist');
const REPO = 'https://github.com/fmsabisai/C-Primer-UNAM-2025-';
const BRANCH = 'master';

// Empty dist/ rather than delete it, so a web server running inside it keeps working.
fs.mkdirSync(dist, { recursive: true });
for (const name of fs.readdirSync(dist)) fs.rmSync(path.join(dist, name), { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'clang'), { recursive: true });

// 1. The compiler, exactly as published (it finds its files next to bundle.js).
const clangDir = path.join(here, 'node_modules', '@yowasp', 'clang');
const clangVersion = JSON.parse(fs.readFileSync(path.join(clangDir, 'package.json'), 'utf8')).version;
for (const name of fs.readdirSync(path.join(clangDir, 'gen'))) {
  if (/\.(js|wasm|tar)$/.test(name)) fs.copyFileSync(path.join(clangDir, 'gen', name), path.join(dist, 'clang', name));
}

// 2. The page's own code.
await esbuild.build({
  entryPoints: { app: 'src/app.js', compiler: 'src/compiler.js', runner: 'src/runner.js' },
  absWorkingDir: here, outdir: dist, bundle: true, format: 'esm', minify: true,
  target: 'es2022', external: ['./clang/bundle.js'], legalComments: 'none', logLevel: 'warning',
});

// 3. The exercises.
const exDir = path.join(root, 'exercises');
const exercises = fs.readdirSync(exDir).filter((n) => /^\d\d-/.test(n)).sort().map((slug) => {
  const dir = path.join(exDir, slug);
  let md = fs.readFileSync(path.join(dir, 'README.md'), 'utf8').replace(/\r/g, '');
  const title = /^# Exercise \d+: (.+)$/m.exec(md)[1];
  md = md.replace(/^# .*\n/, '')
         .replace(/\n## Check your work[\s\S]*$/, '\n')   // tools/check.sh is for the terminal
         .replace('Write your program in `main.c` in this folder.', 'Write your program in the editor, then press **Check**.')
         .replace(/^Goes with (\[chapter \d+\]\([^)]*\))\.$/m, '<p class="chapter">Goes with $1 of the notes.</p>');
  // Links to the notes go to GitHub; links within the page stay.
  md = md.replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, target) => {
    const full = path.relative(root, path.resolve(dir, target)).split(path.sep).join('/');
    return `](${REPO}/blob/${BRANCH}/${full})`;
  });
  let html = marked.parse(md);
  html = html.replace(/<h2>([^<]+)<\/h2>/g, (_, text) =>
    `<h2 id="${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}">${text}</h2>`);
  html = html.replace(/<a href="https/g, '<a target="_blank" rel="noopener" href="https');
  const tests = fs.readdirSync(path.join(dir, 'tests')).filter((f) => f.endsWith('.in')).sort().map((f) => ({
    name: f.replace(/\.in$/, ''),
    input: fs.readFileSync(path.join(dir, 'tests', f), 'utf8'),
    output: fs.readFileSync(path.join(dir, 'tests', f.replace(/\.in$/, '.out')), 'utf8'),
  }));
  return { slug, num: slug.slice(0, 2), title, html, starter: fs.readFileSync(path.join(dir, 'main.c'), 'utf8').replace(/\r/g, ''), tests };
});
fs.writeFileSync(path.join(dist, 'exercises.json'), JSON.stringify(exercises));

// 4. The page, the styles, the logo and the offline cache.
fs.copyFileSync(path.join(here, 'src', 'index.html'), path.join(dist, 'index.html'));
fs.copyFileSync(path.join(here, 'src', 'style.css'), path.join(dist, 'style.css'));
fs.copyFileSync(path.join(root, 'assets', 'unam-logo-vertical.png'), path.join(dist, 'unam-logo.png'));
const hash = createHash('sha256');
for (const f of ['app.js', 'compiler.js', 'runner.js', 'index.html', 'style.css', 'exercises.json']) {
  hash.update(fs.readFileSync(path.join(dist, f)));
}
fs.writeFileSync(path.join(dist, 'sw.js'), fs.readFileSync(path.join(here, 'src', 'sw.js'), 'utf8')
  .replace('__BUILD__', hash.digest('hex').slice(0, 12)).replace('__CLANG__', clangVersion));
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

const size = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((n, e) =>
  n + (e.isDirectory() ? size(path.join(dir, e.name)) : fs.statSync(path.join(dir, e.name)).size), 0);
console.log(`Built dist/: ${exercises.length} exercises, clang ${clangVersion}, ${(size(dist) / 1e6).toFixed(0)} MB`);
