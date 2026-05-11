import { describe, it, expect } from 'vitest';
import { detectGaps } from '@/lib/analyzer';

describe('Requirement Analyzer', () => {
  it('should detect missing actor', () => {
    const model = { actor: 'unknown', goal: 'some goal', benefit: 'some benefit' };
    const gaps = detectGaps(model);
    expect(gaps).toContainEqual(expect.objectContaining({ type: 'actor_missing' }));
  });

  it('should detect ambiguous goal (too short)', () => {
    const model = { actor: 'Customer', goal: 'view', benefit: 'some benefit' };
    const gaps = detectGaps(model);
    expect(gaps).toContainEqual(expect.objectContaining({ type: 'ambiguous_goal' }));
  });

  it('should detect missing benefit', () => {
    const model = { actor: 'Customer', goal: 'view history', benefit: null };
    const gaps = detectGaps(model);
    expect(gaps).toContainEqual(expect.objectContaining({ type: 'missing_benefit' }));
  });

  it('should return empty array for complete model', () => {
    const model = { actor: 'Customer', goal: 'view my full order history', benefit: 'track my purchases' };
    const gaps = detectGaps(model);
    expect(gaps).toHaveLength(0);
  });
});
