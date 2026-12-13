'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Bot, Cloud, Code2, HeartPulse } from 'lucide-react';
import { profileHighlights, skillBlocks } from '@/data/skills';
import type { SkillBlock } from '@/types';

const iconByBlockId: Record<SkillBlock['id'], React.ComponentType<{ className?: string }>> = {
  'ai-agents': Bot,
  'data-cloud': Cloud,
  'software-api': Code2,
  'ml-clinical': HeartPulse,
};

export const SkillsOptimized: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 bg-gradient-to-b from-background to-muted/20"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Technical Capabilities</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Production engineering stack across agentic AI systems, Google Cloud data infrastructure, and applied ML
          </p>
        </motion.div>

        {/* 4 Senior Capability Blocks */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {skillBlocks.map((block, index) => {
            const BlockIcon = iconByBlockId[block.id];

            return (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-primary/40 hover:shadow-lg transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${block.color} rounded-lg flex items-center justify-center`}
                      >
                        <BlockIcon className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {block.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{block.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{block.subtitle}</p>
                    <div className="flex flex-wrap gap-2">
                      {block.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs py-1 px-2.5">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Factual Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {profileHighlights.map((highlight) => (
              <Card key={highlight.label} className="text-center p-5">
                <div className="text-lg font-bold mb-1 text-primary">{highlight.value}</div>
                <div className="text-sm font-medium mb-1">{highlight.label}</div>
                <div className="text-xs text-muted-foreground">{highlight.detail}</div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
