import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { profile, posts, projects } from './site-data.js';

for (const file of ['app.js', 'site-data.js', 'serve.mjs']) execFileSync(process.execPath, ['--check', file]);
for (const file of ['index.html','styles.css','woodland.webp','pond-friend.webp','feed.xml','pixel-font.css','body-font.css']) await access(file);
for (const file of ['index.html', 'app.js', 'pixel-font.css', 'body-font.css']) {
  const source = await readFile(file, 'utf8');
  for (const [, referenced] of source.matchAll(/(?:src|href)=["']\.\/([^"'#]+)["']/g)) {
    if (!referenced.includes('${')) await access(referenced.split(/[?#]/)[0]);
  }
  for (const [, referenced] of source.matchAll(/url\(\.\/([^)]+)\)/g)) await access(referenced);
  if (source.includes('./assets/')) throw new Error(`Old asset path in ${file}.`);
}
if (!profile.name || new Set(posts.map(post => post.slug)).size !== posts.length) throw new Error('Profile or post URL error.');
for (const project of projects) {
  if (!project.title || !project.url || !project.description) throw new Error('Incomplete project.');
  if (project.image?.startsWith('./')) await access(project.image);
}
console.log(`Checks passed: syntax, local asset references, profile, ${posts.length} articles, and ${projects.length} projects.`);
