// Short content hashes for cache-busting /styles.css and /app.js.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const STATIC = new URL('../static/', import.meta.url);

export function assetHashes() {
  const h = (f) => {
    try {
      return createHash('sha1').update(readFileSync(new URL(f, STATIC))).digest('hex').slice(0, 8);
    } catch {
      return '';
    }
  };
  return { css: h('styles.css'), js: h('app.js') };
}
