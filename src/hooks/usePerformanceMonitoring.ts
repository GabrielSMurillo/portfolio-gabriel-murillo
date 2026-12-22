'use client';

import { useState, useEffect, useCallback } from 'react';

interface PerformanceMetrics {
  fps: number;
  frameDrops: number;
  averageFrameTime: number;
  memoryUsage?: number;
}

interface PerformanceWithMemory extends Performance {
  memory?: {
    usedJSHeapSize?: number;
  };
}

export const usePerformanceMonitoring = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    frameDrops: 0,
    averageFrameTime: 16.67
  });
  const [isLowPerformanceDevice, setIsLowPerformanceDevice] = useState(false);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let fps = 60;
    let frameDrops = 0;
    let frameTimes: number[] = [];

    const measurePerformance = (currentTime: number) => {
      frameCount++;
      const frameTime = currentTime - lastTime;
      frameTimes.push(frameTime);

      // Calculate FPS every second
      if (frameCount >= 60) {
        fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        const avgFrameTime = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
        const drops = frameTimes.filter(time => time > 33).length;
        frameDrops += drops;

        setMetrics({
          fps,
          frameDrops,
          averageFrameTime: avgFrameTime,
          memoryUsage: (performance as PerformanceWithMemory).memory?.usedJSHeapSize
        });

        // Detect low performance device
        if (fps < 45 || avgFrameTime > 22 || frameDrops > 10) {
          setIsLowPerformanceDevice(true);
        }

        frameCount = 0;
        lastTime = currentTime;
        frameTimes = [];
      }

      requestAnimationFrame(measurePerformance);
    };

    const animationId = requestAnimationFrame(measurePerformance);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const shouldUseReducedAnimations = useCallback(() => {
    return isLowPerformanceDevice || metrics.fps < 30;
  }, [isLowPerformanceDevice, metrics.fps]);

  return {
    metrics,
    isLowPerformanceDevice,
    shouldUseReducedAnimations
  };
};