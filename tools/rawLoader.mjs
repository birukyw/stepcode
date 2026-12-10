// Node module hooks so tools can import lesson index.js files the way Vite does:
// "./x.md?raw" becomes the file's text, and extensionless relative imports get ".js".
import fs from 'fs';
import { fileURLToPath } from 'url';

export async function resolve(spec, ctx, next) {
  if (spec.endsWith('?raw')) return { url: new URL(spec, ctx.parentURL).href, shortCircuit: true };
  if (/^\.\.?\//.test(spec) && !/\.\w+$/.test(spec)) {
    try { return await next(`${spec}.js`, ctx); } catch { /* fall through */ }
  }
  return next(spec, ctx);
}

export async function load(url, ctx, next) {
  if (url.endsWith('?raw')) {
    const text = fs.readFileSync(fileURLToPath(url.slice(0, -4)), 'utf8');
    return { format: 'module', source: `export default ${JSON.stringify(text)};`, shortCircuit: true };
  }
  return next(url, ctx);
}
