// Apply last in the cascade across every generated content page.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../site/', import.meta.url));
const link = '<link rel="stylesheet" href="/assets/css/typography.css?v=20261127">';
function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) visit(path);
    else if (entry.name.endsWith('.html')) {
      const html = readFileSync(path, 'utf8');
      if (/<h1\b/.test(html) && !html.includes(link)) writeFileSync(path, html.replace('</head>', link + '\n</head>'));
    }
  }
}
visit(root);
