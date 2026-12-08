const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');

const requiredFiles = [
  'index.html',
  'pages/menu.html',
  'pages/about.html',
  'pages/gallery.html',
  'pages/reserve.html',
  'css/tokens.css',
  'css/base.css',
  'css/layout.css',
  'css/animations.css',
  'js/data.js',
  'js/main.js',
  'js/menu.js',
  'js/reserve.js',
  'js/gallery.js',
];

let errors = [];

for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing required file: ${rel}`);
  }
}

// Check JS syntax with node --check
const jsFiles = ['js/data.js', 'js/main.js', 'js/menu.js', 'js/reserve.js', 'js/gallery.js', 'server.js'];
for (const rel of jsFiles) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    try {
      execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
    } catch (err) {
      errors.push(`JS syntax error in ${rel}: ${err.stderr?.toString() || err.message}`);
    }
  }
}

// Check all relative href/src links in HTML files exist on disk
const htmlFiles = ['index.html', 'pages/menu.html', 'pages/about.html', 'pages/gallery.html', 'pages/reserve.html'];
const attrRegex = /(?:href|src)=["']([^"']+)["']/g;

for (const rel of htmlFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, 'utf8');
  let match;
  while ((match = attrRegex.exec(content)) !== null) {
    const raw = match[1];
    if (
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('#') ||
      raw.startsWith('data:')
    ) {
      continue;
    }
    const cleanRef = raw.split('#')[0].split('?')[0];
    if (!cleanRef) continue;
    const resolved = path.resolve(path.dirname(full), cleanRef);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken relative path in ${rel}: "${raw}" (resolved to ${path.relative(root, resolved)})`);
    }
  }
}

if (errors.length > 0) {
  console.error('Static site verification FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log('Static site verification PASSED: all HTML, CSS, JS, and relative asset paths are valid.');
