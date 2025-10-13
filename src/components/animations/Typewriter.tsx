'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';

interface TypewriterProps {
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  delayBetweenTexts?: number;
  cursor?: boolean;
  loop?: boolean;
  className?: string;
}

const Typewriter: React.FC<TypewriterProps> = React.memo(({
  texts,
  speed = 100,
  deleteSpeed = 50,
  delayBetweenTexts = 2000,
  cursor = true,
  loop = true,
  className = ''
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Refs to track timeout IDs for proper cleanup
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize texts to prevent unnecessary re-renders
  const memoizedTexts = useMemo(() => texts, [texts]);

  // Optimized text processing functions
  const processTyping = useCallback(() => {
    const currentFullText = memoizedTexts[currentTextIndex];

    if (isPaused) {
      timeoutRef.current = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, delayBetweenTexts);
      return;
    }

    if (isDeleting) {
      if (currentText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        if (loop && memoizedTexts.length > 0) {
          setCurrentTextIndex((prev) => (prev + 1) % memoizedTexts.length);
        }
      }
    } else {
      if (currentText.length < currentFullText.length) {
        timeoutRef.current = setTimeout(() => {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
        }, speed);
      } else {
        setIsPaused(true);
      }
    }
  }, [
    currentText,
    currentTextIndex,
    isDeleting,
    isPaused,
    memoizedTexts,
    speed,
    deleteSpeed,
    delayBetweenTexts,
    loop
  ]);

  // Main effect with proper cleanup
  useEffect(() => {
    processTyping();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [processTyping]);

  // Memoize cursor rendering for performance
  const cursorElement = useMemo(() => {
    if (!cursor) return null;

    return (
      <span
        className="animate-pulse ml-1 text-current opacity-70"
        style={{
          animation: 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          display: 'inline-block'
        }}
      >
        |
      </span>
    );
  }, [cursor]);

  // Prevent rendering if texts are empty
  if (!memoizedTexts || memoizedTexts.length === 0) {
    return <span className={className} />;
  }

  return (
    <span className={`inline-flex items-center font-semibold ${className}`}>
      {currentText}
      {cursorElement}
    </span>
  );
});

// Add display name for debugging
Typewriter.displayName = 'Typewriter';

export default Typewriter;