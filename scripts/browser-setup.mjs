// Offline-capable Chromium dependencies from the npm-distributed package.
import fs from "node:fs";
import zlib from "node:zlib";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
export function chromiumLibraries() {
  const require = createRequire(import.meta.url);
  const root = path.resolve(
    path.dirname(require.resolve("@sparticuz/chromium")),
    "..",
  );
  const dest = path.join(os.tmpdir(), "academy-chromium-libs");
  if (!fs.existsSync(path.join(dest, "lib/libnspr4.so"))) {
    fs.mkdirSync(dest, { recursive: true });
    const tar = path.join(dest, "libs.tar");
    fs.writeFileSync(
      tar,
      zlib.brotliDecompressSync(
        fs.readFileSync(path.join(root, "bin/al2023.tar.br")),
      ),
    );
    execFileSync("tar", ["xf", tar, "-C", dest]);
    fs.unlinkSync(tar);
  }
  return path.join(dest, "lib");
}
