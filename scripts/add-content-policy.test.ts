import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { addPolicyToPages } from './add-content-policy';
import { addContentPolicy } from './contentPolicy';

const root = resolve(__dirname, '..');
const page = '<html><head><meta charSet="utf-8"/><script>one()</script></head></html>';
let site: string;

beforeEach(() => {
  site = mkdtempSync(join(tmpdir(), 'content-policy-'));
  mkdirSync(join(site, 'out/women'), { recursive: true });
  writeFileSync(join(site, 'out/index.html'), page);
  writeFileSync(join(site, 'out/women/index.html'), page);
});

afterEach(() => rmSync(site, { recursive: true, force: true }));

const read = (file: string) => readFileSync(join(site, 'out', file), 'utf8');

/** Runs the real script in the temporary site, as `npm run build` would. */
function runScript(githubPages: string) {
  execFileSync(join(root, 'node_modules/.bin/tsx'), [join(root, 'scripts/add-content-policy.ts')], {
    cwd: site,
    env: { ...process.env, GITHUB_PAGES: githubPages },
  });
}

describe('addPolicyToPages', () => {
  // Pages in subfolders are most of the site and must not be missed.
  it('adds the policy to every page, including subfolders', () => {
    expect(addPolicyToPages(join(site, 'out'))).toBe(2);
    expect(read('index.html')).toBe(addContentPolicy(page));
    expect(read('women/index.html')).toBe(addContentPolicy(page));
  });

  // Next.js also writes text files holding page content; changing them would break navigation.
  it('leaves other files alone', () => {
    writeFileSync(join(site, 'out/index.txt'), page);
    addPolicyToPages(join(site, 'out'));
    expect(read('index.txt')).toBe(page);
  });

  // An empty folder means the build went wrong, so publishing should stop.
  it('fails when there are no pages', () => {
    mkdirSync(join(site, 'empty'));
    expect(() => addPolicyToPages(join(site, 'empty'))).toThrow('no built pages found');
  });
});

describe('build step', () => {
  // Proves the published site gets the policy through the real script.
  it('adds the policy to the published build', () => {
    runScript('true');
    expect(read('index.html')).toBe(addContentPolicy(page));
  });

  // The local preview needs looser rules, so other builds must stay unchanged.
  it('leaves other builds unchanged', () => {
    runScript('');
    expect(read('index.html')).toBe(page);
  });

  // npm runs postbuild only after its own build script, so both halves must stay connected.
  it('runs after the build that publishing uses', () => {
    const { scripts } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    const workflow = readFileSync(join(root, '.github/workflows/deploy-pages.yml'), 'utf8');
    expect(scripts.postbuild).toBe('tsx scripts/add-content-policy.ts');
    expect(workflow).toMatch(/npm run build\b/);
  });
});
