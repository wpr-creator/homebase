// Run after editing a local stylesheet, schedule module or preview editor.
// Update imports before hashing their parent so preload and import agree.
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const check = process.argv.includes('--check');
for (const file of ['homebase-theme.css','school-resources.js', 'index.html', 'avid-check/index.html',
                    'eoy-quote/index.html', 'ocs-elementary-organization/index.html']) {
  const url = new URL('../' + file, import.meta.url);
  const original = readFileSync(url, 'utf8');
  const updated = original.replace(/(["'])([./\w-]+\.(?:css|m?js|woff2))(?:\?v=[\w-]+)?\1/g,
    (_, quote, path) => {
      const bytes = readFileSync(new URL(path, url));
      const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
      return quote + path + '?v=' + version + quote;
    });
  if (updated === original) continue;
  if (check) throw Error('Stale asset references in ' + file);
  writeFileSync(url, updated);
}
