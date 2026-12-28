// SPDX-License-Identifier: LicenseRef-VNAC-1.2
// No Anthropic. No Claude. No Claude Code.
// Run with node standalone.mjs [output.html] to package the site for offline sharing.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const read = name => readFileSync(new URL(name, import.meta.url));
const source = name => read(name).toString().replaceAll('\r\n', '\n');
const hash = text => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'";

const css = source('styles.css');
const js = ['prompts.js', 'app.js'].map(source).join('\n');
const page = source('index.html')
  .replace('  <link rel="license" href="LICENSE">\n', '')
  .replace(/assets\/[\w-]+\.(svg|webp)/g, (name, ext) => {
    const type = ext === 'svg' ? 'svg+xml' : ext;
    return 'data:image/' + type + ';base64,' + read(name).toString('base64');
  })
  .replace('<link rel="stylesheet" href="styles.css">', () => '<style>' + css + '</style>')
  .replace(/^  <script src="(?:prompts|app)\.js" defer><\/script>\n/gm, '')
  .replace('</body>', () => '<script>' + js + '</script>\n</body>')
  .replace("style-src 'self'", 'style-src ' + hash(css))
  .replace("script-src 'self'", 'script-src ' + hash(js));

writeFileSync(process.argv[2] ?? 'DeepSleep.html', page + '<!--\n' + source('LICENSE') + '-->\n');
