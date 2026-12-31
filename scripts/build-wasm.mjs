// crates/graphics をWASMに変換し、src/wasm/ に出力する。
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('..', import.meta.url));
const target = 'wasm32-unknown-unknown';
const lock = readFileSync(`${cwd}/Cargo.lock`, 'utf8');
const required = lock.match(/name = "wasm-bindgen"\r?\nversion = "([^"]+)"/)?.[1];

let installed;
try {
  installed = execFileSync('wasm-bindgen', ['--version'], { encoding: 'utf8' }).trim().split(' ')[1];
} catch {
  // 未導入の場合も、下の版数チェックで案内する。
}
if (!required || installed !== required) {
  console.error(
    `wasm-bindgen-cli ${required} が必要です(現在: ${installed ?? '未導入'})。\n` +
      `  cargo install wasm-bindgen-cli --version ${required} --locked --force`,
  );
  process.exit(1);
}

const run = (command, args) => execFileSync(command, args, { cwd, stdio: 'inherit' });
run('cargo', ['build', '--locked', '--release', '--package', 'graphics', '--target', target, '--target-dir', 'target']);
rmSync(`${cwd}/src/wasm`, { recursive: true, force: true });
run('wasm-bindgen', ['--target', 'web', '--out-dir', 'src/wasm', `target/${target}/release/graphics.wasm`]);
