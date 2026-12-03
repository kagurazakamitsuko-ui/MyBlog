import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { profile, posts } from './site-data.js';

for (const file of ['app.js', 'site-data.js', 'serve.mjs']) execFileSync(process.execPath, ['--check', file]);
for (const file of ['index.html','styles.css','woodland.webp','pond-friend.webp','feed.xml','pixel-font.css','body-font.css']) await access(file);
for (const file of ['index.html', 'app.js', 'pixel-font.css', 'body-font.css']) {
  const source = await readFile(file, 'utf8');
  for (const [, referenced] of source.matchAll(/(?:src|href)=["']\.\/([^"'#]+)["']/g)) {
    if (!referenced.includes('${')) await access(referenced);
  }
  for (const [, referenced] of source.matchAll(/url\(\.\/([^)]+)\)/g)) await access(referenced);
  if (source.includes('./assets/')) throw new Error(`Old asset path in ${file}.`);
}
if (!profile.name || new Set(posts.map(post => post.slug)).size !== posts.length) throw new Error('Profile or post URL error.');
console.log(`Checks passed: syntax, local asset references, profile, and ${posts.length} articles.`);
