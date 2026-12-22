'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
}

interface FloatingParticlesProps {
  className?: string;
}

const FloatingParticles: React.FC<FloatingParticlesProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const animationRef = useRef<number | undefined>(undefined);
  const [mounted, setMounted] = useState(false);
  const { shouldReduceMotion, animationQuality } = usePerformanceDetection();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate particles
  useEffect(() => {
    if (!mounted || shouldReduceMotion) return;

    const generateParticles = () => {
      const newParticles: Particle[] = [];
      const colors = ['#3B82F6', '#06B6D4', '#10B981', '#8B5CF6', '#F59E0B'];
      
      // Adjust particle count based on device performance
      const particleCount = 
        animationQuality === 'high' ? 30 :
        animationQuality === 'medium' ? 18 : 10;

      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 4 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    window.addEventListener('resize', generateParticles);

    return () => window.removeEventListener('resize', generateParticles);
  }, [mounted, shouldReduceMotion, animationQuality]);

  // Track mouse position
  useEffect(() => {
    if (!mounted) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Touch support for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setMousePosition({
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [mounted]);

  // Animation loop
  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Enable GPU acceleration with desynchronized context
    const ctx = canvas.getContext('2d', {
      alpha: true,
      desynchronized: true,
    });
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Mouse interaction - Repulsion effect
        const dx = mousePosition.x - particle.x;
        const dy = mousePosition.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          const force = (100 - distance) / 100;
          particle.x -= (dx / distance) * force * 2;
          particle.y -= (dy / distance) * force * 2;
        }

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle with glow
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw connections - Only on high-quality devices for performance
      if (animationQuality === 'high') {
        ctx.globalAlpha = 0.4;
        particles.forEach((particle1, i) => {
        // Only check connections for nearby particles to improve performance
        const nearbyParticles = particles.slice(i + 1).filter((particle2) => {
          const dx = particle1.x - particle2.x;
          const dy = particle1.y - particle2.y;
          return Math.sqrt(dx * dx + dy * dy) < 140; // Pre-filter by distance
        });

        nearbyParticles.forEach((particle2) => {
          const dx = particle1.x - particle2.x;
          const dy = particle1.y - particle2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 140) { // Further increased connection distance
            // Create gradient for more organic connection
            const gradient = ctx.createLinearGradient(
              particle1.x, particle1.y, particle2.x, particle2.y
            );
            gradient.addColorStop(0, `rgba(59, 130, 246, ${0.5 * (1 - distance/140)})`);
            gradient.addColorStop(0.5, `rgba(6, 182, 212, ${0.6 * (1 - distance/140)})`);
            gradient.addColorStop(1, `rgba(139, 92, 246, ${0.5 * (1 - distance/140)})`);

            ctx.beginPath();
            ctx.moveTo(particle1.x, particle1.y);
            ctx.lineTo(particle2.x, particle2.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.2; // Thicker lines for more visibility
            ctx.stroke();

            // Add enhanced glow effect for connections
            ctx.shadowBlur = 5;
            ctx.shadowColor = 'rgba(6, 182, 212, 0.4)';
            ctx.stroke();
            ctx.shadowBlur = 0;
          }
        });
      });
      } // End high-quality check

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particles, mousePosition, mounted, animationQuality]);

  if (!mounted) {
    return (
      <div
        className={`absolute inset-0 pointer-events-none z-0 ${className}`}
        style={{ opacity: 0.5 }}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
      style={{ 
        opacity: 0.5,
        transform: 'translateZ(0)', // GPU acceleration
        willChange: 'auto',
      }}
      aria-hidden="true"
    />
  );
};

export default FloatingParticles;