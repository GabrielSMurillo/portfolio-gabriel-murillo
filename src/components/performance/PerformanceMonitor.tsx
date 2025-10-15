'use client';

import React, { useEffect, useState } from 'react';
import { usePerformanceMonitoring } from '@/hooks/usePerformanceMonitoring';

interface PerformanceMonitorProps {
  enabled?: boolean;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

/**
 * Development tool for monitoring real-time performance metrics
 * Only shows in development mode
 */
export const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({
  enabled = process.env.NODE_ENV === 'development',
  position = 'bottom-right',
}) => {
  const { metrics, isLowPerformanceDevice } = usePerformanceMonitoring();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Toggle with Ctrl+Shift+P
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        setShow(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!enabled || !show) return null;

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  const getFPSColor = (fps: number) => {
    if (fps >= 55) return 'text-green-500';
    if (fps >= 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  const formatMemory = (bytes?: number) => {
    if (!bytes) return 'N/A';
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  };

  return (
    <div
      className={`fixed ${positionClasses[position]} z-50 bg-black/90 text-white p-4 rounded-lg font-mono text-xs shadow-2xl backdrop-blur-sm border border-white/10`}
      style={{ minWidth: '200px' }}
    >
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/20">
        <h3 className="font-bold">Performance</h3>
        <button
          onClick={() => setShow(false)}
          className="text-white/60 hover:text-white text-lg leading-none"
          aria-label="Close performance monitor"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between">
          <span className="text-white/60">FPS:</span>
          <span className={`font-bold ${getFPSColor(metrics.fps)}`}>
            {metrics.fps}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-white/60">Frame Time:</span>
          <span>{metrics.averageFrameTime.toFixed(2)}ms</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-white/60">Frame Drops:</span>
          <span className={metrics.frameDrops > 10 ? 'text-red-500' : ''}>
            {metrics.frameDrops}
          </span>
        </div>
        
        {metrics.memoryUsage && (
          <div className="flex justify-between">
            <span className="text-white/60">Memory:</span>
            <span>{formatMemory(metrics.memoryUsage)}</span>
          </div>
        )}
        
        {isLowPerformanceDevice && (
          <div className="mt-2 pt-2 border-t border-yellow-500/30">
            <span className="text-yellow-500 text-xs">⚠️ Low Performance Mode</span>
          </div>
        )}
      </div>
      
      <div className="mt-2 pt-2 border-t border-white/10 text-[10px] text-white/40">
        Press Ctrl+Shift+P to toggle
      </div>
    </div>
  );
};
