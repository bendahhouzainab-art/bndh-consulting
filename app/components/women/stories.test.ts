import { describe, expect, it } from 'vitest';
import { initialsOf, nextStory, STORIES } from './stories';

describe('initialsOf', () => {
  // A plain first and last name gives two letters.
  it('takes the first letter of each name', () => {
    expect(initialsOf('Ons Jabeur')).toBe('OJ');
  });

  // Dotted initials must not bring their dots along.
  it('leaves the dots out of P. V. Sindhu', () => {
    expect(initialsOf('P. V. Sindhu')).toBe('PVS');
  });

  // Three-part names keep all three letters.
  it('keeps every part of Nawal El Moutawakel', () => {
    expect(initialsOf('Nawal El Moutawakel')).toBe('NEM');
  });

  // Stray spaces should not add empty letters, and no name gives no letters.
  it('ignores extra spaces and an empty name', () => {
    expect(initialsOf('  Li   Na ')).toBe('LN');
    expect(initialsOf('')).toBe('');
  });
});

describe('nextStory', () => {
  // The button at the end of a story leads to the one after it.
  it('returns the story after this one', () => {
    expect(nextStory(STORIES[0].slug)).toBe(STORIES[1]);
  });

  // The last story loops round so the reader never hits a dead end.
  it('goes back to the first story after the last', () => {
    expect(nextStory(STORIES[STORIES.length - 1].slug)).toBe(STORIES[0]);
  });

  // An address that does not exist still leads somewhere useful.
  it('starts at the first story for an unknown address', () => {
    expect(nextStory('nobody')).toBe(STORIES[0]);
  });
});
