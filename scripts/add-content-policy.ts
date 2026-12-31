// Runs after `npm run build`. Next.js writes different inline scripts into each
// static page, so their hashes only exist once the pages are built. GitHub
// Pages cannot send headers, so the policy goes into each page as a meta tag.
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { addContentPolicy } from './contentPolicy';

/** Adds the policy to every page in a built site and returns how many there were. */
export function addPolicyToPages(dir: string): number {
  const pages = globSync('**/*.html', { cwd: dir });
  if (pages.length === 0) throw new Error(`no built pages found in ${dir}/`);
  for (const page of pages) {
    const file = join(dir, page);
    writeFileSync(file, addContentPolicy(readFileSync(file, 'utf8')));
  }
  return pages.length;
}

// Only the published build writes `out/`; other builds have nothing to change.
if (process.env.GITHUB_PAGES === 'true') {
  console.log(`[content-policy] added to ${addPolicyToPages('out')} pages`);
}
