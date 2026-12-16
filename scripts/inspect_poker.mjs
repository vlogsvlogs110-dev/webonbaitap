import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

function walk(dir, maxDepth = 3, currentDepth = 0) {
  if (currentDepth > maxDepth) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    const rel = path.relative(POKER_DIR, full);
    if (entry.isDirectory()) {
      results.push(`DIR: ${rel}`);
      results.push(...walk(full, maxDepth, currentDepth + 1));
    } else {
      results.push(`FILE: ${rel}`);
    }
  }
  return results;
}

try {
  const tree = walk(POKER_DIR);
  console.log('TREE (total ' + tree.length + '):');
  console.log(tree.join('\n'));
} catch (e) {
  console.error(e);
}
