'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Data Flow Animation - Represents data streaming for light mode
 */
export const DataFlowAnimation: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 bg-gradient-to-b from-blue-400/20 via-cyan-400/40 to-transparent"
          style={{
            left: `${(i + 1) * 12}%`,
            height: '100px',
          }}
          animate={{
            y: ['-100px', '100vh'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i * 0.3,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
};

/**
 * Neural Network Grid - Subtle grid pattern for light mode
 */
export const NeuralNetworkGrid: React.FC<{ className?: string }> = ({ className = '' }) => {
  const nodes = 15;
  
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg className="w-full h-full" style={{ opacity: 0.15 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {[...Array(nodes)].map((_, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={`${Math.random() * 100}%`}
            cy={`${Math.random() * 100}%`}
            r="2"
            fill="#3b82f6"
            opacity="0.4"
            initial={{ scale: 0 }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

/**
 * Gradient Orbs - Floating gradient orbs for light mode
 */
export const GradientOrbs: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%)',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(6, 182, 212, 0) 70%)',
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

/**
 * Code Matrix Rain - Subtle code symbols falling for light mode
 */
export const CodeMatrixRain: React.FC<{ className?: string }> = ({ className = '' }) => {
  const symbols = ['λ', 'Σ', 'π', 'Δ', '∫', '∂', '∇', '∞', '≈', '≠'];
  
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-blue-400/30 font-mono text-sm"
          style={{
            left: `${(i + 1) * 8}%`,
          }}
          animate={{
            y: ['-50px', '100vh'],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 3,
          }}
        >
          {symbols[Math.floor(Math.random() * symbols.length)]}
        </motion.div>
      ))}
    </div>
  );
};

/**
 * AI Pulse Rings - Expanding rings animation for light mode
 */
export const AIPulseRings: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none ${className}`}>
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2 border-blue-400/20"
          initial={{ width: 100, height: 100, opacity: 0.5 }}
          animate={{
            width: [100, 600],
            height: [100, 600],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeOut',
            delay: i * 0.7,
          }}
        />
      ))}
    </div>
  );
};

const LightModeAnimations = {
  DataFlowAnimation,
  NeuralNetworkGrid,
  GradientOrbs,
  CodeMatrixRain,
  AIPulseRings,
};

export default LightModeAnimations;
