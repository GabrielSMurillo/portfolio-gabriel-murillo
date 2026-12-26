'use client';

import { useRef } from 'react';
import { useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { Briefcase, GraduationCap } from 'lucide-react';
import { Reveal, SectionHeading, followPointer } from '@/components/Reveal';
import { experiences } from '@/data/experience';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export function Experience() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ['start 70%', 'end 60%'],
  });

  return (
    <section id="experience" className="bg-background py-14 sm:py-20">
      <div className="container mx-auto px-6">
        <SectionHeading title="Experience and education">
          From biomedical engineering and medicine to agents in production
        </SectionHeading>

        <div ref={list} className="relative mx-auto max-w-4xl pl-12 sm:pl-16">
          <div aria-hidden="true" className="absolute inset-y-2 left-4 w-0.5 bg-border sm:left-5">
            <m.div
              style={{ scaleY: scrollYProgress }}
              className="h-full origin-top bg-linear-to-b from-cyan-400 via-blue-500 to-emerald-400"
            />
          </div>

          <ol className="space-y-6">
            {experiences.map((exp) => {
              const Icon = exp.type === 'education' ? GraduationCap : Briefcase;
              return (
                <li key={exp.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 -left-12 flex h-9 w-9 items-center justify-center rounded-full border-2 bg-background sm:-left-16 sm:h-10 sm:w-10 ${
                      exp.current
                        ? 'border-emerald-500 text-emerald-600 shadow-[0_0_16px] shadow-emerald-500/50 dark:text-emerald-400'
                        : 'border-blue-500/60 text-primary'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <Reveal>
                    <Card
                      onPointerMove={followPointer}
                      className={`spotlight ${exp.summary ? 'p-4 sm:px-6' : 'p-4 sm:p-6'} transition duration-300 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className={exp.summary ? 'text-lg font-semibold' : 'text-xl font-bold'}>
                          {exp.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {exp.startDate} to{' '}
                          {exp.endDate?.toLowerCase() === 'present' ? 'present' : exp.endDate}
                        </p>
                      </div>
                      {exp.summary ? (
                        <>
                          <p className="text-sm font-medium text-primary">{exp.company}</p>
                          <p className="mt-1 text-muted-foreground">{exp.summary}</p>
                        </>
                      ) : (
                        <>
                          <p className="mt-1 font-medium text-primary">{exp.company}</p>
                          <p className="text-sm text-muted-foreground">{exp.location}</p>
                          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground marker:text-cyan-500">
                            {exp.description.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          {exp.technologies.length > 2 && (
                            <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
                              {exp.technologies.map((tech) => (
                                <li key={tech}>
                                  <Badge variant="secondary">{tech}</Badge>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </Card>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
