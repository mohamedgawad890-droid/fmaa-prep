// FMAA Prep — build script. Produces _site/, the folder GitHub Pages serves.
//   src/core/*.js → dist/app.min.js (joined in filename order; the order matters)
//   app.css       → dist/app.min.css
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as esbuild from 'esbuild';

const OUT = '_site';
const SKIP = new Set(['.git', '.github', 'node_modules', '_site', 'src', 'dist', 'app.css', 'firestore.rules']);
const fail = msg => { console.error('\n❌ BUILD FAILED: ' + msg + '\n'); process.exit(1); };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'dist'), { recursive: true });
for (const entry of fs.readdirSync('.')) {
  if (!SKIP.has(entry)) fs.cpSync(entry, path.join(OUT, entry), { recursive: true });
}

const files = fs.readdirSync('src/core').filter(f => f.endsWith('.js')).sort();
if (!files.length) fail('src/core has no .js files');
console.log('  src/core: ' + files.join(', '));
const appCode = files.map(f => fs.readFileSync(path.join('src/core', f), 'utf8')).join('\n');

async function minify(code, loader, outFile) {
  try {
    const r = await esbuild.transform(code, { loader, minify: true, legalComments: 'none', charset: 'utf8' });
    r.warnings.forEach(w => console.log('::warning::' + outFile + ': ' + w.text));
    fs.writeFileSync(path.join(OUT, outFile), r.code);
    console.log('  → ' + outFile + ' (' + Math.round(r.code.length / 1024) + ' KB)');
    return crypto.createHash('sha256').update(r.code).digest('hex').slice(0, 8);
  } catch (e) {
    fail(outFile + ' did not compile:\n' + e.message);
  }
}

const assets = {
  './dist/app.min.js': await minify(appCode, 'js', 'dist/app.min.js'),
  './dist/app.min.css': await minify(fs.readFileSync('app.css', 'utf8'), 'css', 'dist/app.min.css'),
};

// Add ?v=<hash> so a new index.html never runs with an older cached bundle.
for (const file of ['index.html', 'sw.js']) {
  const target = path.join(OUT, file);
  let text = fs.readFileSync(target, 'utf8');
  for (const [ref, hash] of Object.entries(assets)) {
    if (!text.includes(ref)) fail(file + ' does not reference ' + ref);
    text = text.split(ref).join(ref + '?v=' + hash);
  }
  fs.writeFileSync(target, text);
}
console.log('\n✅ Build OK');
