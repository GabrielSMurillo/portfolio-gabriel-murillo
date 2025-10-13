'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

interface ProcessingBadgeProps {
  className?: string;
}

const ProcessingBadge: React.FC<ProcessingBadgeProps> = ({ className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full backdrop-blur-sm ${className}`}
    >
      {/* Scanning Animation */}
      <div className="relative w-4 h-4">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-cyan-500 rounded-full blur-sm"
        />
        <Activity className="relative w-4 h-4 text-cyan-400" />
      </div>

      {/* Text with scanning effect */}
      <div className="relative overflow-hidden">
        <span className="text-xs font-medium text-cyan-100">Processing Data</span>
        <motion.div
          animate={{
            x: ['-100%', '200%']
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
          style={{ width: '50%' }}
        />
      </div>

      {/* Pulse dots */}
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2
            }}
            className="w-1 h-1 bg-cyan-400 rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
};

export default ProcessingBadge;
