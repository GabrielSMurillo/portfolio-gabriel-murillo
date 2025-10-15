import { renderHook } from '@testing-library/react';
import { usePerformanceDetection } from '../usePerformanceDetection';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe('usePerformanceDetection', () => {
  it('returns default performance config', () => {
    const { result } = renderHook(() => usePerformanceDetection());
    
    expect(result.current).toHaveProperty('isLowEndDevice');
    expect(result.current).toHaveProperty('shouldReduceAnimations');
    expect(result.current).toHaveProperty('shouldReduceMotion');
    expect(result.current).toHaveProperty('animationQuality');
  });

  it('detects animation quality levels', () => {
    const { result } = renderHook(() => usePerformanceDetection());
    
    expect(['high', 'medium', 'low']).toContain(result.current.animationQuality);
  });

  it('provides boolean flags for performance optimization', () => {
    const { result } = renderHook(() => usePerformanceDetection());
    
    expect(typeof result.current.isLowEndDevice).toBe('boolean');
    expect(typeof result.current.shouldReduceAnimations).toBe('boolean');
    expect(typeof result.current.shouldReduceMotion).toBe('boolean');
  });
});
