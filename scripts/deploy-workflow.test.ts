import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const workflow = readFileSync(resolve(__dirname, '../.github/workflows/deploy-pages.yml'), 'utf8');
const [beforeJobs, jobs] = workflow.split(/^jobs:$/m);
const [buildJob, deployJob] = jobs.split(/^ {2}deploy:$/m);

describe('publishing workflow', () => {
  // A version tag can be moved to other code; a full commit cannot.
  it('pins every action to an exact commit', () => {
    const actions = [...workflow.matchAll(/\buses:\s*(\S+)/g)].map((match) => match[1]);
    expect(actions.length).toBeGreaterThan(0);
    expect(actions.filter((action) => !/@[0-9a-f]{40}$/.test(action))).toEqual([]);
  });

  // The build runs outside packages, so it must not be able to change the live site.
  it('gives publishing rights to the deploy job only', () => {
    expect(beforeJobs).toMatch(/^permissions:\n {2}contents: read$/m);
    expect(beforeJobs + buildJob).not.toMatch(/: write\b|write-all/);
    expect(deployJob).toMatch(/^ {4}permissions:\n {6}pages: write\n {6}id-token: write$/m);
  });
});
