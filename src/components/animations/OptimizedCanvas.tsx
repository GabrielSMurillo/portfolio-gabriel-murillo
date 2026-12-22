'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';

interface OptimizedCanvasProps {
  className?: string;
  particleCount?: number;
  type: 'particles' | 'stars';
}

interface CanvasParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  twinkleSpeed: number;
}

/**
 * GPU-accelerated canvas animation component
 * Automatically adjusts particle count based on device performance
 */
export const OptimizedCanvas: React.FC<OptimizedCanvasProps> = React.memo(({
  className = '',
  particleCount = 30,
  type = 'particles'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const particlesRef = useRef<CanvasParticle[]>([]);
  const [mounted, setMounted] = useState(false);
  
  const { shouldReduceMotion, animationQuality } = usePerformanceDetection();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Adjust particle count based on performance
  const getOptimalParticleCount = useCallback(() => {
    if (shouldReduceMotion) return 0;
    if (animationQuality === 'low') return Math.floor(particleCount * 0.3);
    if (animationQuality === 'medium') return Math.floor(particleCount * 0.6);
    return particleCount;
  }, [particleCount, shouldReduceMotion, animationQuality]);

  // Initialize particles
  const initParticles = useCallback((canvas: HTMLCanvasElement) => {
    const count = getOptimalParticleCount();
    const particles: CanvasParticle[] = [];
    const colors = type === 'particles' 
      ? ['#3B82F6', '#06B6D4', '#10B981', '#8B5CF6']
      : ['#FFFFFF'];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: type === 'particles' 
          ? Math.random() * 4 + 1 
          : Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * (type === 'particles' ? 0.5 : 0),
        speedY: (Math.random() - 0.5) * (type === 'particles' ? 0.5 : 0),
        opacity: type === 'particles'
          ? Math.random() * 0.5 + 0.2
          : Math.random() * 0.3 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        twinkleSpeed: type === 'stars' ? Math.random() * 0.015 + 0.005 : 0,
      });
    }

    particlesRef.current = particles;
  }, [type, getOptimalParticleCount]);

  // Render loop with GPU acceleration
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: true,
      desynchronized: true, // Enable GPU acceleration
    });
    if (!ctx) return;

    // Use GPU-accelerated clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Enable GPU compositing
    ctx.globalCompositeOperation = 'lighter';

    particlesRef.current.forEach((particle) => {
      // Update particle
      if (type === 'particles') {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
      } else if (type === 'stars') {
        // Twinkle effect
        particle.opacity += particle.twinkleSpeed;
        if (particle.opacity > 0.3 || particle.opacity < 0.1) {
          particle.twinkleSpeed = -particle.twinkleSpeed;
        }
      }

      // Render particle
      ctx.save();
      ctx.globalAlpha = particle.opacity;
      ctx.fillStyle = particle.color;
      
      // Use GPU-accelerated arc
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    });

    // Draw connections for particles (only on high-quality devices)
    if (type === 'particles' && animationQuality === 'high' && particlesRef.current.length > 0) {
      ctx.globalAlpha = 0.3;
      ctx.globalCompositeOperation = 'source-over';
      
      particlesRef.current.forEach((p1, i) => {
        particlesRef.current.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.3 * (1 - distance / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });
    }

    animationRef.current = requestAnimationFrame(render);
  }, [type, animationQuality]);

  // Setup canvas and animation
  useEffect(() => {
    if (!mounted) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Start animation only if not reducing motion
    if (!shouldReduceMotion) {
      render();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mounted, shouldReduceMotion, initParticles, render]);

  if (!mounted || shouldReduceMotion) {
    return (
      <div
        className={`absolute inset-0 pointer-events-none z-0 ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
      style={{
        opacity: type === 'particles' ? 0.5 : 1,
        mixBlendMode: type === 'stars' ? 'screen' : 'normal',
        willChange: 'auto', // Only enable will-change when animating
      }}
      aria-hidden="true"
    />
  );
});

OptimizedCanvas.displayName = 'OptimizedCanvas';
