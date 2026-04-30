import { describe, it, expect } from 'vitest';
import { soma } from '../src/index.js';

describe('soma', () => {
  it('deve somar dois números', () => {
    expect(soma(2, 3)).toBe(5);
  });
});
