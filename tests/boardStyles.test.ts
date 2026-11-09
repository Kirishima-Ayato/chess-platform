import { describe, expect, it } from 'vitest';
import { buildSquareStyles, isLightSquare } from '../src/chess/boardStyles';

describe('isLightSquare', () => {
  it('matches a real board where a1 is dark', () => {
    expect(isLightSquare('a1')).toBe(false);
    expect(isLightSquare('h1')).toBe(true);
    expect(isLightSquare('a8')).toBe(true);
    expect(isLightSquare('h8')).toBe(false);
    expect(isLightSquare('e4')).toBe(true);
    expect(isLightSquare('d4')).toBe(false);
  });

  it('returns false for malformed input instead of throwing', () => {
    expect(isLightSquare('')).toBe(false);
    expect(isLightSquare('z9')).toBe(false);
  });
});

const baseArgs = {
  selected: null,
  legalTargets: [],
  lastMove: null,
  checkSquare: null,
  occupied: new Set<string>(),
};

describe('buildSquareStyles', () => {
  it('returns nothing to highlight for an empty state', () => {
    expect(buildSquareStyles(baseArgs)).toEqual({});
  });

  it('draws a dot on empty legal targets and a ring on occupied ones', () => {
    const styles = buildSquareStyles({
      ...baseArgs,
      legalTargets: ['e4', 'd5'],
      occupied: new Set(['d5']),
    });

    expect(styles.e4.backgroundImage).toContain('radial-gradient');
    expect(styles.d5.backgroundImage).toContain('transparent 0 58%');
  });

  it('picks a contrasting accent per square colour', () => {
    const styles = buildSquareStyles({ ...baseArgs, legalTargets: ['e4', 'e5'] });

    expect(isLightSquare('e4')).toBe(true);
    expect(styles.e4.backgroundImage).toContain('#333333'); // light square -> dark dot
    expect(isLightSquare('e5')).toBe(false);
    expect(styles.e5.backgroundImage).toContain('#f0f0f0'); // dark square -> light dot
  });

  it('tints both squares of the last move', () => {
    const styles = buildSquareStyles({ ...baseArgs, lastMove: { from: 'e2', to: 'e4' } });

    expect(styles.e2.backgroundColor).toBe('#d6d6d6');
    expect(styles.e4.backgroundColor).toBe('#d6d6d6');
  });

  it('frames the selected square with a black and white double ring', () => {
    const styles = buildSquareStyles({ ...baseArgs, selected: 'g1' });

    expect(styles.g1.boxShadow).toContain('#000000');
    expect(styles.g1.boxShadow).toContain('#ffffff');
  });

  it('frames the king in check', () => {
    const styles = buildSquareStyles({ ...baseArgs, checkSquare: 'e8' });

    expect(styles.e8.boxShadow).toContain('inset');
  });

  it('keeps the last-move tint and the legal-move dot on the same square', () => {
    const styles = buildSquareStyles({
      ...baseArgs,
      lastMove: { from: 'e7', to: 'e5' },
      legalTargets: ['e5'],
    });

    expect(styles.e5.backgroundColor).toBe('#565656');
    expect(styles.e5.backgroundImage).toContain('radial-gradient');
  });
});
