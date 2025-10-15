'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';

const radarData = {
  labels: ['Data Science & ML', 'Programming', 'Healthcare Domain', 'Visualization', 'Cloud & DevOps'],
  values: [90, 85, 95, 80, 75]
};

export function SkillsRadar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isInView, setIsInView] = useState(false);
  const { shouldReduceMotion, animationQuality } = usePerformanceDetection();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', {
      alpha: true,
      desynchronized: animationQuality === 'high',
    });
    
    if (!ctx) return;

    // Responsive sizing
    const container = canvas.parentElement;
    if (!container) return;

    const size = Math.min(container.clientWidth, 600);
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.30;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Draw background circles
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1.5;
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, (radius * i) / 5, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Draw axes
    const { labels, values } = radarData;
    
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
    labels.forEach((_, index) => {
      const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x, y);
      ctx.stroke();
    });

    // Draw data polygon with gradient
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.4)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.1)');
    
    ctx.fillStyle = gradient;
    ctx.strokeStyle = 'rgba(59, 130, 246, 1)';
    ctx.lineWidth = 3;
    
    if (animationQuality !== 'low') {
      ctx.shadowColor = 'rgba(59, 130, 246, 0.5)';
      ctx.shadowBlur = 10;
    }
    
    ctx.beginPath();
    values.forEach((value, index) => {
      const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2;
      const distance = (value / 100) * radius;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Draw data points
    ctx.fillStyle = 'rgba(59, 130, 246, 1)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
    ctx.lineWidth = 2;
    
    values.forEach((value, index) => {
      const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2;
      const distance = (value / 100) * radius;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
    });

    // Draw labels
    ctx.fillStyle = '#F3F4F6';
    ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
    
    if (animationQuality !== 'low') {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      ctx.shadowBlur = 3;
    }
    
    labels.forEach((label, index) => {
      const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2;
      const labelDistance = radius + 50;
      const x = centerX + Math.cos(angle) * labelDistance;
      const y = centerY + Math.sin(angle) * labelDistance;
      
      // Text alignment
      if (x < centerX - 10) {
        ctx.textAlign = 'right';
      } else if (x > centerX + 10) {
        ctx.textAlign = 'left';
      } else {
        ctx.textAlign = 'center';
      }
      
      if (y < centerY - 10) {
        ctx.textBaseline = 'bottom';
      } else if (y > centerY + 10) {
        ctx.textBaseline = 'top';
      } else {
        ctx.textBaseline = 'middle';
      }
      
      // Word wrap for long labels
      const maxWidth = 120;
      const words = label.split(' ');
      let line = '';
      let lineCount = 0;
      const lineHeight = 18;
      
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        
        if (metrics.width > maxWidth && n > 0) {
          const offsetY = y + (lineCount - 0.5) * lineHeight;
          ctx.fillText(line, x, offsetY);
          line = words[n] + ' ';
          lineCount++;
        } else {
          line = testLine;
        }
      }
      const offsetY = y + (lineCount - 0.5) * lineHeight;
      ctx.fillText(line, x, offsetY);
      
      // Draw value percentage
      ctx.font = 'bold 12px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = 'rgba(59, 130, 246, 1)';
      const valueAngle = (index * 2 * Math.PI) / labels.length - Math.PI / 2;
      const valueDistance = (values[index] / 100) * radius * 0.7;
      const valueX = centerX + Math.cos(valueAngle) * valueDistance;
      const valueY = centerY + Math.sin(valueAngle) * valueDistance;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${values[index]}%`, valueX, valueY);
    });
    
    ctx.shadowBlur = 0;

  }, [isInView, animationQuality]);

  return (
    <div className="flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ 
          duration: shouldReduceMotion ? 0 : 0.8, 
          ease: 'easeOut' 
        }}
        className="relative w-full max-w-[600px]"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-auto"
          style={{ maxWidth: '600px' }}
        />
      </motion.div>
    </div>
  );
}
