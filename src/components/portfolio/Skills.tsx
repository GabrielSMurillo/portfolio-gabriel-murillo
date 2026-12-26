'use client';

import { Certifications } from '@/components/portfolio/Certifications';
import { Reveal, SectionHeading, followPointer } from '@/components/Reveal';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Bot, Cloud, Code2, HeartPulse } from 'lucide-react';
import { skillBlocks } from '@/data/skills';
import type { SkillBlock } from '@/types';

const iconByBlockId: Record<SkillBlock['id'], React.ComponentType<{ className?: string }>> = {
  'ai-agents': Bot,
  'data-cloud': Cloud,
  'software-api': Code2,
  'ml-clinical': HeartPulse,
};

export function Skills() {
  return (
    <section id="skills" className="bg-muted/40 py-14 sm:py-20">
      <div className="container mx-auto px-6">
        <SectionHeading title="Technical skills">
          The tools I use to build agents, move data and ship software
        </SectionHeading>

        {/* 4 Senior Capability Blocks */}
        <div className="mx-auto grid max-w-5xl gap-4 sm:gap-6 md:grid-cols-2">
          {skillBlocks.map((block, index) => {
            const BlockIcon = iconByBlockId[block.id];

            return (
              <Reveal key={block.id} delay={(index % 2) * 0.1}>
                <Card
                  onPointerMove={followPointer}
                  className="spotlight h-full transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <CardHeader className="pb-3">
                    <div className="mb-3 hidden items-center justify-between sm:flex">
                      <div
                        className={`h-12 w-12 bg-linear-to-br ${block.color} flex items-center justify-center rounded-lg`}
                      >
                        <BlockIcon className="h-6 w-6 text-white" />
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
                        <Badge key={skill} variant="outline" className="px-2.5 py-1 text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Certifications />
      </div>
    </section>
  );
}
