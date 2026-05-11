import { describe, it, expect } from 'vitest';
import { parseStory } from '@/lib/parser';

describe('Story Parser', () => {
  it('should parse canonical "As a... I want... So that..." format', () => {
    const input = 'As a Customer, I want to view my order history so that I can track my purchases.';
    const result = parseStory(input);
    
    expect(result.actor).toBe('Customer');
    expect(result.goal).toBe('view my order history');
    expect(result.benefit).toBe('track my purchases');
  });

  it('should handle free-form text by identifying core elements', () => {
    const input = 'The user should be able to reset their password if they forget it.';
    const result = parseStory(input);
    
    expect(result.actor).toBe('user');
    expect(result.goal).toContain('reset their password');
  });
});
