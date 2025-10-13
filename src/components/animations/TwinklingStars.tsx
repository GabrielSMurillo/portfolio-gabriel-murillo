'use client';

import React, { useEffect, useRef, useCallback, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
}

const TwinklingStars: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Animation loop - optimized and defined outside useEffect
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    starsRef.current.forEach((star) => {
      // Update twinkle effect
      star.opacity += star.twinkleSpeed;
      if (star.opacity > 0.3 || star.opacity < 0.1) { // Reduced max opacity
        star.twinkleSpeed = -star.twinkleSpeed;
      }

      // Draw star
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      ctx.fill();

      // Add subtle glow - reduced intensity
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size * 1.5, 0, Math.PI * 2); // Smaller glow radius
      const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 1.5);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity * 0.2})`); // Reduced glow intensity
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fill();
    });

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    // Initialize stars
    const initStars = () => {
      const starCount = 15; // Reduced from 25 for better performance
      const stars: Star[] = [];

      for (let i = 0; i < starCount; i++) {
        stars.push({
          id: i,
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.2 + 0.5, // Slightly smaller stars
          opacity: Math.random() * 0.25 + 0.1, // Reduced opacity range
          twinkleSpeed: Math.random() * 0.015 + 0.005 // Slightly slower twinkle
        });
      }

      starsRef.current = stars;
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate, mounted]); // Now safe to include animate

  if (!mounted) {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default TwinklingStars;