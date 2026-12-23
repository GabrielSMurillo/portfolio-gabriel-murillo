'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['#3B82F6', '#06B6D4', '#10B981', '#8B5CF6', '#F59E0B'];
const LINK_DISTANCE = 150;
const REPEL_DISTANCE = 120;

const random = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Drifting particles that link up and move away from the pointer, over twinkling stars.
 * One canvas and one loop, which stops while the section is off screen.
 */
export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let frame = 0;

    const particles = Array.from({ length: window.innerWidth < 768 ? 20 : 46 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: random(-0.28, 0.28),
      vy: random(-0.28, 0.28),
      size: random(1.2, 3.6),
      color: COLORS[i % COLORS.length],
    }));
    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: random(0.4, 1.3),
      phase: random(0, 6.28),
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = '#fff';
      for (const s of stars) {
        ctx.globalAlpha = 0.3 + 0.25 * Math.sin(time / 900 + s.phase);
        ctx.fillRect(s.x * width, s.y * height, s.size, s.size);
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = '#22d3ee';
      particles.forEach((p, i) => {
        for (const q of particles.slice(i + 1)) {
          const distance = Math.hypot(p.x - q.x, p.y - q.y);
          if (distance > LINK_DISTANCE) continue;
          ctx.globalAlpha = 0.22 * (1 - distance / LINK_DISTANCE);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      });

      for (const p of particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.14;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, 6.29);
        ctx.fill();
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 6.29);
        ctx.fill();
      }
    };

    const step = (time: number) => {
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const push = distance < REPEL_DISTANCE ? (1 - distance / REPEL_DISTANCE) * 2.4 : 0;
        p.x = (p.x + p.vx + (dx / distance) * push + width) % width;
        p.y = (p.y + p.vy + (dy / distance) * push + height) % height;
      }
      draw(time);
      frame = requestAnimationFrame(step);
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2);
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      for (const p of particles) {
        p.x = width ? (p.x / width) * box.width : p.x * box.width;
        p.y = height ? (p.y / height) * box.height : p.y * box.height;
      }
      width = box.width;
      height = box.height;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw(0);
    };

    const onPointer = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(step);
    });
    visibility.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
