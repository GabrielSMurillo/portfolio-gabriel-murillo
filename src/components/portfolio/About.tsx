'use client';

import Link from 'next/link';
import { Reveal, SectionHeading, followPointer } from '@/components/Reveal';
import { projects } from '@/data/projects';
import { Card, CardContent } from '../ui/card';
import {
  ShieldCheck,
  Coins,
  Cloud,
  HeartPulse,
  Target,
  Users,
  GitBranch,
  Globe,
  GraduationCap,
} from 'lucide-react';

export function About() {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Reliable agents',
      description:
        'Evals that run on every change, role-based permissions, and clear limits on what an agent can do',
      color: 'from-violet-500 to-indigo-600',
    },
    {
      icon: Coins,
      title: 'Controlled model costs',
      description: 'Model routing, token tracking, and a spending limit for each request',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Cloud,
      title: 'Cloud and data',
      description:
        'Production pipelines on BigQuery, Dataform, Cloud Run, PostgreSQL, Pub/Sub, and Vertex AI',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: HeartPulse,
      title: 'Clinical background',
      description: 'Biomedical engineering and three years of medical school, applied to health AI',
      color: 'from-rose-500 to-orange-500',
    },
  ];

  const achievements = [
    { icon: Users, value: '100+ students', label: 'Taught Python and data analysis' },
    { icon: GitBranch, value: `${projects.length} public projects`, label: 'AI, data and health' },
    { icon: Globe, value: 'US hours', label: 'Bogotá (UTC-5), English C1' },
    { icon: GraduationCap, value: 'Uniandes', label: 'Biomedical Engineering, B.Sc.' },
  ];

  return (
    <section id="about" className="bg-background py-14 sm:py-20">
      <div className="container mx-auto px-6">
        <SectionHeading title="About me">
          Clinical training, operations experience and production engineering in one person
        </SectionHeading>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* About Content */}
          <Reveal x={-40} y={0} className="space-y-6">
            <div>
              <h3 className="mb-4 text-2xl font-semibold">
                I work where the model meets real people
              </h3>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                I take LLM agents to production and keep them reliable: retrieval, evaluation,
                guardrails, and the data pipelines underneath. I started in operations, supervising
                teams, so I work directly with the people who will use what I build.
              </p>
              <p className="leading-relaxed text-muted-foreground">
                My background is clinical as well as technical: a B.Sc. in Biomedical Engineering
                from Universidad de los Andes and 3 years of medical school at Universidad Nacional
                de Colombia. I am based in Bogotá (UTC-5), speak C1 English, and work US hours.
              </p>
            </div>

            {/* Call to Action */}
            <Card className="border-primary/20 bg-linear-to-r from-primary/5 to-secondary/5 p-6">
              <CardContent className="p-0">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary">
                    <Target className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Open to US remote roles and contracts</h4>
                    <p className="text-sm text-muted-foreground">
                      AI Engineer, Forward Deployed Engineer and Senior Data Engineer roles, plus
                      short contracts to get an existing agent ready for production.{' '}
                      <Link href="/sprint" className="text-primary underline underline-offset-4">
                        See the sprint
                      </Link>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Values Grid */}
          <Reveal x={40} y={0} className="grid gap-3 sm:grid-cols-2 sm:gap-6">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <Card
                  onPointerMove={followPointer}
                  className="spotlight h-full p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 sm:p-6"
                >
                  <CardContent className="flex gap-4 p-0 sm:block">
                    <div
                      className={`h-12 w-12 shrink-0 bg-linear-to-br ${value.color} flex items-center justify-center rounded-lg sm:mb-4`}
                    >
                      <value.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold sm:mb-2">{value.title}</h4>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </Reveal>
        </div>

        {/* Highlights */}
        <div className="mt-12 hidden sm:block">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.label} delay={index * 0.08}>
                <Card className="p-6 text-center">
                  <CardContent className="p-0">
                    <achievement.icon className="mx-auto mb-2 h-8 w-8 text-primary" />
                    <div className="mb-1 text-xl font-bold">{achievement.value}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
