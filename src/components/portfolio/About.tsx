'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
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

export const About: React.FC = () => {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Agent Reliability & Guardrails',
      description:
        'CI-gated Agent Evals, role-based permissions, and explicit execution boundaries',
      color: 'from-violet-500 to-indigo-600',
    },
    {
      icon: Coins,
      title: 'LLM FinOps',
      description:
        'Model routing, token telemetry, and budget caps built for predictable production unit economics',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Cloud,
      title: 'Cloud & Data Engineering',
      description:
        'Production pipelines across BigQuery, Dataform, Cloud Run, PostgreSQL, Pub/Sub, and Vertex AI',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: HeartPulse,
      title: 'Clinical & Biomedical Rigor',
      description:
        'Biomedical Engineering and 3 years of Medical School training applied to HealthTech AI',
      color: 'from-rose-500 to-orange-500',
    },
  ];

  const achievements = [
    { icon: Users, value: '100+ Students', label: 'FESNA Python & Data Instructor' },
    { icon: GitBranch, value: '5 Public Repos', label: 'Open-Source AI, ML & Systems' },
    { icon: Globe, value: 'UTC-5 · C1', label: 'US Remote Overlap' },
    { icon: GraduationCap, value: 'Uniandes', label: 'Biomedical Eng. + 3 yrs Med' },
  ];

  return (
    <section id="about" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Bridging biomedical and clinical rigor with production agentic systems and GCP data engineering
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-4">
                AI &amp; Data Engineer · Production Agentic Systems &amp; GCP
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With a B.Sc. in Biomedical Engineering and 3 years of Medical School training at Universidad de los Andes,
                I build production multi-agent systems and cloud data platforms designed for reliability, cost control,
                and clear operational impact.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My engineering work spans Google ADK and MCP orchestration, CI-gated Agent Evals in GitHub Actions,
                LLM FinOps routing and cost caps, and GCP infrastructure across BigQuery, Dataform, Cloud Run,
                PostgreSQL, Pub/Sub, Vertex AI, and Looker — collaborating with distributed teams from Bogotá (UTC-5, English C1).
              </p>
            </div>

            {/* Expertise Areas */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Core Focus Areas</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Google ADK',
                  'MCP',
                  'Agent Evals (CI)',
                  'LLM FinOps',
                  'Permissions & Guardrails',
                  'BigQuery',
                  'Dataform',
                  'Cloud Run',
                  'Python & FastAPI',
                  'TypeScript & Next.js',
                  'HealthTech AI',
                ].map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <Card className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Open to US Remote &amp; Agent Readiness Sprints</h4>
                    <p className="text-sm text-muted-foreground">
                      Targeting AI Engineer, Forward Deployed Engineer, and Senior Data Engineer roles plus focused
                      Agent Production Readiness engagements.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center mb-4`}
                    >
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <CardContent className="p-0">
                    <achievement.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <div className="text-xl font-bold mb-1">{achievement.value}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
