// Build-time prerender of the single route "/".
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.jsx`:
// injects the rendered markup into <div id="root"> and the critical
// MUI/emotion styles into <head> of dist/index.html, then removes the
// temporary SSR bundle directory.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const indexPath = join(distDir, 'index.html');

const ROOT_PLACEHOLDER = '<div id="root"></div>';

try {
  const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
  const { html, styles } = await render('/');

  const template = readFileSync(indexPath, 'utf8');
  if (!template.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`${ROOT_PLACEHOLDER} not found in dist/index.html`);
  }
  if (!template.includes('</head>')) {
    throw new Error('</head> not found in dist/index.html');
  }

  const output = template
    // Function replacers: rendered HTML must never be parsed for `$&`-style patterns.
    .replace('</head>', () => `${styles}\n  </head>`)
    .replace(ROOT_PLACEHOLDER, () => `<div id="root">${html}</div>`);

  writeFileSync(indexPath, output);
  console.log(`✓ prerendered / into dist/index.html (${html.length} chars of HTML)`);
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
