import { describe, expect, it } from 'vitest';
import { compare } from './compare.js';

describe('compare', () => {
  it('ordena pelas unidades UTF-16, como o sort() sem função, e não pelo idioma (o localeCompare poria o "a" antes do "B")', () => {
    expect(['b', 'a_b', 'aB', 'B', 'a', 'á', 'A10', 'A2', 'A1'].sort(compare)).toEqual([
      'A1',
      'A10',
      'A2',
      'B',
      'a',
      'aB',
      'a_b',
      'b',
      'á',
    ]);
  });
});
