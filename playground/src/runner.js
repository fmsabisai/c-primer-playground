// Web worker that runs one compiled program. The page starts a fresh runner for
// every run and stops it after a time limit, so an endless loop cannot freeze
// the browser.
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory } from '@bjorn3/browser_wasi_shim';

const OUTPUT_LIMIT = 1 << 20;  // 1 MB of output is plenty for any exercise

class OutputLimit extends Error {}

onmessage = async ({ data }) => {
  const { wasm, stdin, files } = data;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let stdout = '', stderr = '', size = 0;
  const writer = (to) => new ConsoleStdout((bytes) => {
    size += bytes.length;
    if (size > OUTPUT_LIMIT) throw new OutputLimit();
    const text = decoder.decode(bytes, { stream: true });
    if (to === 1) stdout += text; else stderr += text;
  });

  // A small in-memory folder, so fopen() works: files written by one run can
  // be read by the next.
  const folder = new Map(Object.entries(files || {}).map(
    ([name, text]) => [name, new File(encoder.encode(text))]));
  const cwd = new PreopenDirectory('.', folder);
  const fds = [new OpenFile(new File(encoder.encode(stdin || ''))), writer(1), writer(2), cwd];
  const wasi = new WASI(['main'], [], fds);

  let code = null, trap = null;
  const started = performance.now();
  try {
    const module = await WebAssembly.compile(wasm);
    const instance = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: wasi.wasiImport });
    code = wasi.start(instance);
  } catch (error) {
    trap = error instanceof OutputLimit ? 'output-limit' : String(error && error.message || error);
  }
  const ms = performance.now() - started;

  const after = {};
  for (const [name, entry] of cwd.dir.contents) {
    if (entry instanceof File) after[name] = decoder.decode(entry.data);
  }
  postMessage({ stdout, stderr, code, trap, ms, files: after });
};
