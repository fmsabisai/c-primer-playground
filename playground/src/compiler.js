// Web worker that keeps Clang (compiled to WebAssembly) loaded and compiles C.
// It never runs student programs: runner.js does that, in a worker that can be
// stopped if a program never ends.
import { runClang } from './clang/bundle.js';

// The same strict settings as tools/check.sh, minus the sanitizers, which do
// not exist for WebAssembly.
const FLAGS = ['-std=c11', '-Wall', '-Wextra', '-pedantic', '-O1', '-fno-color-diagnostics'];

let loading = null;

function load() {
  if (!loading) {
    loading = runClang(null, {}, {
      fetchProgress: ({ totalLength, doneLength }) =>
        postMessage({ type: 'progress', done: doneLength, total: totalLength }),
    });
  }
  return loading;
}

const decoder = new TextDecoder();

async function compile(id, code) {
  await load();
  let text = '';
  const collect = (bytes) => { if (bytes) text += decoder.decode(bytes, { stream: true }); };
  try {
    const files = await runClang(['clang', ...FLAGS, 'main.c', '-o', 'main'], { 'main.c': code },
                                 { stdout: collect, stderr: collect, decodeASCII: false });
    const wasm = files.main;
    postMessage({ type: 'compiled', id, ok: true, wasm, diagnostics: text }, [wasm.buffer]);
  } catch (error) {
    if (typeof error.code !== 'number') throw error;  // not a compile error: a real failure
    postMessage({ type: 'compiled', id, ok: false, wasm: null, diagnostics: text });
  }
}

onmessage = async ({ data }) => {
  try {
    if (data.type === 'load') {
      await load();
      postMessage({ type: 'ready' });
    } else if (data.type === 'compile') {
      await compile(data.id, data.code);
    }
  } catch (error) {
    postMessage({ type: 'failed', id: data.id, message: String(error && error.message || error) });
  }
};
