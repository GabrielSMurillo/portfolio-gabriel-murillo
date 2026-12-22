'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export interface PerformanceMetrics {
  fps: number;
  deviceMemory?: number;
  hardwareConcurrency: number;
  effectiveType?: string;
  saveData?: boolean;
}

export interface PerformanceConfig {
  isLowEndDevice: boolean;
  shouldReduceAnimations: boolean;
  shouldReduceMotion: boolean;
  animationQuality: 'high' | 'medium' | 'low';
}

interface NetworkConnectionInfo {
  effectiveType?: string;
  saveData?: boolean;
}

interface NavigatorWithCapabilities extends Navigator {
  deviceMemory?: number;
  connection?: NetworkConnectionInfo;
  mozConnection?: NetworkConnectionInfo;
  webkitConnection?: NetworkConnectionInfo;
}

/**
 * Advanced performance detection hook
 * Detects device capabilities and user preferences to optimize animations
 */
export const usePerformanceDetection = (): PerformanceConfig => {
  const [config, setConfig] = useState<PerformanceConfig>({
    isLowEndDevice: false,
    shouldReduceAnimations: false,
    shouldReduceMotion: false,
    animationQuality: 'high',
  });

  const metricsRef = useRef<PerformanceMetrics>({
    fps: 60,
    hardwareConcurrency: navigator.hardwareConcurrency || 2,
  });

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setConfig(prev => ({
        ...prev,
        shouldReduceMotion: e.matches,
        animationQuality: e.matches ? 'low' : prev.animationQuality,
      }));
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Detect device capabilities
  useEffect(() => {
    const detectDeviceCapabilities = () => {
      const nav = navigator as NavigatorWithCapabilities;

      // Get device memory (GB)
      const deviceMemory = nav.deviceMemory || 4;
      
      // Get network information
      const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
      const effectiveType = connection?.effectiveType || '4g';
      const saveData = connection?.saveData || false;

      // Get hardware concurrency (CPU cores)
      const hardwareConcurrency = navigator.hardwareConcurrency || 2;

      metricsRef.current = {
        fps: 60,
        deviceMemory,
        hardwareConcurrency,
        effectiveType,
        saveData,
      };

      // Determine if it's a low-end device
      const isLowEndDevice = 
        deviceMemory < 4 || 
        hardwareConcurrency < 4 ||
        effectiveType === 'slow-2g' ||
        effectiveType === '2g' ||
        saveData;

      // Determine animation quality
      let animationQuality: 'high' | 'medium' | 'low' = 'high';
      
      if (isLowEndDevice) {
        animationQuality = 'low';
      } else if (deviceMemory < 6 || hardwareConcurrency < 6) {
        animationQuality = 'medium';
      }

      setConfig(prev => ({
        ...prev,
        isLowEndDevice,
        shouldReduceAnimations: isLowEndDevice,
        animationQuality: prev.shouldReduceMotion ? 'low' : animationQuality,
      }));
    };

    detectDeviceCapabilities();
  }, []);

  // Monitor FPS
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let rafId: number;

    const measureFPS = (currentTime: number) => {
      frameCount++;
      
      const elapsed = currentTime - lastTime;
      
      if (elapsed >= 1000) {
        const fps = Math.round((frameCount * 1000) / elapsed);
        metricsRef.current.fps = fps;

        // Adjust quality based on FPS
        if (fps < 30) {
          setConfig(prev => ({
            ...prev,
            shouldReduceAnimations: true,
            animationQuality: 'low',
          }));
        } else if (fps < 50) {
          setConfig(prev => ({
            ...prev,
            shouldReduceAnimations: true,
            animationQuality: prev.shouldReduceMotion ? 'low' : 'medium',
          }));
        }

        frameCount = 0;
        lastTime = currentTime;
      }

      rafId = requestAnimationFrame(measureFPS);
    };

    rafId = requestAnimationFrame(measureFPS);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return config;
};

/**
 * Hook to get animation variants based on performance
 */
export const useAdaptiveAnimations = () => {
  const config = usePerformanceDetection();

  const getAnimationVariants = useCallback((
    type: 'fade' | 'slide' | 'scale' | 'complex'
  ) => {
    const { animationQuality, shouldReduceMotion } = config;

    if (shouldReduceMotion) {
      return {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
        transition: { duration: 0 },
      };
    }

    const durationMultiplier = 
      animationQuality === 'high' ? 1 :
      animationQuality === 'medium' ? 0.7 :
      0.5;

    switch (type) {
      case 'fade':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.3 * durationMultiplier },
        };
      
      case 'slide':
        return {
          initial: { opacity: 0, y: animationQuality === 'low' ? 10 : 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: animationQuality === 'low' ? -10 : -20 },
          transition: { 
            duration: 0.5 * durationMultiplier,
            ease: 'easeOut',
          },
        };
      
      case 'scale':
        return {
          initial: { opacity: 0, scale: animationQuality === 'low' ? 0.95 : 0.8 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: animationQuality === 'low' ? 0.95 : 0.8 },
          transition: { 
            duration: 0.4 * durationMultiplier,
            ease: 'easeOut',
          },
        };
      
      case 'complex':
        if (animationQuality === 'low') {
          return {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.2 },
          };
        }
        return {
          initial: { opacity: 0, scale: 0.9, y: 20 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.9, y: -20 },
          transition: { 
            duration: 0.6 * durationMultiplier,
            ease: [0.25, 0.1, 0.25, 1],
          },
        };
      
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.3 * durationMultiplier },
        };
    }
  }, [config]);

  return {
    ...config,
    getAnimationVariants,
  };
};
