import { describe, it, expect } from 'vitest';
import { calculateCost } from '../../src/llm/cost';

describe('Cost Calculation', () => {
  it('should calculate cost correctly based on pricing and usage', () => {
    const pricing = { prompt: '5.00', completion: '15.00' }; // per 1M tokens
    const usage = { prompt_tokens: 1000, completion_tokens: 1000, cost: 0 }; // cost ignored in input for calculation logic check if we had a pure calc function
    
    // 1000 tokens * $5 / 1M = $0.005
    // 1000 tokens * $15 / 1M = $0.015
    // Total = $0.020
    
    const cost = calculateCost(usage, pricing);
    expect(cost).toBeCloseTo(0.02, 5);
  });

  it('should handle zero usage', () => {
      const pricing = { prompt: '1.00', completion: '2.00' };
      const usage = { prompt_tokens: 0, completion_tokens: 0, cost: 0 };
      const cost = calculateCost(usage, pricing);
      expect(cost).toBe(0);
  });
});
