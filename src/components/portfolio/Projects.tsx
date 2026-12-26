'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { Check, ExternalLink } from 'lucide-react';
import { Github } from '@/components/icons';
import { Reveal, SectionHeading, followPointer } from '@/components/Reveal';
import { projects } from '@/data/projects';
import { SOCIAL_LINKS } from '@/utils/constants';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { ProjectCover } from './ProjectCover';

const [flagship, ...others] = projects;
/** How many projects show below the main one before "Show more". */
const FIRST = 3;
const categories = ['All', ...new Set(others.map((p) => p.category))];

export function Projects() {
  const [category, setCategory] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const matching = others.filter((p) => category === 'All' || p.category === category);
  const canExpand = category === 'All' && others.length > FIRST;
  const shown = canExpand && !expanded ? matching.slice(0, FIRST) : matching;

  return (
    <section id="projects" className="bg-muted/40 py-14 sm:py-20">
      <div className="container mx-auto px-6">
        <SectionHeading title="Featured projects">
          Public code you can read, with results you can check
        </SectionHeading>

        <Reveal className="mx-auto mb-8 max-w-6xl sm:mb-14">
          <Card
            onPointerMove={followPointer}
            className="spotlight group grid overflow-hidden border-cyan-500/30 bg-linear-to-br from-blue-500/10 via-card to-cyan-500/10 shadow-xl shadow-cyan-500/5 lg:grid-cols-2"
          >
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-9">
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Main project, live now
              </p>
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{flagship.title}</h3>
              <p className="text-muted-foreground">{flagship.description}</p>
              <p className="text-muted-foreground">
                All 13 eval cases and more than 50 tests pass in CI. The case study also covers what
                those tests do not prove.
              </p>
              <ul className="flex flex-wrap gap-2">
                {['Google ADK', 'MCP', 'FastAPI', 'Next.js', 'Cloud Run'].map((tech) => (
                  <li key={tech}>
                    <Badge variant="outline">{tech}</Badge>
                  </li>
                ))}
              </ul>
              <div className="mt-1 flex flex-wrap gap-3">
                <Button variant="glow" asChild>
                  <Link href={flagship.caseStudyUrl!}>Read the case study</Link>
                </Button>
                <Button variant="secondary" asChild>
                  <a href={flagship.demoUrl}>
                    Live demo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={flagship.githubUrl}>
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative min-h-60 overflow-hidden bg-slate-950 lg:min-h-96">
              <Image
                src={flagship.imageUrl!}
                alt="The agent’s screen: patient settings, checks passed and a cited summary"
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Card>
        </Reveal>

        <Reveal className="mb-10 hidden justify-center sm:flex">
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap justify-center gap-1 rounded-xl border bg-card p-1.5"
          >
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className="relative min-h-10 rounded-lg px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:text-white"
              >
                {category === name && (
                  <m.span
                    layoutId="filter"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-blue-600"
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <m.ul layout className="mx-auto flex max-w-6xl flex-wrap justify-center gap-7">
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <m.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="w-full sm:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.2rem)]"
              >
                <Card
                  onPointerMove={followPointer}
                  className="spotlight group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <div className="relative h-36 overflow-hidden bg-slate-950 sm:h-44">
                    {project.imageUrl ? (
                      <Image
                        src={project.imageUrl}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 400px"
                        className={`${project.id === 'portfolio-gabriel-murillo' ? 'object-contain p-6' : 'object-cover'} transition-transform duration-500 group-hover:scale-105`}
                      />
                    ) : (
                      <ProjectCover id={project.id} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <div>
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                    </div>
                    <ul className="space-y-1.5 text-sm font-medium">
                      {project.metrics.map((metric) => (
                        <li key={metric} className="flex gap-2">
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          />
                          {metric}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto text-sm text-muted-foreground">
                      {project.techStack.join(', ')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.caseStudyUrl && (
                        <Button size="sm" className="relative z-10 basis-full" asChild>
                          <Link href={project.caseStudyUrl}>
                            Read the case study
                            <span className="sr-only"> of {project.title}</span>
                          </Link>
                        </Button>
                      )}
                      {project.demoUrl && (
                        <Button
                          variant={project.caseStudyUrl ? 'secondary' : 'default'}
                          size="sm"
                          className="relative z-10 flex-1"
                          asChild
                        >
                          <a href={project.demoUrl}>
                            Live demo<span className="sr-only"> of {project.title}</span>
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="relative z-10 flex-1" asChild>
                        <a href={project.githubUrl}>
                          <Github className="mr-2 h-4 w-4" />
                          View code<span className="sr-only"> of {project.title}</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {canExpand && (
            <Button
              variant="secondary"
              size="lg"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Show fewer projects' : `Show ${others.length - FIRST} more projects`}
            </Button>
          )}
          <Button variant="outline" size="lg" asChild>
            <a href={SOCIAL_LINKS.github}>
              <Github className="mr-2 h-5 w-5" />
              More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
