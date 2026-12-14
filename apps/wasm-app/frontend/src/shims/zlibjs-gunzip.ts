// Replacement for zlibjs/bin/gunzip.min.js, which kuromoji's
// BrowserDictionaryLoader requires as `zlib.Zlib.Gunzip`.
//
// The original zlibjs bundle is a Closure-compiled script that publishes
// `Zlib.Gunzip` on its top-level `this` and exports nothing. Under Vite /
// Rollup that binding is lost, so `zlib.Zlib` is undefined in the browser
// and dictionary loading throws "Cannot read properties of undefined
// (reading 'Gunzip')" inside the XHR callback — the build() callback then
// never fires and synthesis hangs at 生成中… forever.
//
// fflate's gunzipSync provides the same synchronous decompress() shape.
import { gunzipSync } from "fflate";

class Gunzip {
  private readonly data: Uint8Array;

  constructor(data: Uint8Array) {
    this.data = data;
  }

  decompress(): Uint8Array {
    return gunzipSync(this.data);
  }
}

export const Zlib = { Gunzip };
export default { Zlib };
