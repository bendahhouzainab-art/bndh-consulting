import { describe, expect, it } from 'vitest';
import { privacySections } from './privacy';

const textOf = (direct: boolean) => JSON.stringify(privacySections(direct));

describe('privacySections', () => {
  // With the form service on, visitors are told who handles their answers and where to read its rules.
  it('names the form service when bookings go through it', () => {
    expect(textOf(true)).toContain('Web3Forms');
    expect(textOf(true)).toContain('https://web3forms.com/privacy');
    expect(textOf(true)).not.toContain('your own email app');
  });

  // Without it, bookings go through the visitor's email app, so naming the service would be untrue.
  it('describes the email app when bookings go through it', () => {
    expect(textOf(false)).toContain('your own email app');
    expect(textOf(false)).not.toContain('Web3Forms');
  });

  // Only the way a booking travels differs; everything else reads the same both ways.
  it('changes only how a booking reaches us', () => {
    const service = privacySections(true);
    const emailApp = privacySections(false);
    expect(service.map((s) => s.title)).toEqual(emailApp.map((s) => s.title));
    const changed = service.filter((s, i) => JSON.stringify(s) !== JSON.stringify(emailApp[i]));
    expect(changed.map((s) => s.title)).toEqual(['How it reaches us']);
  });

  // Many athletes are minors, and the host records visits, so both are always mentioned.
  it('always covers athletes under 18 and the website host', () => {
    for (const direct of [true, false]) {
      expect(textOf(direct)).toContain('parent or guardian');
      expect(textOf(direct)).toContain('GitHub');
    }
  });
});
